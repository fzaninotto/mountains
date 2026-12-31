// ---------- Passe cone ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock, height, raymarch et camera.
// Distance jusqu'à laquelle aucun rayon du bloc ne touche le relief : la passe march en part au lieu de la caméra.

out highp uint outDistance;

// Rayon du cône qui contient les centres des pixels du bloc (px)
const float CONE_RADIUS = 0.5 * float(BLOCK_SIZE - 1) * 1.4142136;
// Distance au relief perdue au plus en s'écartant d'un mètre de l'axe du cône, le sol y montant de LAND_MAX_SLOPE
const float CONE_SLOPE = 1.0 + LAND_MAX_SLOPE;
// Le cône s'arrête dès qu'un pas serait plus court que tant de fois son rayon. Une crête plus raide que LAND_MAX_SLOPE peut
// être franchie d'un pas ; march() sait revenir en arrière, encore faut-il qu'elle aborde le relief d'assez loin. Arrêté au
// plus près (0,1), le cône rongeait des crêtes sur une dizaine de pixels, pour un rendu à peine plus rapide
const float CONE_STOP = 4.0;
// Départ du cône et plus petit pas (m)
const float CONE_NEAR = 0.1;
const float CONE_MIN_STEP = 0.01;
// Rarement atteint : la distance déjà parcourue reste valable, march() fait le reste
const int CONE_STEPS = 100;
// Distance écrite quand aucun rayon du bloc ne peut toucher le relief, au-delà de TMAX
const float FREE = 1e9;

// Même marche que march(), sans sur-relaxation ni affinage. spread : rayon du cône, relatif à la distance. S'arrête à tmax,
// distance de l'eau sur l'axe ; un pixel voisin qui la trouve plus loin finit le trajet dans march()
float marchCone(vec3 ro, vec3 rd, float spread, float tmax) {
  float t = CONE_NEAR;
  // Au-dessus du relief, saut jusqu'à son altitude maximale, où le bord bas du cône arrive en premier
  if (ro.y > uMaxH) {
    if (rd.y - spread >= 0.0) return FREE;
    t = max(t, (ro.y - uMaxH) / (spread - rd.y));
  }
  float tPrev = t;
  float curve = 2.0 * CURVE * dot(rd.xz, rd.xz);
  Fields fields = fieldsAt(rayPoint(ro, rd, t).xz);
  for (int i = 0; i < CONE_STEPS; i++) {
    // Ce dernier pas n'a pas été vérifié : au-delà de tmax, march() conclurait à de l'eau sans chercher le relief
    if (t > tmax) return tPrev;
    vec3 p = rayPoint(ro, rd, t);
    float radius = spread * t;
    if (p.y - radius > uMaxH && rd.y - spread + curve * t >= 0.0) return FREE;
    if (distance(p.xz, fields.x) > fieldsReach(t)) fields = fieldsAt(p.xz);
    vec3 cover;
    float dy = surfaceDistance(p, t, fields, cover) - CONE_SLOPE * radius;
    // Trop près du relief : le point d'avant, plus sûr si ce pas est entré dans une falaise, que la hauteur au-dessus du sol
    // n'annonce pas
    float r = dy * uStep / STEP_REF * marchStride(vec3(rd.x, rd.y + curve * t, rd.z), cover);
    if (r < max(CONE_STOP * radius, CONE_MIN_STEP)) return tPrev;
    tPrev = t;
    t += r;
  }
  return tPrev;
}

void main() {
  setPixelAngles();
  ivec2 block = ivec2(gl_FragCoord.xy) + ivec2(0, uBandStart / BLOCK_SIZE);
  vec3 ro = cameraPosition(), rd = cameraRay((vec2(block) + 0.5) * float(BLOCK_SIZE));
  float tWater = waterDistance(ro, rd);
  outDistance = floatBitsToUint(marchCone(ro, rd, CONE_RADIUS * pixelAngle, tWater > 0.0 ? tWater : TMAX));
}
