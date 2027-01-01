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

// Ce dont dépendent les formes d'un versant de montagne : pente (m/m) des formes plus larges que WALL_DETAIL_WAVELENGTH,
// nuance de la plus fine d'entre elles (190 m), et altitude (m) sans les bancs de roche
struct Hill {
  vec2 incline;
  float noise;
  float height;
  // Part des bancs de roche : nulle sur les parois et les arêtes raides, où ils feraient des aiguilles
  float ledges;
};

// Part du relief des bancs de roche au niveau de détail de longueur d'onde minimale minWavelength (m) : au loin,
// l'ombrage seul le remplace (hillside)
float ledgeRelief(float minWavelength) {
  return 1.0 - smoothstep(0.3, 0.65, minWavelength / LEDGE_HEIGHT);
}

// Banc de roche dure en x (voir LEDGE_HEIGHT), là où une strate perce le versant : `phase`, position dans la strate, `ramp`,
// début et fin de sa face, `presence`, sa part (0 à 1, les autres ne valent que si elle est positive), `rate`, strates
// traversées par mètre horizontal, vers les plus hautes. Renvoie sa hauteur (m)
float hillLedge(vec2 x, float level, Hill hill, out float phase, out vec2 ramp, out float presence, out vec2 rate) {
  presence = 0.0;
  float slope = length(hill.incline);
  float rugged = smoothstep(HILL_LEVEL[0], HILL_LEVEL[1], level) * smoothstep(LEDGE_HILL_SLOPE[0], LEDGE_HILL_SLOPE[1], slope)
    * hill.ledges * (1.0 - snowSmoothing(hill.height, slope) / SNOW_FLATTENING);
  if (rugged <= 0.0) return 0.0;
  uint bed;
  vec3 p = vec3(x.x, hill.height, x.y);
  // Tranche plane du bruit de la roche : elle fait onduler les bancs et varier leur hauteur
  float uneven = noised(rockSpace(p, 2).xy, uRockCell[2].xy).x;
  phase = strataPhase(p, 1.2 * hill.noise + 0.2 * uneven, bed);
  vec4 r = randomBytes(hashBits(uvec2(bed, 31337u)));
  // Chaque banc n'affleure que par tronçons, qui se relaient d'un banc à l'autre et s'amincissent vers leurs bouts
  presence = smoothstep(0.0, 0.6, 0.8 * rugged - 1.45 + 1.4 * r.x + 0.6 * sin(6.0 * hill.noise + 6.2831853 * r.y) + 0.5 * uneven);
  if (presence <= 0.0) return 0.0;
  // La face garde la pente LEDGE_SLOPE quel que soit le versant
  vec3 up = STRATA_AXES.x * vec3(uRockRot[0][0].y, uRockRot[0][1].y, uRockRot[0][2].y)
    + STRATA_AXES.y * vec3(uRockRot[0][0].z, uRockRot[0][1].z, uRockRot[0][2].z);
  rate = (up.xz + up.y * hill.incline) / ROCK_WAVELENGTHS[0];
  float density = length(rate);
  float height = LEDGE_HEIGHT * mix(0.25, 1.0, r.z * r.z) * presence;
  float width = min(density * height / LEDGE_SLOPE, 0.4);
  height = min(height, width * LEDGE_SLOPE / max(density, 1e-4));
  ramp.x = mix(0.2, 0.5, r.w);
  ramp.y = ramp.x + max(width, 1e-3);
  return height * min(clamp((phase - ramp.x) / (ramp.y - ramp.x), 0.0, 1.0), (1.0 - phase) / (1.0 - ramp.y));
}

