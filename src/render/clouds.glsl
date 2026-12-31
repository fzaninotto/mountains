// ---------- Nuages ----------
// Trois étages, attachés au monde : des cumulus à base plate et sommet bourgeonnant, dessinés comme un relief posé
// sur une sphère (quelques pas suffisent pour en voir les flancs), et deux voiles sans épaisseur, altocumulus et cirrus.
// Une montagne ou une caméra plus haute que les cumulus les traverse : ils s'y estompent sur quelques centaines de
// mètres. Les deux voiles passent au-dessus de tout, et s'effacent avant que la caméra ne les atteigne.

// Lumière du ciel reçue par un sol plat, sous l'œil ; calculée une fois par pixel dans main()
vec3 skyFlat;

// Bruit des nuages : (valeur dans [-1, 1], gradient par mètre). Comme pour les dunes, sa fréquence est un multiple entier de
// celle d'une octave (0 à 2) du premier champ de biomes, dont l'origine en double précision est ainsi réutilisée ; les
// trois octaves sont tournées l'une par rapport à l'autre. stretch : resserrement selon le second axe de l'octave
vec3 cloudNoise(vec2 x, float wavelength, int octave, vec2 offset, float stretch) {
  float scale = uBiomeScale / float(1 << octave);
  vec2 n = max(round(scale / wavelength * vec2(1.0, stretch)), 1.0);
  mat2 turn = octave == 0 ? mat2(1.0) : octave == 1 ? M2 : M2 * M2;
  vec3 v = hybridNoised(n * uFieldFrac[octave] + n / scale * (turn * x) + offset, uvec2(n) * uFieldCell[octave], 0.65);
  return vec3(v.x, transpose(turn) * (n / scale * v.yz));
}

// Abondance locale (voir cumulusCover) sous laquelle aucun cumulus ne se forme
const float CUMULUS_NONE = -0.95;

// Abondance locale des cumulus : de grandes régions, plus chargées sur les reliefs et les côtes, presque vides en désert
float cumulusCover(vec2 x, vec3 c) {
  float region = cloudNoise(x, CUMULUS_REGION, 0, vec2(4.7, 9.2), 1.0).x;
  float coast = smoothstep(0.08, 0.2, c.x) * (1.0 - smoothstep(0.26, 0.34, c.x));
  return (2.4 - 0.95 * uClouds) * uClouds - 1.0 + 0.65 * region + 0.12 * smoothstep(0.35, 0.7, c.x) + 0.15 * coast - 0.55 * c.y;
}

// Glissement des octaves fines des cumulus avec la hauteur (m/m)
const vec2 CUMULUS_SHEAR[3] = vec2[3](vec2(0.9, 0.3), vec2(-0.7, 0.6), vec2(-0.1, -0.9));

// Forme des cumulus en x : épaisseur relative (0 à 1) avant arrondi, négative hors des nuages, et son gradient. Les octaves
// plus fines que footprint sont ignorées. y : hauteur au-dessus de la base ; les octaves fines y glissent, chacune dans sa
// direction : sans cela, le détail des flancs ferait des draperies verticales
vec3 cumulusShape(vec2 x, float y, float cover, float footprint, int octaves) {
  vec3 d = vec3(cover, 0.0, 0.0);
  float wavelength = CUMULUS_SIZE, amplitude = 0.6;
  for (int i = 0; i < octaves; i++) {
    // Trop loin d'un nuage pour que les octaves suivantes en fassent un
    if (i > 0 && d.x < (i == 1 ? -0.9 : -0.5)) break;
    float fade = smoothstep(1.0, 2.5, wavelength / footprint);
    if (fade <= 0.0) break;
    vec3 n = cloudNoise(x + (i < 2 ? 0.0 : y) * CUMULUS_SHEAR[i % 3], wavelength, i % 3, vec2(3.3, 1.9) * float(i), 1.0);
    // Au-delà des deux premières octaves, des dômes séparés par des sillons, au fond adouci : vifs, ils feraient des écailles
    if (i >= 2) {
      float dome = sqrt(n.x * n.x + 0.005);
      n = vec3(2.0 * dome - 0.6, 2.0 * n.x / dome * n.yz);
    }
    d += fade * amplitude * n;
    wavelength *= 0.45;
    amplitude *= i == 0 ? 0.6 : 0.52;
  }
  return d;
}

