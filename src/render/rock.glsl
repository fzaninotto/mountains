// ---------- Roche en 3D ----------
// Un champ de hauteur ne peut que s'étirer sur les parois verticales : leur détail fin et la couleur de la roche
// viennent d'un bruit 3D, dont chaque octave a sa propre orientation (voir src/terrain/origins.ts).

// Épaisseur moyenne des strates de roche (m), et combinaison des axes y et z de la première octave de la roche qui la donne
const float STRATA_THICKNESS = 14.0;
const vec2 STRATA_AXES = vec2(8.0, 2.0);
// Poids de chaque octave dans la teinte de la roche
const float ROCK_STAIN_WEIGHTS[ROCK_OCTAVES] = float[ROCK_OCTAVES](0.32, 0.22, 0.17, 0.13, 0.1, 0.06);
// Le creusement n'utilise que les octaves de 18 m et moins : les plus grandes perceraient les arêtes fines
const int ROCK_CARVE_FIRST = 2;
// Profondeur du creusement relative à la longueur d'onde, et profondeur maximale cumulée
const float ROCK_CARVE = 0.18;
const float ROCK_CARVE_MAX = ROCK_CARVE * (18.0 + 7.0 + 2.6 + 1.0);
// Le creusement est pentu : sur les parois, la distance est réduite d'autant pour que les rayons ne la traversent pas
const float ROCK_CARVE_LIPSCHITZ = 1.0;
// Inclinaison des facettes (en profondeurs de creusement par longueur d'onde)
const float FACET_TILT = 0.8;
// Hauteur des marches le long d'un prisme (en profondeurs de creusement)
const float STEP_HEIGHT = 0.5;
// Demi-largeur d'une cassure, écart maximal d'une diaclase à sa position régulière (en longueurs d'onde), et obliquité
// maximale des diaclases
const float JOINT_WIDTH = 0.12;
const float JOINT_JITTER = 0.35;
const float JOINT_SKEW = 0.6;
// Étirement vertical des blocs de chaque octave : piliers entre diaclases, puis dalles et vires, puis éclats
const float BLOCK_SQUASH[ROCK_OCTAVES] = float[ROCK_OCTAVES](1.0, 1.0, 0.5, 1.5, 0.7, 1.2);

// Position de p (x, z relatifs à la caméra, y absolu) dans l'espace de l'octave i
vec3 rockSpace(vec3 p, int i) {
  return uRockFrac[i] + uRockRot[i] * p / ROCK_WAVELENGTHS[i];
}

// Les octaves plus fines que quelques pixels sont effacées
float rockFade(int i, float footprint) {
  return smoothstep(2.0 * footprint, 4.0 * footprint, ROCK_WAVELENGTHS[i]);
}

// Octet n du hachage, dans [-1, 1]
vec4 randomByte(uvec4 h, int n) {
  return vec4((h >> uint(8 * n)) & 255u) * (1.0 / 127.5) - 1.0;
}

// Part de ce qui suit une diaclase, de 0 à 1 à travers la cassure
vec2 joint(vec2 x) {
  return clamp(0.5 + x / (2.0 * JOINT_WIDTH), 0.0, 1.0);
}