// Altitude du sol (m) en x, de climat c (climate), avec `octaves` octaves (fractionnaire : la dernière est fondue).
// Sans les bancs de roche, que seules ajoutent la surface vue et la sonde du sol (ledgeHeight) : recopiés dans chaque
// appel, ils ralentiraient tout le shader. Renvoie aussi la pente (m/m), la pente des grandes formes seules (wallSlope), qui varie lentement, et devant une
// falaise, sa distance horizontale (approchée), l'altitude de son sommet et la pente de sa face (cliffFront).
// Si le sol sans dunes est plus bas que aboveDunes, elles ne sont pas évaluées : l'altitude renvoyée est leur borne
// haute (surfaceDistance).
// fBm à dérivées : la pente accumulée atténue les octaves suivantes, ce qui imite l'érosion.
float terrainHeight(vec2 x, vec3 c, float octaves, float aboveDunes, out vec2 slope, out float wallSlope, out vec3 cliffFront,
  out float duneCover, out Hill hill) {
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
  // Pente du relief plus large que WALL_LOCAL_WAVELENGTH
  float localSlope = -1.0;
  // En montagne, usure des octaves fines : là où la pente accumulée s'annule, elles se dresseraient en cônes isolés
  float wear = SLOPE_WEAR * smoothstep(MOUNTAIN_WEAR_LEVEL[0], MOUNTAIN_WEAR_LEVEL[1], level);
  // Travers de la pente (×fréquence des ravines) et abondance de la roche, figés avant les ravines
  vec2 contour = vec2(0.0);
  float outcrop = 0.0, previous = 0.0, uneven = 1.0;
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
    float amplitude = w * b * mix(1.0 / (1.0 + dot(d, d) + crestSlope), ROCK_ROUGHNESS[1], steep);
    a += amplitude * v;
    grad += amplitude * (transpose(jacobian) * dv);
    b *= gain;
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }

  // Rudesse de la roche, pleine sur les flancs des massifs : ailleurs, elle planterait des pitons isolés
  float roughness = mix(ROCK_ROUGHNESS[0], ROCK_ROUGHNESS[1], smoothstep(CRAG_BASE[0], CRAG_BASE[1], height * length(grad)));
  for (int i = ALPINE_OCTAVES; i < MAX_OCTAVES; i++) {
    float w = clamp(octaves - float(i), 0.0, 1.0);
    if (w <= 0.0) break;
    // Pour les octaves fines, la pente qui décide « roche ou versant érodé » est figée sur celle des grandes formes :
    // sinon le détail rend la pente plus raide, qui appelle plus de détail, et le terrain bascule en liserés nets
    if (wallSlope < 0.0 && wavelength < WALL_DETAIL_WAVELENGTH) {
      wallSlope = height * length(grad);
      coarseHeight = base + height * a;
      hill.incline = height * grad;
      hill.noise = previous;
    }
    if (localSlope < 0.0 && wavelength < WALL_LOCAL_WAVELENGTH) localSlope = height * length(grad);
    float rockSlope = wavelength < WALL_DETAIL_WAVELENGTH ? wallSlope : height * length(grad);
    // Sur une paroi, seules comptent encore les ravines : le détail vient du bruit 3D (surfaceDistance)
    bool gully = wavelength < WALL_DETAIL_WAVELENGTH && wavelength > GULLY_MIN_WAVELENGTH;
    if (!gully && (wallSlope >= WALL_SLOPE[1] || localSlope >= WALL_LOCAL_SLOPE[1])) break;
    float steep = steepness(rockSlope);

    // Sur les pentes raides, éperons et ravines qui descendent le versant, par plaques. Un bruit fin sans
    // direction y ferait des cônes serrés, en écailles
    float ridged = gully ? steep : 0.0;
    float v = 0.0;
    vec2 dv = vec2(0.0);
    // Arêtes sans direction sur les plus larges seulement : elles découpent les crêtes
    bool crag = gully && wavelength > CRAG_MIN_WAVELENGTH;
    if (ridged < 1.0 || crag) {
      vec3 n = noised(uOctFrac[i] + q, uOctCell[i]);
      float fold = crag ? ridged * CRAG_AMPLITUDE * roughness : 0.0;
      v = (1.0 - ridged) * n.x + fold * (1.0 - 2.0 * abs(n.x));
      dv = (1.0 - ridged - 2.0 * fold * n.x / sqrt(n.x * n.x + RIDGE_SIGN_SOFTNESS)) * n.yz;
      if (!gully) previous = n.x;
      // Ravines interrompues ou approfondies le long de la pente, sans quoi elles rayeraient toute une face
      if (crag) uneven = mix(0.5, 1.2, smoothstep(-0.5, 0.2, n.x));
    }
    if (ridged > 0.0) {
      if (outcrop == 0.0) {
        // Les éperons les plus hauts sont aussi les plus larges
        float size = smoothstep(-0.2, 0.7, previous);
        contour = mix(GULLY_FREQUENCY[0], GULLY_FREQUENCY[1], size) * normalize(vec2(-grad.y, grad.x));
        outcrop = mix(GULLY_AMPLITUDE[0], GULLY_AMPLITUDE[1], size);
      }
      vec3 n = gullyNoised(uOctFrac[i] + q, uOctCell[i], (jacobian * contour) * wavelength, 1.0);
      // Arêtes vives entre des ravines arrondies, au signe adouci : avec sign(n.x), la pente accumulée (donc l'érosion
      // des octaves suivantes) sauterait le long de chaque arête, et le relief y ferait une marche
      v += ridged * uneven * outcrop * (1.0 - 2.0 * abs(n.x));
      dv += ridged * uneven * outcrop * -2.0 * (n.x / sqrt(n.x * n.x + RIDGE_SIGN_SOFTNESS)) * n.yz;
    }
    d += dv;

    // L'atténuation par les dérivées accumulées imite l'érosion (vallées, versants doux). Sur les pentes raides, la
    // roche reste à nu : les grandes octaves gardent leur amplitude, les plus fines que les ravines presque rien
    float erosion = 1.0 / (1.0 + dot(d, d) + crestSlope + (wavelength < WALL_DETAIL_WAVELENGTH ? wear : 0.0));
    float amplitude = w * b * mix(erosion, wavelength > GULLY_MIN_WAVELENGTH ? roughness : SLOPE_ROUGHNESS, steep);
    // Sur les parois, le détail fin vient du bruit 3D (surfaceDistance) : un champ de hauteur s'y étirerait
    if (wavelength < WALL_DETAIL_WAVELENGTH) amplitude *= 1.0 - (gully ? 1.0 - GULLY_WALL : 1.0) * smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], rockSlope);
    if (wavelength < WALL_LOCAL_WAVELENGTH) amplitude *= 1.0 - smoothstep(WALL_LOCAL_SLOPE[0], WALL_LOCAL_SLOPE[1], localSlope);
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
    hill.incline = slope;
    hill.noise = previous;
  }
  hill.height = h;
  hill.ledges = (1.0 - smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], wallSlope))
    * (1.0 - smoothstep(0.7 * WALL_LOCAL_SLOPE[0], 0.8 * WALL_LOCAL_SLOPE[1], localSlope));
  // La face d'une falaise est une paroi : sa vraie pente compte pour la distance, et elle est creusée en 3D.
  // Le gradient des grandes formes prend la direction de la pente complète, à peine différente près des côtes
  vec2 coarseGrad = slope * (wallSlope / max(length(slope), 1e-6));
  vec3 cliff = cliffLift(x, vec3(coarseHeight, coarseGrad), c.z, cliffFront);
  // Sur la paroi, son sommet porte aussi le petit détail
  if (cliffFront.x >= 1e9) cliffFront.y += h - coarseHeight;
  h += cliff.x;
  slope += cliff.yz;
  wallSlope = max(wallSlope, length(cliff.yz));
  // Les pointes et les arêtes raides hors des grandes parois sont creusées de même
  wallSlope = max(wallSlope, WALL_SLOPE[0] + (WALL_SLOPE[1] - WALL_SLOPE[0])
    * (localSlope - WALL_LOCAL_SLOPE[0]) / (WALL_LOCAL_SLOPE[1] - WALL_LOCAL_SLOPE[0]));
  if (erg <= 0.0) return h;
  // Les dunes fondent contre le relief (pente des grandes formes, falaises comprises) ; elles peuvent surmonter une
  // falaise, dont le sommet est relevé d'autant pour la distance
  float contact = 1.0 - smoothstep(DUNE_CONTACT_SLOPE[0], DUNE_CONTACT_SLOPE[1], wallSlope);
  duneCover = erg * contact;
  // Leur pente n'est pas ajoutée à slope : elle ne sert que sur les parois, où il n'y a pas de dunes
  cliffFront.y += DUNE_MAX_HEIGHT;
  if (h < aboveDunes) return h + DUNE_MAX_HEIGHT;
  return h + duneSand(x, minWavelength, erg, contact, h - uWater);
}