// Épaisseur (m) d'un cumulus de forme d : bord mince, flancs raides, sommet arrondi
float cumulusHeight(float d) {
  d = clamp(d, 0.0, 1.0);
  return CUMULUS_THICKNESS * d * inversesqrt(d + CUMULUS_EDGE);
}

// Hauteur (m) d'un point, à l'altitude y, au-dessus de la surface des cumulus de forme d : négative dedans. Hors d'eux,
// cette surface se prolonge sous leur base avec la même pente, pour que l'interpolation entre deux points tombe juste
float cumulusGap(float y, float d) {
  return y - CUMULUS_BASE - cumulusHeight(d) - min(d, 0.0) * CUMULUS_THICKNESS / sqrt(CUMULUS_EDGE);
}

// Part d'un segment passée dans le nuage, d'après cette hauteur à ses deux bouts
float insideShare(float a, float b) {
  return clamp(max(-a, -b) / max(abs(a - b), 1.0), 0.0, 1.0);
}

// Distance à laquelle le rayon atteint l'altitude y en montant (courbure comprise)
float rayUpTo(vec3 ro, vec3 rd, float y) {
  float a = CURVE * dot(rd.xz, rd.xz), h = y - ro.y;
  return 2.0 * h / max(rd.y + sqrt(max(rd.y * rd.y + 4.0 * a * h, 0.0)), 1e-6);
}

// Portion du rayon comprise dans l'épaisseur des cumulus (vide si y < x)
vec2 cumulusSpan(vec3 ro, vec3 rd) {
  float top = CUMULUS_BASE + cumulusHeight(1.0);
  if (ro.y > top) {
    float enter = rayToLevel(ro, rd, top);
    if (enter < 0.0) return vec2(0.0, -1.0);
    float leave = rayToLevel(ro, rd, CUMULUS_BASE);
    return vec2(enter, leave < 0.0 ? enter + CUMULUS_REACH : leave);
  }
  if (ro.y > CUMULUS_BASE) {
    float leave = rayToLevel(ro, rd, CUMULUS_BASE);
    return vec2(0.0, leave < 0.0 ? rayUpTo(ro, rd, top) : leave);
  }
  return vec2(rayUpTo(ro, rd, CUMULUS_BASE), rayUpTo(ro, rd, top));
}

