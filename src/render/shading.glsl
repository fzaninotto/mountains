// ---------- Matériaux et éclairage ----------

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
  // Altitude des vallées et croupes seules (deux octaves), là où il peut y avoir de la neige
  float valleyHeight;
  // Part de paroi, creusée en 3D (0 à 1)
  float wall;
  // Part du soleil que laissent passer les pierres, dont le relief n'existe que dans l'ombrage
  float sunlit;
  // Part couverte d'un film d'eau, qui reflète le ciel
  float gloss;
  // Formes du versant, en montagne
  Hill hill;
  // Part couverte de neige
  float snow;
};

// Normale et altitude du sol sur trois points à l'échelle d'un pixel : dans un erg, hors des parois, elles remplacent les
// évaluations du cas général
void sandSurface(vec2 x, float t, Fields fields, float octaves, out vec3 normal, out float h) {
  float e = max(t * pixelAngle, 0.001);
  // Un seul appel, en boucle : chaque copie de terrain() allongerait la compilation du shader
  const vec2 AROUND[3] = vec2[3](vec2(1.0, 0.0), vec2(-0.5, 0.8660254), vec2(-0.5, -0.8660254));
  vec3 around;
  for (int i = 0; i < 3 + uZero; i++) around[i] = terrain(x + AROUND[i] * e, fields, octaves);
  h = (around.x + around.y + around.z) / 3.0;
  normal = normalize(vec3((around.y + around.z - 2.0 * around.x) / 3.0, e, (around.z - around.y) / 1.7320508));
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
  // Altitudes des grandes formes : en p et en deux points voisins, puis avec moins de détail (broadHeight, valleyHeight).
  // Enfin, avec tout le détail, les formes du versant. Un seul appel, en boucle : chaque copie ralentirait tout le shader
  float heights[6];
  float wallSlope;
  bool wall;
  for (int i = 0; i < 6 + uZero; i++) {
    if (i == 4 && p.y < uSnow + SNOW_LINE_SHIFT - SNOW_REACH) continue;
    if (i == 5 && !wall && c.x <= HILL_LEVEL[0]) break;
    vec2 x = p.xz + e * vec2(i == 1, i == 2);
    float detail = i < 3 ? coarseOctaves : i == 3 ? min(octaves, 4.0) : i == 4 ? 2.0 : octaves;
    vec2 slope;
    vec3 cliffFront;
    float duneCover, largeSlope;
    heights[i] = terrainHeight(x, climate(fieldsNear(fields, x)), detail, -1e9, slope, largeSlope, cliffFront, duneCover, s.hill);
    if (i == 0) {
      wallSlope = largeSlope;
      wall = wallSlope > WALL_SLOPE[0];
    }
  }
  float hc = heights[0];
  s.coarse = normalize(vec3(hc - heights[1], e, hc - heights[2]));
  s.broadHeight = heights[3];
  s.valleyHeight = heights[4];
  // Hors des parois, sans détail 3D, l'altitude est la moyenne de celles qui donnent la normale
  float h;
  if (!wall && ergWeight(c.y) >= 1.0) {
    sandSurface(p.xz, tn, fields, min(octaves, lod(tn)), s.normal, h);
  } else {
    float meanDistance;
    s.normal = calcNormal(p, tn, fields, meanDistance);
    h = p.y - meanDistance;
  }
  if (wall) h = heights[5];
  s.cavity = clamp((h - hc) / e, -1.0, 1.0);
  s.height = h;
  s.wall = smoothstep(WALL_SLOPE[0], WALL_SLOPE[1], wallSlope);
  s.sunlit = 1.0;
  s.gloss = 0.0;
  s.snow = 0.0;
  return s;
}