// Hauteur (m) à ajouter au sol pour les bancs de roche, tant qu'ils se voient
float ledgeHeight(vec2 x, float level, float octaves, Hill hill) {
  float relief = ledgeRelief(uScale * exp2(-octaves));
  if (relief <= 0.0 || level <= HILL_LEVEL[0]) return 0.0;
  float phase, presence;
  vec2 ramp, rate;
  return relief * hillLedge(x, level, hill, phase, ramp, presence, rate);
}

float terrain(vec2 x, vec3 c, float octaves, out float wallSlope) {
  vec2 slope;
  vec3 cliffFront;
  float duneCover;
  Hill hill;
  return terrainHeight(x, c, octaves, -1e9, slope, wallSlope, cliffFront, duneCover, hill);
}

float terrain(vec2 x, float octaves) {
  float wallSlope;
  return terrain(x, climate(x), octaves, wallSlope);
}

// De même, près du point où les champs de biomes sont connus
float terrain(vec2 x, Fields fields, float octaves) {
  float wallSlope;
  return terrain(x, climate(fieldsNear(fields, x)), octaves, wallSlope);
}

// Niveau de détail : nombre d'octaves dont la longueur d'onde dépasse deux pixels à la distance t
float lod(float t) {
  float footprint = max(t, 0.01) * lodPixelAngle * uDetail;
  return clamp(log2(uScale / (2.0 * footprint)), 1.0, float(MAX_OCTAVES));
}