// Cumulus vus le long du rayon jusqu'à la distance tmax : couleur, brume comprise, et opacité. steps : nombre de pas au
// plus ; step : leur longueur (m) dans les nuages proches ; c : climat, cherché sous les nuages si c.x < 0
vec4 cumulus(vec3 ro, vec3 rd, float tmax, float shaded, float spread, int steps, float step, vec3 c) {
  vec2 span = cumulusSpan(ro, rd);
  span.y = min(min(span.y, span.x + CUMULUS_REACH), tmax);
  if (span.y <= span.x || span.x > CLOUD_HORIZON) return vec4(0.0);
  vec2 start = ro.xz + rd.xz * span.x;
  bool local = c.x >= 0.0;
  // Abondance à l'entrée, et ce qu'elle gagne jusqu'à la sortie quand la traversée est longue
  vec2 cover = vec2(cumulusCover(start, local ? c : climate(start)), 0.0);
  float crossing = span.y - span.x, far = smoothstep(8000.0, 12000.0, crossing);
  if (far > 0.0 && !local) {
    vec2 end = ro.xz + rd.xz * span.y;
    cover.y = far * (cumulusCover(end, climate(end)) - cover.x);
  }
  if (max(cover.x, cover.x + cover.y) < CUMULUS_NONE) return vec4(0.0);
  // Pas courts dans les nuages et près d'eux : dehors, la forme négative dit à quelle distance est le plus proche. La
  // longueur parcourue dedans, interpolée entre deux points, donne l'opacité : ni tranches, ni bord découpé
  float least = min(crossing / float(steps), step + CUMULUS_STEP[1] * span.x);
  // Une longue traversée est couverte jusqu'au bout par des pas qui s'allongent
  float lengthening = 1.3 * log2(max(crossing / (float(steps) * least), 1.0)) / float(steps);
  float footprint = max(span.x * spread, 1.0);
  // Ce qui est plus petit qu'un pas serait vu ou manqué selon la hauteur du rayon : des tranches
  vec2 blur = vec2(max(footprint, 0.7 * least), 0.3 * lengthening);
  float gap = 0.0, y = 0.0, last = 0.0, t = span.x, clear = 1.0, tMean = 0.0;
  // Forme au point précédent, et sa dérivée le long du rayon
  vec2 shapeBefore = vec2(0.0);
  for (int i = 0; i < steps; i++) {
    vec3 p = rayPoint(ro, rd, t);
    vec3 n = cumulusShape(p.xz, p.y - CUMULUS_BASE, cover.x + cover.y * (t - span.x) / crossing, blur.x + blur.y * (t - span.x), 6);
    vec2 d = vec2(n.x, dot(n.yz, rd.xz));
    float g = cumulusGap(p.y, d.x);
    if (i > 0) {
      // Les dérivées donnent la forme à mi-chemin : un petit nuage entre deux points n'est pas manqué
      float middle = 0.5 * (shapeBefore.x + d.x) + 0.125 * last * (shapeBefore.y - d.y);
      float gMiddle = cumulusGap(0.5 * (y + p.y), middle);
      float entry = insideShare(gap, gMiddle), leave = insideShare(gMiddle, g);
      // Le bord des bases, très mince, est diffus : vu en rasant, il ferait des lames
      float dense = smoothstep(0.0, 0.12, 0.5 * middle + 0.25 * (d.x + shapeBefore.x) + 0.03);
      // Fondu tout près de la caméra. Avant cela, un nuage qui approche se ronge par son bord mince : seulement translucide,
      // il ferait des bulles. Le rayon continue au-delà, vers les nuages que celui-ci cachait
      float tMiddle = t - 0.5 * last, eaten = 0.8 * (1.0 - smoothstep(300.0, 3800.0, tMiddle));
      dense *= smoothstep(300.0, 2000.0, tMiddle) * mix(1.0, smoothstep(eaten - 0.15, eaten, middle), min(5.0 * eaten, 1.0));
      float through = exp(-0.5 * (entry + leave) * dense * last / CUMULUS_SOFTNESS);
      // Le bord d'entrée, plutôt que le milieu du pas
      float start = gap <= 0.0 ? 0.0 : gMiddle <= 0.0 ? 0.5 - 0.5 * entry : 1.0 - 0.5 * leave;
      tMean += clear * (1.0 - through) * (t - last + start * last);
      clear *= through;
      if (clear < 0.03) break;
    }
    gap = g;
    y = p.y;
    shapeBefore = d;
    last = max(least + lengthening * (t - span.x), max(-700.0 * d.x, 0.5 * min(g, y - CUMULUS_BASE)));
    if (t >= span.y) break;
    last = min(last, span.y - t);
    t += last;
  }
  float alpha = (1.0 - clear) / 0.97;
  if (alpha <= 0.004) return vec4(0.0);
  float tHit = tMean / (1.0 - clear);
  float coverHit = cover.x + cover.y * (tHit - span.x) / crossing;
  // Au bout d'une longue traversée, le détail bien plus fin que les pas ne serait qu'un grain, qui scintillerait
  footprint = max(max(footprint, tHit * spread), 0.5 * blur.y * (tHit - span.x));
  vec3 p = rayPoint(ro, rd, tHit);
  vec3 shape = cumulusShape(p.xz, p.y - CUMULUS_BASE, coverHit, footprint, 6);
  float h = cumulusHeight(shape.x);
  vec2 slope = shape.yz * 0.5 * CUMULUS_THICKNESS / sqrt(max(shape.x, CUMULUS_EDGE));
  y = clamp(p.y - CUMULUS_BASE, 0.0, max(h, 1.0));
  // Le détail laissé de côté par les pas effiloche le bord
  alpha = min(alpha, 1.0);
  // Un reflet étalé par les vagues n'a pas de contour net
  if (steps <= 8) alpha *= smoothstep(0.0, 8.0 * spread, shape.x);
  else alpha = clamp(alpha + 9.0 * alpha * (1.0 - alpha) * (shape.x - cumulusShape(p.xz, p.y - CUMULUS_BASE, coverHit, blur.x + blur.y * (tHit - span.x), 6).x), 0.0, 1.0);
  // Fondu contre une montagne
  alpha *= smoothstep(0.0, 1200.0, tmax - tHit);

  // Ombre du nuage sur lui-même : épaisseur traversée vers le soleil
  float depth = 0.0;
  for (int i = 1; i <= 2; i++) {
    float s = 350.0 * float(i * i);
    depth += max(cumulusHeight(cumulusShape(p.xz + uSunDir.xz * s, y + uSunDir.y * s, coverHit, 200.0, 3).x) - y - uSunDir.y * s, 0.0);
  }
  // Le ventre n'est éclairé qu'à travers le nuage, les flancs le sont de face
  float side = smoothstep(0.0, 0.3, y / CUMULUS_THICKNESS);
  float facing = 0.5 + 0.5 * dot(normalize(vec3(-slope.x, 1.0, -slope.y)), uSunDir);
  float through = exp(-(h - y) / 350.0);
  float direct = mix(0.6 * through + 0.06, facing, side) * mix(0.25, 1.0, exp(-depth / 400.0));
  float mu = max(dot(rd, uSunDir), 0.0);
  direct += 1.5 * pow(mu, 12.0) * exp(-h / 200.0);
  vec3 sun = sunCol * SUN_IRRADIANCE;
  vec3 col = 0.6 * sun * direct + skyFlat * mix(0.45, 0.9, max(side, through));
  return vec4(applyFog(col, ro, p, shaded), alpha);
}

