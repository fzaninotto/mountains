// ---------- Matériaux et éclairage ----------

// Épaisseur moyenne des strates de roche (m), et combinaison des axes y et z de la première octave de la roche qui la donne
const float STRATA_THICKNESS = 14.0;
const vec2 STRATA_AXES = vec2(8.0, 2.0);
// Écart minimal des points qui donnent la normale du sol, relatif à l'altitude : plus de mille fois l'arrondi des float32
const float GROUND_PRECISION = 1.5e-4;

// Relief autour d'un point vu depuis la distance t : normale fine (lumière), normale des formes quelques fois plus
// grandes que le pixel (répartition des matériaux, qui ne doit pas suivre le moindre détail), et cavité, négative
// dans les creux et positive sur les bosses (occlusion, neige, végétation)
struct Surface {
  vec3 normal;
  vec3 coarse;
  float cavity;
  // Altitude au niveau de détail du pixel, et celle des seules formes de 375 m et plus
  float height;
  float broadHeight;
  // Part de paroi, creusée en 3D (0 à 1)
  float wall;
  // Part du soleil que laissent passer les pierres, dont le relief n'existe que dans l'ombrage
  float sunlit;
};

// Normale et altitude du sol sur trois points à l'échelle d'un pixel : dans un erg, hors des parois, elles remplacent les
// évaluations du cas général
void sandSurface(vec2 x, float t, Fields fields, float octaves, out vec3 normal, out float h) {
  float e = max(t * pixelAngle, 0.001);
  float a = terrain(x + vec2(e, 0.0), fields, octaves);
  float b = terrain(x + vec2(-0.5, 0.8660254) * e, fields, octaves);
  float c = terrain(x + vec2(-0.5, -0.8660254) * e, fields, octaves);
  h = (a + b + c) / 3.0;
  normal = normalize(vec3((b + c - 2.0 * a) / 3.0, e, (c - b) / 1.7320508));
}

// c : climat en p, d'après les champs de biomes fields
Surface surfaceAt(vec3 p, Fields fields, vec3 c, float t) {
  Surface s;
  float octaves = lod(t);
  // Tout près, les points qui donnent la normale seraient si voisins que l'arrondi des altitudes la ferait trembler d'une
  // colonne de pixels à l'autre : elle est prise comme depuis la distance où ils s'écartent assez
  float tn = max(t, GROUND_PRECISION * abs(p.y) / pixelAngle);
  float coarseOctaves = max(octaves - 3.0, 1.0);
  float e = max(t * lodPixelAngle * 8.0, 0.5);
  float wallSlope;
  float hc = terrain(p.xz, c, coarseOctaves, wallSlope);
  s.coarse = normalize(vec3(
    hc - terrain(p.xz + vec2(e, 0.0), fields, coarseOctaves),
    e,
    hc - terrain(p.xz + vec2(0.0, e), fields, coarseOctaves)
  ));
  // Hors des parois, sans détail 3D, l'altitude est la moyenne de celles qui donnent la normale
  bool wall = wallSlope > WALL_SLOPE[0];
  float h;
  if (!wall && ergWeight(c.y) >= 1.0) {
    sandSurface(p.xz, tn, fields, min(octaves, lod(tn)), s.normal, h);
  } else {
    float meanDistance;
    s.normal = calcNormal(p, tn, fields, meanDistance);
    h = wall ? terrain(p.xz, fields, octaves) : p.y - meanDistance;
  }
  s.cavity = clamp((h - hc) / e, -1.0, 1.0);
  s.height = h;
  s.wall = smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], wallSlope);
  s.sunlit = 1.0;
  s.broadHeight = terrain(p.xz, fields, min(octaves, 4.0));
  return s;
}

// Variation de couleur à grande échelle (375 m à 47 m) : fBm des octaves tournées du relief, décalé pour ne pas
// reproduire ses formes. En 2D : il s'étirerait sur les parois, où rockVariation() prend le relais
float colorVariation(vec2 x) {
  vec2 q = x / uScale;
  float a = 0.0, b = 1.0, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= 4) {
      a += b * noised(uOctFrac[i] + q + vec2(17.3, -9.1), uOctCell[i]).x;
      norm += b;
      b *= 0.55;
    }
    q = 2.0 * (M2 * q);
  }
  return a / norm;
}

// fBm des octaves first à last du relief, décalé, de gain `gain`. Chaque octave s'efface sous deux pixels (footprint
// en m) sans que les autres soient renforcées : au loin, le contraste du détail disparaît avec lui
float vegetationNoise(vec2 x, vec2 offset, int first, int last, float gain, float footprint) {
  vec2 q = x / uScale;
  float wavelength = uScale;
  float a = 0.0, b = 1.0, norm = 0.0;
  for (int i = 0; i <= last; i++) {
    if (i >= first) {
      float fade = smoothstep(2.0 * footprint, 4.0 * footprint, wavelength);
      if (fade > 0.0) a += fade * b * noised(uOctFrac[i] + q + offset, uOctCell[i]).x;
      norm += b;
      b *= gain;
    }
    q = 2.0 * (M2 * q);
    wavelength *= 0.5;
  }
  return a / norm;
}

// ---------- Micro-relief ----------
// Relief plus fin que le champ de hauteur, présent dans l'ombrage seulement : sa pente (m/m) incline la normale,
// sans rien changer à la marche des rayons, aux ombres portées ni aux collisions. Chaque détail s'efface sous deux à
// quatre pixels de son empreinte en profondeur, comme vegetationNoise().

// Value noise de l'octave `octave` du relief, ses coordonnées multipliées par `scale` (entiers : il reste attaché au
// sol). Avec deux facteurs différents, des traînées allongées selon l'axe de l'octave, que sa rotation oriente.
// Valeur et gradient par mètre
vec3 streakNoise(vec2 x, int octave, vec2 offset, uvec2 scale) {
  mat2 jacobian;
  vec2 k = vec2(scale);
  vec3 n = noised(k * (octaveSpace(x, octave, jacobian) + offset), uOctCell[octave] * scale);
  return vec3(n.x, transpose(jacobian) * (k * n.yz));
}

// Rides de sable : bruits de l'octave 13 du relief (73 cm), et réseau de l'octave 11 dont les rides ont pour vecteurs
// d'onde des combinaisons entières de ses axes, de norme voisine de RIPPLE_NORM (longueur d'onde ≈ 24 cm) : la phase
// reste attachée au sol malgré l'origine décalée, et deux directions voisines ne diffèrent que de 5° environ
const int RIPPLE_OCTAVE = 13;
const int RIPPLE_GRID_OCTAVE = 11;
const float RIPPLE_NORM = 12.0;
// Pas angulaire entre deux directions voisines du réseau
const float RIPPLE_STEP = 3.1415927 / 38.0;
// Hauteur des rides relative à leur longueur d'onde
const float RIPPLE_HEIGHT = 0.035;

float rippleWavelength() {
  return uScale / exp2(float(RIPPLE_GRID_OCTAVE)) / RIPPLE_NORM;
}

// Une famille de rides dont le vecteur d'onde est le plus proche de RIPPLE_NORM dans la direction angle (espace du
// réseau), orientée dans le sens du vent windQ : versant au vent en pente douce, face sous le vent raide. Renvoie
// (hauteur dans [0, 1], gradient par mètre de la hauteur en m)
vec3 rippleSet(vec2 q, mat2 jacobian, float angle, vec2 windQ, vec3 warp) {
  vec2 d = round(RIPPLE_NORM * vec2(cos(angle), sin(angle)));
  d *= sign(dot(d, windQ) + 1e-6);
  float phase = 6.2831853 * (dot(q, d) + warp.x);
  float skewed = phase + 0.5 * sin(phase);
  float h = 0.5 - 0.5 * sin(skewed);
  float dh = -0.5 * cos(skewed) * (1.0 + 0.5 * cos(phase)) * 6.2831853;
  return vec3(h, RIPPLE_HEIGHT * rippleWavelength() * dh * (transpose(jacobian) * d + warp.yz));
}

