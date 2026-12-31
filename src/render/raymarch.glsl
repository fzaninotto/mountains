// ---------- Courbure terrestre ----------
// Le monde reste plat en coordonnées : à la distance horizontale d de l'origine d'un rayon, le sol s'abaisse de
// d²/(2 EARTH_RADIUS) sous le plan tangent, ce qui revient à relever d'autant le rayon au-dessus du relief. Un rayon
// secondaire (ombre, reflet) part d'un point dont l'altitude est déjà la vraie : la courbure se compte depuis lui
const float CURVE = 0.5 / EARTH_RADIUS;

// Point du rayon à la distance t, dans le repère du relief (y : altitude au-dessus de la sphère)
vec3 rayPoint(vec3 ro, vec3 rd, float t) {
  return ro + rd * t + vec3(0.0, CURVE * t * t * dot(rd.xz, rd.xz), 0.0);
}

// Direction du rayon à la distance t dans ce repère : il s'éloigne de la sphère de plus en plus vite
vec3 rayDir(vec3 rd, float t) {
  return normalize(rd + vec3(0.0, 2.0 * CURVE * t * dot(rd.xz, rd.xz), 0.0));
}

// Première distance où le rayon parti au-dessus de l'altitude y redescend jusqu'à elle (sphère : second degré),
// -1 s'il passe au-dessus ou part dessous
float rayToLevel(vec3 ro, vec3 rd, float y) {
  float h = ro.y - y;
  float disc = rd.y * rd.y - 4.0 * CURVE * dot(rd.xz, rd.xz) * h;
  if (h <= 0.0 || rd.y >= 0.0 || disc < 0.0) return -1.0;
  // Plus petite racine sous une forme qui reste précise quand la courbure est négligeable
  return 2.0 * h / (sqrt(disc) - rd.y);
}

// Distance du point tangent si le rayon frôle l'altitude y, sans l'atteindre, à moins d'un pixel au-dessus : il touche
// alors l'horizon. -1 sinon
float rayGrazesLevel(vec3 ro, vec3 rd, float y) {
  if (rd.y >= 0.0 || ro.y <= y) return -1.0;
  float a = CURVE * dot(rd.xz, rd.xz);
  float tangent = -rd.y / (2.0 * a);
  return ro.y - y - rd.y * rd.y / (4.0 * a) < tangent * lodPixelAngle ? tangent : -1.0;
}

// ---------- Raymarching ----------

// Sur-relaxation des pas de march() : on avance de OMEGA fois la distance sûre, avec repli si on a trop avancé.
// Au-delà, les pas à refaire coûtent plus que l'avance gagnée. Hors des plaines, seuls les rayons réfléchis en profitent : un
// rayon de la caméra part déjà près du relief (cone.frag.glsl), où un pas allongé enjamberait un sommet étroit
const float OMEGA = 1.4;

// Pas relatif à l'écart vertical : là où les pentes sont bornées par maxSlope, un rayon de direction dir (vers le haut :
// dir.y > 0) ne peut toucher le sol avant 1 / (maxSlope * |dir.xz| - dir.y) fois cet écart. Les rares pentes plus fortes
// peuvent être entamées d'un pas : march() revient alors en arrière en affinant l'impact. longest borne le pas des
// rayons qui montent aussi vite que le sol
float slopeStride(vec3 dir, float maxSlope, float longest) {
  return 1.0 / max(maxSlope * length(dir.xz) - dir.y, 1.0 / longest);
}

// Pente et pas maximaux au-dessus d'un erg, bien plus doux que le reste du relief
const float DUNE_MAX_SLOPE = 0.65;
const float DUNE_STRIDE_MAX = 2.2;
float duneStride(vec3 dir) {
  return slopeStride(dir, DUNE_MAX_SLOPE, DUNE_STRIDE_MAX);
}

// De même ailleurs, hors des parois. Avec une pente de 1,2, des arêtes enneigées seraient traversées
const float LAND_MAX_SLOPE = 1.3;
const float LAND_STRIDE_MAX = 1.0;
// Sur une paroi, surfaceDistance() donne déjà une vraie distance, valable dans toutes les directions
const float WALL_STRIDE = 0.85;

// En plaine et en mer, pas prudent : des rayons presque horizontaux y longent des côtes lointaines très plates, dont
// le tracé changerait avec le pas
const float LOWLAND_STRIDE = 0.4;

