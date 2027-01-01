// ---------- Biomes, falaises et dunes ----------
// fBm d'un champ de biomes (0 : continent, 1 : aridité, 2 : chaînes de montagnes, 3 : îles), environ dans [-1, 1], et
// son gradient (par mètre)
vec3 fieldNoise(vec2 x, int field) {
  vec2 q = x / (uBiomeScale * FIELD_RATIO[field]);
  mat2 jacobian = mat2(1.0 / (uBiomeScale * FIELD_RATIO[field]));
  vec3 a = vec3(0.0);
  float b = 1.0, norm = 0.0;
  for (int i = 0; i < FIELD_OCTAVES; i++) {
    int k = field * FIELD_OCTAVES + i;
    vec3 n = noised(uFieldFrac[k] + q, uFieldCell[k]);
    a += b * vec3(n.x, transpose(jacobian) * n.yz);
    norm += b;
    b *= 0.5;
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
  }
  return a / norm;
}

// Champs de biomes (continent, aridité, chaînes, îles) au point x, et leurs dérivées selon x et z. Ils ne varient qu'à
// l'échelle du kilomètre, mais coûtent autant que toutes les octaves du relief : un développement au premier ordre les
// donne autour de x (fieldsNear), pour les évaluations voisines d'un même rayon ou d'une même normale
struct Fields {
  vec2 x;
  vec4 value;
  vec4 dx;
  vec4 dz;
};

Fields fieldsAt(vec2 x) {
  vec3 continent = fieldNoise(x, 0);
  vec3 dryness = fieldNoise(x, 1);
  // Les deux premiers champs ondulent les chaînes de montagnes
  float warp = RANGE_WARP * uBiomeScale * FIELD_RATIO[2];
  vec3 range = fieldNoise(x + warp * vec2(continent.x, dryness.x), 2);
  range.yz += warp * (range.y * continent.yz + range.z * dryness.yz);
  vec3 islands = fieldNoise(x, 3);
  return Fields(x, vec4(continent.x, dryness.x, range.x, islands.x), vec4(continent.y, dryness.y, range.y, islands.y),
    vec4(continent.z, dryness.z, range.z, islands.z));
}

vec4 fieldsNear(Fields fields, vec2 x) {
  vec2 d = x - fields.x;
  return fields.value + d.x * fields.dx + d.y * fields.dz;
}

// (niveau de relief, poids du désert, poids des falaises), d'après les champs de biomes.
// Niveau de relief : 0 = mer, puis plage, plaine, collines, moyenne et haute montagne jusqu'à 1.
// Le continent sépare la mer des terres ; les montagnes suivent les crêtes d'un troisième champ, ondulé
// par les deux premiers, ce qui dessine des chaînes. Un quatrième champ, plus fin, fait émerger des îles
// au large et décide où les côtes sont des falaises. Tout est continu : aucune frontière entre biomes
vec3 climate(vec4 fields) {
  float continent = fields.x, dryness = fields.y, range = fields.z, islands = fields.w;
  float coast = smoothstep(-0.15, 0.05, continent);
  float inland = smoothstep(0.0, 0.25, continent);
  float mountain = smoothstep(0.62, 1.0, 1.0 - abs(range) + uMountainBias) * inland;
  float island = smoothstep(0.15, 0.6, islands) * smoothstep(-0.6, -0.2, continent) * (1.0 - coast);
  float level = 0.3 * coast + 0.7 * mountain + 0.6 * island;
  float cliff = smoothstep(-0.05, 0.3, islands) * (1.0 - smoothstep(0.3, 0.42, level));
  return vec3(level, smoothstep(0.05, 0.35, dryness + uDesertBias), cliff);
}

vec3 climate(vec2 x) {
  return climate(fieldsAt(x).value);
}

// Biome (altitude de base, amplitude, gain) interpolé en continu le long du niveau de relief
vec3 biomeAt(float level) {
  vec3 biome = uBiomes[0];
  for (int i = 0; i < BIOME_COUNT - 1; i++) {
    biome = mix(biome, uBiomes[i + 1], smoothstep(BIOME_STOPS[i], BIOME_STOPS[i + 1], level));
  }
  return biome;
}