// Distance (approchée, minorée) entre p et la surface, vue depuis la distance t.
// Hors des parois, c'est l'écart vertical au champ de hauteur. Sur les parois, cet écart est ramené à une vraie
// distance et la paroi est creusée par le bruit 3D de la roche. fields : champs de biomes en un point voisin.
// cover : parts d'erg, de paroi et de plaine ou de fond marin (0 à 1)
float surfaceDistance(vec3 p, float t, Fields fields, out vec3 cover) {
  vec2 slope;
  float wallSlope;
  vec3 cliffFront;
  // Loin au-dessus des dunes, la distance à leur borne haute suffit. La marge croît avec la distance, pour rester
  // hors de la pénombre de softShadow()
  float aboveDunes = p.y - DUNE_MAX_HEIGHT - max(0.15 * DUNE_MAX_HEIGHT, 0.05 * t);
  vec3 c = climate(fieldsNear(fields, p.xz));
  Hill hill;
  cover.z = lowland(c.x);
  float octaves = lod(t);
  float dy = p.y - terrainHeight(p.xz, c, octaves, aboveDunes, slope, wallSlope, cliffFront, cover.x, hill);
  // Loin au-dessus des bancs de roche, leur hauteur ne compte pas
  if (dy < max(0.5 * DUNE_MAX_HEIGHT, 0.05 * t)) dy -= ledgeHeight(p.xz, c.x, octaves, hill);
  // Devant une falaise, le champ de hauteur ignore la paroi qui se dresse un peu plus loin : la distance est bornée
  // par l'écart à son pied et au-dessus de son sommet, sans descendre sous l'écart vertical rapporté à sa pente.
  // Ni sous un pixel : seul le vrai relief déclenche l'impact
  float front = max(max(cliffFront.x, p.y - cliffFront.y), dy / (1.0 + cliffFront.z));
  dy = min(dy, max(front, t * lodPixelAngle));
  float wall = smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], wallSlope);
  cover.y = wall;
  if (wall <= 0.0) return dy;
  float e = mix(dy, dy / sqrt(1.0 + dot(slope, slope)), wall);
  // Au-dessus du sommet d'une falaise, la surface la plus proche est son bord, et non la paroi prolongée : un rayon
  // d'ombre qui le survole passerait pour l'effleurer, aux seuls points où un pas tombe dans la largeur de la paroi
  e = max(e, min(dy, p.y - cliffFront.y));
  if (e >= ROCK_CARVE_MAX) return e;
  // Empreinte doublée : les parois sont souvent vues de biais, où un pixel couvre bien plus de roche, et leurs cassures
  // sont plus fines que leurs blocs
  float pixel = t * lodPixelAngle;
  float carved = (e + wall * rockCarve(p, 2.0 * pixel * uDetail, e)) / (1.0 + ROCK_CARVE_LIPSCHITZ * wall);
  // La roche creusée n'est jamais plus proche que la paroi intacte, dont e n'est qu'une distance approchée (à quelques
  // pixels près, pour ne pas fausser la normale)
  return max(carved, 0.7 * e - 4.0 * pixel);
}

float surfaceDistance(vec3 p, float t, Fields fields) {
  vec3 cover;
  return surfaceDistance(p, t, fields, cover);
}