// Rides éoliennes, crêtes perpendiculaires au vent local des dunes, sinueuses, plus ou moins marquées par plaques.
// D'une direction du réseau à la suivante, les deux familles se relaient sur une bande étroite et irrégulière : la
// plus haute l'emporte (maximum adouci), si bien que leurs crêtes se raccordent en Y, comme les défauts des vraies
// rides ; mêlées par une moyenne, elles se croiseraient en damier.
// Renvoie (hauteur centrée, dans [-0,5, 0,5], pente) pondérées par fade
vec3 sandRipples(vec2 x, float fade) {
  mat2 jacobian;
  vec2 q = octaveSpace(x, RIPPLE_GRID_OCTAVE, jacobian);
  float abundance;
  vec2 windQ = jacobian * normalize(duneWind(x, abundance));
  float steps = atan(windQ.y, windQ.x) / RIPPLE_STEP + 0.6 * octaveNoise(x, RIPPLE_OCTAVE - 4, vec2(-8.1, 3.7)).x
    + 0.25 * octaveNoise(x, RIPPLE_OCTAVE - 2, vec2(6.2, -1.4)).x;
  float k = floor(steps);
  float relay = smoothstep(0.35, 0.65, steps - k);
  vec3 warp = 0.6 * octaveNoise(x, RIPPLE_OCTAVE - 2, vec2(4.1, -7.3)) + 0.25 * octaveNoise(x, RIPPLE_OCTAVE - 1, vec2(-3.3, 1.9))
    + 0.1 * octaveNoise(x, RIPPLE_OCTAVE, vec2(7.7, 2.2));
  vec3 a = rippleSet(q, jacobian, k * RIPPLE_STEP, windQ, warp);
  vec3 b = rippleSet(q, jacobian, (k + 1.0) * RIPPLE_STEP, windQ, warp);
  // Maximum adouci de a - relay et b - (1 - relay)
  float gap = a.x - b.x + 1.0 - 2.0 * relay;
  float pick = 0.5 + 0.5 * gap / sqrt(gap * gap + 0.04);
  vec3 ripple = mix(b, a, pick);
  // Rides nettes par endroits, à peine esquissées ailleurs, et crêtes plus ou moins hautes le long de leur tracé
  float strength = 0.2 + 0.8 * smoothstep(-0.6, 0.6, octaveNoise(x, RIPPLE_OCTAVE - 3, vec2(-2.9, 5.7)).x
    + 0.4 * octaveNoise(x, RIPPLE_OCTAVE - 5, vec2(3.4, 8.8)).x + 0.35 * octaveNoise(x, RIPPLE_OCTAVE - 1, vec2(-6.1, -4.4)).x);
  return vec3(ripple.x - 0.5, ripple.yz) * strength * fade;
}

// ---------- Surface des ergs ----------
// Albédo du dos des dunes, de leurs faces d'avalanche et du reg
const vec3 ERG_BACK_COLOR = vec3(0.66, 0.31, 0.13);
const vec3 ERG_LEE_COLOR = vec3(0.69, 0.335, 0.14);
const vec3 REG_COLOR = vec3(0.35, 0.22, 0.12);

// Bruit de phase (« phasor noise ») : chaque cellule de l'octave `octave` du relief porte un train d'ondes de phase, de
// direction et de longueur tirées au hasard autour de celles du vent. La phase de leur somme est continue, sauf en des
// points isolés où une crête naît ou se termine : les rides ondulent, fusionnent et bifurquent en Y, sans jamais se
// croiser. Chaque train part du centre de sa cellule : wind, direction unitaire, est libre de tourner.
// Renvoie (hauteur dans [0, 1] environ, pente pour une hauteur relative à la longueur d'onde de 1)
vec3 windRipples(vec2 x, int octave, vec2 wind, float sinuosity) {
  mat2 jacobian;
  vec2 q = octaveSpace(x, octave, jacobian);
  // L'octave est tournée : le vent dans son repère, et l'axe des crêtes
  vec2 along = normalize(jacobian * wind);
  vec2 across = vec2(-along.y, along.x);
  vec2 fl = floor(q);
  vec2 f = q - fl;
  uvec2 cell = uvec2(ivec2(fl)) + uOctCell[octave] + 40503u;
  vec2 wave = vec2(0.0), dx = vec2(0.0), dy = vec2(0.0);
  float total = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec4 r = randomBytes(hashBits(cell + uvec2(ivec2(i, j))));
      vec2 d = f - vec2(i, j) - 0.25 - 0.5 * r.xy;
      // Fenêtre de rayon 1,25 (au-delà, la cellule n'est plus visitée)
      float window = max(1.0 - 0.64 * dot(d, d), 0.0);
      if (window <= 0.0) continue;
      float turn = ERG_RIPPLE_TURN * (2.0 * r.z - 1.0);
      vec2 k = 6.2831853 * ERG_RIPPLES_PER_CELL * (0.75 + 0.5 * fract(7.0 * r.w)) * (along + turn * across);
      float phase = dot(k, d) + 6.2831853 * r.w;
      float w = window * window;
      vec2 e = vec2(cos(phase), sin(phase));
      vec2 dw = -2.56 * window * d;
      wave += w * e;
      dx += dw.x * e + w * k.x * vec2(-e.y, e.x);
      dy += dw.y * e + w * k.y * vec2(-e.y, e.x);
      total += w;
    }
  }
  float size = length(wave);
  // Gradient de la phase, multiplié par size : il reste borné aux points où la phase est indéfinie
  vec2 grad = vec2(wave.x * dx.y - wave.y * dx.x, wave.x * dy.y - wave.y * dy.x) / max(size, 1e-4);
  float height = min(1.8 * size / max(total, 1e-4), 1.0);
  grad *= height / max(size, 1e-4);
  // Petites sinuosités, plus courtes que les trains d'ondes
  vec3 bends = noised(2.0 * q + vec2(4.1, -7.3), 2u * uOctCell[octave]);
  float phase = atan(wave.y, wave.x) + sinuosity * bends.x;
  grad += height * sinuosity * 2.0 * bends.yz;
  // Profil : dos en pente douce, face sous le vent raide, crête plus étroite que le creux
  float skewed = phase + 0.55 * sin(phase);
  float h = 0.5 - 0.5 * sin(skewed);
  float slope = -0.5 * cos(skewed) * (1.0 + 0.55 * cos(phase)) * (0.5 + h);
  h = 0.5 * h * (1.0 + h);
  return vec3(height * h, slope / ERG_RIPPLES_PER_CELL * (transpose(jacobian) * grad) * (uScale / exp2(float(octave))));
}

// Coulées de sable sur une face d'avalanche : langues étroites allongées dans la pente (down, unitaire), au plus une par
// cellule de l'octave `octave` du relief, un peu plus claires ou plus sombres que la face. Renvoie (valeur dans [-1, 1]
// environ, sa pente par cellule en travers de la pente)
vec2 avalancheStreaks(vec2 x, int octave, vec2 down, out vec2 across) {
  mat2 jacobian;
  vec2 q = octaveSpace(x, octave, jacobian);
  vec2 along = normalize(jacobian * down);
  vec2 side = vec2(-along.y, along.x);
  across = transpose(jacobian) * side;
  vec2 fl = floor(q);
  vec2 f = q - fl;
  uvec2 cell = uvec2(ivec2(fl)) + uOctCell[octave] + 7919u;
  vec2 streak = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec4 r = randomBytes(hashBits(cell + uvec2(ivec2(i, j))));
      vec2 d = f - vec2(i, j) - r.xy;
      float width = mix(0.12, 0.35, r.w);
      vec2 a = vec2(dot(d, side) / width, dot(d, along));
      vec2 w = max(1.0 - a * a, 0.0);
      float value = (2.0 * r.z - 1.0) * w.y * w.x;
      streak += value * vec2(w.x, -4.0 * a.x / width);
    }
  }
  return streak;
}