// 1 en plaine et sur la plage, 0 dès les collines
float lowland(float level) {
  return 1.0 - smoothstep(0.3, 0.45, level);
}

// 1 sur les côtes marines (plages, écume), 0 au bord des lacs et des rivières des terres
float seaCoast(float level) {
  return 1.0 - smoothstep(0.22, 0.3, level);
}

// Les dunes n'existent que dans les zones arides basses : ni en mer, ni en relief
float duneWeight(float level, float desert) {
  return desert * smoothstep(0.12, 0.2, level) * lowland(level);
}

// Part d'erg : 1 en plein désert, 0 dans tout autre biome. Le sable et les dunes n'apparaissent qu'avec elle : les plaines
// semi-arides, encore herbeuses, n'en ont pas
float ergWeight(float desert) {
  return smoothstep(ERG_ARIDITY[0], ERG_ARIDITY[1], desert);
}

// Position de x dans l'espace de l'octave `octave` du relief, sans sa cellule entière uOctCell[octave], et dq/dx
vec2 octaveSpace(vec2 x, int octave, out mat2 jacobian) {
  vec2 q = x / uScale;
  jacobian = mat2(1.0 / uScale);
  for (int i = 0; i < octave; i++) {
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
  }
  return uOctFrac[octave] + q;
}

// Value noise de l'octave `octave` du relief, décalé de `offset` pour ne pas reproduire ses formes,
// et son gradient (par mètre)
vec3 octaveNoise(vec2 x, int octave, vec2 offset) {
  mat2 jacobian;
  vec3 n = noised(octaveSpace(x, octave, jacobian) + offset, uOctCell[octave]);
  return vec3(n.x, transpose(jacobian) * n.yz);
}

// smoothstep(a, b, n.x) et son gradient, pour n = (valeur, gradient)
vec3 smoothstepGrad(float a, float b, vec3 n) {
  float u = clamp((n.x - a) / (b - a), 0.0, 1.0);
  return vec3(u * u * (3.0 - 2.0 * u), 6.0 * u * (1.0 - u) / (b - a) * n.yz);
}

// Gradient maximal (multiplié par uScale) du bruit qui fait reculer le pied de falaise : celui du value noise ne
// dépasse guère 4 dans son propre espace
const float CLIFF_NOTCH_GRADIENT = 4.0 * (0.6 * float(1 << CLIFF_JITTER_OCTAVE) + 0.4 * float(1 << CLIFF_JITTER_OCTAVE_FINE));
// En dessous du pied le plus bas d'au moins ceci (m), la distance à la falaise est estimée sans évaluer ses bruits
const float CLIFF_FRONT_MARGIN = 3.0;