// Variation de couleur à grande échelle (375 m à 47 m) : fBm des octaves tournées du relief, décalé pour ne pas
// reproduire ses formes. En 2D : il s'étirerait sur les parois, où rockVariation() prend le relais
float colorVariation(vec2 x) {
  vec2 q = x / uScale;
  float a = 0.0, b = 1.0, norm = 0.0;
  for (int i = 0; i < 8 + uZero; i++) {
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
  for (int i = 0; i <= last + uZero; i++) {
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
// Grève des lacs : gravier et vase, en climat tempéré et aride
const vec3 STRAND_COLOR = vec3(0.15, 0.135, 0.1);
const vec3 STRAND_DRY_COLOR = vec3(0.3, 0.2, 0.125);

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
  for (int j = -1; j <= 1 + uZero; j++) {
    for (int i = -1; i <= 1 + uZero; i++) {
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
  for (int j = -1; j <= 1 + uZero; j++) {
    for (int i = -1; i <= 1 + uZero; i++) {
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
    for (int i = 0; i < 2 + uZero; i++) {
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
// plan, mais écourtée pour rester dans les cellules visitées. chunky (0 à 1) : blocs d'éboulis, épais et de tailles plus
// inégales, plutôt que galets et dalles. sun : direction du soleil dans le plan du versant
// (unitaire), et tangente de sa hauteur au-dessus de ce plan
void addStones(vec2 x, int octave, float density, float chunky, vec3 ground, vec3 sun, float footprint, inout Stones stones) {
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
  for (int k = 0; k < 4 + uZero; k++) {
    ivec2 corner = ivec2(k & 1, k >> 1);
    uint bits = hashBits(base + uvec2(corner));
    vec4 r = randomBytes(bits);
    // La pierre rapetisse au bord des plaques au lieu d'y être tranchée
    float grow = smoothstep(0.0, 0.15, density - r.w);
    if (grow <= 0.0) continue;
    float radius = grow * mix(STONE_RADIUS[0], STONE_RADIUS[1], r.z * r.z * mix(1.0, r.z, chunky));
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
    vec4 tilt = 0.1 + 0.15 * chunky + 0.6 * a * a.yzwx;
    vec4 hx = 0.707 * (c - s) * tilt, hy = 0.707 * (c + s) * tilt;
    vec4 lid = radius * (0.3 + 0.35 * b.zwxy) * (1.0 + 0.6 * chunky);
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
  for (int i = 0; i <= GROUND_LAST_OCTAVE + uZero; i++) {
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
  for (int octave = 15; octave <= 17 + uZero; octave++) {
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
  for (int i = 0; i < ROCK_GRAIN_SCALES.length() + uZero; i++) {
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

// ---------- Versants ----------
// Formes de 5 à 100 m des versants de montagne : ravines ramifiées, dans l'ombrage seulement, matière des bancs de roche
// qui percent la pente (hillLedge), et leurs éboulis

struct Hillside {
  // Pente (3D) de ces formes
  vec3 slope;
  // Hauteur relative, d'environ -1 au fond des ravines à 1 sur les croupes
  float relief;
  // Part de roche en place, part d'éboulis
  float ledge;
  float scree;
  // Part des fissures entre les blocs, sombres
  float crack;
};

// Profondeur (m) des blocs d'un banc de roche, de 7 et 2,6 m
float hillBlocks(vec3 p, float footprint) {
  float a = rockFade(3, footprint), b = rockFade(4, footprint);
  float depth = a > 0.0 ? a * ROCK_CARVE * ROCK_WAVELENGTHS[3] * rockBlocks(rockSpace(p, 3), uRockCell[3]) : 0.0;
  return b > 0.0 ? depth + b * ROCK_CARVE * ROCK_WAVELENGTHS[4] * rockBlocks(rockSpace(p, 4) + 0.6 * depth, uRockCell[4]) : depth;
}

// p : point du sol, c : climat, variation : nuance de 375 m à 47 m. reliefFootprint : pixel (m) du relief
Hillside hillside(vec3 p, vec3 c, Hill relief, float variation, float footprint, float reliefFootprint) {
  Hillside hill = Hillside(vec3(0.0), 0.0, 0.0, 0.0, 0.0);
  vec2 incline = relief.incline;
  float slope = length(incline);
  float rugged = smoothstep(HILL_LEVEL[0], HILL_LEVEL[1], c.x) * smoothstep(HILL_SLOPE[0], HILL_SLOPE[1], slope);
  if (rugged <= 0.0 || footprint > 40.0) return hill;

  // Ravines : chaque échelle descend la pente laissée par les précédentes, et conflue donc dans leurs creux
  vec2 q = p.xz / uScale;
  mat2 jacobian = mat2(1.0 / uScale);
  float wavelength = uScale;
  vec2 down = incline;
  vec2 carved = vec2(0.0);
  float depth = RILL_DEPTH;
  for (int i = 0; i <= RILL_LAST_OCTAVE + uZero; i++) {
    if (i >= RILL_FIRST_OCTAVE) {
      float fade = smoothstep(2.0 * footprint, 5.0 * footprint, 0.6 * wavelength);
      if (fade <= 0.0) break;
      vec2 across = RILL_FREQUENCY * normalize(vec2(-down.y, down.x) + 1e-5);
      vec3 n = gullyNoised(uOctFrac[i] + q, uOctCell[i], (jacobian * across) * wavelength, 1.0);
      // Fond en V, croupes arrondies
      float soft = sqrt(n.x * n.x + 0.015);
      vec2 g = depth * wavelength * (n.x / soft) * (transpose(jacobian) * n.yz);
      down += g;
      carved += fade * g;
      hill.relief += fade * (soft - 0.5) * depth / RILL_DEPTH;
      depth *= RILL_GAIN;
    }
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }
  float strength = rugged * mix(0.2, 1.0, smoothstep(-0.4, 0.3, variation));
  hill.relief *= strength;
  hill.slope = vec3(carved.x, 0.0, carved.y) * strength;

  // Bancs de roche : ressaut fracturé, éboulis au pied
  float phase, presence;
  vec2 ramp, rate;
  hillLedge(p.xz, c.x, relief, phase, ramp, presence, rate);
  // De loin, ils ne feraient que des fils, comme des courbes de niveau
  presence = smoothstep(0.0, 0.3, presence) * smoothstep(2.5 * footprint, 8.0 * footprint, LEDGE_HEIGHT);
  if (presence > 0.0) {
    // La terre et l'éboulis montent plus ou moins haut sur la face, que l'herbe entame par le dessus
    float cover = vegetationNoise(p.xz, vec2(-27.4, 63.8), 8, 13, 0.8, footprint);
    float face = (phase - ramp.x) / (ramp.y - ramp.x);
    float buried = smoothstep(-0.12, 0.12, face - 0.05 - 1.6 * cover) * (1.0 - smoothstep(-0.12, 0.12, face - 1.1 - 1.6 * cover));
    float edge = 0.02 + 0.07 * footprint;
    hill.ledge = presence * buried * smoothstep(ramp.x - edge, ramp.x, phase) * (1.0 - smoothstep(ramp.y, ramp.y + edge, phase));
    hill.scree = presence * (1.0 - hill.ledge) * smoothstep(0.0, 1.0, phase / ramp.x + cover) * (1.0 - smoothstep(ramp.x, ramp.y, phase));
    if (hill.ledge > 0.0) {
      // Au loin, pente de la face, que le relief n'a plus
      vec2 rise = hill.ledge * LEDGE_SLOPE * (1.0 - ledgeRelief(2.0 * reliefFootprint)) * rate / max(length(rate), 1e-6);
      hill.slope += vec3(rise.x, 0.0, rise.y);
      // Pente des blocs dans le plan du versant
      vec3 normal = normalize(vec3(-incline.x, 1.0, -incline.y));
      vec3 side = normalize(vec3(1.0, incline.x, 0.0)), front = cross(side, normal);
      float e = max(footprint, 0.1);
      float block = hillBlocks(p, footprint);
      vec2 tilt = (vec2(hillBlocks(p + e * side, footprint), hillBlocks(p + e * front, footprint)) - block) / e;
      tilt = hill.ledge * clamp(tilt, -1.5, 1.5);
      hill.slope -= tilt.x * side + tilt.y * front;
      hill.crack = hill.ledge * smoothstep(0.4, 1.0, block / (ROCK_CARVE * ROCK_WAVELENGTHS[3]));
    }
  }
  return hill;
}

// ---------- Végétation ----------
// Arbres, buissons et touffes : un même semis par cellules, à plusieurs échelles, présent dans l'ombrage seulement. Chaque
// plante est un ellipsoïde bosselé dressé sur le sol, que le rayon de vue puis celui du soleil coupent exactement : elle
// a donc une hauteur apparente, cache celles de derrière, et porte ombre. Le climat ne règle que leur densité.

// Une espèce : rayons extrêmes et hauteurs, relatifs à la cellule et au rayon
struct Species {
  vec2 radius;
  // Demi-hauteur du feuillage relative à son rayon, et hauteur de son centre relative à cette demi-hauteur
  float stature;
  float raised;
  // Teinte à l'ombre du pied et au sommet
  vec3 foot;
  vec3 crown;
  // Part de brins plutôt que de feuillage en paquets
  float blades;
};

// Plantes vues par un pixel. color, normal et sunlit sont pondérés par la part couverte (cover) ; ground est la part du
// soleil qui atteint le sol
struct Plants {
  float cover;
  vec3 color;
  vec3 normal;
  float sunlit;
  float ground;
};

// Plante rencontrée : part du pixel, hauteur de l'impact, direction de l'impact depuis le centre, et hachage de la plante
struct PlantHit {
  float cover;
  float height;
  vec3 side;
  float radius;
  // 0 au bord de la silhouette, 1 en son milieu
  float inside;
  uint bits;
};

// Cherche la plante la plus haute que coupe un rayon montant du sol : q + m * h à la hauteur h (en cellules), à partir de
// la hauteur `from`. La plante `self` est ignorée. Le rayon reste au-dessus de quelques rangées de cellules, parcourues
// depuis le haut ; dans chacune, trois cellules contiennent presque toutes les plantes à sa portée. soft : largeur du bord
PlantHit tracePlants(vec2 q, uvec2 cell, vec2 m, float from, uint self, Species species, float density, float soft) {
  PlantHit hit = PlantHit(0.0, from, vec3(0.0, 0.0, 1.0), 1.0, 1.0, 0u);
  float reach = species.radius.y;
  float top = species.radius.y * species.stature * (1.0 + species.raised);
  bool swap = abs(m.x) > abs(m.y);
  vec2 low = q + m * from, high = q + m * top;
  if (swap) {
    low = low.yx;
    high = high.yx;
  }
  float way = high.y > low.y ? -1.0 : 1.0;
  float first = floor(high.y - way * reach), last = floor(low.y + way * reach);
  int rows = min(int(abs(last - first)) + 1, 6);
  float run = low.y - high.y;
  for (int j = 0; j < rows + uZero; j++) {
    float row = first + way * float(j);
    // Les rangées suivantes ne contiennent que des plantes rencontrées plus bas
    if (hit.cover > 0.0) {
      float entry = row + (way > 0.0 ? -reach : 1.0 + reach);
      if ((entry - high.y) * way > 0.0 && hit.height > mix(top, from, clamp((entry - high.y) / run, 0.0, 1.0))) break;
    }
    float across = floor(mix(high.x, low.x, abs(run) > 1e-4 ? clamp((row + 0.5 - high.y) / run, 0.0, 1.0) : 0.5));
    for (int i = -1; i <= 1 + uZero; i++) {
      vec2 corner = vec2(across + float(i), row);
      if (swap) corner = corner.yx;
      uint bits = hashBits(cell + uvec2(ivec2(corner)));
      vec4 r = randomBytes(bits);
      // Au bord d'un massif, les plantes sont plus petites
      float grow = density - r.w;
      if (grow <= 0.0 || bits == self) continue;
      float radius = min(0.6 + 5.0 * grow, 1.0) * mix(species.radius.x, species.radius.y, r.z);
      float halfHeight = radius * species.stature * (0.8 + 0.2 * fract(13.0 * r.z));
      float center = halfHeight * species.raised;
      // Plus courte distance du centre au rayon, dans l'espace où l'ellipsoïde est une sphère de rayon 1
      vec2 d = (q + m * center - corner - r.xy) / radius;
      vec2 k = m * halfHeight / radius;
      float a = 1.0 + dot(k, k);
      float w = -dot(d, k) / a;
      vec3 near = vec3(d + k * w, w);
      float distance2 = dot(near, near);
      if (distance2 >= 1.0) continue;
      // Silhouette bosselée, propre à chaque plante
      vec3 lobes = sin(vec3(4.3, 3.7, 5.1) * near.yzx + vec3(3.1, -4.7, 3.9) * near.zxy + 40.0 * r.xyz);
      float size = 0.76 + 0.24 * (lobes.x + lobes.y * lobes.z);
      size = min(size, 1.0);
      float gap = size * size - distance2;
      if (gap <= 0.0) continue;
      float h = center + halfHeight * (w + sqrt(gap / a));
      if (h <= hit.height) continue;
      hit.height = h;
      hit.cover = max(hit.cover, min(0.5 * gap * radius / soft, 1.0));
      hit.side = vec3(d + k * (h - center) / halfHeight, (h - center) / halfHeight);
      hit.radius = radius;
      hit.inside = gap;
      hit.bits = bits;
    }
  }
  return hit;
}

// Horizontal d'un rayon par unité de hauteur au-dessus du sol de normale `ground`, borné : très rasant, il ne survole
// que `reach` cellules avant de sortir des plantes, qui paraissent alors plus basses
vec2 plantSlant(vec3 ray, vec3 ground, float top, float reach) {
  vec2 m = ray.xz * ground.y / max(dot(ray, ground), 1e-3);
  return m * min(1.0, reach / (top * length(m) + 1e-6));
}

// Une plante plus haute que l'œil serait coupée à l'horizon : tout près, le promeneur est toujours dans une clairière.
// Renvoie la part des plantes de hauteur `height` qui y restent, au point du sol p relatif à l'œil
float plantPresence(vec3 p, vec3 view, vec3 ground, float height) {
  float distance = length(p);
  float eyeHeight = max(-dot(view, ground), 0.0) * distance / ground.y;
  return max(smoothstep(2.0, 3.6, eyeHeight / height), smoothstep(12.0, 30.0, distance / height));
}

// Ajoute à `plants`, derrière celles déjà vues, les plantes de l'espèce donnée, de l'octave `octave` du relief, ses
// coordonnées multipliées par scale. density : part des cellules occupées. Sous quelques pixels, elles laissent place à
// leur teinte moyenne, d'après la part de sol que leur silhouette cache à l'œil et au soleil. footprint : empreinte moyenne du
// pixel sur le sol ; width : son empreinte en largeur, dont dépend le feuillage, qui fait face à l'œil ; eye : altitude du
// sol relative à l'œil
void addPlants(vec2 x, float layerOctave, uint scale, Species species, float density, vec3 ground, vec3 view,
  float footprint, float width, float eye, bool detailed, inout Plants plants) {
  int octave = int(layerOctave);
  float cell = uScale / exp2(layerOctave) / float(scale);
  float pixel = footprint / cell;
  float top = species.radius.y * species.stature * (1.0 + species.raised);
  density *= plantPresence(vec3(x.x, eye, x.y), view, ground, top * cell);
  if (density <= 0.0) return;
  vec2 toEye = plantSlant(-view, ground, top, PLANT_REACH[0]), toSun = plantSlant(uSunDir, ground, top, PLANT_REACH[1]);
  // Moyenne
  vec2 radii = species.radius;
  float area = 2.0 * min(density, 1.0) * (dot(radii, radii) + radii.x * radii.y) / 3.0;
  // Un ellipsoïde posé bas n'offre à la vue que sa moitié supérieure
  float upright = 0.5 * species.stature * (1.0 + species.raised);
  float stature2 = upright * upright;
  float cover = 1.0 - exp(-area * sqrt(1.0 + stature2 * dot(toEye, toEye)));
  float open = exp(-area * sqrt(1.0 + stature2 * dot(toSun, toSun)));
  vec3 color = mix(species.foot, species.crown, 0.6);
  vec3 normal = vec3(0.0, 1.0, 0.0);
  float sunlit = 0.25 + 0.6 * open;

  // Taille moyenne de la silhouette, plus haute que large vue de biais
  float fade = smoothstep(1.4, 3.0, (radii.x + radii.y) * sqrt(sqrt(1.0 + stature2 * dot(toEye, toEye))) / pixel);
  if (detailed && fade > 0.0) {
    mat2 jacobian;
    vec2 q = float(scale) * octaveSpace(x, octave, jacobian);
    mat2 turn = cell * float(scale) * jacobian;
    uvec2 base = uOctCell[octave] * scale + 31337u;
    vec2 fl = floor(q);
    q -= fl;
    base += uvec2(ivec2(fl));
    toEye = turn * toEye;
    toSun = turn * toSun;
    PlantHit hit = tracePlants(q, base, toEye, 0.0, 0u, species, density, pixel);
    PlantHit shade = tracePlants(q + (toEye - toSun) * hit.height, base, toSun, hit.height, hit.bits, species, density, 0.12);
    // Tout à fait à l'ombre d'une plante, un point n'a plus à chercher celle du relief
    float lit = 1.0 - shade.cover;
    vec3 seen = vec3(1.0);
    vec3 up = vec3(0.0, 1.0, 0.0);
    float light = 1.0;
    if (hit.cover > 0.0) {
      vec4 a = randomBytes(hashBits(uvec2(hit.bits, 40503u)));
      float rise = clamp(hit.height / (hit.radius * species.stature * (1.0 + species.raised)), 0.0, 1.0);
      up = vec3(transpose(turn) * hit.side.xy, 0.0).xzy;
      up.y = max(hit.side.z, -0.3) / species.stature + 0.25;
      float size = hit.radius * cell;
      float leaves;
      if (species.blades > 0.0) {
        // Brins dressés autour du pied, plus ou moins penchés et longs : la silhouette s'effiloche vers le haut
        vec2 around = normalize(hit.side.xy + 1e-3);
        vec2 lean = 5.0 * a.zw * rise;
        leaves = 1.1 * noised(10.0 * around + lean, uvec2(hit.bits)).x * smoothstep(1.5, 3.0, 0.2 * size / width);
        hit.cover *= smoothstep(-0.1, 0.1, 0.65 - rise + 0.9 * leaves);
        up.y += 1.1;
      } else {
        // Feuillage confus : masses à peine marquées, puis rameaux qui déchiquettent la silhouette et y font des trouées
        vec4 n[2];
        for (int i = 0; i < 2 + uZero; i++) {
          float scale = i == 0 ? 3.1 : 7.3;
          n[i] = grainNoise(scale * hit.side, uvec3(hit.bits, 7u, 11u + uint(i))) * smoothstep(1.0, 2.5, size / (scale * width));
        }
        up -= (0.2 * n[0].xyz + 0.5 * n[1].xyz).xzy;
        // Bouquets de feuilles : une teinte par petite cellule aux bords déformés, nette là où un bruit serait flou
        float leaf = hash3(uvec3(ivec3(floor(15.0 * hit.side + 3.0 * n[1].xyz))) + hit.bits) - 0.5;
        leaf *= smoothstep(0.35, 1.0, size / (15.0 * width));
        leaves = 0.4 * n[0].w + 1.3 * n[1].w + leaf;
        hit.cover *= smoothstep(-0.05, 0.05, hit.inside + 0.9 * n[0].w + 1.2 * n[1].w + 0.9 * leaf + 0.05);
      }
      rise = clamp(rise + 0.2 * leaves, 0.0, 1.0);
      // Touffes vertes ou grises parmi les sèches
      if (species.blades > 0.0) seen = mix(vec3(1.0), vec3(0.55, 0.7, 0.75), a.w * a.w);
      seen *= mix(species.foot, species.crown, rise) * (0.75 + 0.5 * a.x) * mix(vec3(1.0), vec3(1.1, 1.0, 0.95), a.y * a.y);
      seen *= max(1.0 + 0.8 * leaves, 0.25);
      up = normalize(up);
      light = lit;
    }
    // Les moyennes sont pondérées par la part couverte
    float weight = mix(cover, hit.cover, fade);
    float share = weight > 0.0 ? fade * hit.cover / weight : 0.0;
    cover = weight;
    color = mix(color, seen, share);
    normal = mix(normal, up, share);
    sunlit = mix(sunlit, light, share);
    open = mix(open, lit, fade);
  }
  float room = (1.0 - plants.cover) * cover;
  plants.color += room * color;
  plants.normal += room * normal;
  plants.sunlit += room * sunlit * plants.ground;
  plants.ground *= open;
  plants.cover += room;
}

// Hauteur du gazon, dans [0, 1] environ : mottes, touffes et brins, au point places + slants * h dans l'espace de chaque
// échelle. fade : poids de chaque échelle, effacée sous quelques pixels
float meadowHeight(vec2 places[MEADOW_OCTAVES.length()], vec2 slants[MEADOW_OCTAVES.length()], float h,
  float fade[MEADOW_OCTAVES.length()]) {
  float height = 0.5;
  for (int i = 0; i < fade.length() + uZero; i++) {
    if (fade[i] <= 0.0) break;
    height += fade[i] * hybridNoised(places[i] + slants[i] * h, uOctCell[int(MEADOW_OCTAVES[i])], 0.7).x;
  }
  return height;
}

// Valeur de meadow() quand les brins sont plus fins qu'un pixel, calée pour que la prairie garde sa teinte au loin
const vec3 MEADOW_MEAN = vec3(0.59, 0.82, 0.0);

// Gazon vu de près : le rayon descend dans l'herbe, de hauteur `tall` (m), jusqu'au premier brin plus haut que lui, ce qui
// dresse les brins à l'écran et cache leur pied. Renvoie (hauteur relative de l'impact, part de soleil, brin), dont la
// moyenne ne dépend guère de la distance
vec3 meadow(vec2 x, float tall, vec3 ground, vec3 view, float footprint) {
  const int LAST = MEADOW_OCTAVES.length() - 1;
  float fade[MEADOW_OCTAVES.length()];
  for (int i = 0; i <= LAST + uZero; i++) {
    fade[i] = MEADOW_WEIGHTS[i] * smoothstep(1.5 * footprint, 4.0 * footprint, uScale / exp2(MEADOW_OCTAVES[i]));
  }
  if (fade[0] <= 0.0) return MEADOW_MEAN;
  // Le point et les deux rayons dans l'espace de chaque échelle
  vec2 toEye = tall * plantSlant(-view, ground, 1.0, MEADOW_REACH);
  vec2 toSun = 0.25 * tall * plantSlant(uSunDir, ground, 1.0, MEADOW_REACH);
  vec2 places[MEADOW_OCTAVES.length()], slants[MEADOW_OCTAVES.length()], suns[MEADOW_OCTAVES.length()];
  for (int i = 0; i <= LAST + uZero; i++) {
    if (fade[i] <= 0.0) break;
    mat2 jacobian;
    places[i] = octaveSpace(x, int(MEADOW_OCTAVES[i]), jacobian);
    slants[i] = jacobian * toEye;
    suns[i] = jacobian * toSun;
  }
  const int STEPS = 8;
  // Départ décalé d'un pixel à l'autre : les pas ne dessinent pas de tranches
  float h = 1.0 + (hash(uvec2(gl_FragCoord.xy) + 911u) - 0.5) / float(STEPS), gap = 1.0, height = 0.0;
  for (int i = 0; i < STEPS + uZero; i++) {
    float previous = gap;
    height = meadowHeight(places, slants, h, fade);
    gap = h - height;
    if (gap <= 0.0) {
      h -= gap / ((previous - gap) * float(STEPS));
      break;
    }
    h -= 1.0 / float(STEPS);
  }
  h = clamp(h, 0.0, 1.0);
  // Nuance propre à chaque brin
  float blade = 0.0;
  for (int j = 0; j <= LAST + uZero; j++) {
    if (fade[j] <= 0.0) break;
    vec2 at = places[j] + slants[j] * h;
    places[j] = at + suns[j];
    slants[j] = vec2(0.0);
    if (j < LAST - 1) continue;
    float tone = hash(uvec2(ivec2(floor(at))) + uOctCell[int(MEADOW_OCTAVES[j])]) - 0.5;
    blade = mix(blade, tone, fade[j] / MEADOW_WEIGHTS[j]);
  }
  // Ombre des brins voisins
  float over = meadowHeight(places, slants, 0.0, fade) - h - 0.12;
  // Près de la distance où l'herbe n'est plus qu'une teinte, elle s'y fond
  vec3 near = vec3(h, 1.0 - 0.7 * smoothstep(-0.1, 0.35, over), blade);
  return mix(MEADOW_MEAN, near, smoothstep(0.0, 0.8 * MEADOW_WEIGHTS[0], fade[0]));
}

// Direction vers laquelle courent la houle et les vagues (unitaire)
const vec2 SWELL_DIR = vec2(0.8, 0.6);

// Bord de mer en un point : ce que les vagues y laissent
struct Surf {
  // Part d'écume
  float foam;
  // Part couverte par l'eau de la dernière vague, qui monte en langues sur le sable au-dessus de uWater
  float film;
};

// height : altitude du sol au-dessus de l'eau (m), négative sur le fond ; uphill : sa pente. Les vagues déferlent en lignes
// qui suivent la rive : leur rang est la distance au bord de la dernière langue, ondulée par un bruit large. Chacune a un
// front net et festonné du côté de la terre, puis une mousse qui se troue et se défait vers le large ; elle manque par
// endroits. Au loin, il en reste la part moyenne
// Au pied d'une falaise (cliffy), le ressac blanchit en outre l'eau et la roche par paquets
Surf surf(vec2 x, float height, vec2 uphill, float cliffy, float footprint) {
  Surf s = Surf(0.0, 0.0);
  if (cliffy > 0.0) {
    float churn = vegetationNoise(x, vec2(26.3, -9.9), 6, 16, 0.85, footprint);
    s.foam = cliffy * smoothstep(0.0, 0.2, churn + 0.12 - (height > 0.0 ? 0.5 : -0.2) * height) * (0.75 + 0.6 * churn);
  }
  float slope = clamp(length(uphill), 0.02, 0.4);
  float offshore = -height / slope;
  float exposure = 0.45 + 0.55 * smoothstep(-0.5, 0.7, dot(uphill, SWELL_DIR) / slope);
  float reach = exposure * (1.0 - smoothstep(0.3, 1.0, offshore / (SURF_WIDTH * exposure)));
  if (reach <= 0.0 || offshore < -1.9 * RUNUP * exposure) return s;
  float wide = vegetationNoise(x, vec2(14.2, -27.9), 6, 8, 0.6, footprint);
  float scallops = vegetationNoise(x, vec2(-33.1, 9.4), 8, 13, 0.6, footprint);
  // Langues de la dernière vague : lobes arrondis vers le haut de la plage, séparés par des pointes vers le large
  mat2 jacobian;
  float lobes = abs(hybridNoised(octaveSpace(x, 9, jacobian) - 14.3 + 0.4 * scallops, uOctCell[9], 0.8).x)
    + 0.5 * abs(hybridNoised(octaveSpace(x, 10, jacobian) + 6.9, uOctCell[10], 0.8).x);
  float tongue = offshore + exposure * RUNUP * clamp(0.25 + 0.5 * wide + 1.3 * lobes, 0.0, 1.9);
  s.film = smoothstep(0.0, max(0.25, footprint), tongue) * (1.0 - smoothstep(0.4, 0.9, height)) * (1.0 - 0.85 * cliffy);
  if (s.film <= 0.0) return s;
  float rank = (offshore + 16.0 * wide + 4.0 * scallops) / SURF_SPACING;
  float line = floor(rank);
  float behind = rank - line;
  float present = vegetationNoise(x, vec2(7.3, -3.9) * line + 50.3, 6, 8, 0.7, footprint);
  float strength = reach * smoothstep(-0.12, 0.35, present + 0.35 * reach) * smoothstep(-1.0, 3.0, offshore);
  // Le bord de la langue garde un ourlet, plus épais par endroits ; derrière lui, l'eau redescend presque claire
  float hem = (0.6 + 0.5 * exposure) * exp(-tongue / mix(0.4, 2.4, smoothstep(-0.3, 0.5, present + wide)));
  float lacing = min(max(1.3 * strength * exp(-4.5 * behind), hem), 1.1);
  if (lacing <= 0.04) return s;
  // Mousse : pleine par paquets près du front, puis percée de mailles de tailles inégales, aux cloisons d'épaisseur
  // variable et aux bords rongés, avec un grain de bulles
  float clots = vegetationNoise(x, vec2(41.9, 6.6), 10, 12, 0.8, footprint);
  float fray = vegetationNoise(x, vec2(-11.4, 52.7), 14, 17, 0.85, footprint);
  vec2 warp = 0.35 * vec2(clots, fray);
  float large = abs(hybridNoised(octaveSpace(x, 11, jacobian) + 3.7 + warp, uOctCell[11], 0.8).x);
  float small = abs(hybridNoised(octaveSpace(x, 13, jacobian) - 8.1 + warp, uOctCell[13], 0.8).x);
  float web = 1.0 - min((1.6 - 1.0 * clots) * large, (2.0 + 2.0 * clots) * small + 0.12);
  float cover = smoothstep(0.98 - lacing, 1.34 - lacing, web + 0.45 * fray + 0.35 * clots)
    * smoothstep(0.04, 0.2, lacing) * mix(0.45, 1.0, smoothstep(0.1, 0.7, lacing)) * (0.9 + 0.35 * fray);
  float detail = smoothstep(2.0 * footprint, 5.0 * footprint, 1.5);
  s.foam = max(s.foam, s.film * clamp(mix(0.5 * lacing, cover, detail), 0.0, 1.0));
  return s;
}

// ---------- Neige ----------

// Direction où souffle le vent dominant, qui dépose la neige sur les versants qu'il abrite (unitaire)
const vec2 SNOW_WIND = vec2(0.6, 0.8);

struct Snow {
  float cover;
  vec3 color;
  // Pente de sa surface, ajoutée à celle du relief
  vec2 slope;
};

// Part de neige que gardent les cimes, là où elles font face au ciel
const float SNOW_ON_TREES = 0.12;

// Neige en p, d'après les seules formes du relief. Son épaisseur se compte en mètres d'altitude au-dessus de la limite des
// neiges : elle augmente dans les creux et à l'abri du vent, diminue sur les croupes, au soleil et sur les pentes raides,
// et un bruit de 94 m à 9 cm en ronge le bord. Il y a de la neige là où elle est positive : le bord est net à toute
// échelle, et ce que le pixel ne montre plus de ce découpage devient une couverture partielle de même moyenne.
// pebbles : part du sol couverte de pierres, qui percent la neige mince
Snow snowCover(vec3 p, Surface s, vec3 c, float pebbles, float footprint, float depthFootprint) {
  Snow snow = Snow(0.0, vec3(0.0), vec2(0.0));
  float above = p.y - uSnow - SNOW_LINE_SHIFT - SNOW_DESERT_RISE * c.y;
  if (above < -SNOW_REACH) return snow;
  // Vallons et couloirs plus étroits que 750 m, puis vallées et croupes plus larges
  float hollow = s.broadHeight - s.height;
  // Dans un erg, seule compte l'altitude : ni creux ni versant abrité n'y retient la neige
  float relieved = 1.0 - ergWeight(c.y);
  hollow *= relieved;
  // Le fond d'un trou garde au moins la neige de ses bords : sans le second terme, elle n'y formerait qu'un anneau. Les bosses
  // en perdent sur les versants et les arêtes, non sur les sommets et plateaux doux, où l'altitude l'emporte
  float ridge = mix(0.6, 4.0, smoothstep(0.03, 0.2, 1.0 - s.coarse.y)) * (1.0 - smoothstep(150.0, 600.0, above));
  hollow = (hollow > 0.0 ? SNOW_HOLLOW : ridge) * hollow / (1.0 + abs(hollow) / 40.0) + max(hollow, 0.0);
  float valley = s.valleyHeight - s.broadHeight;
  valley = (valley > 0.0 ? 300.0 : 120.0) * valley / (500.0 + abs(valley));
  float sunward = dot(s.coarse.xz, normalize(uSunDir.xz + 1e-4));
  float depth = above + valley + hollow - relieved * (SNOW_SUN * sunward - SNOW_WIND_DRIFT * dot(s.coarse.xz, SNOW_WIND));
  // Pente que la neige tient : plus raide dans les creux, et un peu plus en altitude. La normale fine ne fait qu'ôter de la
  // neige : elle n'en pose pas en réseau sur les parois. De près, elle suit les cassures de la roche, que la neige comble
  float bridged = (0.23 + 0.4 * s.wall) * (1.0 - smoothstep(0.7, 4.0, footprint));
  float hold = SNOW_STEEPNESS * (min(s.coarse.y, s.normal.y + 0.12 + bridged) - 0.6 - 0.05 * s.cavity + min(above * 0.0002, 0.1)) + 0.5 * hollow;
  depth = min(depth, hold);
  if (depth < -SNOW_REACH) return snow;

  // Sur les versants, une octave sur deux s'allonge dans la pente : la neige y descend en langues
  float incline = smoothstep(0.03, 0.15, 1.0 - s.coarse.y);
  vec2 contour = SNOW_TONGUES * normalize(vec2(-s.coarse.z, s.coarse.x) + 1e-5);
  // La neige a une épaisseur : vu en rasant, son bord s'écrase moins que le sol
  float edge = sqrt(footprint * depthFootprint);
  float relief = 0.0, crust = 0.0, runs = 0.0, variance = 0.25;
  // Pente de l'épaisseur, et pente des bosses de la neige, de même raideur à toute échelle
  vec2 taper = vec2(0.0), bumps = vec2(0.0), wobble = vec2(0.0);
  vec2 q = p.xz / uScale;
  mat2 jacobian = mat2(1.0 / uScale);
  float wavelength = uScale, amplitude = SNOW_FRAY;
  for (int i = 0; i <= SNOW_LAST_OCTAVE + uZero; i++) {
    if (i >= SNOW_FIRST_OCTAVE) {
      float fade = smoothstep(1.5 * edge, 3.0 * edge, wavelength);
      if (fade > 0.0) {
        vec2 x = uOctFrac[i] + q + vec2(-37.4, 61.2) + 0.35 * wobble;
        vec3 n = hybridNoised(x, uOctCell[i], 0.8);
        bumps += fade * wavelength * (transpose(jacobian) * n.yz);
        crust += fade * n.x;
        float strength = (i & 1) == 1 ? incline * smoothstep(3.0 * edge, 6.0 * edge, wavelength) : 0.0;
        if (strength > 0.0) {
          // Langues par endroits, d'espacement inégal et aux bords ondulés, sans quoi elles feraient un peigne
          float present = strength * smoothstep(-0.2, 0.7, n.x + wobble.x);
          vec3 tongue = gullyNoised(x, uOctCell[i] + 7919u, (0.8 + 0.8 * wobble.x) * wavelength * (jacobian * contour), 0.0);
          n = (1.0 - 0.4 * strength) * n + present * tongue;
          runs += fade * present * tongue.x;
          bumps += 0.15 * fade * present * wavelength * (transpose(jacobian) * tongue.yz);
        }
        wobble = vec2(n.x, wobble.x);
        relief += fade * amplitude * n.x;
        taper += fade * amplitude * (transpose(jacobian) * n.yz);
      }
      variance += (1.0 - fade * fade) * 0.12 * amplitude * amplitude;
      amplitude *= SNOW_FRAY_GAIN;
      // Dans une pente, l'altitude varie plus vite : il faut un bruit fin plus ample pour ronger autant le bord
      if (i == 8) amplitude *= 1.0 + 0.7 * incline;
    }
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }
  float width = 1.7 * sqrt(variance);
  float thickness = depth + relief - SNOW_PEBBLES * pebbles;
  snow.cover = smoothstep(-width, width, thickness);
  if (snow.cover <= 0.0) return snow;
  // Névé gris et sale près du bord, neige fraîche au-dessus, où les plaques croûtées par le vent sont
  // un peu plus mates, et que rayent les coulées
  float fresh = smoothstep(0.0, 300.0, depth + relief);
  vec3 firn = mix(vec3(0.36, 0.35, 0.33), vec3(0.62, 0.625, 0.62), smoothstep(-width, 45.0, thickness));
  snow.color = mix(firn, vec3(0.85, 0.88, 0.92) * (1.0 + 0.05 * crust + 0.05 * runs), fresh);
  // Bosses et creux du vent, sastrugi à plat, et bourrelet arrondi au bord
  snow.slope = SNOW_BUMPS * bumps + smoothstep(0.75, 0.9, s.coarse.y) * sastrugi(p.xz, depthFootprint);
  // Les faces au vent, décapées, sont plus claires que celles où la poudre se dépose : le relief se lit même à l'ombre
  snow.color *= 1.0 + clamp(0.8 * dot(snow.slope, SNOW_WIND), -0.12, 0.12);
  vec2 rim = SNOW_RIM / SNOW_RIM_WIDTH * exp(-max(thickness, 0.0) / SNOW_RIM_WIDTH) * taper;
  snow.slope += rim / (1.0 + length(rim));
  return snow;
}

// detailed : plantes, brins, pierres et écume un à un tout près ; sinon (reflets) les plantes gardent leur teinte moyenne et le
// reste est omis, ce qui allège tout le shader
vec3 terrainAlbedo(vec3 p, vec3 c, inout Surface s, float t, bool detailed) {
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
  float coastal = seaCoast(c.x);
  // Côte à falaise : au pied, éboulis à la place de la plage, roche mouillée et algues entre les marées
  float cliffy = 0.0, rubble = 0.0;
  if (coastal > 0.0 && c.z > 0.0 && p.y < uWater + 1.3 * CLIFF_HEIGHT) {
    float lift = cliffHeight(p.xz, c.z);
    cliffy = coastal * smoothstep(3.0, 12.0, lift);
    // Le pied reste sous la mi-hauteur de la falaise ; au-dessus, c'est son plateau
    float foot = min(0.6 * lift, 12.0);
    rubble = cliffy * (1.0 - s.wall) * (1.0 - smoothstep(0.7 * foot, foot + 0.01, p.y - uWater));
  }

  // Nuances du sable, de 375 m à 6 m
  float sandVariation = flatVariation;
  if (desert > 0.0 || c.x < 0.3) sandVariation += 0.6 * vegetationNoise(p.xz, vec2(27.7, -15.1), 7, 10, 0.7, depthFootprint);

  // Sable des ergs, entre les dunes duquel affleure le sol dur (reg). Les faces les plus raides (jusqu'à 53°) restent du sable
  float erg = ergWeight(desert);
  float dunes = 0.0;
  if (erg > 0.0) {
    float depth = duneSand(p.xz, uScale * exp2(-lod(t)), erg * duneWeight(c.x, desert), 1.0, p.y - uWater);
    // Le pied des dunes s'étale plus ou moins loin sur le sol dur
    dunes = smoothstep(0.1, 0.8, depth * (1.0 + 0.8 * sandVariation)) * smoothstep(0.45, 0.6, gentleSlope);
  }
  // Haut des plages des côtes marines
  float beachTop = uWater + 0.5 + 3.5 * (0.5 + 0.5 * flatVariation);
  Plants plants = Plants(0.0, vec3(0.0), vec3(0.0), 0.0, 1.0);
  // Sous une couche de sable complète, ni roche ni végétation ne se voient
  bool buried = erg >= 1.0 && dunes >= 1.0;
  float steepVariation = buried || steep <= 0.0 ? 0.0 : rockVariation(p);
  vec3 col = vec3(0.0);
  vec3 micro = vec3(0.0);
  Hillside hill = Hillside(vec3(0.0), 0.0, 0.0, 0.0, 0.0);
  // Part couverte de pierres, qui percent la neige mince
  float pebbles = 0.0;
  // Part du pixel que couvrent les arbres seuls, et lumière qu'ils laissent au sol : ils dépassent de la neige
  float treeCover = 0.0, treeGround = 1.0;
  if (!buried) {
    float variation = mix(flatVariation, steepVariation, steep);
    // Creux et bosses de 375 m et moins, à toute distance : positif dans les vallons, négatif sur les croupes
    float valley = clamp((s.broadHeight - s.height) / 30.0, -1.0, 1.0);

    // Sol vivant : là où les formes (et non le détail du pixel) sont peu pentues, davantage dans les creux, sous la limite
    // de végétation, hors désert. L'aridité n'y rend pas l'herbe transparente : elle l'éclaircit, plaque par plaque
    // (turf : part de gazon), sur un sol clair
    float gentle = mix(s.normal.y, s.coarse.y, 0.75) - 0.06 * s.cavity + 0.04 * variation;
    float vegetation = smoothstep(0.8, 0.93, gentle) * (1.0 - smoothstep(0.55, 0.9, desert))
      * (1.0 - smoothstep(uVegetation - 200.0, uVegetation + 200.0, p.y + variation * 250.0));
    // Grève des lacs et des rivières : l'herbe y laisse place au gravier et à la vase, d'autant plus loin que la rive est
    // plate et le bruit généreux ; rien sur les berges raides
    float strand = 0.0, strandNoise = 0.0;
    if (coastal < 1.0 && p.y < uWater + 3.5) {
      strandNoise = vegetationNoise(p.xz, vec2(33.8, -12.6), 6, 13, 0.75, depthFootprint);
      float top = uWater + 0.7 + 2.2 * strandNoise;
      strand = (1.0 - coastal) * smoothstep(0.93, 0.985, s.coarse.y) * (1.0 - smoothstep(top - 0.12, top + 0.12, p.y));
    }
    // Au sommet des falaises, l'herbe s'arrête en liseré rongé, tant qu'il couvre plus d'un pixel
    float rim = 1.0 - smoothstep(0.7, 1.4, depthFootprint);
    if (cliffy > 0.0 && rubble <= 0.0 && rim > 0.0) {
      float ragged = vegetationNoise(p.xz, vec2(9.1, -44.6), 9, 14, 0.8, depthFootprint);
      // Le bord est proche si le sol plonge à quelques mètres dans la pente. Les deux altitudes ont le même détail : celle
      // de p n'est exacte qu'à la précision d'impact du rayon, de plusieurs mètres au loin
      vec2 beyond = p.xz + normalize(s.coarse.xz + 1e-6) * max(4.0 + 18.0 * ragged, 0.3);
      float octaves = min(lod(t), 9.0), wallSlope;
      vec2 edge;
      for (int i = 0; i < 2 + uZero; i++) edge[i] = terrain(i == 0 ? p.xz : beyond, c, octaves, wallSlope);
      float drop = edge.x - edge.y;
      vegetation *= 1.0 - rim * smoothstep(1.5, 4.0, drop);
    }
    vegetation *= (1.0 - strand) * (1.0 - rubble);
    // Les plantes ont du relief : vues de biais, elles s'écrasent moins que le sol, et s'effacent selon l'empreinte moyenne
    float plantFootprint = sqrt(footprint * depthFootprint);
    // Plaques d'herbe de 95 m à 6 m
    float patches = vegetation > 0.0 ? vegetationNoise(p.xz, vec2(-41.7, 23.9), 6, 10, 0.85, plantFootprint) : 0.0;
    float turf = vegetation;
    if (desert > 0.0) turf *= smoothstep(-0.15, 0.15, 0.4 - 1.6 * desert + patches + 0.3 * flatVariation + 0.4 * valley);

    if (c.x > HILL_LEVEL[0] && s.wall < 1.0) {
      hill = hillside(p, c, s.hill, flatVariation, plantFootprint, footprint * uDetail);
      hill.slope *= 1.0 - s.wall;
      // L'herbe ne laisse percer la roche que par endroits
      turf *= 1.0 - max(hill.ledge, 0.7 * hill.scree * smoothstep(-0.2, 0.3, patches + 0.5 * flatVariation));
    }

    if (turf < 1.0) {
      // Sous la terre d'une steppe, il n'en paraît que des pierres : sa teinte moyenne suffit
      bool exposed = vegetation < 1.0 || desert < 0.2;
      // Roche : gris froid en climat tempéré (sol nu plus brun hors des pentes raides), brun-rouge en climat aride,
      // tachée à plusieurs échelles
      float stain = exposed ? rockStain(p, footprint) : 0.0;
      float tone = clamp(0.5 + 0.35 * variation + 0.35 * stain, 0.0, 1.0);
      col = mix(
        mix(vec3(0.065, 0.068, 0.068), vec3(0.17, 0.17, 0.165), tone) * mix(vec3(0.8, 0.77, 0.72), vec3(1.0), steep),
        mix(vec3(0.2, 0.1, 0.055), vec3(0.36, 0.2, 0.11), tone),
        desert
      );

      // Strates sur les pentes raides, absentes par endroits, et cachées par les débris là où la paroi s'adoucit
      float bedding = steep * smoothstep(-0.25, 0.3, steepVariation) * (1.0 - smoothstep(0.6, 0.85, s.normal.y))
        * smoothstep(2.0 * footprint, 6.0 * footprint, STRATA_THICKNESS);
      // Sur un banc, les lits se voient sur toute la face
      bedding = max(bedding, 0.8 * hill.ledge * smoothstep(2.0 * footprint, 6.0 * footprint, STRATA_THICKNESS));
      if (bedding > 0.0) {
        float bed = bedding * strataTone(p, 0.35 * steepVariation + 0.25 * stain, footprint);
        col *= 1.0 + bed * vec3(0.32, 0.27, 0.2);
      }

      // Roche nue des parois, matière comprise
      float rocky = max(max(steep, s.wall), hill.ledge);
      if (rocky > 0.0) micro = rockMatter(p, normalize(s.normal - hill.ledge * hill.slope), stain, sqrt(footprint * depthFootprint), rocky, col);

      // Lichens : taches gris-vert sur la roche tempérée, sous la limite de la végétation
      float lichen = (1.0 - desert) * (1.0 - smoothstep(uVegetation, uVegetation + 800.0, p.y));
      if (lichen > 0.0 && exposed) {
        lichen *= smoothstep(-0.1, 0.4, rockVariation(p + 31.7));
        col *= mix(vec3(1.0), vec3(0.8, 0.9, 0.72), 0.6 * lichen);
      }
    }

    // Grève et éboulis
    if (strand > 0.0) col = mix(col, mix(STRAND_COLOR, STRAND_DRY_COLOR, desert) * (1.0 + 0.5 * strandNoise), 0.85 * strand);
    col = mix(col, vec3(0.2, 0.19, 0.17), 0.7 * rubble);

    // Sol nu hors des parois : terre et cailloutis, semés de pierres en plaques et en coulées dans la pente, plus
    // grosses et plus nombreuses au pied des versants et dans les creux
    float bare = turf < 1.0 ? 1.0 - steep : 0.0;
    if (bare > 0.0) {
      float clods;
      vec3 ground = bareGround(p.xz, depthFootprint, clods);
      float slide = 0.0;
      float slideCell = uScale / exp2(float(STONE_SLIDE_OCTAVE));
      float slideFade = smoothstep(2.0 * depthFootprint, 4.0 * depthFootprint, 0.25 * slideCell);
      float incline = smoothstep(0.03, 0.15, 1.0 - s.coarse.y);
      if (detailed && slideFade * incline > 0.0) {
        vec2 across;
        slide = slideFade * incline * avalancheStreaks(p.xz, STONE_SLIDE_OCTAVE, normalize(s.coarse.xz + 1e-5), across).x;
      }
      // Vers les parois et sous l'herbe, les pierres rapetissent et disparaissent, sans devenir transparentes
      float density = 0.1 - 1.8 * steep - s.wall - 1.5 * turf * turf + 0.6 * incline + 0.25 * valley + 1.4 * slide + clods + 0.6 * hill.scree - 1.5 * hill.ledge
        + 0.25 * strand + 0.75 * rubble
        // Ni sur une face raide du détail, où elles s'étireraient en dents
        - 2.5 * (1.0 - smoothstep(0.5, 0.72, s.normal.y));
      Stones stones = Stones(0.0, vec2(0.0), 1.0, 1.0);
      // Soleil dans le plan du versant, repéré par ses axes horizontaux redressés
      float sunHeight = dot(uSunDir, s.coarse);
      vec2 sunPlane = uSunDir.xz - s.coarse.xz * (uSunDir.y + sunHeight) / (1.0 + s.coarse.y);
      vec3 sun = vec3(normalize(sunPlane + 1e-5), max(sunHeight, 0.0) / max(length(sunPlane), 1e-3));
      float chunky = smoothstep(HILL_LEVEL[0], HILL_LEVEL[1], c.x);
      for (int i = 0; detailed && i < STONE_DENSITY.length() + uZero; i++) {
        float local = i < 3 ? 0.5 * rubble - 0.4 * strand - 0.35 * vegetation * smoothstep(0.0, 0.2, desert) : 0.0;
        addStones(p.xz, STONE_OCTAVE + i, min(density + STONE_DENSITY[i] + local, 1.0), chunky, s.coarse, sun, plantFootprint, stones);
      }
      bare *= (1.0 - s.wall) * (1.0 - hill.ledge);
      // Sol clair des steppes : terre pâle et croûtes blanchies par plaques, que les pierres percent
      if (desert > 0.0) {
        vec3 soil = mix(vec3(0.27, 0.19, 0.11), vec3(0.43, 0.33, 0.2), smoothstep(-0.7, 0.8, 0.8 * patches + 0.4 * flatVariation - 0.5 * valley + 0.06 * ground.x));
        float earth = vegetation * smoothstep(0.0, 0.2, desert) * (1.0 - stones.cover);
        // Les pierres y sont poussiéreuses, à peine plus sombres que lui
        col = mix(col, 0.75 * soil, 0.65 * vegetation * smoothstep(0.0, 0.2, desert) * stones.cover);
        col = mix(col, soil, earth);
        // Terre battue, moins bosselée que les versants
        ground.yz *= 1.0 - 0.6 * earth;
      }
      col *= (1.0 + bare * (0.1 * ground.x + 0.2 * slide)) * stones.tint;
      // Pente dans le plan du versant, ramenée en 3D
      vec2 g = sideways * stones.slope + bare * (1.0 - stones.cover) * ground.yz;
      float rise = dot(s.coarse.xz, g);
      g -= s.coarse.xz * rise / (1.0 + s.coarse.y);
      micro = (1.0 - stones.cover) * micro + vec3(g.x, -rise, g.y);
      s.sunlit = mix(1.0, stones.sunlit, sideways);
      pebbles = stones.cover;
      // Celles qui restent dépassent de l'herbe
      turf *= 1.0 - stones.cover;
    }

    // Fissures des bancs de roche
    col *= 1.0 - 0.25 * hill.crack;
    // Croûte sombre du désert en plaques, entre des coulées de terre plus claire
    float crust = desert * bare * smoothstep(HILL_LEVEL[0], HILL_LEVEL[1], c.x) * (1.0 - vegetation)
      * (1.0 - smoothstep(2.0, 12.0, depthFootprint));
    if (crust > 0.0) {
      float varnish = vegetationNoise(p.xz, vec2(58.2, -17.4), 6, 11, 0.85, depthFootprint) - 0.35 * hill.relief - 0.7 * flatVariation - 0.1;
      col *= mix(vec3(1.0), mix(vec3(1.07, 1.08, 1.09), vec3(0.8, 0.77, 0.78), smoothstep(-0.1, 0.3, varnish)), crust);
    }

    if (vegetation > 0.0) {
      // Herbe : plaques fraîches, sèches ou plus sombres, d'espèces différentes
      float dryness = clamp(0.45 + 0.45 * flatVariation + 0.95 * patches - 0.35 * valley, 0.0, 1.0);
      vec3 grass = mix(vec3(0.06, 0.1, 0.03), vec3(0.17, 0.155, 0.07), dryness);
      // Vers le désert, elle sèche en steppe paille
      float dry = smoothstep(0.0, 0.45, desert);
      grass = mix(grass, vec3(0.2, 0.16, 0.075), dry);

      // Forêt : massifs dont la couverture varie selon les régions, plutôt dans les vallons et sur les versants
      // que sur les croupes, aux lisières découpées, où les arbres s'espacent
      float region = vegetationNoise(p.xz, vec2(-73.1, 12.4), 1, 2, 0.6, depthFootprint);
      float edges = vegetationNoise(p.xz, vec2(31.9, -57.3), 4, 8, 0.6, plantFootprint);
      float hillside = 1.0 - smoothstep(0.93, 0.995, s.coarse.y);
      float woods = 0.6 * edges + region + 0.5 * valley + 0.2 * hillside - 0.25;
      float treeLine = 1.0 - smoothstep(uVegetation - 700.0, uVegetation - 100.0, p.y + 250.0 * edges);
      // Au loin, où les arbres ne se voient plus un à un : lisière nette, et grain de la canopée (groupes de houppiers et
      // trouées de 47 à 12 m), gardé jusqu'à deux pixels
      float far = smoothstep(0.8, 3.0, plantFootprint);
      float canopy = far > 0.0 && woods > -0.2 ? far * vegetationNoise(p.xz, vec2(64.3, 18.8), 7, 9, 1.0, 0.6 * plantFootprint) : 0.0;
      woods += 0.25 * canopy;
      float forest = smoothstep(-0.04 + 0.07 * far, 0.16 - 0.07 * far, woods) * (1.0 - 0.7 * smoothstep(0.25, 0.6, -canopy)) * treeLine * (1.0 - smoothstep(0.05, 0.7, desert));
      // Arbres isolés autour des massifs et dans les vallons
      float trees = vegetation * (forest + (1.0 - forest) * treeLine * (1.0 - smoothstep(0.1, 0.5, desert))
        * (0.12 * smoothstep(-0.45, 0.05, woods) + 0.01));
      // En steppe, des fourrés serrés dans les creux et par plaques, clairsemés ailleurs ; ils s'effacent vers le désert
      float thicket = (0.1 + 0.7 * smoothstep(-0.4, 1.0, patches + 0.7 * flatVariation + 0.9 * valley))
        * (1.0 - smoothstep(0.45, 0.85, desert));
      // Vers la plage, le massif s'éclaircit et finit en buissons
      float inland = 1.0 - coastal * (1.0 - smoothstep(beachTop + 0.2, beachTop + 1.4, p.y));
      trees *= inland;
      float bushes = vegetation * (1.0 - forest)
        * mix(0.05 + 0.12 * smoothstep(-0.3, 0.1, woods + 0.3 * patches) + 0.1 * valley, thicket, dry);
      float tufts = vegetation * clamp(0.55 * (1.0 - smoothstep(0.35, 0.85, desert)) + 0.3 * patches + 0.2 * valley, 0.0, 1.0) * dry;
      // Futaies plus ou moins claires, et résineux en altitude
      float conifers = smoothstep(350.0, 900.0, p.y + 300.0 * flatVariation);

      // Gazon, plus haut par plaques, sombre sous les arbres d'un massif (8 m environ)
      float shaded = forest * plantPresence(vec3(p.x, p.y - uCamY, p.z), view, s.coarse, 8.0);
      vec3 lawn = detailed && turf > 0.0 ? meadow(p.xz, 0.4 + 0.25 * patches, s.coarse, view, plantFootprint) : MEADOW_MEAN;
      col = mix(col, grass * mix(0.15, 1.9, lawn.x) * (1.0 + 0.9 * lawn.z) * mix(1.0, 0.3, shaded), turf);
      // Tiges sèches parmi les vertes
      col *= mix(vec3(1.0), vec3(1.6, 1.35, 0.9), turf * dryness * smoothstep(0.2, 0.45, lawn.z));
      // Fleurs éparses, au sommet des brins, par plaques blanches ou jaunes
      float flower = step(0.475, lawn.z) * smoothstep(0.45, 0.6, lawn.x) * turf * (1.0 - forest) * smoothstep(0.0, 0.3, patches);
      col = mix(col, mix(vec3(0.6, 0.6, 0.55), vec3(0.6, 0.45, 0.05), step(0.0, flatVariation)), flower);
      micro *= 1.0 - turf;
      s.sunlit = mix(s.sunlit, lawn.y, turf);

      vec3 leaf = mix(vec3(0.070, 0.105, 0.043), vec3(0.044, 0.081, 0.037), conifers) * (1.0 + 0.8 * patches + 0.25 * flatVariation + 1.3 * canopy);
      leaf = mix(leaf, vec3(0.095, 0.1, 0.045), dry);
      vec3 shrub = mix(vec3(0.07, 0.1, 0.035), vec3(0.13, 0.12, 0.06), dry);
      // Des plus hautes aux plus basses : arbres, jeunes arbres des massifs, buissons, touffes de deux tailles. Une
      // boucle plutôt que des appels successifs : dupliqué, le code ralentirait tout le shader
      float densities[PLANT_OCTAVES.length()] = float[](trees, vegetation * forest * mix(0.6, 1.0, inland), bushes, 0.6 * tufts, tufts);
      for (int layer = 0; layer < densities.length() + uZero; layer++) {
        if (layer == 2) {
          treeCover = plants.cover;
          treeGround = plants.ground;
        }
        if (densities[layer] <= 0.0 || plants.cover > 0.98) continue;
        Species species = Species(vec2(0.25, 0.5), mix(1.2, 1.9, conifers), 0.9, 0.25 * leaf, leaf, 0.0);
        if (layer == 2) species = Species(vec2(0.14, 0.45), 0.85, 0.6, 0.35 * shrub, shrub, 0.0);
        else if (layer > 2) species = Species(vec2(0.2, 0.48), 0.95, 0.1, 0.45 * grass, 1.2 * grass, 1.0);
        addPlants(p.xz, PLANT_OCTAVES[layer], uint(PLANT_SCALES[layer]), species, densities[layer], s.coarse, view, plantFootprint, footprint,
          p.y - uCamY, detailed, plants);
      }
    }
  }


  // Versants : creux plus sombres que les croupes, sous l'herbe comprise
  col *= 1.0 + 0.5 * hill.relief;
  micro += hill.slope;

  // Plages des côtes marines (pas des lacs), de largeur variable, plaines arides, et ergs. L'herbe y avance en langues et
  // en touffes, à bord net
  float beach = 0.0;
  if (cliffy < 1.0 && coastal > 0.0 && p.y < beachTop + 2.0) {
    float front = p.y + 1.2 * vegetationNoise(p.xz, vec2(-22.9, 47.3), 7, 14, 0.75, depthFootprint);
    beach = coastal * (1.0 - cliffy) * (1.0 - smoothstep(beachTop - 0.12, beachTop + 0.12, front));
  }
  // Dans les plaines arides, le sable arrive par nappes, de plus en plus serrées
  float drift = desert > 0.0 ? smoothstep(-0.08, 0.08, desert * lowland(c.x) - 0.6 + 0.35 * sandVariation) : 0.0;
  float sand = max(beach, drift) * smoothstep(0.6, 0.85, gentleSlope);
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
  // Le sable recouvre les plantes
  float above = 1.0 - smoothstep(0.3, 0.6, sand);
  s.sunlit = mix(s.sunlit, 1.0, sand);
  if (sand > 0.0) {
    vec3 sandColor = vec3(0.0);
    if (erg < 1.0) {
      // Sable de plage beige doré, sable aride ocre
      sandColor = mix(vec3(0.76, 0.63, 0.41), vec3(0.68, 0.38, 0.16), desert) * (0.94 + 0.14 * sandVariation)
        * (1.0 + 0.09 * beach * vegetationNoise(p.xz, vec2(16.5, 38.2), 11, 18, 0.9, depthFootprint));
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

  // Rive : sable ou terre plus sombres juste au-dessus de l'eau, jusqu'à la limite des dernières vagues. Le sable humide
  // reste un peu plus sombre jusqu'à la laisse de mer, traînée de débris interrompue ; la dernière vague y monte encore
  float height = p.y - uWater;
  if (height < 3.0) {
    float wave = vegetationNoise(p.xz, vec2(3.9, 71.2), 7, 13, 0.65, depthFootprint);
    float lap = vegetationNoise(p.xz, vec2(-7.7, 25.1), 11, 15, 0.8, depthFootprint);
    float shore = max(coastal, erg);
    float runup = mix(0.3, 0.6, shore) * (1.0 + 0.8 * wave + 0.5 * lap);
    float wet = 1.0 - smoothstep(0.8 * runup, runup, height);
    col *= 1.0 - 0.38 * wet;
    if (rubble > 0.0 || (cliffy > 0.0 && s.wall > 0.0)) {
      // Zone des marées : roche noircie, algues brunes et vertes, plus haut par endroits
      float tide = cliffy * (1.0 - smoothstep(1.2 + 1.2 * wave, 2.2 + 1.2 * wave, height));
      col *= mix(1.0, 0.8, tide);
      col *= mix(vec3(1.0), vec3(0.62, 0.57, 0.36), tide * smoothstep(-0.1, 0.35, lap + 0.4 * wave + 0.4 - 0.4 * height));
    }
    if (beach > 0.0) {
      float line = height - 1.15 - 0.45 * wave;
      float damp = 1.0 - smoothstep(-0.04, 0.04, line);
      col *= 1.0 - 0.13 * beach * (1.0 - wet) * damp;
      // Ruissellement : fines rigoles dans la pente du sable humide
      float rillFade = smoothstep(2.0 * depthFootprint, 5.0 * depthFootprint, 0.15);
      if (detailed && rillFade * damp > 0.0) {
        vec2 across;
        float rill = avalancheStreaks(p.xz, 13, normalize(s.coarse.xz + 1e-5), across).x;
        col *= 1.0 + 0.08 * beach * rillFade * damp * (1.0 - erg) * rill;
      }
      float debris = vegetationNoise(p.xz, vec2(-9.6, 13.7), 11, 16, 0.9, depthFootprint);
      float wrack = (1.0 - smoothstep(0.03, 0.13, abs(line + 0.15 * debris))) * smoothstep(0.1, 0.3, debris + 0.3 * wave)
        * smoothstep(2.0 * depthFootprint, 4.0 * depthFootprint, 1.5);
      col = mix(col, vec3(0.09, 0.07, 0.045), 0.75 * beach * (1.0 - erg) * wrack);
      // Galets et coquilles en semis, plus serrés le long de la laisse de mer
      float scatter = 0.08 + 0.5 * lap + 0.3 * wave + 0.45 * exp(-6.0 * abs(line)) - 0.3 * erg;
      Stones shells = Stones(0.0, vec2(0.0), 1.0, 1.0);
      vec3 sun = vec3(normalize(uSunDir.xz + 1e-5), uSunDir.y / max(length(uSunDir.xz), 1e-3));
      for (int i = 0; detailed && i < 3 + uZero; i++) addStones(p.xz, BEACH_STONE_OCTAVE + i, scatter, 0.0, s.coarse, sun, sqrt(footprint * depthFootprint), shells);
      if (shells.cover > 0.0 || shells.sunlit < 1.0) {
        col = mix(col, mix(vec3(0.3, 0.27, 0.23), vec3(0.7, 0.66, 0.58), smoothstep(0.9, 1.15, shells.tint)), 0.8 * beach * shells.cover);
        col *= mix(1.0, shells.tint, 0.7 * beach);
        s.sunlit = min(s.sunlit, mix(1.0, shells.sunlit, beach));
        micro.xz = mix(micro.xz, shells.slope, beach * shells.cover);
      }
    }
    // Dernière vague : film transparent et son ourlet d'écume, dans le prolongement de l'eau
    if (detailed && coastal > 0.0) {
      Surf edge = surf(p.xz, height, -s.coarse.xz / s.coarse.y, cliffy, sqrt(footprint * depthFootprint));
      edge.film *= 1.0 - s.wall;
      s.gloss = coastal * edge.film;
      col = mix(col, mix(col, vec3(0.4, 0.35, 0.25), beach), 0.7 * s.gloss);
      col = mix(col, vec3(0.75), 0.85 * coastal * (1.0 - s.wall) * edge.foam);
      s.gloss *= 1.0 - edge.foam;
      s.sunlit = mix(s.sunlit, 1.0, s.gloss * beach);
      micro *= 1.0 - s.gloss * beach;
    }
    // Lacs : l'eau clapote en festons sur quelques décimètres
    float lapping = (1.0 - shore) * (1.0 - smoothstep(0.0, 0.03, height - 0.05 - 0.11 * lap));
    s.gloss = max(s.gloss, lapping * (1.0 - smoothstep(0.1, 0.3, 1.0 - s.coarse.y)));
  }

  Snow snow = snowCover(p, s, c, pebbles, footprint, depthFootprint);
  if (snow.cover > 0.0) {
    micro = mix(micro, vec3(snow.slope.x, 0.0, snow.slope.y), snow.cover);
    s.sunlit = mix(s.sunlit, 1.0, snow.cover);
    col = mix(col, snow.color, snow.cover);
    s.snow = snow.cover;
  }
  // La neige comble une partie des cassures des parois
  s.normal = normalize(mix(s.normal, s.coarse, 0.5 * s.wall * snow.cover) - micro);
  // Plantes, par-dessus le sol, et leur ombre
  if (plants.cover > 0.0 || plants.ground < 1.0) {
    // La neige enfouit herbes et buissons ; elle poudre le dessus des arbres. plants.color et plants.normal sont déjà
    // pondérés par la part couverte
    float covered = smoothstep(0.3, 0.6, snow.cover);
    above *= mix(1.0, treeCover / max(plants.cover, 1e-3), covered);
    plants.ground = mix(plants.ground, treeGround, covered);
    float facing = smoothstep(0.2, 0.9, plants.normal.y / max(plants.cover, 1e-3));
    plants.color = mix(plants.color, snow.color * plants.cover, SNOW_ON_TREES * covered * facing);
    // L'éclat rasant ne vient que du sol
    s.snow *= 1.0 - above * plants.cover;
    float bare = 1.0 - above * plants.cover;
    col = bare * col + above * plants.color;
    s.normal = normalize(bare * s.normal + above * plants.normal);
    s.sunlit = bare * s.sunlit * mix(1.0, plants.ground, above) + above * plants.sunlit;
  }
  return col;
}

vec3 shadeTerrain(vec3 p, float t, int shadowSteps, bool detailed) {
  Fields fields = fieldsAt(p.xz);
  vec3 c = climate(fields.value);
  Surface s = surfaceAt(p, fields, c, t);
  vec3 albedo = terrainAlbedo(p, c, s, t, detailed);
  vec3 n = s.normal;
  float dif = max(dot(n, uSunDir), 0.0) * s.sunlit;
  float shadow = dif > 0.0 ? softShadow(p + n * max(0.05, t * pixelAngle * 2.0), uSunDir, t, shadowSteps, fields) : 0.0;
  vec3 sun = sunCol * SUN_IRRADIANCE * cloudShade(p, c);
  // Les creux reçoivent moins de ciel et de lumière renvoyée
  float occlusion = clamp(1.0 + 0.6 * s.cavity, 0.55, 1.0);
  vec3 skyLevel;
  vec3 skyLight = skyIrradiance(p.y, n, skyLevel) * occlusion;
  // Le nuage qui cache le soleil diffuse vers le sol une partie de sa lumière
  skyLight += (sunCol * SUN_IRRADIANCE - sun) * max(uSunDir.y, 0.0) * 0.3 * (0.5 + 0.5 * n.y) * occlusion;
  // Lumière renvoyée (albédo moyen d'environ 0,15) par le sol plat alentour, éclairé par le soleil et le ciel, et,
  // pour un versant tourné à l'opposé du soleil, par les versants d'en face qui reçoivent le soleil de face
  vec3 ground = sun * max(uSunDir.y, 0.0) + skyLevel;
  vec3 antiSun = normalize(vec3(-uSunDir.x, 0.0, -uSunDir.z) + vec3(1e-4, 0.0, 0.0));
  vec3 slopes = sun * 0.8;
  vec3 bounce = (ground * clamp(0.5 - 0.5 * n.y, 0.0, 1.0) + slopes * max(dot(n, antiSun), 0.0)) * 0.15 * occlusion;
  vec3 light = albedo * (sun * dif * shadow + skyLight + bounce);
  vec3 rd = normalize(vec3(p.x, p.y - uCamY, p.z));
  if (s.snow > 0.0 && dif * shadow > 0.0) {
    // Éclat rasant de la neige tassée, vers le soleil
    float nh = max(dot(n, normalize(uSunDir - rd)), 0.0);
    float cosView = max(dot(-rd, n), 0.05);
    float lobe = SNOW_GLOSS / (3.14159 * pow(nh * nh * (SNOW_GLOSS - 1.0) + 1.0, 2.0));
    float sheen = lobe * (0.02 + 0.98 * pow(1.0 - max(dot(normalize(uSunDir - rd), uSunDir), 0.0), 5.0)) / (4.0 * max(cosView, 0.2));
    light += s.snow * sun * dif * shadow * sheen;
  }
  if (s.gloss > 0.0) {
    float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(-rd, s.coarse), 0.0), 5.0);
    vec3 r = reflect(rd, s.coarse);
    light = mix(light, sky(normalize(vec3(r.x, abs(r.y) + 0.05, r.z)), 0.0), s.gloss * fresnel);
  }
  return light;
}

// ---------- Eau ----------

// Pente du plan d'eau (m/m) : clapot de l'octave WAVE_FIRST_OCTAVE à WAVE_LAST_OCTAVE du relief, allongé en travers du vent,
// et en mer (sea = 1) une houle orientée. Ce qui est plus fin que le pixel s'efface de la pente et passe dans `variance`,
// celle des pentes invisibles, qui brouille les reflets
vec2 waveSlope(vec2 x, float footprint, float sea, out float variance) {
  vec2 q = x / uScale;
  mat2 jacobian = mat2(1.0 / uScale);
  float wavelength = uScale;
  vec2 slope = vec2(0.0);
  variance = WAVE_CAPILLARY * WAVE_CAPILLARY;
  for (int i = 0; i <= WAVE_LAST_OCTAVE + uZero; i++) {
    if (i == SWELL_OCTAVE && sea > 0.0) {
      float rms = sea * SWELL_SLOPE;
      float fade = smoothstep(3.0 * footprint, 6.0 * footprint, wavelength / SWELL_PER_CELL);
      // Deux trains qui se croisent sous un angle faible
      if (fade > 0.0) {
        float groups = 1.0 + 0.8 * octaveNoise(x, SWELL_OCTAVE - 2, vec2(8.8, 3.1)).x;
        for (int k = 0; k < 2 + uZero; k++) {
          vec2 dir = normalize(SWELL_DIR + (k == 0 ? 0.12 : -0.45) * vec2(-SWELL_DIR.y, SWELL_DIR.x));
          vec2 across = 6.2831853 * SWELL_PER_CELL * wavelength * (jacobian * dir);
          vec3 n = gullyNoised(uOctFrac[i] + q + vec2(5.7, 11.3) * float(k + 1), uOctCell[i] + uint(k) * 977u, across, 0.0);
          // Par groupes : la houle s'efface puis reprend
          slope += fade * groups * rms / (6.2831853 * SWELL_PER_CELL) * 1.4 * wavelength * (transpose(jacobian) * n.yz);
        }
      }
      variance += (1.0 - fade * fade) * rms * rms;
    }
    if (i >= WAVE_FIRST_OCTAVE) {
      float rms = WAVE_SLOPE * mix(0.7, 1.0, sea);
      float fade = smoothstep(2.0 * footprint, 4.0 * footprint, wavelength);
      if (fade > 0.0) {
        vec3 n = hybridNoised(uOctFrac[i] + q + vec2(21.4, -8.6), uOctCell[i], 0.8);
        vec2 g = 0.6 * wavelength * (transpose(jacobian) * n.yz);
        // Pentes plus fortes dans le sens du vent : crêtes allongées en travers
        slope += fade * rms * (g + 0.6 * dot(g, SWELL_DIR) * SWELL_DIR);
      }
      variance += (1.0 - fade * fade) * rms * rms;
    }
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
    wavelength *= 0.5;
  }
  return slope;
}
// Plan d'eau en un point : climat, profondeur, normale et rayon réfléchi, une fois ses vagues prises en compte ; variance est
// celle des pentes plus fines que le pixel
struct WaterSurface {
  Fields fields;
  vec3 climate;
  float sea;
  float depth;
  float variance;
  vec3 normal;
  vec3 reflected;
};

WaterSurface waterSurface(vec3 p, vec3 rd, float t) {
  Fields fields = fieldsAt(p.xz);
  vec3 c = climate(fields.value);
  float sea = seaCoast(c.x);
  float footprint = t * lodPixelAngle;
  // Empreinte moyenne : les vagues ont du relief, vues en rasant elles s'écrasent moins que le sol
  float depthFootprint = footprint / max(-rd.y, 0.02);
  float waveFootprint = sqrt(footprint * min(depthFootprint, 6.0 * footprint));
  float octaves = lod(t);
  float depth = max(uWater - terrain(p.xz, fields, octaves), 0.0);
  float variance;
  vec2 slope = waveSlope(p.xz, waveFootprint, sea, variance);
  // Les vagues s'amortissent au bord, où l'eau n'est plus qu'un film
  slope *= smoothstep(0.0, 0.5, depth);
  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  // En rasant, on voit surtout les facettes tournées vers l'œil : les pentes invisibles redressent la normale moyenne,
  // ce qui relève le reflet vers le ciel et adoucit Fresnel. Aucune ne tourne le dos à l'œil
  float facing = dot(-rd, n);
  float tilt = sqrt(0.25 * facing * facing + variance) - 0.5 * facing;
  n = normalize(n - tilt * vec3(normalize(rd.xz + 1e-6), 0.0).xzy);
  vec3 r = reflect(rd, n);
  // Une facette ne renvoie pas le regard sous l'horizon : le reflet reste au-dessus de la pente des rides invisibles
  r = normalize(vec3(r.x, sqrt(r.y * r.y + variance), r.z));
  return WaterSurface(fields, c, sea, depth, variance, n, r);
}

// Reflet allégé : détail plus grossier, budget de pas et ombres réduits, invisibles une fois mêlés au Fresnel.
// En aperçu, plus grossier encore et sans ombre portée. Là où toutes les vagues sont plus fines que le pixel, le
// relief se perd dans le reflet du ciel
// Renvoie la part de ce relief dans le reflet, le reste étant le ciel, son point d'impact et la distance parcourue
float traceReflection(vec3 p, float t, vec3 r, out vec3 hit, out float distance) {
  hit = p;
  distance = t;
  bool preview = uPreview > 0.5;
  float mirror = 1.0 - smoothstep(MIRROR_FOOTPRINT[0], MIRROR_FOOTPRINT[1], t * lodPixelAngle);
  if (mirror <= 0.0) return 0.0;
  float lodScale = preview ? 4.0 : 2.0;
  float tr = march(p + vec3(0.0, 0.05, 0.0), r, 0.5, TMAX, t, lodScale, preview ? 80 : 200);
  // Un reflet rasant épuise ses pas au-dessus du fond marin ou loin du relief : il reflète le ciel
  if (tr <= 0.0) return 0.0;
  hit = rayPoint(p, r, tr);
  distance = t + tr;
  float tl = distance * lodScale;
  float gap = surfaceDistance(hit, tl, fieldsAt(hit.xz));
  return gap < 2.0 * tl * lodPixelAngle && hit.y - gap >= uWater ? mirror : 0.0;
}

// Eau : reflet ridé du relief et du ciel selon Fresnel, reflet du soleil, fond visible et teinté par l'absorption
// quand l'eau est peu profonde, écume au bord. rd : direction du rayon à la surface, courbure comprise (rayDir)
vec3 shadeWater(vec3 p, vec3 rd, float t, WaterSurface water, vec3 reflection) {
  Fields fields = water.fields;
  vec3 c = water.climate, n = water.normal;
  float sea = water.sea, depth = water.depth, variance = water.variance;
  float footprint = t * lodPixelAngle;
  float depthFootprint = footprint / max(-rd.y, 0.02);
  float octaves = lod(t);
  bool preview = uPreview > 0.5;
  float cosView = max(dot(-rd, n), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - cosView, 5.0);

  // Au pied d'une falaise, l'ombre portée couvre la mer : elle est cherchée plus loin
  float shadow = preview ? 1.0 : softShadow(p, uSunDir, t, c.z > 0.0 ? 40 : 16, fields);

  vec3 sun = sunCol * SUN_IRRADIANCE * cloudShade(p, c);

  // Reflet du soleil (GGX), d'autant plus diffus que les vagues ne sont plus résolues
  float a2 = 2.0 * variance;
  vec3 halfway = normalize(uSunDir - rd);
  float nh = max(dot(n, halfway), 0.0);
  float distribution = a2 / (3.14159 * pow(nh * nh * (a2 - 1.0) + 1.0, 2.0));
  float sunFresnel = 0.02 + 0.98 * pow(1.0 - max(dot(halfway, -rd), 0.0), 5.0);
  vec3 specular = sun * shadow * distribution * sunFresnel / max(4.0 * cosView, 0.1);

  // Ce qu'on voit sous la surface : fond plus ou moins absorbé (le rouge disparaît le premier), puis la couleur
  // propre de l'eau profonde. Sable clair sur les côtes marines ; vase et gravier comme la grève dans les lacs et les
  // rivières, dont le bord peu profond, plus fin qu'un pixel au loin, ferait sinon un liseré clair
  vec3 light = sun * max(uSunDir.y, 0.0) * shadow + skyIrradiance(uWater);
  vec3 absorption = exp(-vec3(0.35, 0.09, 0.06) * depth * 1.6);
  vec3 bed = 0.62 * mix(STRAND_COLOR, STRAND_DRY_COLOR, c.y);
  float emerged = 0.0;
  float cliffy = sea > 0.0 && c.z > 0.0 && depth < 5.0 ? sea * smoothstep(3.0, 12.0, cliffHeight(p.xz, c.z)) : 0.0;
  float rocky = max(1.0 - sea, cliffy * (1.0 - smoothstep(1.5, 5.0, depth)));
  if (rocky > 0.0 && depth < mix(1.8, 5.0, cliffy)) {
    // Pierres de la grève ou de l'éboulis, qui continuent sous l'eau et s'y espacent ; au bord, elles la percent
    Stones stones = Stones(0.0, vec2(0.0), 1.0, 1.0);
    vec3 sunSlope = vec3(normalize(uSunDir.xz + 1e-5), uSunDir.y / max(length(uSunDir.xz), 1e-3));
    float silt = vegetationNoise(p.xz, vec2(33.8, -12.6), 8, 13, 0.75, depthFootprint);
    for (int i = cliffy > 0.0 ? 0 : 3; i < STONE_DENSITY.length() + uZero; i++) {
      addStones(p.xz, STONE_OCTAVE + i, min(0.4 + silt + (i < 3 ? 0.9 : 0.45) * cliffy - mix(0.7, 0.3, cliffy) * depth + STONE_DENSITY[i], 1.0), 0.0, vec3(0.0, 1.0, 0.0), sunSlope,
        sqrt(footprint * depthFootprint), stones);
    }
    emerged = stones.cover * (1.0 - smoothstep(0.08, 0.2 + 0.7 * cliffy, depth + 0.15 * silt));
    bed = mix(bed, vec3(0.05, 0.052, 0.04), cliffy);
    bed *= (1.0 + 0.5 * silt * (1.0 - smoothstep(0.5, 1.8, depth))) * stones.tint * mix(0.6, 1.0, stones.sunlit);
  }
  bed = mix(vec3(0.4, 0.35, 0.25), bed, rocky);
  float foam = 0.0;
  if (sea > 0.0) {
    // Fond marin : herbiers sombres et bancs de sable clairs, sous un mètre d'eau
    if (depth < 14.0) {
      float meadow = vegetationNoise(p.xz, vec2(-61.3, 18.2), 5, 10, 0.65, depthFootprint);
      bed *= 1.0 + sea * smoothstep(0.8, 2.5, depth) * (1.0 - smoothstep(8.0, 14.0, depth)) * (0.25 * meadow - 0.6 * smoothstep(0.05, 0.3, meadow));
    }
    if (depth < 4.0) {
      const float e = 8.0;
      float coarse = min(octaves, 8.0);
      vec3 shoal;
      for (int i = 0; i < 3 + uZero; i++) shoal[i] = terrain(p.xz + e * vec2(i == 1, i == 2), fields, coarse);
      vec2 uphill = (shoal.yz - shoal.x) / e;
      foam = sea * (1.0 - smoothstep(2.0, 4.0, depth)) * surf(p.xz, -depth, uphill, cliffy, sqrt(footprint * depthFootprint)).foam;
    }
  }
  vec3 below = bed * light * absorption + vec3(0.008, 0.03, 0.04) * light * (1.0 - absorption);
  vec3 col = mix(mix(below, reflection, fresnel) + specular, bed * light, emerged);
  return mix(col, vec3(0.75) * light, foam * 0.85);
}

// Pose sur col, vue du point p de la rive ou de l'eau d'un lac, les joncs que le rayon rd a traversés juste avant : des
// tiges verticales, REED_STEMS par cellule de l'octave REED_OCTAVE du relief, par massifs. Plus fines que le
// pixel, elles le couvrent en proportion ; elles s'effacent avant REED_DISTANCE
vec3 addReeds(vec3 col, vec3 p, vec3 rd, float t) {
  float base = p.y - uWater;
  if (t >= REED_DISTANCE || base >= REED_HEIGHT || rd.y >= -0.01) return col;
  Fields fields = fieldsAt(p.xz);
  vec3 c = climate(fields.value);
  float presence = (1.0 - seaCoast(c.x)) * (1.0 - smoothstep(0.1, 0.4, c.y)) * (1.0 - smoothstep(0.5 * REED_DISTANCE, REED_DISTANCE, t));
  if (presence <= 0.0) return col;
  // Du sommet des joncs à p : longueur horizontale parcourue, par tronçons dont le massif est évalué au milieu
  float horizontal = max(length(rd.xz), 1e-4);
  float drop = -rd.y / horizontal;
  float reach = min((REED_HEIGHT - max(base, 0.0)) / drop, t * horizontal);
  vec2 ahead = rd.xz / horizontal;
  vec2 start = p.xz - ahead * reach;
  float top = max(base, 0.0) + drop * reach;
  mat2 jacobian;
  vec2 q0 = octaveSpace(start, REED_OCTAVE, jacobian);
  vec2 dir = jacobian * ahead;
  float scale = length(dir);
  dir /= scale;
  vec2 side = vec2(-dir.y, dir.x);
  float pixel = t * lodPixelAngle;
  float stride = reach / float(REED_SECTIONS);
  float open = 1.0;
  vec3 stems = vec3(0.0);
  for (int k = 0; k < REED_SECTIONS + uZero && open > 0.03; k++) {
    float from = stride * float(k);
    vec2 middle = start + ahead * (from + 0.5 * stride);
    // Massifs espacés, les pieds dans l'eau ou juste au bord
    float beds = presence * smoothstep(0.12, 0.3, vegetationNoise(middle, vec2(-52.3, -17.9), 6, 10, 0.8, 0.0));
    if (beds <= 0.0) continue;
    float ground = terrain(middle, fields, 10.0) - uWater;
    beds *= smoothstep(-0.8, -0.4, ground) * (1.0 - smoothstep(0.1, 0.35, ground));
    if (beds <= 0.0) continue;
    // Cellules traversées, une à une
    vec2 q = q0 + dir * from * scale;
    vec2 cell = floor(q);
    vec2 stepDir = sign(dir);
    vec2 rate = 1.0 / max(abs(dir), 1e-4);
    vec2 next = (stepDir * (cell - q) + 0.5 * stepDir + 0.5) * rate;
    float traveled = 0.0;
    for (int i = 0; i < REED_CELLS + uZero && traveled < stride * scale; i++) {
      vec4 bits = randomBytes(hashBits(uvec2(ivec2(cell)) + uOctCell[REED_OCTAVE] + 31337u));
      for (int j = 0; j < REED_STEMS + uZero; j++) {
        vec4 stem = fract(bits * (1.0 + 6.0 * float(j)) + 0.37 * float(j));
        if (stem.w > beds) continue;
        vec2 foot = cell + stem.xy - q0;
        float along = dot(foot, dir);
        // Hauteur relative du rayon au passage de la tige, qui se courbe vers sa pointe
        float height = REED_HEIGHT * (0.5 + 0.5 * stem.z);
        float level = (top - drop * along / scale) / height;
        if (level >= 1.0 || level * height < ground) continue;
        vec2 lean = (stem.yz - 0.5) * 1.6 * level * level;
        float width = REED_WIDTH * (1.0 - 0.8 * level);
        float gap = abs(dot(foot + lean, side)) / scale;
        float cover = clamp((width - gap) / pixel + 0.5, 0.0, 1.0) * min(2.0 * width / pixel, 1.0);
        vec3 tone = mix(vec3(0.05, 0.065, 0.025), mix(vec3(0.13, 0.16, 0.05), vec3(0.2, 0.175, 0.08), stem.x * stem.x * stem.x), level);
        stems += open * cover * tone;
        open *= 1.0 - cover;
      }
      if (next.x < next.y) {
        traveled = next.x;
        next.x += rate.x;
        cell.x += stepDir.x;
      } else {
        traveled = next.y;
        next.y += rate.y;
        cell.y += stepDir.y;
      }
    }
  }
  if (open >= 1.0) return col;
  float shadow = softShadow(p + vec3(0.0, 0.5, 0.0), uSunDir, t, 12, fields) * cloudShade(p, c);
  return col * open + stems * (0.6 * sunCol * SUN_IRRADIANCE * shadow + 0.8 * skyIrradiance(uWater));
}

// Courbe de tons ACES (approximation de Narkowicz)
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