// Détail du sable d'un erg : grandes rides, rides fines entre elles, et traînées de coulées dans la pente des faces
// d'avalanche (lee), sinon lisses. Chaque échelle n'est calculée que là où elle se voit ; elle s'efface selon l'empreinte
// du pixel dans la direction du vent. Renvoie (nuance de l'albédo, pente)
vec3 ergDetail(vec2 x, vec3 normal, vec2 view, float footprint, float depthFootprint, float lee) {
  vec3 detail = vec3(0.0);
  float cell = uScale / exp2(float(ERG_RIPPLE_OCTAVE));
  // 0,316 : empreinte la plus favorable, vent perpendiculaire à la vue (voir pixel)
  if (lee < 1.0 && 1.8 * mix(footprint, depthFootprint, 0.316) < 4.0 * cell / ERG_RIPPLES_PER_CELL) {
    float abundance;
    vec2 wind = normalize(duneWind(x, abundance));
    // Le vent est dévié par le relief
    float turn = 0.45 * octaveNoise(x, ERG_RIPPLE_OCTAVE - 4, vec2(-8.1, 3.7)).x;
    wind = normalize(wind + turn * vec2(-wind.y, wind.x) - 0.8 * normal.xz);
    // Empreinte dans la direction du vent, élargie par la dispersion des directions des rides
    float facing = dot(wind, view);
    float pixel = mix(footprint, depthFootprint, clamp(sqrt(facing * facing + 0.1), 0.0, 1.0));
    // Plaques de grandes rides de sable grossier, sur une partie des dos : elles restent visibles plus loin
    float coarse = 0.6 * octaveNoise(x, ERG_RIPPLE_OCTAVE - 6, vec2(3.6, 9.2)).x + 0.4 * octaveNoise(x, ERG_RIPPLE_OCTAVE - 4, vec2(-7.4, 1.8)).x;
    float coarseCell = cell * exp2(float(ERG_RIPPLE_OCTAVE - ERG_COARSE_RIPPLE_OCTAVE));
    float coarseFade = (1.0 - lee) * smoothstep(-0.15, 0.3, coarse)
      * smoothstep(1.8 * pixel, 4.0 * pixel, coarseCell / ERG_RIPPLES_PER_CELL);
    if (coarseFade > 0.0) {
      vec3 ripple = windRipples(x, ERG_COARSE_RIPPLE_OCTAVE, wind, 1.1);
      detail += coarseFade * vec3(0.25 * (ripple.x - 0.4), ERG_COARSE_RIPPLE_HEIGHT * ripple.yz);
    }
    float patches = octaveNoise(x, ERG_RIPPLE_OCTAVE - 3, vec2(-2.9, 5.7)).x;
    for (int i = 0; i < 2; i++) {
      float wavelength = cell / exp2(float(2 * i)) / ERG_RIPPLES_PER_CELL;
      float fade = (1.0 - lee) * smoothstep(2.5 * pixel, 6.0 * pixel, wavelength);
      if (fade <= 0.0) break;
      fade *= i == 0 ? 0.7 + 0.3 * smoothstep(-0.5, 0.5, patches) : 0.35 * smoothstep(0.5, -0.6, patches) + 0.15;
      vec3 ripple = windRipples(x, ERG_RIPPLE_OCTAVE + 2 * i, wind, 1.1);
      detail += fade * vec3(0.3 * (ripple.x - 0.4), ERG_RIPPLE_HEIGHT * ripple.yz);
    }
  }
  float streakCell = uScale / exp2(float(ERG_STREAK_OCTAVE));
  float streakFade = lee * smoothstep(2.0 * depthFootprint, 5.0 * depthFootprint, 0.25 * streakCell);
  if (streakFade > 0.0) {
    vec2 across;
    vec2 streak = streakFade * avalancheStreaks(x, ERG_STREAK_OCTAVE, normalize(normal.xz + 1e-5), across);
    detail += vec3(0.09 * streak.x, 0.02 * streakCell * streak.y * across);
  }
  return detail;
}

// Touffes d'herbe de 1,5 m à 40 cm : bosses arrondies sur un sol plus plat. Renvoie (hauteur relative, environ dans
// [0, 1], pente)
vec3 grassTufts(vec2 x, float depthFootprint) {
  vec3 tufts = vec3(0.0);
  for (int octave = 12; octave <= 14; octave++) {
    float wavelength = uScale / exp2(float(octave));
    float fade = smoothstep(2.0 * depthFootprint, 4.0 * depthFootprint, wavelength);
    if (fade <= 0.0) break;
    vec3 n = streakNoise(x, octave, vec2(8.3, -1.9), uvec2(1u));
    float bump = max(n.x, 0.0);
    tufts += fade * vec3(0.4 * bump * bump, 0.12 * wavelength * bump * n.yz);
  }
  return tufts;
}

// Sastrugi : crêtes de neige vives sculptées par le vent, allongées (3 m, et 70 cm plus discrètes), toutes dans la même direction.
// Renvoie la pente
vec2 sastrugi(vec2 x, float depthFootprint) {
  const int octave = 11;
  float wavelength = uScale / exp2(float(octave));
  vec2 slope = vec2(0.0);
  for (uint k = 1u; k <= 4u; k *= 4u) {
    float fade = smoothstep(2.0 * depthFootprint, 4.0 * depthFootprint, wavelength / (4.0 * float(k)));
    if (fade <= 0.0) break;
    vec3 n = streakNoise(x, octave, vec2(-5.3, 2.7) * float(k), uvec2(k, 3u * k));
    slope -= fade * 0.015 * wavelength / float(k * k) * n.x / sqrt(n.x * n.x + 0.02) * n.yz;
  }
  return slope;
}

// Pierres d'un versant : ce que l'on voit du sol en un point
struct Stones {
  // Part du pixel couverte par des pierres
  float cover;
  // Pente des facettes dans le plan du versant, par axe horizontal de ce plan
  vec2 slope;
  // Multiplicateur de l'albédo, et part du soleil que laissent passer les pierres voisines
  float tint;
  float sunlit;
};