// Falaises : tout ce qui émerge près de la mer est relevé d'un bloc ; la marche se forme là où les grandes formes du
// relief (coarse : altitude et gradient, sans les octaves de moins de WALL_DETAIL_WAVELENGTH) traversent l'altitude
// du pied de falaise. Son dénivelé suit leur pente, pour que la face ait toujours la même largeur horizontale,
// CLIFF_WIDTH : une paroi, même sur un littoral en pente douce. Le petit détail, lui, ne fait que s'y ajouter : s'il
// décidait de la marche, ses quelques centimètres la feraient basculer en aiguilles.
// La hauteur varie le long de la côte et s'annule par endroits (criques basses), et le pied recule plus ou moins loin
// de l'eau, ce qui découpe criques et caps au lieu de suivre fidèlement le trait de côte.
// Renvoie le relèvement et son gradient. Au large de la paroi, front donne pour la distance au relief
// (surfaceDistance) la distance horizontale approchée à son pied, l'altitude de son sommet et sa plus forte pente ;
// ailleurs, front.x est infini, et front.y aussi, sauf sur la paroi même
vec3 cliffLift(vec2 x, vec3 coarse, float cliff, out vec3 front) {
  float h = coarse.x;
  front = vec3(1e9, 1e9, 0.0);
  if (cliff <= 0.0) return vec3(0.0);
  float lowestFoot = uWater + 0.5;
  // Les distances horizontales deviennent des dénivelés du terrain d'origine en les multipliant par sa pente
  float slope = max(length(coarse.yz), CLIFF_MIN_SLOPE);
  float rise = CLIFF_WIDTH * slope;
  // Nettement sous le pied le plus bas, pas de relèvement ; pour la distance, la falaise la plus haute possible
  if (h <= lowestFoot - CLIFF_FRONT_MARGIN) {
    float highest = cliff * 1.2 * CLIFF_HEIGHT;
    float closing = length(coarse.yz) + 0.5 * CLIFF_SETBACK * slope * CLIFF_NOTCH_GRADIENT / uScale;
    front = vec3((lowestFoot - h) / closing, lowestFoot + (CLIFF_SETBACK + CLIFF_WIDTH) * slope + highest,
      1.5 * highest / rise * closing);
    return vec3(0.0);
  }
  vec3 tall = smoothstepGrad(-0.5, 0.5, octaveNoise(x, CLIFF_HEIGHT_OCTAVE, vec2(3.7, -1.3)));
  vec3 cove = smoothstepGrad(-0.6, 0.2, octaveNoise(x, CLIFF_COVE_OCTAVE, vec2(-2.3, 5.9)));
  float height = CLIFF_HEIGHT * (0.2 + tall.x) * cove.x;
  vec2 heightGrad = CLIFF_HEIGHT * (tall.yz * cove.x + (0.2 + tall.x) * cove.yz);
  // Au-dessus de la plus haute marche possible, le relèvement est complet
  if (h >= lowestFoot + (CLIFF_SETBACK + CLIFF_WIDTH) * slope) return cliff * vec3(height, heightGrad);
  vec3 notches = 0.6 * octaveNoise(x, CLIFF_JITTER_OCTAVE, vec2(-6.1, 2.9))
    + 0.4 * octaveNoise(x, CLIFF_JITTER_OCTAVE_FINE, vec2(1.7, 8.3));
  float foot = lowestFoot + CLIFF_SETBACK * slope * (0.5 + 0.5 * notches.x);
  // Gradient de h - foot : la marche avance perpendiculairement à lui, d'autant plus vite qu'il est grand
  vec2 closing = coarse.yz - 0.5 * CLIFF_SETBACK * slope * notches.yz;
  float faceSlope = 1.5 * height / rise * length(closing) + length(heightGrad);
  front.y = foot + rise + cliff * height;
  if (h <= foot) front = vec3((foot - h) / max(length(closing), CLIFF_MIN_SLOPE), foot + rise + cliff * height, cliff * faceSlope);
  // Sous le pied (donc sous le plus bas), s = 0 : pas de relèvement, comme côté CPU
  float s = clamp((h - foot) / rise, 0.0, 1.0);
  float ramp = s * s * (3.0 - 2.0 * s);
  return cliff * vec3(height * ramp, height * 6.0 * s * (1.0 - s) / rise * closing + ramp * heightGrad);
}

// Hauteur (m) du relèvement complet de cliffLift() en x, quasi nulle dans les criques basses
float cliffHeight(vec2 x, float cliff) {
  float tall = smoothstep(-0.5, 0.5, octaveNoise(x, CLIFF_HEIGHT_OCTAVE, vec2(3.7, -1.3)).x);
  float cove = smoothstep(-0.6, 0.2, octaveNoise(x, CLIFF_COVE_OCTAVE, vec2(-2.3, 5.9)).x);
  return cliff * CLIFF_HEIGHT * (0.2 + tall) * cove;
}

// Maximum adouci sur une largeur k
float softMax(float a, float b, float k) {
  float weight = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(b, a, weight) + k * weight * (1.0 - weight);
}

