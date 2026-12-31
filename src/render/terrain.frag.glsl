// ---------- Point d'entrée ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock, height,
// raymarch, atmosphere, clouds et shading.

// Éblouissement : voile large et halo serré autour du soleil, pondérés par uSunVisible
const float GLARE_WIDE = 0.03;
const float GLARE_NARROW = 0.5;
// Assombrissement relatif des coins de l'image
const float VIGNETTE = 0.3;
// Exposition adaptée à l'éclairement d'un sol plat, comme un appareil photo : uExposure vaut pour DAYLIGHT_REF
// (soleil à 12°) ; EXPOSURE_ADAPT est la part de l'écart compensée (en plein soleil la roche ne sature plus, au
// couchant le sol reste lisible)
const float DAYLIGHT_REF = 0.5;
const float EXPOSURE_ADAPT = 0.6;
// Altitude (m) au-delà de laquelle ce sol de référence n'est plus pris sous l'œil : vu d'avion, on regarde le sol
const float GROUND_REF = 2000.0;
// Gain d'exposition supplémentaire quand on regarde vers un soleil bas
const float BACKLIGHT_ADAPT = 0.6;
// Baisse d'exposition dans le désert, soleil haut
const float DESERT_ADAPT = 0.25;
// Amplitude du grain, qui sert aussi de tramage contre les aplats en escalier
const float GRAIN = 1.0 / 255.0;