// Ajoute à `stones`, sous les pierres déjà posées, celles de l'octave `octave` du relief : au plus une par cellule,
// n'importe où dans la cellule, présente là où `density` dépasse un seuil tiré au hasard. Beaucoup de petites, peu de
// grosses. Chacune est un polyèdre convexe, minimum de huit plans d'orientations tirées au hasard : quatre flancs raides
// et quatre facettes de dessus, dont le contour est un polygone irrégulier. Elle est mesurée dans le plan du versant de
// normale `ground`, d'où une forme sans étirement quelle que soit la pente. Son ombre sur le sol est exacte pour un sol
// plan, mais écourtée pour rester dans les cellules visitées. sun : direction du soleil dans le plan du versant
// (unitaire), et tangente de sa hauteur au-dessus de ce plan
void addStones(vec2 x, int octave, float density, vec3 ground, vec3 sun, float footprint, inout Stones stones) {
  float cell = uScale / exp2(float(octave));
  float pixel = footprint / cell;
  if (density <= 0.0 || stones.cover > 0.99 || 2.0 * STONE_RADIUS[1] < 2.0 * pixel) return;
  mat2 jacobian;
  vec2 q = octaveSpace(x, octave, jacobian) - 0.5;
  // Rotation du sol vers l'espace de l'octave
  mat2 turn = cell * jacobian;
  vec2 down = turn * ground.xz;
  vec2 light = turn * sun.xy;
  float stretch = 1.0 / (ground.y * (1.0 + ground.y));
  vec2 fl = floor(q);
  vec2 f = q - fl + 0.5;
  uvec2 base = uvec2(ivec2(fl)) + uOctCell[octave] + 7919u;
  float best = 0.0, cover = 0.0, tint = 1.0, shade = 0.0, contact = 0.0;
  vec2 slope = vec2(0.0);
  // Une pierre ne dépasse pas une demi-cellule autour de son centre : quatre cellules suffisent
  for (int k = 0; k < 4; k++) {
    ivec2 corner = ivec2(k & 1, k >> 1);
    uint bits = hashBits(base + uvec2(corner));
    vec4 r = randomBytes(bits);
    // La pierre rapetisse au bord des plaques au lieu d'y être tranchée
    float grow = smoothstep(0.0, 0.15, density - r.w);
    if (grow <= 0.0) continue;
    float radius = grow * mix(STONE_RADIUS[0], STONE_RADIUS[1], r.z * r.z);
    float fade = smoothstep(2.0 * pixel, 4.0 * pixel, 2.0 * radius);
    vec2 d = f - vec2(corner) - r.xy;
    d += stretch * dot(d, down) * down;
    if (fade <= 0.0 || dot(d, d) > 0.25) continue;
    vec4 a = randomBytes(hashBits(uvec2(bits, 40503u)));
    vec4 b = fract(a.yzwx * 7.0 + a * 3.0);
    vec4 angle = 6.2831853 * r.w * 97.0 + vec4(0.0, 1.45, 3.0, 4.6) + 0.75 * a;
    vec4 c = cos(angle), s = sin(angle);
    // Plans hauteur = top - dot(d, g) : flancs, puis facettes de dessus tournées d'un huitième de tour
    vec4 steepness = 1.0 + 1.6 * b;
    vec4 gx = c * steepness, gy = s * steepness;
    vec4 top = radius * mix(vec4(0.5), vec4(0.8), a.wzyx) * steepness;
    vec4 tilt = 0.1 + 0.6 * a * a.yzwx;
    vec4 hx = 0.707 * (c - s) * tilt, hy = 0.707 * (c + s) * tilt;
    vec4 lid = radius * (0.3 + 0.35 * b.zwxy);
    vec4 side = top - d.x * gx - d.y * gy;
    vec4 roof = lid - d.x * hx - d.y * hy;
    float sideMin = min(min(side.x, side.y), min(side.z, side.w));
    float roofMin = min(min(roof.x, roof.y), min(roof.z, roof.w));
    float h = min(sideMin, roofMin);
    if (h > best) {
      best = h;
      cover = fade * smoothstep(0.0, 1.5 * pixel, h);
      vec4 pick = sideMin < roofMin ? vec4(equal(side, vec4(sideMin))) : vec4(equal(roof, vec4(roofMin)));
      slope = sideMin < roofMin ? vec2(dot(pick, gx), dot(pick, gy)) : vec2(dot(pick, hx), dot(pick, hy));
      // Teinte propre à la pierre, ramenée à celle du sol par la poussière au pied, puis lumière du ciel, qui donne du
      // volume même à l'ombre : plus vive du côté du soleil, plus faible sur les flancs et vers le bas
      float foot = smoothstep(0.0, 0.5 * radius, h);
      tint = mix(1.0, 0.7 + 0.6 * a.x, 0.3 + 0.7 * foot) * (0.8 + 0.25 * dot(pick, a.yzwx))
        * (1.0 + 0.45 * dot(slope, light) * inversesqrt(1.0 + dot(slope, slope))) * (0.88 + 0.12 * foot);
    }
    // Occlusion du sol au contact de la pierre, surtout du côté opposé au soleil
    float near = smoothstep(-0.7 * radius, 0.0, h);
    contact = max(contact, fade * near * near * (0.5 - 0.5 * dot(d, light) * inversesqrt(dot(d, d) + 1e-6)));
    // Ombre : le rayon vers le soleil passe sous tous les plans entre les distances from et to
    float height = max(sun.z, 0.6 * radius / (0.5 - radius));
    vec4 sideRate = light.x * gx + light.y * gy + height;
    vec4 roofRate = light.x * hx + light.y * hy + height;
    vec4 sideHit = side / sideRate;
    vec4 roofHit = roof / roofRate;
    vec4 exits = min(mix(sideHit, vec4(1e3), lessThan(sideRate, vec4(0.0))), mix(roofHit, vec4(1e3), lessThan(roofRate, vec4(0.0))));
    vec4 entries = max(mix(vec4(0.0), sideHit, lessThan(sideRate, vec4(0.0))), mix(vec4(0.0), roofHit, lessThan(roofRate, vec4(0.0))));
    float from = max(max(entries.x, entries.y), max(entries.z, entries.w));
    float to = min(min(exits.x, exits.y), min(exits.z, exits.w));
    shade = max(shade, fade * smoothstep(0.0, 0.25 * radius, to - from));
  }
  float room = 1.0 - stones.cover;
  // slope est l'opposé du gradient de la hauteur
  stones.slope -= room * cover * (transpose(turn) * slope);
  stones.tint *= mix(1.0, mix(1.0 - 0.4 * contact, tint, cover), room);
  stones.sunlit *= 1.0 - room * (1.0 - cover) * shade;
  stones.cover += room * cover;
}

// Sol nu : bosses et mottes de terre, de 23 m à 9 cm. Renvoie (nuance, pente), et dans `patches` la nuance des deux plus
// grandes échelles, assez larges pour répartir les pierres sans les découper
vec3 bareGround(vec2 x, float footprint, out float patches) {
  vec2 q = x / uScale;
  mat2 jacobian = mat2(1.0 / uScale);
  float wavelength = uScale;
  vec3 ground = vec3(0.0);
  patches = 0.0;
  for (int i = 0; i <= GROUND_LAST_OCTAVE; i++) {
    if (i >= GROUND_FIRST_OCTAVE) {
      float fade = smoothstep(2.0 * footprint, 4.0 * footprint, wavelength);
      if (fade <= 0.0) break;
      vec3 n = hybridNoised(uOctFrac[i] + q + vec2(12.6, -33.7), uOctCell[i], 0.8);
      // Bosses marquées, creux presque plats : le pied des bosses fait une rupture de pente, sans quoi le sol paraît flou
      n *= n.x > 0.0 ? 1.5 : 0.4;
      ground += fade * vec3(n.x - 0.13, GROUND_RELIEF * wavelength * (transpose(jacobian) * n.yz));
      if (i < GROUND_FIRST_OCTAVE + 2) patches = ground.x;
    }
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }
  return ground;
}

// Gravier du reg : grains arrondis de 10 cm et moins, sommets d'un bruit plus ou moins serrés par plaques. Renvoie la
// pente et la teinte (multiplicateur de l'albédo), dont la moyenne ne dépend guère de la distance
vec2 regGravel(vec2 x, float depthFootprint, out float tint) {
  vec2 slope = vec2(0.0);
  tint = 0.97;
  float threshold = 0.15 - 0.25 * octaveNoise(x, 10, vec2(4.4, -6.2)).x;
  for (int octave = 15; octave <= 17; octave++) {
    float cell = uScale / exp2(float(octave));
    float fade = smoothstep(2.0 * depthFootprint, 5.0 * depthFootprint, cell);
    if (fade <= 0.0) break;
    // Bruit de gradient surtout : les cellules carrées du value noise feraient des grains rectangulaires
    mat2 jacobian;
    vec3 n = hybridNoised(octaveSpace(x, octave, jacobian) + vec2(1.9, 7.7), uOctCell[octave], 0.8);
    // Hauteur bump², de pente nulle au bord du grain. Les plus gros sont plus rares
    float bump = max(n.x - threshold - 0.15 * float(17 - octave), 0.0);
    slope += fade * 0.27 * cell * bump * (transpose(jacobian) * n.yz);
    tint += fade * (0.02 - 0.08 * smoothstep(0.0, 0.3, bump));
  }
  return slope;
}