// Gradient (sans unité) de la coordonnée le long du vent, x déformé par un bruit de grande échelle : sa direction est
// celle du vent (+x en moyenne), sa longueur le resserrement des dunes. abundance, dans [-1, 1], est la valeur du même
// bruit. Les fréquences des dunes (uDuneScale) sont des multiples entiers de celle du premier champ de biomes, dont
// l'origine en double précision est ainsi réutilisée
vec2 duneWind(vec2 x, out float abundance) {
  float k = float(uDuneScale[0]);
  vec3 warp = noised(k * (uFieldFrac[0] + x / uBiomeScale) + vec2(1.3, 7.1), uDuneScale[0] * uFieldCell[0]);
  abundance = warp.x;
  return vec2(1.0, 0.0) + DUNE_WARP * k / uBiomeScale * warp.yz;
}

// Quatre nombres dans [0, 1] (à 1/255 près) tirés d'un hachage, dont les bits sont d'abord brassés : les bits bas de
// hashBits() se répètent d'une cellule à l'autre
vec4 randomBytes(uint bits) {
  bits = (bits ^ (bits >> 15u)) * 2246822519u;
  bits ^= bits >> 13u;
  return vec4((uvec4(bits) >> uvec4(0u, 8u, 16u, 24u)) & 0xffu) / 255.0;
}