// Densité (0 à 1) des altocumulus : des bancs de petits éléments serrés, alignés par endroits
float altocumulus(vec2 x, float footprint) {
  float bank = cloudNoise(x, 34000.0, 1, vec2(7.9, 2.4), 1.0).x + 0.35 * cloudNoise(x, 9000.0, 2, vec2(1.7, 5.4), 1.0).x;
  bank = smoothstep(0.95 - 1.6 * uClouds, 1.45 - 1.6 * uClouds, bank);
  if (bank <= 0.0) return 0.0;
  float d = 0.0, amplitude = 0.6, wavelength = 1300.0;
  for (int i = 0; i < 4; i++) {
    float fade = smoothstep(1.0, 2.5, wavelength / footprint);
    if (fade <= 0.0) break;
    d += fade * amplitude * cloudNoise(x, wavelength, (i + 1) % 3, vec2(2.7, 8.1) * float(i + 1), i == 0 ? 2.0 : 1.0).x;
    amplitude *= 0.6;
    wavelength *= 0.42;
  }
  return bank * smoothstep(-0.25, 0.6, d + 0.6 * bank - 0.3);
}

// Densité (0 à 1) des cirrus : filaments étirés par le vent d'altitude, dont un bruit plus large courbe les mèches
float cirrus(vec2 x, float footprint) {
  vec3 bend = cloudNoise(x, 26000.0, 0, vec2(6.1, 3.8), 1.0);
  float bank = smoothstep(0.55 - 1.2 * uClouds, 1.5 - 1.2 * uClouds, bend.x + 0.5 * cloudNoise(x, 60000.0, 2, vec2(8.3, 0.6), 1.0).x);
  if (bank <= 0.0) return 0.0;
  vec2 q = x + 2200.0 * vec2(bend.x, cloudNoise(x, 11000.0, 1, vec2(0.4, 6.6), 1.0).x);
  float d = 0.0, amplitude = 0.55, wavelength = 14000.0;
  for (int i = 0; i < 4; i++) {
    // Tous les filaments suivent le même axe : même octave d'origine
    float stretch = 5.0 + float(i);
    float fade = smoothstep(1.0, 2.5, wavelength / stretch / footprint);
    if (fade <= 0.0) break;
    d += fade * amplitude * cloudNoise(q, wavelength, 1, vec2(5.2, 3.7) * float(i + 1), stretch).x;
    amplitude *= 0.62;
    wavelength *= 0.43;
  }
  return bank * smoothstep(-0.35, 0.9, d + 0.4 * bank);
}