// Équivalent 3D de colorVariation pour les pentes raides (octaves de 120 m et 48 m du bruit de la roche)
float rockVariation(vec3 p) {
  return 0.65 * gradientNoise3(rockSpace(p, 0) + 0.25, uRockCell[0]) + 0.35 * gradientNoise3(rockSpace(p, 1) + 0.25, uRockCell[1]);
}

// ---------- Matière de la roche ----------

// Bruit de gradient 3D et son gradient, environ dans [-1, 1] : (gradient, valeur)
vec4 grainNoise(vec3 x, uvec3 cell) {
  vec3 fl = floor(x);
  vec3 f = x - fl;
  uvec3 i = uvec3(ivec3(fl)) + cell;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec3 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  // Sommets de la cellule : (x, y) dans l'ordre 00, 10, 01, 11, à chacun des deux étages en z
  uvec4 column = uvec4(i.x, i.x + 1u, i.x, i.x + 1u) ^ (uvec4(i.y, i.y, i.y + 1u, i.y + 1u) * 2654435761u);
  uvec4 h0 = hashBits4(column, uvec4(i.z)), h1 = hashBits4(column, uvec4(i.z + 1u));
  vec4 fx = vec4(f.x, f.x - 1.0, f.x, f.x - 1.0), fy = vec4(f.yy, f.yy - 1.0);
  vec4 x0 = randomByte(h0, 1), y0 = randomByte(h0, 2), z0 = randomByte(h0, 3);
  vec4 x1 = randomByte(h1, 1), y1 = randomByte(h1, 2), z1 = randomByte(h1, 3);
  vec4 v0 = x0 * fx + y0 * fy + z0 * f.z, v1 = x1 * fx + y1 * fy + z1 * (f.z - 1.0);
  vec4 v = mix(v0, v1, u.z);
  vec2 a = vec2(1.0 - u.x, u.x), b = vec2(1.0 - u.y, u.y);
  vec4 w = vec4(a * b.x, a * b.y);
  vec3 grad = vec3(dot(w, mix(x0, x1, u.z)), dot(w, mix(y0, y1, u.z)), dot(w, mix(z0, z1, u.z)));
  grad += du * vec3(dot(vec4(-b.x, b.x, -b.y, b.y), v), dot(vec4(-a, a), v), dot(w, v1 - v0));
  return 1.5 * vec4(grad, dot(w, v));
}

// Aspérités d'une paroi à l'échelle `scale` (entiers : elles restent attachées au sol) de l'octave i de la roche, une
// échelle par axe pour des écailles plutôt que des bosses ; warp les décale, sans quoi elles se rangeraient en files :
// (gradient par mètre d'une hauteur en m relative à la longueur d'onde, valeur)
vec4 rockGrain(vec3 p, int i, uvec3 scale, float warp) {
  vec3 k = vec3(scale);
  vec4 n = grainNoise(k * (rockSpace(p, i) + 0.31) + warp * vec3(2.3, -3.1, 2.7), uRockCell[i] * scale);
  return vec4((n.xyz * k / k.x) * uRockRot[i], n.w);
}