// Dunes de la couche `layer` : leur épaisseur (m), et la part conservée du relief qu'elles portent, qui s'annule autour
// de leurs arêtes. Les dunes se suivent dans le sens du vent, par rangées d'une grille ; dans une rangée, une dune par
// cellule au plus. Là où le sable abonde, elle est soudée ou non à ses voisines par ses cornes, et leur arête commune est
// une courbe sinueuse ; là où il manque (scarcity, de 0 à 1), c'est une barkhane isolée, de taille et de place variables
// dans sa cellule. Une arête est à valeur unique et reste dans sa rangée : deux arêtes se rejoignent (l'une disparaît
// sous la face d'avalanche de l'autre) ou s'éteignent, mais ne se croisent jamais.
// along, side : gradients (sans unité) des coordonnées le long du vent et en travers ; shift : leurs écarts à x (m) ;
// amplitude : hauteur relative ; density (0 à 1) : part et taille des barkhanes
vec2 duneRidges(int layer, vec2 x, vec2 along, vec2 side, vec2 shift, float amplitude, float blur,
  float scarcity, float density) {
  // Cellules plus larges en travers du vent que dans son sens
  uvec2 k = uvec2(uDuneScale[2 + layer], uint(float(uDuneScale[2 + layer]) / DUNE_BREADTH[layer] + 0.5));
  float spacing = uBiomeScale / float(k.x), breadth = float(k.x) / float(k.y);
  vec2 origin = vec2(k) * uFieldFrac[0];
  vec2 cellOrigin = floor(origin);
  uvec2 cell = k * uFieldCell[0] + uvec2(ivec2(cellOrigin)) + uint(layer) * uvec2(40503u, 97u);
  vec2 q = origin - cellOrigin + (x + shift) * vec2(k) / uBiomeScale;
  float row = floor(q.x);
  float h = 0.0, carried = 1.0;
  float height = DUNE_HEIGHTS[layer] * amplitude;
  // Les dunes se détachent d'abord les unes des autres, puis prennent la forme de barkhanes
  float joined = 1.0 - smoothstep(0.1, 0.55, scarcity), alone = smoothstep(0.55, 1.0, scarcity);
  // Obliquité des deux coordonnées, que la rotation du vent cisaille
  float shear = dot(side, along) / dot(along, along);
  // Emprise d'une dune dans la rangée d'aval : le relief porté s'y efface, et sa face d'avalanche y descend au plus de
  // r + fall * (1 - r²) - 1, maximum sur le recul r de l'arête, où fall est la longueur (en rangées) de la face la plus
  // haute, obliquité comprise
  float fall = max(1.9 * height * length(along) / (DUNE_LEE_SLOPE * spacing), 0.5);
  float reach = max(fall + 0.25 / fall, 0.97 + DUNE_CLEARING[layer]) - 1.0;
  // Rangée d'amont (sa face d'avalanche), celle du point, et celle d'aval (son dos)
  for (float j = row - 1.0; j <= row + 1.0; j++) {
    // Distance au pied du dos ; hors de l'emprise de la crête, rien à calculer
    if (q.x - j + DUNE_FOOT <= 0.0 || q.x - j > 1.0 + reach) continue;
    // Chaque rangée est décalée dans les deux sens, pour que rien ne s'aligne d'une crête à l'autre
    vec4 c = randomBytes(hashBits(uvec2(cell.x + uint(int(j)), 7919u + uint(layer))));
    float y = q.y + c.x;
    float i = floor(y);
    y -= i;
    vec4 a = randomBytes(hashBits(cell + uvec2(ivec2(j, i))));
    vec4 b = randomBytes(hashBits(cell + uvec2(ivec2(j, i + 1.0))));
    // Recul de l'arête dans la rangée et sa dérivée : une courbe oblique d'un nœud au suivant, creusée entre les deux
    // d'une baie plus ou moins profonde (ou, parfois, bombée)
    float z = 1.0 - y, ease = y * y * (3.0 - 2.0 * y), bump = 16.0 * y * y * z * z;
    float rise = DUNE_MEANDER * (b.x - a.x), bay = mix(DUNE_BAY[0], DUNE_BAY[1], a.y);
    float recess = DUNE_ADVANCE - DUNE_STAGGER * c.y - DUNE_MEANDER * (1.0 - a.x) + rise * ease - bay * bump;
    float bend = 6.0 * y * z * rise - 32.0 * bay * y * z * (1.0 - 2.0 * y);
    // Hauteur de l'arête : celle de la dune au milieu de la cellule (nulle si elle est absente), et celle du col qui la
    // soude à la voisine, parfois nul, aux nœuds ; plus basse là où elle avance sous le vent
    vec2 pass = joined * vec2(a.z, b.z) * step(DUNE_GAP, vec2(a.z, b.z));
    float summit = a.w > DUNE_SHARE[layer] ? 0.0 : 1.0 - 0.6 * a.w / DUNE_SHARE[layer];
    float crest = height * mix(mix(pass.x, pass.y, ease), summit, bump) * (1.0 - recess * recess);
    float tail = DUNE_FOOT, low = DUNE_LOW[layer] * height;
    if (alone > 0.0) {
      // Barkhane : demi-largeur, relative à l'espacement des rangées. Les petites sont les plus nombreuses, et toutes
      // rapetissent avant de disparaître
      float grown = smoothstep(0.0, 0.25, density - a.w);
      float size = mix(DUNE_BARCHAN_SIZE[0], DUNE_BARCHAN_SIZE[1], a.z * a.z) * mix(0.4, 1.0, grown);
      // Elle tient dans sa cellule, même oblique
      size = min(size, 0.48 * breadth / (1.0 + abs(shear)));
      // Arc parabolique, aux cornes sous le vent ; son axe suit le vent, quelle que soit l'orientation de la grille.
      // v est l'écart à cet axe, de -1 à 1 d'une corne à l'autre
      float curve = size * mix(0.95, 1.3, fract(7.0 * a.y));
      float head = mix(0.03, 0.97 - curve, a.y);
      float margin = size * (1.0 + abs(shear)) / breadth;
      float v = (y - mix(margin, 1.0 - margin, a.x)) * breadth - shear * (q.x - j - head);
      v = clamp(v / size, -1.0, 1.0);
      float body = 1.0 - v * v;
      recess = mix(recess, head + curve * v * v, alone);
      bend = mix(bend, 2.0 * curve * breadth / size * v, alone);
      crest = mix(crest, DUNE_BARCHAN_ASPECT * 2.0 * size * spacing * grown * body * (1.0 - 0.35 * v * v), alone);
      // Dos ovale
      tail = mix(tail, min(size * (1.45 * sqrt(body + 0.01) - 0.1) - head, DUNE_FOOT), alone);
      low = mix(low, 0.01 * size * spacing, alone);
    }
    if (crest <= 0.0) continue;
    // Le relief porté est entièrement effacé avant que l'arête ne naisse : elle ne le croise jamais, même à son bout, aplati
    // pour ne pas finir en un trait
    float clearing = smoothstep(0.0, 2.5 * low, crest);
    crest = max(crest - 2.0 * low, 0.0);
    crest = DUNE_RAISE[layer] * (crest < 2.0 * low ? crest * crest / (4.0 * low) : crest - low);
    // Dos : en pente douce depuis son pied, sous la face de la crête d'amont
    float up = clamp((q.x - j + tail) / max(recess + tail, 0.02), 0.0, 1.0);
    float back = crest * up * up * (2.4 - 1.4 * up);
    // Distance (m) au-delà de l'arête : écart divisé par la longueur de son gradient, qui tient compte de son obliquité.
    // Loin sous le vent, une obliquité moyenne la remplace : ses variations d'un point à l'autre y feraient des parois
    float ahead = q.x - j - recess, lee = max(ahead, 0.0);
    float past = ahead * spacing / mix(length(along - bend / breadth * (side - alone * shear * along)), 1.2 * length(along), lee / (lee + 0.35));
    // Le relief porté s'efface des deux côtés de l'arête
    carried *= mix(1.0, smoothstep(0.1, DUNE_CLEARING[layer], abs(ahead)), clearing);
    float dune = back - DUNE_LEE_SLOPE * 0.5 * (past + sqrt(past * past + blur * blur));
    // Le raccord s'annule avec la dune, sans quoi son bord ferait une marche
    if (dune > 0.0) h = softMax(h, dune, DUNE_MERGE * min(1.0, 0.5 * dune) + 1e-3);
  }
  return vec2(h, carried);
}

