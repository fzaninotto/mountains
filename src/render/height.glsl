// ---------- Relief ----------
// terrainHeight() donne l'altitude du sol, que les sondes relisent pour le CPU (probe.frag.glsl) ;
// surfaceDistance() y ajoute le détail 3D des parois.

float steepness(float slope) {
  return smoothstep(STEEP_SLOPE[0], STEEP_SLOPE[1], slope);
}

// La neige comble les petits reliefs sur les zones peu pentues au-dessus de la limite des neiges
float snowSmoothing(float h, float slope) {
  return SNOW_FLATTENING * smoothstep(uSnow - 100.0, uSnow + 150.0, h) * (1.0 - smoothstep(0.35, 0.7, slope));
}

// Altitude du sol (m) en x, avec `octaves` octaves (fractionnaire : la dernière est fondue).
// Renvoie aussi la pente (m/m), la pente des grandes formes seules (wallSlope), qui varie lentement, et devant une
// falaise, sa distance horizontale (approchée), l'altitude de son sommet et la pente de sa face (cliffFront).
// Si le sol sans dunes est plus bas que aboveDunes, elles ne sont pas évaluées : l'altitude renvoyée est leur borne
// haute (surfaceDistance).
// fBm à dérivées : la pente accumulée atténue les octaves suivantes, ce qui imite l'érosion.
float terrainHeight(vec2 x, float octaves, float aboveDunes, out vec2 slope, out float wallSlope, out vec3 cliffFront,
  out float duneCover) {
  vec3 c = climate(x);
  float level = c.x;
  float sand = duneWeight(level, c.y);
  duneCover = 0.0;
  // Le sable enfouit le relief plus fin que les dunes : ses octaves s'effacent, et leur calcul est épargné
  float minWavelength = uScale * exp2(-octaves);
  float erg = sand * ergWeight(c.y);
  octaves = mix(octaves, min(octaves, SAND_OCTAVES), erg);
  vec3 biome = biomeAt(level);
  float base = biome.x, height = biome.y * (1.0 - 0.5 * sand), gain = biome.z;

  vec2 q = x / uScale;
  // dq/dx, pour connaître la vraie pente en m/m
  mat2 jacobian = mat2(1.0 / uScale);
  float a = 0.0, b = 1.0, wavelength = uScale;
  vec2 d = vec2(0.0);
  vec2 grad = vec2(0.0);
  // Altitude des grandes formes seules, figée en même temps que wallSlope
  float coarseHeight;
  wallSlope = -1.0;

  // Grandes octaves (plus larges que les seuils des parois, des crêtes vives et de la neige, voir l'échelle minimale
  // du panneau). En haute montagne, elles mêlent un bruit de gradient au value noise, dont les sommets de grille
  // font des dômes, et toutes sauf la première (le massif) deviennent des arêtes là où le massif est haut : crêtes
  // continues reliant les sommets par des cols, autour de cirques ; en bas, versants et vallées gardent le fBm ordinaire
  float alpine = smoothstep(ALPINE_LEVEL[0], ALPINE_LEVEL[1], level);
  float crestBase = 0.0, previousCrest = 1.0, crestSlope = 0.0;
  for (int i = 0; i < ALPINE_OCTAVES; i++) {
    float w = clamp(octaves - float(i), 0.0, 1.0);
    if (w <= 0.0) break;
    vec3 n = alpine > 0.0 ? hybridNoised(uOctFrac[i] + q, uOctCell[i], ALPINE_GRADIENT * alpine)
      : noised(uOctFrac[i] + q, uOctCell[i]);
    float steep = steepness(height * length(grad));
    if (i == 1) crestBase = alpine * smoothstep(CREST_BASE[0], CREST_BASE[1], base + height * a);
    float v = n.x;
    vec2 dv = n.yz;
    if (i > 0 && crestBase > 0.0) {
      // Arête 1 - 2|n|, à crête arrondie. Les arêtes plus fines naissent près de celles de l'octave précédente :
      // contreforts et arêtes secondaires, combes et cirques lisses entre elles
      float soft = sqrt(n.x * n.x + CREST_SOFTNESS);
      float s = 1.0 + sqrt(CREST_SOFTNESS) - soft;
      float crest = CREST_AMPLITUDE
        * (i == 1 ? 1.0 : mix(CREST_VALLEY, 1.0, smoothstep(CREST_WEIGHT[0], CREST_WEIGHT[1], previousCrest)));
      vec2 fold = -2.0 * crest * (n.x / soft) * n.yz;
      v = mix(n.x, crest * (2.0 * s - 1.0), crestBase);
      dv = mix(n.yz, fold, crestBase);
      previousCrest = s;
      // Pour l'érosion, seule compte la raideur de l'arête, et non le sens de sa pente : il s'inverse sur la crête, où
      // la pente accumulée sauterait, et les octaves suivantes y feraient une marche, vue comme un mur. Raideur prise
      // hors de l'arrondi, qui l'annulerait sur la crête même et y dresserait le détail en aiguilles
      d += (1.0 - crestBase) * n.yz;
      crestSlope += CREST_EROSION * crestBase * 4.0 * crest * crest * dot(n.yz, n.yz);
    } else {
      d += dv;
    }
    float amplitude = w * b * mix(1.0 / (1.0 + dot(d, d) + crestSlope), ROCK_ROUGHNESS, steep);
    a += amplitude * v;
    grad += amplitude * (transpose(jacobian) * dv);
    b *= gain;
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }

  for (int i = ALPINE_OCTAVES; i < MAX_OCTAVES; i++) {
    float w = clamp(octaves - float(i), 0.0, 1.0);
    if (w <= 0.0) break;
    vec3 n = noised(uOctFrac[i] + q, uOctCell[i]);
    // Pour les octaves fines, la pente qui décide « roche ou versant érodé » est figée sur celle des grandes formes :
    // sinon le détail rend la pente plus raide, qui appelle plus de détail, et le terrain bascule en liserés nets
    if (wallSlope < 0.0 && wavelength < WALL_DETAIL_WAVELENGTH) {
      wallSlope = height * length(grad);
      coarseHeight = base + height * a;
    }
    float rockSlope = wavelength < WALL_DETAIL_WAVELENGTH ? wallSlope : height * length(grad);
    float steep = steepness(rockSlope);

    // Sur les pentes raides, les petites octaves deviennent des crêtes vives : arêtes et ravines de roche cassée
    float ridged = wavelength < RIDGE_WAVELENGTH ? steep : 0.0;
    float v = mix(n.x, 1.0 - 2.0 * abs(n.x), ridged);
    // Signe adouci : avec sign(n.x), la pente accumulée (donc l'érosion des octaves suivantes) sauterait le long de
    // chaque arête, et le relief y ferait une marche, vue comme un fil ou un arc net
    vec2 dv = mix(n.yz, -2.0 * (n.x / sqrt(n.x * n.x + RIDGE_SIGN_SOFTNESS)) * n.yz, ridged);
    d += dv;

    // L'atténuation par les dérivées accumulées imite l'érosion (vallées, versants doux) ;
    // sur les pentes raides, la roche reste à nu : les petites octaves gardent leur détail, et un peu plus
    float erosion = 1.0 / (1.0 + dot(d, d) + crestSlope);
    float amplitude = w * b * mix(erosion, ROCK_ROUGHNESS, steep);
    // Sur les parois, le détail fin vient du bruit 3D (surfaceDistance) : un champ de hauteur s'y étirerait
    if (wavelength < WALL_DETAIL_WAVELENGTH) amplitude *= 1.0 - smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], rockSlope);
    if (wavelength < SNOW_SMOOTH_WAVELENGTH) amplitude *= 1.0 - snowSmoothing(base + height * a, height * length(grad));

    a += amplitude * v;
    grad += amplitude * (transpose(jacobian) * dv);
    b *= gain;
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }

  slope = height * grad;
  float h = base + height * a;
  if (wallSlope < 0.0) {
    wallSlope = length(slope);
    coarseHeight = h;
  }
  // La face d'une falaise est une paroi : sa vraie pente compte pour la distance, et elle est creusée en 3D.
  // Le gradient des grandes formes prend la direction de la pente complète, à peine différente près des côtes
  vec2 coarseGrad = slope * (wallSlope / max(length(slope), 1e-6));
  vec3 cliff = cliffLift(x, vec3(coarseHeight, coarseGrad), c.z, cliffFront);
  h += cliff.x;
  slope += cliff.yz;
  wallSlope = max(wallSlope, length(cliff.yz));
  if (erg <= 0.0) return h;
  // Les dunes fondent contre le relief (pente des grandes formes, falaises comprises) ; elles peuvent surmonter une
  // falaise, dont le sommet est relevé d'autant pour la distance
  float contact = 1.0 - smoothstep(DUNE_CONTACT_SLOPE[0], DUNE_CONTACT_SLOPE[1], wallSlope);
  duneCover = erg * contact;
  // Leur pente n'est pas ajoutée à slope : elle ne sert que sur les parois, où il n'y a pas de dunes
  cliffFront.y += DUNE_MAX_HEIGHT;
  if (h < aboveDunes) return h + DUNE_MAX_HEIGHT;
  return h + duneSand(x, minWavelength, erg, contact);
}

