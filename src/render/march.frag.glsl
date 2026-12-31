// ---------- Passe march ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock, height, raymarch et camera.
// Distance du relief vu par chaque pixel, -1 si le rayon trouve d'abord l'eau ou le ciel.

out highp uint outDistance;

void main() {
  setPixelAngles();
  ivec2 pixel = ivec2(gl_FragCoord.xy) + ivec2(0, uBandStart);
  vec3 ro = cameraPosition(), rd = cameraRay(vec2(pixel) + 0.5);
  float start = previousDistance(pixel / BLOCK_SIZE - ivec2(0, uBandStart / BLOCK_SIZE));

  // Le terrain n'est cherché que jusqu'à la surface de l'eau : au-delà de l'horizon marin, le rayon passe
  float tWater = waterDistance(ro, rd);
  // Juste au-dessus de l'horizon, le rayon longe longtemps la mer avant d'atteindre les terres lointaines : il lui
  // faut plus de pas qu'ailleurs
  float t = march(ro, rd, start, tWater > 0.0 ? tWater : TMAX, 0.0, 1.0, 1500);
  // Un fond marin peu profond peut être « touché » juste avant la surface, à la précision d'impact près (des dizaines
  // de mètres au loin) : c'est de l'eau. Un rayon qui épuise ses pas au-dessus de la mer, au-delà de l'horizon, voit
  // le ciel. Bien au-dessus de l'eau, la question ne se pose pas
  if (t > 0.0 && rayPoint(ro, rd, t).y < uWater + 100.0 + 0.01 * t && terrain(ro.xz + rd.xz * t, lod(t)) < uWater) t = -1.0;
  outDistance = floatBitsToUint(t);
}