// Matière d'une paroi vue de près : aspérités et éclats (ROCK_GRAIN_SCALES), teinte propre à chaque face, oxydation,
// coulures et poussière. weight : part de roche nue. Modifie la teinte, renvoie la pente (3D) des aspérités
vec3 rockMatter(vec3 p, vec3 normal, float stain, float footprint, float weight, inout vec3 col) {
  vec3 bumps = vec3(0.0);
  float large = 0.0;
  for (int i = 0; i < ROCK_GRAIN_SCALES.length(); i++) {
    int octave = ROCK_OCTAVES - 2 + (i & 1);
    float wavelength = ROCK_WAVELENGTHS[octave] / float(ROCK_GRAIN_SCALES[i]);
    float fade = smoothstep(2.0 * footprint, 4.0 * footprint, wavelength);
    if (fade <= 0.0) break;
    // Les écailles sont trois fois plus fines que longues
    vec4 n = rockGrain(p, octave, uint(ROCK_GRAIN_SCALES[i]) * uvec3(1u, 3u, 2u), stain + 0.5 * large);
    if (i == 0) large = fade * n.w;
    // Éclats en saillie sur une face presque lisse ; les plus petits, par plaques, laissent des faces unies entre elles
    float rough = i == 0 ? 1.0 : 0.35 + 0.95 * smoothstep(-0.25, 0.45, large + 0.5 * stain);
    float chip = fade * (n.w > 0.0 ? 1.3 : 0.35) * rough;
    bumps += chip * n.xyz;
    col *= 1.0 + weight * 0.16 * chip * n.w;
  }
  // Teinte propre à l'orientation de la face, donc à chaque bloc
  float blockFade = rockFade(3, footprint);
  if (blockFade > 0.0) {
    float face = sin(dot(normal, vec3(7.3, 4.1, -8.7)) + 3.0 * stain);
    float ledge = smoothstep(0.7, 0.92, normal.y);
    // Coulures : bruit étiré dans la hauteur, sur les faces raides
    float streak = rockGrain(vec3(p.x, 0.07 * p.y, p.z), 4, uvec3(2u), 0.0).w;
    float fall = rockFade(4, 2.0 * footprint) * (1.0 - smoothstep(0.35, 0.7, normal.y)) * smoothstep(0.05, 0.5, streak + 0.5 * stain);
    float rust = smoothstep(0.0, 0.7, stain + 0.35 * large + 0.25 * face);
    vec3 tint = (1.0 + 0.13 * face) * mix(vec3(1.0), vec3(1.2, 0.96, 0.74), 0.7 * rust) * (1.0 - 0.3 * fall);
    // Poussière claire sur les replats
    tint = mix(tint, vec3(1.22, 1.14, 1.02), 0.6 * ledge * (1.0 - smoothstep(-0.2, 0.35, large)));
    col *= mix(vec3(1.0), tint, weight * blockFade);
  }
  return ROCK_GRAIN_RELIEF * weight * bumps;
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

// Teinte relative des strates, dans [-1, 1] : un banc massif, souvent de la teinte de la roche, puis un paquet de lits
// minces plus ou moins contrastés, tous d'épaisseurs tirées au hasard
float strataTone(vec3 p, float shift, float footprint) {
  uint bed;
  float x = strataPhase(p, shift, bed);
  vec4 r = randomBytes(hashBits(uvec2(bed, 7919u)));
  vec4 q = randomBytes(hashBits(uvec2(bed, 104729u)));
  float massive = 2.0 * r.x - 1.0;
  massive *= abs(massive);
  float top = mix(0.3, 1.15, r.y);
  if (x < top) return massive;
  // Lits minces de largeurs inégales : leur numéro croît par à-coups
  float count = 2.0 + floor(5.0 * r.z);
  float y = (x - top) / (1.0 - top);
  float lit = floor(count * (y + 0.12 * sin(6.2831853 * (y + q.x))));
  float tone = 2.0 * hash(uvec2(bed, uint(int(lit) + 31))) - 1.0;
  float fade = smoothstep(2.0 * footprint, 4.0 * footprint, STRATA_THICKNESS * (1.0 - top) / count);
  return mix(massive, tone, fade * (0.3 + 0.7 * q.y));
}

vec3 terrainAlbedo(vec3 p, vec3 c, inout Surface s, float t) {
  float footprint = t * lodPixelAngle;
  // Vu en rasant, un pixel couvre 1/cos plus de sol en profondeur : un détail encore visible en largeur y serait
  // écrasé en stries parallèles à l'horizon, il s'efface donc selon l'empreinte en profondeur
  vec3 view = normalize(vec3(p.x, p.y - uCamY, p.z));
  float cosView = max(-dot(view, s.coarse), 0.02);
  float depthFootprint = footprint / cosView;
  // Vues de biais, les brins et les blocs se recouvrent : leur contraste baisse
  float sideways = smoothstep(0.1, 0.6, cosView);
  float steep = smoothstep(0.25, 0.5, 1.0 - s.coarse.y);
  float flatVariation = colorVariation(p.xz);
  float desert = c.y;
  float gentleSlope = mix(s.normal.y, s.coarse.y, 0.5);

  // Nuances du sable, de 375 m à 6 m
  float sandVariation = flatVariation + 0.6 * vegetationNoise(p.xz, vec2(27.7, -15.1), 7, 10, 0.7, depthFootprint);

  // Sable des ergs, entre les dunes duquel affleure le sol dur (reg). Les faces les plus raides (jusqu'à 53°) restent du sable
  float erg = ergWeight(desert);
  float dunes = 0.0;
  if (erg > 0.0) {
    float depth = duneSand(p.xz, uScale * exp2(-lod(t)), erg * duneWeight(c.x, desert), 1.0);
    // Le pied des dunes s'étale plus ou moins loin sur le sol dur
    dunes = smoothstep(0.1, 0.8, depth * (1.0 + 0.8 * sandVariation)) * smoothstep(0.45, 0.6, gentleSlope);
  }
  // Sous une couche de sable complète, ni roche ni végétation ne se voient
  bool buried = erg >= 1.0 && dunes >= 1.0;
  float steepVariation = (buried || steep <= 0.0) && p.y + 400.0 < uSnow ? 0.0 : rockVariation(p);
  vec3 col = vec3(0.0);
  vec3 micro = vec3(0.0);
  if (!buried) {
    float variation = mix(flatVariation, steepVariation, steep);
    // Creux et bosses de 375 m et moins, à toute distance : positif dans les vallons, négatif sur les croupes
    float valley = clamp((s.broadHeight - s.height) / 30.0, -1.0, 1.0);

    // Roche : gris froid en climat tempéré (sol nu plus brun hors des pentes raides), brun-rouge en climat aride,
    // tachée à plusieurs échelles
    float stain = rockStain(p, footprint);
    float tone = clamp(0.5 + 0.35 * variation + 0.35 * stain, 0.0, 1.0);
    col = mix(
      mix(vec3(0.065, 0.068, 0.068), vec3(0.17, 0.17, 0.165), tone) * mix(vec3(0.8, 0.77, 0.72), vec3(1.0), steep),
      mix(vec3(0.2, 0.1, 0.055), vec3(0.36, 0.2, 0.11), tone),
      desert
    );

    // Strates sur les pentes raides, absentes par endroits, et cachées par les débris là où la paroi s'adoucit
    float bedding = steep * smoothstep(-0.25, 0.3, steepVariation) * (1.0 - smoothstep(0.6, 0.85, s.normal.y))
      * smoothstep(2.0 * footprint, 6.0 * footprint, STRATA_THICKNESS);
    if (bedding > 0.0) {
      float bed = bedding * strataTone(p, 0.35 * steepVariation + 0.25 * stain, footprint);
      col *= 1.0 + bed * vec3(0.32, 0.27, 0.2);
    }

    // Roche nue des parois, matière comprise
    float rocky = max(steep, s.wall);
    if (rocky > 0.0) micro = rockMatter(p, s.normal, stain, sqrt(footprint * depthFootprint), rocky, col);

    // Lichens : taches gris-vert sur la roche tempérée, sous la limite de la végétation
    float lichen = (1.0 - desert) * (1.0 - smoothstep(uVegetation, uVegetation + 800.0, p.y));
    if (lichen > 0.0) {
      lichen *= smoothstep(-0.1, 0.4, rockVariation(p + 31.7));
      col *= mix(vec3(1.0), vec3(0.8, 0.9, 0.72), 0.6 * lichen);
    }

    // Végétation : là où les formes (et non le détail du pixel) sont peu pentues, davantage dans les creux,
    // sous la limite de végétation, hors désert
    float gentle = mix(s.normal.y, s.coarse.y, 0.75) - 0.06 * s.cavity + 0.04 * variation;
    float vegetation = smoothstep(0.8, 0.93, gentle) * (1.0 - smoothstep(0.2, 1.0, desert))
      * (1.0 - smoothstep(uVegetation - 200.0, uVegetation + 200.0, p.y + variation * 250.0));

    // Sol nu hors des parois : terre et cailloutis, semés de pierres en plaques et en coulées dans la pente, plus
    // grosses et plus nombreuses au pied des versants et dans les creux
    float bare = vegetation < 1.0 ? 1.0 - steep : 0.0;
    if (bare > 0.0) {
      // Empreinte moyenne : les pierres ont du relief, vues de biais elles s'écrasent moins que le sol
      float stoneFootprint = sqrt(footprint * depthFootprint);
      float patches;
      vec3 ground = bareGround(p.xz, depthFootprint, patches);
      float slide = 0.0;
      float slideCell = uScale / exp2(float(STONE_SLIDE_OCTAVE));
      float slideFade = smoothstep(2.0 * depthFootprint, 4.0 * depthFootprint, 0.25 * slideCell);
      float incline = smoothstep(0.03, 0.15, 1.0 - s.coarse.y);
      if (slideFade * incline > 0.0) {
        vec2 across;
        slide = slideFade * incline * avalancheStreaks(p.xz, STONE_SLIDE_OCTAVE, normalize(s.coarse.xz + 1e-5), across).x;
      }
      // Vers les parois et sous l'herbe, les pierres rapetissent et disparaissent, sans devenir transparentes
      float density = 0.1 - 1.8 * steep - s.wall - 1.5 * vegetation * vegetation + 0.6 * incline + 0.25 * valley + 1.4 * slide + patches
        // Ni sur une face raide du détail, où elles s'étireraient en dents
        - 2.5 * (1.0 - smoothstep(0.5, 0.72, s.normal.y));
      Stones stones = Stones(0.0, vec2(0.0), 1.0, 1.0);
      // Soleil dans le plan du versant, repéré par ses axes horizontaux redressés
      float sunHeight = dot(uSunDir, s.coarse);
      vec2 sunPlane = uSunDir.xz - s.coarse.xz * (uSunDir.y + sunHeight) / (1.0 + s.coarse.y);
      vec3 sun = vec3(normalize(sunPlane + 1e-5), max(sunHeight, 0.0) / max(length(sunPlane), 1e-3));
      for (int i = 0; i < STONE_DENSITY.length(); i++) {
        addStones(p.xz, STONE_OCTAVE + i, min(density + STONE_DENSITY[i], 1.0), s.coarse, sun, stoneFootprint, stones);
      }
      bare *= 1.0 - s.wall;
      col *= (1.0 + bare * (0.1 * ground.x + 0.2 * slide)) * stones.tint;
      // Pente dans le plan du versant, ramenée en 3D
      vec2 g = sideways * stones.slope + bare * (1.0 - stones.cover) * ground.yz;
      float rise = dot(s.coarse.xz, g);
      g -= s.coarse.xz * rise / (1.0 + s.coarse.y);
      micro = (1.0 - stones.cover) * micro + vec3(g.x, -rise, g.y);
      s.sunlit = mix(1.0, stones.sunlit, sideways);
      // Celles qui restent dépassent de l'herbe
      vegetation *= 1.0 - stones.cover;
    }

    if (vegetation > 0.0) {
      // Herbe : teinte qui varie doucement de quelques mètres à quelques centaines (frais, sec, plus sombre), touffes
      // de 6 m à 70 cm et brins de 40 cm à 2 cm, effacés selon l'empreinte en profondeur
      float patches = (0.5 + 0.5 * sideways) * vegetationNoise(p.xz, vec2(-41.7, 23.9), 8, 12, 0.6, depthFootprint);
      float tufts = sideways * vegetationNoise(p.xz, vec2(5.3, 61.2), 10, 13, 0.8, depthFootprint);
      float blades = sideways * vegetationNoise(p.xz, vec2(-12.7, 44.1), 14, 18, 1.0, depthFootprint);
      float dryness = clamp(0.5 + 0.45 * flatVariation + 0.35 * patches + 0.3 * tufts + 0.3 * blades, 0.0, 1.0);
      vec3 grass = mix(vec3(0.075, 0.115, 0.04), vec3(0.15, 0.15, 0.07), dryness);
      grass *= 1.0 + 0.4 * tufts + 0.8 * blades;
      // Vers le désert, l'herbe sèche en steppe paille plutôt que de se mêler au sol brun
      grass = mix(grass, vec3(0.2, 0.16, 0.075) * (1.0 + 0.3 * tufts), smoothstep(0.0, 0.5, desert));

      // Forêt : massifs dont la couverture varie selon les régions, plutôt dans les vallons et sur les versants
      // que sur les croupes, aux lisières découpées
      float region = vegetationNoise(p.xz, vec2(-73.1, 12.4), 1, 2, 0.6, depthFootprint);
      float edges = vegetationNoise(p.xz, vec2(31.9, -57.3), 4, 10, 0.6, depthFootprint);
      float hillside = smoothstep(0.995, 0.93, s.coarse.y);
      float woods = 0.6 * edges + region + 0.5 * valley + 0.2 * hillside - 0.25;
      float forest = 0.7 * smoothstep(0.0, 0.15, woods) * (1.0 - smoothstep(uVegetation - 600.0, uVegetation - 200.0, p.y));
      grass = mix(grass, vec3(0.055, 0.08, 0.037) * (1.0 + 0.3 * edges), forest);
      col = mix(col, grass, vegetation);
      // Touffes en relief hors forêt, leurs sommets plus clairs
      vec3 bumps = sideways * (1.0 - forest) * grassTufts(p.xz, depthFootprint);
      col *= 1.0 + 0.25 * vegetation * bumps.x;
      micro = mix(micro, vec3(bumps.y, 0.0, bumps.z), vegetation);
      s.sunlit = mix(s.sunlit, 1.0, vegetation);
    }
  }

  // Plages des côtes marines (pas des lacs), de largeur variable, plaines arides, et ergs
  float coastal = seaCoast(c.x);
  float beachTop = uWater + 1.0 + 3.5 * (0.5 + 0.5 * flatVariation);
  float beach = coastal * (1.0 - smoothstep(beachTop - 1.0, beachTop, p.y));
  float sand = max(beach, desert * lowland(c.x)) * smoothstep(0.6, 0.85, gentleSlope);
  sand = mix(sand, max(beach * smoothstep(0.6, 0.85, gentleSlope), dunes), erg);
  // Reg : sol dur brun, semé de gravier, que le vent saupoudre de sable
  float reg = erg * lowland(c.x) * smoothstep(0.75, 0.95, gentleSlope);
  if (reg > 0.0 && sand < 1.0) {
    float tint;
    vec2 gravelSlope = regGravel(p.xz, depthFootprint, tint);
    // Plaques de gravier de 12 m à 70 cm, et traînées de sable, plus épaisses au pied des dunes
    float gravel = vegetationNoise(p.xz, vec2(-19.3, 6.8), 9, 13, 0.8, depthFootprint);
    float dust = smoothstep(-0.4, 0.9, sandVariation - 0.6 * gravel);
    col = mix(col, mix(REG_COLOR * (1.0 + 0.35 * gravel), ERG_BACK_COLOR, 0.45 * dust) * tint, 0.9 * reg);
    micro.xz += reg * gravelSlope;
  }
  micro *= 1.0 - sand;
  s.sunlit = mix(s.sunlit, 1.0, sand);
  if (sand > 0.0) {
    vec3 sandColor = vec3(0.0);
    if (erg < 1.0) {
      // Sable de plage beige doré, sable aride ocre
      sandColor = mix(vec3(0.76, 0.63, 0.41), vec3(0.68, 0.38, 0.16), desert) * (0.94 + 0.14 * sandVariation);
      // Rides, plus rares sur les pentes ; les crêtes, de grain plus grossier, sont un peu plus claires
      float rippleFade = smoothstep(3.0 * depthFootprint, 6.0 * depthFootprint, rippleWavelength());
      if (rippleFade > 0.0) {
        vec3 ripple = sandRipples(p.xz, rippleFade * mix(0.4, 1.0, smoothstep(0.8, 0.9, s.normal.y)));
        sandColor *= 1.0 + 0.06 * ripple.x;
        micro.xz += sand * (1.0 - erg) * ripple.yz;
      }
    }
    if (erg > 0.0) {
      // Grain grossier et plus roux sur le dos des dunes, fin et plus clair sur les faces d'avalanche
      float lee = 1.0 - smoothstep(ERG_LEE_NORMAL[0], ERG_LEE_NORMAL[1], s.normal.y);
      vec3 detail = ergDetail(p.xz, s.coarse, normalize(view.xz + 1e-6), footprint, depthFootprint, lee);
      vec3 ergColor = mix(ERG_BACK_COLOR, ERG_LEE_COLOR, lee) * (0.95 + 0.13 * sandVariation) * (1.0 + detail.x);
      sandColor = mix(sandColor, ergColor, erg);
      micro.xz += sand * erg * detail.yz;
    }
    col = mix(col, sandColor, sand);
  }

  // Rive mouillée : sable ou terre plus sombres juste au-dessus de l'eau
  float wet = 1.0 - smoothstep(uWater + 0.2, uWater + 1.2 + 0.6 * flatVariation, p.y);
  col *= 1.0 - 0.4 * wet;

  // Neige : la limite monte sur les versants au soleil et en climat aride ; elle tient dans les creux et
  // sur les pentes douces, moins sur les bosses ventées
  vec2 slopeDir = s.coarse.xz;
  float sunward = dot(slopeDir, normalize(uSunDir.xz + vec2(1e-4))) / max(length(slopeDir), 0.05)
    * smoothstep(0.05, 0.3, length(slopeDir));
  float snowLine = uSnow + 120.0 * sunward + 400.0 * desert;
  // Bords nets, découpés par un bruit 3D : sur ces champs lisses (normale des grandes formes, bruit 2D étiré sur les
  // pentes), une transition large mêlait neige et roche en traînées grises floues. La normale fine ne fait qu'ôter de
  // la neige (affleurements) : elle n'en pose pas en réseau sur les parois. Hors des pentes raides, le bruit ne fait
  // que descendre la limite (névés) : au-dessus, il trouait replats et pentes douces de taches sans rapport au relief
  float snow = 0.0;
  if (p.y + 250.0 * abs(steepVariation) + 80.0 > snowLine) {
    float breakup = rockStain(p + vec3(57.3, 0.0, -31.9), footprint);
    float hold = min(s.coarse.y, s.normal.y + 0.12) - 0.05 * s.cavity + min((p.y - snowLine) * 0.0002, 0.1) + 0.1 * breakup;
    float jitter = 250.0 * steepVariation + 60.0 * breakup;
    snow = smoothstep(snowLine - 15.0, snowLine + 15.0, p.y + mix(max(jitter, 0.0), jitter, steep)) * smoothstep(0.6, 0.63, hold);
  }
  // Sastrugi sur la neige peu pentue
  if (snow > 0.0) {
    vec2 crests = smoothstep(0.75, 0.9, s.coarse.y) * sastrugi(p.xz, depthFootprint);
    micro = mix(micro, vec3(crests.x, 0.0, crests.y), snow);
    s.sunlit = mix(s.sunlit, 1.0, snow);
  }
  s.normal = normalize(s.normal - micro);
  return mix(col, vec3(0.85, 0.88, 0.92), snow);
}

vec3 shadeTerrain(vec3 p, float t, int shadowSteps) {
  Fields fields = fieldsAt(p.xz);
  vec3 c = climate(fields.value);
  Surface s = surfaceAt(p, fields, c, t);
  vec3 albedo = terrainAlbedo(p, c, s, t);
  vec3 n = s.normal;
  float dif = max(dot(n, uSunDir), 0.0) * s.sunlit;
  float shadow = dif > 0.0 ? softShadow(p + n * max(0.05, t * pixelAngle * 2.0), uSunDir, t, shadowSteps, fields) : 0.0;
  // Les creux reçoivent moins de ciel et de lumière renvoyée
  float occlusion = clamp(1.0 + 0.6 * s.cavity, 0.55, 1.0);
  vec3 skyLight = skyIrradiance(p.y, n) * occlusion;
  // Lumière renvoyée (albédo moyen d'environ 0,15) par le sol plat alentour, éclairé par le soleil et le ciel, et,
  // pour un versant tourné à l'opposé du soleil, par les versants d'en face qui reçoivent le soleil de face
  vec3 ground = sunCol * SUN_IRRADIANCE * max(uSunDir.y, 0.0) + skyIrradiance(p.y, vec3(0.0, 1.0, 0.0));
  vec3 antiSun = normalize(vec3(-uSunDir.x, 0.0, -uSunDir.z) + vec3(1e-4, 0.0, 0.0));
  vec3 slopes = sunCol * SUN_IRRADIANCE * 0.8;
  vec3 bounce = (ground * clamp(0.5 - 0.5 * n.y, 0.0, 1.0) + slopes * max(dot(n, antiSun), 0.0)) * 0.15 * occlusion;
  return albedo * (sunCol * SUN_IRRADIANCE * dif * shadow + skyLight + bounce);
}

// ---------- Eau ----------

// Hauteur des rides (m) : bruit 3D de la roche sur le plan d'eau, octaves de 18 m à 1 m effacées sous un pixel
float waveHeight(vec3 p, float footprint) {
  float h = 0.0;
  for (int i = 2; i < ROCK_OCTAVES; i++) {
    float fade = rockFade(i, footprint);
    if (fade <= 0.0) break;
    h += fade * 0.012 * ROCK_WAVELENGTHS[i] * gradientNoise3(rockSpace(p, i) + 0.37, uRockCell[i]);
  }
  return h;
}

vec3 waterNormal(vec3 p, float t) {
  float footprint = t * lodPixelAngle;
  float e = max(footprint, 0.05);
  float h = waveHeight(p, footprint);
  return normalize(vec3(h - waveHeight(p + vec3(e, 0.0, 0.0), footprint), e, h - waveHeight(p + vec3(0.0, 0.0, e), footprint)));
}

// Eau : reflet ridé du relief et du ciel selon Fresnel, reflet du soleil, fond visible et teinté par l'absorption
// quand l'eau est peu profonde, écume au bord. rd : direction du rayon à la surface, courbure comprise (rayDir)
vec3 shadeWater(vec3 p, vec3 rd, float t) {
  vec3 n = waterNormal(p, t);
  vec3 r = reflect(rd, n);
  r.y = abs(r.y);
  float cosView = max(dot(-rd, n), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - cosView, 5.0);

  // Reflet allégé : détail plus grossier, budget de pas et ombres réduits, invisibles une fois mêlés au Fresnel.
  // En aperçu, plus grossier encore et sans ombre portée
  bool preview = uPreview > 0.5;
  float lodScale = preview ? 3.0 : 2.0;
  float tr = march(p + vec3(0.0, 0.05, 0.0), r, 0.5, TMAX, t, lodScale, preview ? 120 : 200);
  // Un reflet rasant épuise ses pas au-dessus du fond marin, loin du relief : il reflète le ciel. Au bord, il touche
  // la berge, ou part de sous la berge plus grossière du reflet : il la montre, sans quoi la rive aurait un liseré de ciel
  vec3 hit = rayPoint(p, r, tr);
  float tl = (t + tr) * lodScale;
  if (tr > 0.0 && terrain(hit.xz, lod(tl)) < min(uWater, hit.y - tl * lodPixelAngle)) tr = -1.0;
  vec3 reflection = sky(r, 0.0);
  if (tr > 0.0) {
    reflection = applyFog(shadeTerrain(hit, t + tr, preview ? 0 : 24), p, hit, 0.0);
  }
  float shadow = preview ? 1.0 : softShadow(p, uSunDir, t, 16, fieldsAt(p.xz));

  // Reflet du soleil (GGX), d'autant plus diffus que l'eau est loin et que ses rides ne sont plus résolues
  float roughness = clamp(0.06 + t * lodPixelAngle * 0.03, 0.06, 0.35);
  float a2 = roughness * roughness * roughness * roughness;
  vec3 halfway = normalize(uSunDir - rd);
  float nh = max(dot(n, halfway), 0.0);
  float distribution = a2 / (3.14159 * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  float sunFresnel = 0.02 + 0.98 * pow(1.0 - max(dot(halfway, -rd), 0.0), 5.0);
  vec3 specular = sunCol * SUN_IRRADIANCE * shadow * distribution * sunFresnel / max(4.0 * cosView, 0.1);

  // Ce qu'on voit sous la surface : fond plus ou moins absorbé (le rouge disparaît le premier), puis la couleur
  // propre de l'eau profonde. Sable clair sur les côtes marines ; vase sombre comme la rive mouillée dans les lacs et
  // les rivières, dont le bord peu profond, plus fin qu'un pixel au loin, ferait sinon un liseré clair
  vec3 light = sunCol * SUN_IRRADIANCE * max(uSunDir.y, 0.0) * shadow + skyIrradiance(uWater, vec3(0.0, 1.0, 0.0));
  float depth = max(uWater - terrain(p.xz, lod(t)), 0.0);
  vec3 absorption = exp(-vec3(0.35, 0.09, 0.06) * depth * 1.6);
  float sea = seaCoast(climate(p.xz).x);
  vec3 bed = mix(vec3(0.07, 0.07, 0.045), vec3(0.4, 0.35, 0.25), sea);
  vec3 below = bed * light * absorption + vec3(0.008, 0.03, 0.04) * light * (1.0 - absorption);

  // Écume des côtes marines sur les premiers décimètres de profondeur, en traînées, effacée sous la taille d'un pixel
  float foamNoise = gradientNoise3(rockSpace(p, 4) + 0.71, uRockCell[4]);
  float foam = sea * (1.0 - smoothstep(0.0, 0.7, depth)) * mix(0.35, smoothstep(-0.1, 0.5, foamNoise), rockFade(4, t * lodPixelAngle));

  vec3 col = mix(below, reflection, fresnel) + specular;
  return mix(col, vec3(0.75) * light, foam * 0.8);
}

// Courbe de tons ACES (approximation de Narkowicz)
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