// Pas relatif à la distance renvoyée par surfaceDistance(), avec cover, ses parts d'erg, de paroi et de plaine
float marchStride(vec3 dir, vec3 cover) {
  float land = mix(slopeStride(dir, LAND_MAX_SLOPE, LAND_STRIDE_MAX), LOWLAND_STRIDE, cover.z);
  return mix(mix(land, WALL_STRIDE, cover.y), duneStride(dir), cover.x);
}
// Valeur de uStep pour laquelle ces pas sont donnés
const float STEP_REF = 0.4;
// Pas minimal d'un rayon réfléchi, relatif à la distance parcourue
const float REFLECTION_STRIDE = 0.04;
// Affinage de l'impact : nombre maximal d'évaluations, et écart accepté, relatif à la précision visée. Au pied d'une
// paroi, un pas trop long finit loin sous la surface : un affinage inachevé y dessinerait des bandes
const int IMPACT_STEPS = 12;
const float IMPACT_TOLERANCE = 0.1;
// Dans un erg, le sable est lisse : deux évaluations suffisent
const int DUNE_IMPACT_STEPS = 2;

// Distance horizontale (m) au-delà de laquelle le développement des champs de biomes est refait, à la distance t de la
// caméra : l'erreur sur l'altitude croît comme son carré. Bornée, car elle déplacerait les rivages lointains, vus en rasant
float fieldsReach(float t) {
  return min(20.0 + 0.03 * t, 150.0);
}

// Distance le long du rayon jusqu'au terrain, ou -1 s'il n'est pas touché avant tmax. Le rayon suit la courbure :
// elle ne fait que l'éloigner du relief, les pas calculés sans elle restent sûrs.
// tOffset : distance déjà parcourue depuis la caméra (rayons réfléchis), qui fixe le niveau de détail.
// Un rayon réfléchi (tOffset > 0) part de l'eau : le fond marin, quoique plus proche que la précision d'impact, n'est pas
// touché ; la rive l'est dès qu'elle émerge.
// lodScale grossit ce niveau de détail et maxSteps borne le nombre de pas (reflets moins coûteux)
float march(vec3 ro, vec3 rd, float tmin, float tmax, float tOffset, float lodScale, int maxSteps) {
  float t = tmin;
  // Pente verticale du rayon au-dessus de la sphère : rd.y + curve * t
  float curve = 2.0 * CURVE * dot(rd.xz, rd.xz);
  // Au-dessus du relief, on saute directement à son altitude maximale
  if (ro.y > uMaxH) {
    float top = rayToLevel(ro, rd, uMaxH);
    if (top < 0.0) return -1.0;
    t = max(t, top);
  }
  float tPrev = t;
  // Rayon sûr et précision au pas précédent, facteur de sur-relaxation, et si le dernier pas l'a utilisé
  float rPrev = 0.0;
  float epsPrev = 0.0;
  float dyPrev = 0.0;
  float omega = OMEGA;
  bool relaxed = false;
  // Tout près de la caméra, un même développement pour tous les pixels : leur départ varie d'un bloc du cône à l'autre
  Fields fields = fieldsAt(t < 20.0 ? ro.xz : rayPoint(ro, rd, t).xz);
  for (int i = 0; i < 1500; i++) {
    if (i >= maxSteps) break;
    // Le dernier pas peut enjamber tmax (la surface de l'eau) : on teste encore le terrain exactement à tmax
    if (t > tmax) {
      if (tPrev >= tmax) return -1.0;
      t = tmax;
    }
    vec3 p = rayPoint(ro, rd, t);
    // Au-dessus du relief et remontant par rapport à la sphère : il ne redescendra plus
    if (p.y > uMaxH && rd.y + curve * t >= 0.0) return -1.0;
    // Précision visée : un demi-pixel de référence à cette distance. Elle ne doit pas suivre la résolution de calcul,
    // sinon les silhouettes et les rivages changeraient à chaque ajustement de la résolution de l'aperçu
    float tl = (t + tOffset) * lodScale;
    float eps = tl * lodPixelAngle * 0.5;
    if (distance(p.xz, fields.x) > fieldsReach(tl)) fields = fieldsAt(p.xz);
    vec3 cover;
    float dy = surfaceDistance(p, tl, fields, cover);
    float r = dy * uStep / STEP_REF * marchStride(vec3(rd.x, rd.y + curve * t, rd.z), cover);
    // Les intervalles sûrs autour de tPrev et de t ne se recouvrent plus (ou dy < 0) : le pas sur-relaxé
    // a pu traverser le relief, on refait un pas normal depuis tPrev
    if (relaxed && r + rPrev < t - tPrev) {
      t = tPrev + max(rPrev, epsPrev);
      omega = 1.0;
      relaxed = false;
      continue;
    }
    if (dy < eps && (tOffset == 0.0 || p.y - dy >= uWater)) {
      // Le pas précédent était déjà au ras du fond marin : rien à affiner
      if (tOffset > 0.0 && dyPrev < epsPrev) return t;
      // Affine l'impact entre le pas précédent et celui-ci par fausse position, jusqu'à une dernière interpolation sans
      // évaluation. Rendre far laisserait l'impact sous les pentes raides, qui se feraient alors de l'ombre en mouchetis
      float near = tPrev, far = t, above = dyPrev - epsPrev, below = dy - eps;
      int side = 0;
      bool sand = cover.x > 0.99;
      int refinements = sand ? DUNE_IMPACT_STEPS : IMPACT_STEPS;
      for (int j = 0; j < refinements; j++) {
        float mid = mix(near, far, clamp(above / max(above - below, 1e-6), 0.05, 0.95));
        float d = surfaceDistance(rayPoint(ro, rd, mid), tl, fields) - eps;
        if (!sand && abs(d) < IMPACT_TOLERANCE * eps) return mid;
        // Un même côté deux fois de suite : son poids est divisé par deux, sans quoi l'autre borne ne bougerait plus
        if (d < 0.0) {
          far = mid;
          below = d;
          if (side < 0) above *= 0.5;
          side = -1;
        } else {
          near = mid;
          above = d;
          if (side > 0) below *= 0.5;
          side = 1;
        }
      }
      return mix(near, far, clamp(above / max(above - below, 1e-6), 0.0, 1.0));
    }
    // Un rayon de la caméra avance d'au moins un demi-pixel calculé : au ras du relief, un aperçu grossier ferait sinon des
    // centaines de pas plus fins que ses pixels.
    // Un reflet rasant avance d'au moins une part de sa distance : au ras de l'eau, il épuiserait ses pas avant la rive
    float least = tOffset > 0.0 ? max(eps, REFLECTION_STRIDE * t) : max(eps, 0.5 * tl * pixelAngle);
    float pace = tOffset > 0.0 ? omega : mix(1.0, omega, cover.z);
    float stepLen = max(r * pace, least);
    relaxed = r * pace > least && pace > 1.0;
    tPrev = t;
    rPrev = r;
    epsPrev = eps;
    dyPrev = dy;
    t += stepLen;
  }
  // Budget de pas épuisé (rayon rasant) : on considère le terrain touché, la brume masque l'imprécision
  return t < tmax ? t : -1.0;
}