// Épaisseur de sable (m) : des dunes sinueuses, les ordinaires montant sur le dos des grandes. Au bord de l'erg (sand,
// de 0 à 1), et là où le sable est rare, la nappe s'amincit et se déchire en plaques, les dunes
// s'abaissent, se détachent, puis se réduisent à des barkhanes de plus en plus rares sur le sol dur. shore, hauteur du
// sol au-dessus de l'eau (m) : les dunes s'effacent vers le rivage, et n'existent pas sous l'eau.
// Contre le relief (contact = 0), le sable n'est plus qu'une nappe. Les dunes plus fines que minWavelength se fondent
// dans leur épaisseur moyenne, et leurs arêtes s'arrondissent avant.
// La marche des rayons compte sur une pente sous DUNE_MAX_SLOPE presque partout (raymarch.glsl)
float duneSand(vec2 x, float minWavelength, float sand, float contact, float shore) {
  if (sand <= 0.0 || shore <= 0.0) return 0.0;
  float abundance;
  vec2 wind = duneWind(x, abundance);
  vec2 field = uFieldFrac[0] + x / uBiomeScale;
  float coast = smoothstep(0.0, DUNE_SHORE_HEIGHT, shore);
  // Près de l'eau, de petites dunes basses
  float rise = smoothstep(0.0, 0.6 * DUNE_SHORE_HEIGHT, shore);
  float level = (abundance - DUNE_ABUNDANCE[0]) / (DUNE_ABUNDANCE[1] - DUNE_ABUNDANCE[0]);
  if (level <= -DUNE_STREAK) return 0.0;
  // Un même bruit donne les langues de sable, les méandres des rangées et la hauteur des dunes
  uvec2 streak = uDuneScale[0] * uvec2(DUNE_STREAK_SCALE[0], DUNE_STREAK_SCALE[1]);
  vec3 meander = noised(vec2(streak) * field + vec2(3.1, 8.3), streak * uFieldCell[0]);
  level += DUNE_STREAK * meander.x;
  float supply = smoothstep(0.0, 0.8, sand) * clamp(level, 0.0, 1.0);
  if (supply <= 0.0) return 0.0;
  float bare = 1.0 - smoothstep(DUNE_SCARCITY[0], DUNE_SCARCITY[1], supply);
  supply *= mix(0.3, 1.0, coast);
  float scarcity = 1.0 - smoothstep(DUNE_SCARCITY[0], DUNE_SCARCITY[1], supply);
  float density = DUNE_BARCHAN_SHARE * smoothstep(0.0, DUNE_SCARCITY[0], supply);
  // Nappe entre les dunes : elle s'enfonce sous le sol dur quand le sable manque
  float sheet = mix(2.4, DUNE_BASE, coast) * (1.0 - smoothstep(0.1, 0.7, bare)) - 1.2 * bare;
  float mean = mix(DUNE_MEAN - DUNE_BASE, 1.5 * density, scarcity);
  float h = sheet + rise * mean;
  float smallFade = smoothstep(3.0 * minWavelength, 6.0 * minWavelength, uBiomeScale / float(uDuneScale[2])) * contact;
  float largeFade = smoothstep(minWavelength, 2.0 * minWavelength, uBiomeScale / float(uDuneScale[3])) * contact;
  if (largeFade > 0.0) {
    // Écarts à x des coordonnées le long du vent et en travers, et gradients de ces coordonnées
    vec2 shift = vec2(DUNE_WARP * abundance + DUNE_WAVE[0] * meander.x, DUNE_WAVE[1] * meander.x);
    vec2 drift = vec2(streak) / uBiomeScale * meander.yz;
    wind += DUNE_WAVE[0] * drift;
    vec2 side = vec2(0.0, 1.0) + DUNE_WAVE[1] * drift;
    float blur = 0.3 + 0.5 * minWavelength;
    // La nappe se déchire en plaques
    float torn = smoothstep(0.1, 0.4, bare) * (1.0 - smoothstep(0.7, 1.0, bare));
    sheet += 3.0 * meander.x * torn;
    float amplitude = mix(1.0, 0.45, smoothstep(0.0, 0.6, scarcity));
    vec2 large = duneRidges(1, x, wind, side, shift, amplitude, blur, scarcity, 0.6 * density);
    // Les ordinaires sont portées par les grandes : autour des grandes arêtes, il n'y a rien à calculer
    float dunes = mean;
    if (large.y > 0.0 && smallFade > 0.0) {
      // Bruit oblique et allongé en travers du vent, pour que ses cellules ne se devinent pas : lignes d'une matrice entière
      float k = float(uDuneScale[1]);
      ivec2 u = ivec2(k * vec2(0.96, 0.28)), v = ivec2(k * vec2(-0.13, 0.45));
      ivec2 c = ivec2(uFieldCell[0]);
      vec3 swell = noised(vec2(dot(vec2(u), field), dot(vec2(v), field)) + vec2(5.7, 2.9),
        uvec2(u.x * c.x + u.y * c.y, v.x * c.x + v.y * c.y));
      drift = DUNE_WOBBLE / uBiomeScale * (swell.y * vec2(u) + swell.z * vec2(v));
      wind += drift;
      side += 1.5 * drift;
      shift += DUNE_WOBBLE * vec2(1.0, 1.5) * swell.x;
      vec2 small = duneRidges(0, x, wind, side, shift, amplitude * (0.8 + 0.4 * meander.x), blur, scarcity, density);
      // Entre les dunes, des arêtes secondaires basses, qui bordent des cuvettes
      float hollow = max(1.0 - DUNE_HOLLOW * sqrt(swell.x * swell.x + 0.0004 * blur), 0.0);
      dunes = mix(dunes, small.x + DUNE_SWELL * (1.0 - smoothstep(0.0, 0.4, scarcity)) * hollow * hollow * small.y, smallFade);
      sheet += 4.0 * swell.x * torn * large.y * smallFade;
    }
    h = mix(h, sheet + rise * (large.x + dunes * large.y), largeFade);
  }
  h *= smoothstep(0.0, 6.0, shore);
  // Affleurement du sol dur, adouci
  float above = h - 1.2 * bare;
  return above > 1.2 ? above : above < -1.2 ? 0.0 : (above + 1.2) * (above + 1.2) / 4.8;
}