void main() {
  vec2 fragCoord = gl_FragCoord.xy + uJitter;
  pixelAngle = 2.0 / (uResolution.y * uFocal);
  lodPixelAngle = 2.0 / (uLodHeight * uFocal);

  vec3 here = climate(vec2(0.0));
  setAir(here.y);
  sunCol = sunColor(uSunDir, 1.0, OZONE_GROUND);
  sunColAloft = sunColor(uSunDir, RAYLEIGH_SCATTER_AIR, OZONE_ALOFT);
  // La lueur rasante n'existe que soleil bas : plus haut, l'horizon est éclairé comme le reste du ciel
  sunColLow = mix(sunColor(uSunDir, exp(-uCamY / RAYLEIGH_HEIGHT), OZONE_GROUND), sunColAloft, smoothstep(0.03, 0.15, uSunDir.y));
  sunColDown = sunColor(uSunDir, mix(exp(-min(uCamY, GROUND_REF) / RAYLEIGH_HEIGHT), RAYLEIGH_SCATTER_AIR, 0.5), OZONE_GROUND);
  skyFlat = skyIrradiance(min(uCamY, GROUND_REF));
  vec3 flatGround = sunCol * SUN_IRRADIANCE * max(uSunDir.y, 0.0) + skyFlat;
  float daylight = dot(flatGround, vec3(0.2126, 0.7152, 0.0722));
  float exposure = uExposure * clamp(pow(DAYLIGHT_REF / daylight, EXPOSURE_ADAPT), 0.4, 4.0);
  // Le sable, bien plus clair que les autres sols, serait surexposé en plein soleil
  exposure *= 1.0 - DESERT_ADAPT * here.y * smoothstep(HIGH_SUN.x, HIGH_SUN.y, uSunDir.y);
  // À contre-jour, on regarde surtout des faces à l'ombre : l'œil s'y adapte en partie
  vec3 forward = uCamRot[2];
  float backlit = smoothstep(0.2, 0.9, dot(normalize(forward.xz + 1e-6), normalize(uSunDir.xz + 1e-6)))
    * (1.0 - smoothstep(0.2, 0.5, uSunDir.y));
  exposure *= 1.0 + BACKLIGHT_ADAPT * backlit;

  vec2 uv = (2.0 * fragCoord - uResolution) / uResolution.y;
  vec3 rd = normalize(uCamRot * vec3(uv, uFocal));
  vec3 ro = vec3(0.0, uCamY, 0.0);

  // Le terrain n'est cherché que jusqu'à la surface de l'eau, sphérique : au-delà de l'horizon marin, le rayon passe
  float tWater = rayToLevel(ro, rd, uWater);
  // Un rayon qui passe à moins d'un pixel au-dessus de l'horizon marin y touche l'eau : sinon il ramperait au ras du
  // fond marin jusqu'à épuiser ses pas
  if (tWater < 0.0) tWater = rayGrazesLevel(ro, rd, uWater);
  // Juste au-dessus de l'horizon, le rayon longe longtemps la mer avant d'atteindre les terres lointaines : il lui
  // faut plus de pas qu'ailleurs
  float t = march(ro, rd, 0.1, tWater > 0.0 ? tWater : TMAX, 0.0, 1.0, 1500);
  // Un fond marin peu profond peut être « touché » juste avant la surface, à la précision d'impact près (des dizaines
  // de mètres au loin) : c'est de l'eau. Un rayon qui épuise ses pas au-dessus de la mer, au-delà de l'horizon, voit
  // le ciel. Bien au-dessus de l'eau, la question ne se pose pas
  if (t > 0.0 && rayPoint(ro, rd, t).y < uWater + 100.0 + 0.01 * t && terrain(ro.xz + rd.xz * t, lod(t)) < uWater) t = -1.0;

  // En aperçu, ombres moins précises ; le relief (march, calcNormal) reste celui de l'image nette
  int shadowSteps = uPreview > 0.5 ? 12 : SHADOW_STEPS;
  float shaded = shadowedLength(rd);
  vec3 col;
  bool wet = t <= 0.0 && tWater > 0.0;
  if (t > 0.0 || wet) {
    float seen = wet ? tWater : t;
    vec3 p = rayPoint(ro, rd, seen);
    // Le relief vu directement ou dans l'eau est ombré par le même appel : dupliqué, il ralentirait tout le shader
    vec3 ground = p, down = rd;
    float travelled = seen, share = 1.0;
    WaterSurface water;
    if (wet) {
      down = rayDir(rd, tWater);
      water = waterSurface(p, down, tWater);
      share = traceReflection(p, tWater, water.reflected, ground, travelled);
      shadowSteps = uPreview > 0.5 ? 0 : 24;
    }
    // Une montagne ou une caméra plus haute que les cumulus : il peut s'en trouver devant le sol. Celui que cache un nuage
    // opaque n'est pas ombré
    vec4 front = max(ro.y, p.y) > CUMULUS_BASE ? cumulusAhead(ro, rd, seen, shaded) : vec4(0.0);
    if (front.a >= 1.0) share = 0.0;
    col = share > 0.0 ? shadeTerrain(ground, travelled, shadowSteps, !wet) : vec3(0.0);
    if (wet) {
      vec3 reflection = reflectClouds(sky(water.reflected, 0.0), p, water.reflected, sqrt(water.variance), water.climate);
      if (share > 0.0) reflection = mix(reflection, applyFog(col, p, ground, 0.0), share);
      col = shadeWater(p, down, tWater, water, reflection);
    }
    col = applyFog(addReeds(col, p, rd, seen), ro, p, shaded);
    col = mix(col, front.rgb, front.a);
  } else col = addClouds(sky(rd, shaded), ro, rd, shaded);

  float mu = max(dot(rd, uSunDir), 0.0);
  // Un nuage devant le soleil atténue l'éblouissement ; loin du soleil, il est négligeable
  float veiled = mu > 0.6 ? cloudShade(ro, here) : 1.0;
  col += sunCol * uSunVisible * veiled * (GLARE_WIDE * pow(mu, 8.0) + GLARE_NARROW * pow(mu, 400.0));

  col = pow(aces(col * exposure), vec3(1.0 / 2.2));
  vec2 p = fragCoord / uResolution - 0.5;
  col *= 1.0 - VIGNETTE * dot(p, p);
  // Grain fixe par pixel : identique d'une passe de lissage à l'autre, il survit à la moyenne
  col += (2.0 * hash(uvec2(gl_FragCoord.xy)) - 1.0) * GRAIN;
  outColor = vec4(col, 1.0);
}