float terrain(vec2 x, float octaves, out float wallSlope) {
  vec2 slope;
  vec3 cliffFront;
  float duneCover;
  return terrainHeight(x, octaves, -1e9, slope, wallSlope, cliffFront, duneCover);
}

float terrain(vec2 x, float octaves) {
  float wallSlope;
  return terrain(x, octaves, wallSlope);
}

// Niveau de détail : nombre d'octaves dont la longueur d'onde dépasse deux pixels à la distance t
float lod(float t) {
  float footprint = max(t, 0.01) * lodPixelAngle * uDetail;
  return clamp(log2(uScale / (2.0 * footprint)), 1.0, float(MAX_OCTAVES));
}

// Distance (approchée, minorée) entre p et la surface, vue depuis la distance t.
// Hors des parois, c'est l'écart vertical au champ de hauteur. Sur les parois, cet écart est ramené à une vraie
// distance et la paroi est creusée par le bruit 3D de la roche. duneCover vaut 1 dans un erg, 0 ailleurs
float surfaceDistance(vec3 p, float t, out float duneCover) {
  vec2 slope;
  float wallSlope;
  vec3 cliffFront;
  // Loin au-dessus des dunes, la distance à leur borne haute suffit. La marge croît avec la distance, pour rester
  // hors de la pénombre de softShadow()
  float aboveDunes = p.y - DUNE_MAX_HEIGHT - max(0.5 * DUNE_MAX_HEIGHT, 0.05 * t);
  float dy = p.y - terrainHeight(p.xz, lod(t), aboveDunes, slope, wallSlope, cliffFront, duneCover);
  // Devant une falaise, le champ de hauteur ignore la paroi qui se dresse un peu plus loin : la distance est bornée
  // par l'écart à son pied et au-dessus de son sommet, sans descendre sous l'écart vertical rapporté à sa pente.
  // Ni sous un pixel : seul le vrai relief déclenche l'impact
  float front = max(max(cliffFront.x, p.y - cliffFront.y), dy / (1.0 + cliffFront.z));
  dy = min(dy, max(front, t * lodPixelAngle));
  float wall = smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], wallSlope);
  if (wall <= 0.0) return dy;
  float e = mix(dy, dy / sqrt(1.0 + dot(slope, slope)), wall);
  if (e >= ROCK_CARVE_MAX) return e;
  // Empreinte doublée : les parois sont souvent vues de biais, où un pixel couvre bien plus de roche
  return (e + wall * rockCarve(p, 2.0 * t * lodPixelAngle * uDetail)) / (1.0 + ROCK_CARVE_LIPSCHITZ * wall);
}

float surfaceDistance(vec3 p, float t) {
  float duneCover;
  return surfaceDistance(p, t, duneCover);
}