// Voile sans épaisseur à l'altitude donnée, posé sur la couleur col du ciel
vec3 cloudVeil(vec3 col, vec3 ro, vec3 rd, float shaded, float spread, float altitude, bool high) {
  float weight = 1.0 - smoothstep(altitude - 2500.0, altitude - 800.0, ro.y);
  float t = rayUpTo(ro, rd, altitude);
  if (weight <= 0.0 || t > CLOUD_HORIZON) return col;
  vec3 p = rayPoint(ro, rd, t);
  float slant = max(rayDir(rd, t).y, 0.02);
  float footprint = t * spread / sqrt(slant);
  float d = high ? cirrus(p.xz, footprint) : altocumulus(p.xz, footprint);
  if (d <= 0.0) return col;
  float mu = max(dot(rd, uSunDir), 0.0);
  float direct = 0.42 + 0.9 * pow(mu, 10.0) * (1.0 - 0.6 * d);
  // Face au soleil, les bancs épais s'assombrissent au cœur
  if (!high) direct *= 1.0 - 0.45 * d;
  vec3 sun = sunColor(uSunDir, high ? 0.6 : 0.8, OZONE_GROUND) * SUN_IRRADIANCE;
  float alpha = weight * (high ? 0.55 * d : 0.85 * d);
  return mix(col, applyFog(sun * direct + 0.6 * skyFlat, ro, p, shaded), alpha);
}

// Voiles de haute altitude, devant le ciel de couleur col
vec3 addVeils(vec3 col, vec3 ro, vec3 rd, float shaded, float spread) {
  if (rd.y <= -0.05) return col;
  col = cloudVeil(col, ro, rd, shaded, spread, CIRRUS_ALTITUDE, true);
  return cloudVeil(col, ro, rd, shaded, spread, ALTOCUMULUS_ALTITUDE, false);
}

// Cumulus vus de la caméra jusqu'à la distance tmax (SKY_DISTANCE : le ciel) : couleur et opacité
vec4 cumulusAhead(vec3 ro, vec3 rd, float tmax, float shaded) {
  if (uClouds <= 0.0) return vec4(0.0);
  return cumulus(ro, rd, tmax, shaded, 1.5 * pixelAngle, uPreview > 0.5 ? 26 : 54, CUMULUS_STEP[0], vec3(-1.0));
}

// Tous les nuages, devant le ciel de couleur col vu de la caméra
vec3 addClouds(vec3 col, vec3 ro, vec3 rd, float shaded) {
  if (uClouds <= 0.0) return col;
  col = addVeils(col, ro, rd, shaded, 1.5 * pixelAngle);
  vec4 near = cumulusAhead(ro, rd, SKY_DISTANCE, shaded);
  return mix(col, near.rgb, near.a);
}

// Reflet des nuages sur le ciel de couleur col, vu du point p de l'eau, en peu de pas. roughness : étalement (radians) dû
// aux vagues invisibles ; c : climat au point p, supposé le même sous les nuages reflétés
vec3 reflectClouds(vec3 col, vec3 p, vec3 rd, float roughness, vec3 c) {
  if (uClouds <= 0.0) return col;
  float spread = max(1.5 * pixelAngle, roughness);
  col = addVeils(col, p, rd, 0.0, spread);
  vec4 near = cumulus(p, rd, SKY_DISTANCE, 0.0, spread, 5, 3.0 * CUMULUS_STEP[0], c);
  return mix(col, near.rgb, near.a);
}

// Part du soleil direct qui traverse les cumulus jusqu'au point p, de climat c : l'ombre est celle du nuage placé dans la
// direction du soleil, adoucie
float cloudShade(vec3 p, vec3 c) {
  float rise = CUMULUS_BASE - p.y;
  if (uClouds <= 0.0 || rise <= 0.0) return 1.0;
  vec2 x = p.xz + uSunDir.xz * rise / max(uSunDir.y, 0.05);
  float cover = cumulusCover(x, c);
  if (cover < CUMULUS_NONE) return 1.0;
  float d = cumulusShape(x, 0.0, cover, 1.0, 3).x;
  // Plus légère soleil bas : la plaine entière s'éteindrait
  float strength = mix(CLOUD_SHADOW[0], CLOUD_SHADOW[1], smoothstep(0.1, 0.5, uSunDir.y));
  return 1.0 - strength * smoothstep(-0.05, 0.25, d) * smoothstep(0.0, 500.0, rise);
}