// Roche fracturée, dans [0, 1] : une première famille de diaclases, plans parallèles irrégulièrement espacés, débite des
// tranches ; chaque tranche est débitée en prismes par une deuxième famille, d'obliquité propre. Les cassures butent
// ainsi les unes sur les autres au lieu de se croiser en grille. Le long de son axe, chaque prisme est taillé en
// marches. Seuls comptent les deux prismes voisins dans chacune des deux tranches voisines : six hachages, sans branche
float rockBlocks(vec3 x, uvec3 cell) {
  float a = floor(x.x + 0.5);
  uint slab = uint(int(a)) + cell.x;
  uvec4 s = hashBits4(uvec4(slab - 1u, slab, 0u, 0u), uvec4(0x9e3779b1u));
  vec2 dx = x.x - a + vec2(0.5, -0.5);
  vec2 y = x.y + randomByte(s, 0).xy + JOINT_SKEW * randomByte(s, 1).xy * dx;
  vec2 b = floor(y + 0.5);
  uvec2 row = uvec2(ivec2(b)) + cell.y;
  uvec4 h = hashBits4(uvec4(row - 1u, row), s.xyxy);
  // Position dans chaque prisme depuis son axe. Ils sont rangés ainsi : tranches en xz et yw, rangées en xy et zw
  vec4 px = dx.xyxy, py = vec4(y - b + 0.5, y - b - 0.5);
  // Marches le long du prisme : une période de quatre tiers à quatre longueurs d'onde (quatre cellules en comptent un nombre entier),
  // et inégales
  float axis = float(cell.z & 3u) + x.z;
  vec4 rate = 0.25 * vec4(h % 3u + 1u);
  vec4 along = fract((axis + JOINT_SKEW * (randomByte(s, 2).xyxy * px + randomByte(h, 1) * py)) * rate
    + 0.7 * abs(fract(0.25 * axis + randomByte(h, 1)) - 0.5) + randomByte(h, 0));
  vec4 fall = 2.0 * JOINT_WIDTH * rate;
  vec4 steps = min(along / (1.0 - fall), (1.0 - along) / fall);
  // Le plan de chaque prisme. Beaucoup affleurent (0) : ils se fondent dans la paroi intacte
  vec4 face = clamp(0.3 + 0.65 * randomByte(h, 3) + FACET_TILT * (randomByte(h, 1) * px + randomByte(h, 2) * py)
    + STEP_HEIGHT * (steps - 0.5), 0.0, 1.0);
  vec2 across = joint(y - b - JOINT_JITTER * randomByte(h, 2).zw);
  vec2 rows = mix(face.xy, face.zw, across);
  return mix(rows.x, rows.y, joint(vec2(x.x - a - JOINT_JITTER * randomByte(s, 3).y)).x);
}

// Position dans la pile des strates : plans parallèles inclinés d'environ 15°, espacés de STRATA_THICKNESS en moyenne.
// Combinaison entière des axes de la première octave de la roche : elle reste attachée au sol loin de l'origine. Renvoie la
// position dans la strate (dans [0, 1[) et son numéro ; shift, en strates, la déforme
float strataPhase(vec3 p, float shift, out uint bed) {
  float x = dot(STRATA_AXES, rockSpace(p, 0).yz) + shift;
  float fl = floor(x);
  bed = uint(int(fl)) + uvec2(STRATA_AXES).x * uRockCell[0].y + uvec2(STRATA_AXES).y * uRockCell[0].z;
  return x - fl;
}

// Profondeur (positive, m) dont la paroi est creusée : la surface ne fait que reculer, jamais avancer. e : distance de p
// à la paroi intacte. Loin de la surface, les octaves fines, qui n'y changeraient presque rien, sont omises : la
// profondeur est alors minorée, et la distance reste sûre
float rockCarve(vec3 p, float footprint, float e) {
  float carve = 0.0;
  float block = 0.0;
  float remaining = ROCK_CARVE_MAX;
  for (int i = ROCK_CARVE_FIRST; i < ROCK_OCTAVES; i++) {
    float fade = rockFade(i, footprint);
    if (fade <= 0.0 || e + carve > 2.0 * remaining) break;
    // D'un bloc au suivant, le découpage plus fin se décale
    block = fade * rockBlocks(rockSpace(vec3(p.x, p.y * BLOCK_SQUASH[i], p.z), i) + 0.8 * block, uRockCell[i]);
    float depth = ROCK_CARVE * ROCK_WAVELENGTHS[i];
    carve += depth * block;
    remaining -= depth;
  }
  return carve;
}

// Teinte de la roche, environ dans [-1, 1] : fBm de bruit de gradient sur six échelles (120 m à 1 m)
float rockStain(vec3 p, float footprint) {
  float r = 0.0;
  for (int i = 0; i < ROCK_OCTAVES; i++) {
    float fade = rockFade(i, footprint);
    if (fade <= 0.0) break;
    r += fade * ROCK_STAIN_WEIGHTS[i] * gradientNoise3(rockSpace(p, i) + 0.5, uRockCell[i]);
  }
  return r * 1.6;
}