// Ombre douce vers la direction rd (1 : éclairé, 0 : à l'ombre), d'après la distance minimale au relief.
// maxSteps = 0 : pas d'ombre portée. fields : champs de biomes en ro.
// Le niveau de détail croît SHADOW_LOD fois plus vite le long du rayon d'ombre : au départ le détail
// est celui du pixel (pas d'acné), plus loin les octaves fines et le creusement s'effacent d'eux-mêmes
const int SHADOW_STEPS = 56;
const float SHADOW_LOD = 4.0;
// Hors des plaines, les pas s'allongent d'autant à quelques centaines de mètres du départ. Leur nombre maximal ne baisse pas :
// un rayon qui l'épuise avant de trouver l'obstacle laisserait une tache de soleil en pleine ombre
const float SHADOW_PACE = 1.4;
float softShadow(vec3 ro, vec3 rd, float tOffset, int maxSteps, Fields fields) {
  if (maxSteps == 0) return 1.0;
  float res = 1.0;
  float t = max(0.5, tOffset * pixelAngle * 2.0);
  for (int i = 0; i < SHADOW_STEPS; i++) {
    if (i >= maxSteps) break;
    vec3 p = rayPoint(ro, rd, t);
    if (p.y > uMaxH || t > 30000.0) break;
    if (distance(p.xz, fields.x) > fieldsReach(tOffset + t)) fields = fieldsAt(p.xz);
    vec3 cover;
    float h = surfaceDistance(p, tOffset + SHADOW_LOD * t, fields, cover);
    res = min(res, 22.0 * h / t);
    if (res < 0.001) break;
    float pace = mix(SHADOW_PACE, 1.0, cover.z);
    t += clamp(h * mix(0.8 * mix(1.0, pace, smoothstep(30.0, 300.0, t)), duneStride(rd), cover.x), 0.3 + t * 0.03, 400.0 + t * 0.1);
  }
  return smoothstep(0.0, 1.0, clamp(res, 0.0, 1.0));
}

// Normale par différences finies sur un tétraèdre, à l'échelle d'un pixel. fields : champs de biomes en p ;
// meanDistance : moyenne des quatre distances à la surface
vec3 calcNormal(vec3 p, float t, Fields fields, out float meanDistance) {
  const vec2 k = vec2(1.0, -1.0);
  float e = max(t * pixelAngle, 0.001);
  // Un seul appel, en boucle : quatre copies de surfaceDistance() ralentiraient tout le shader
  vec3 normal = vec3(0.0);
  meanDistance = 0.0;
  for (int i = 0; i < 4; i++) {
    vec3 corner = i == 0 ? k.xyy : i == 1 ? k.yyx : i == 2 ? k.yxy : k.xxx;
    float d = surfaceDistance(p + corner * e, t, fields);
    meanDistance += 0.25 * d;
    normal += corner * d;
  }
  return normalize(normal);
}
