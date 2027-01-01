// Constantes du relief. Le renderer les injecte en tête des shaders via glslConstants() ; le CPU s'en sert pour les
// origines des bruits (origins.ts) et les réglages transmis au shader.

/** Nombre maximal d'octaves du relief (de la taille des continents au centimètre). */
export const MAX_OCTAVES = 20;

// ---------- Biomes ----------

/**
 * Position des biomes le long du « niveau de relief » (0 à 1) :
 * mer, plage, plaine, collines, moyenne montagne, haute montagne.
 */
export const BIOME_STOPS = [0, 0.2, 0.3, 0.45, 0.68, 1];

/**
 * Champs de biomes à très grande échelle : continent, aridité, chaînes de montagnes, îles.
 * Chacun est un fBm de FIELD_OCTAVES octaves tournées ; ratio : échelle relative à la taille des biomes ;
 * salt : décale le germe pour que les champs soient indépendants.
 */
export const FIELDS = [
  { ratio: 1, salt: 0 },
  { ratio: 1.37, salt: 7919 },
  { ratio: 0.55, salt: 104729 },
  { ratio: 0.12, salt: 15485863 },
] as const;
export const FIELD_OCTAVES = 3;

/** Ondulation des chaînes de montagnes par les champs continent et aridité, relative à leur échelle. */
export const RANGE_WARP = 0.35;

/** Hauteur moyenne dont les côtes à falaises sont relevées (m), variable de 0,2 à 1,2 fois selon un bruit. */
export const CLIFF_HEIGHT = 70;
/**
 * Largeur horizontale (m) de la face de la falaise, quelle que soit la pente du littoral : la marche se forme sur
 * un dénivelé du terrain d'origine de CLIFF_WIDTH × sa pente, ce qui donne une paroi quasi verticale.
 */
export const CLIFF_WIDTH = 6;
/** Pente minimale prise en compte : sur un littoral presque plat, la face s'élargit plutôt que de devenir infinie. */
export const CLIFF_MIN_SLOPE = 0.02;
/**
 * Recul horizontal (m, de 0 à cette valeur) du pied de falaise par rapport à la ligne où il est le plus bas : découpe
 * criques et caps. Horizontal, et non vertical, pour que la face reste d'un seul tenant : sur un littoral en pente
 * douce, un décalage de quelques mètres en altitude la déplacerait de centaines de mètres, en aiguilles isolées.
 */
export const CLIFF_SETBACK = 30;
/**
 * Octaves du relief dont le bruit (décalé) module la hauteur des falaises, les interrompt par des criques basses,
 * puis fait reculer leur pied.
 */
export const CLIFF_HEIGHT_OCTAVE = 2;
export const CLIFF_COVE_OCTAVE = 3;
export const CLIFF_JITTER_OCTAVES = [5, 7];

// ---------- Roche et érosion ----------

/** Pentes entre lesquelles le versant érodé laisse place à la roche à nu. */
export const STEEP_SLOPE = [0.25, 0.6];
/**
 * Amplitude des petites octaves sur la roche à nu, relative à leur amplitude normale, là où les formes de plus d'un
 * kilomètre ont les pentes de CRAG_BASE : forte sur un relief doux, elle y plante des pitons isolés.
 */
export const ROCK_ROUGHNESS = [0.45, 1.15];
export const CRAG_BASE = [0.15, 0.45];
/** De même pour les octaves plus fines que GULLY_MIN_WAVELENGTH : versants presque lisses entre les éperons. */
export const SLOPE_ROUGHNESS = 0.25;
/**
 * Usure des octaves plus fines que WALL_DETAIL_WAVELENGTH hors des pentes raides, ajoutée à l'érosion entre ces niveaux
 * de relief : sans elle, des cônes isolés se dressent là où la pente accumulée s'annule.
 */
export const SLOPE_WEAR = 0.7;
export const MOUNTAIN_WEAR_LEVEL = [0.36, 0.6];
/**
 * Sur les pentes raides, les octaves entre GULLY_MIN_WAVELENGTH et WALL_DETAIL_WAVELENGTH (m) deviennent des éperons et
 * des ravines alignés sur la pente, par plaques : leur fréquence (radians par longueur d'onde, deux
 * arêtes par tour) et leur amplitude varient ensemble entre les valeurs de GULLY_FREQUENCY et GULLY_AMPLITUDE ; il en
 * reste GULLY_WALL sur les parois.
 */
export const GULLY_MIN_WAVELENGTH = 40;
export const GULLY_FREQUENCY = [5.5, 2.8];
export const GULLY_AMPLITUDE = [0.25, 0.8];
export const GULLY_WALL = 0.45;
/**
 * Aux octaves plus larges que CRAG_MIN_WAVELENGTH (m) s'ajoutent des arêtes sans direction, d'amplitude CRAG_AMPLITUDE :
 * elles découpent les crêtes, que les éperons seuls laisseraient en pyramides. Plus fines, elles feraient des écailles.
 */
export const CRAG_MIN_WAVELENGTH = 60;
export const CRAG_AMPLITUDE = 0.6;
/**
 * Adoucissement du signe des crêtes : x / sqrt(x² + RIDGE_SIGN_SOFTNESS) plutôt que sign(x) (unités du bruit, au carré).
 * Avec un signe vif, la pente accumulée (donc l'érosion des octaves suivantes) sauterait le long de chaque arête.
 */
export const RIDGE_SIGN_SOFTNESS = 0.01;
/**
 * Haute montagne, entre ces niveaux de relief : les ALPINE_OCTAVES premières octaves mêlent au value noise
 * une part ALPINE_GRADIENT de bruit de gradient, et toutes sauf la première deviennent des arêtes 1 - 2|n| là où les grandes formes dépassent
 * CREST_BASE (m).
 */
export const ALPINE_LEVEL = [0.6, 0.75];
export const ALPINE_OCTAVES = 3;
export const ALPINE_GRADIENT = 0.7;
export const CREST_BASE = [800, 1600];
/** Arrondi des arêtes des grandes octaves (unités du bruit, au carré). */
export const CREST_SOFTNESS = 0.008;
/** Les arêtes plus fines naissent entre ces valeurs de 1 - |n| de l'octave précédente. */
export const CREST_WEIGHT = [0.4, 0.85];
/** Amplitude des arêtes, relative à celle de leur octave. */
export const CREST_AMPLITUDE = 0.75;
/** Loin des arêtes de l'octave précédente, celles de l'octave suivante sont réduites à cette part. */
export const CREST_VALLEY = 0.4;
/** Part de la raideur des arêtes comptée dans l'érosion des octaves suivantes. */
export const CREST_EROSION = 0.1;
/** Pentes entre lesquelles le terrain devient une paroi, détaillée en 3D plutôt que par le champ de hauteur. */
export const WALL_SLOPE = [0.45, 0.9];
/** Sur les parois, les octaves plus fines que ceci (m) sont retirées du champ de hauteur. */
export const WALL_DETAIL_WAVELENGTH = 150;
/**
 * De même hors des grandes parois, sur les pointes et les arêtes : là où le relief plus large que
 * WALL_LOCAL_WAVELENGTH (m) a une pente entre ces valeurs, le détail 3D remplace les octaves plus fines.
 */
export const WALL_LOCAL_WAVELENGTH = 30;
export const WALL_LOCAL_SLOPE = [0.65, 1.1];

/** Sous la neige, les octaves plus fines que ceci (m) sont atténuées de SNOW_FLATTENING. */
export const SNOW_SMOOTH_WAVELENGTH = 60;
export const SNOW_FLATTENING = 0.85;

/**
 * Neige : son épaisseur se compte en mètres d'altitude au-dessus de la limite des neiges (snowCover). En mètres :
 * décalage moyen de la limite, sa montée en climat aride, plus grande descente de la neige sous la limite, ce que perd
 * un versant vertical face au soleil, et ce que gagne un versant vertical à l'abri du vent.
 */
export const SNOW_LINE_SHIFT = -60;
export const SNOW_DESERT_RISE = 400;
export const SNOW_REACH = 450;
export const SNOW_SUN = 260;
export const SNOW_WIND_DRIFT = 160;
/** Mètres gagnés par mètre de profondeur d'un petit creux. */
export const SNOW_HOLLOW = 6;
/** Mètres perdus quand la composante verticale de la normale passe de 1 à 0. */
export const SNOW_STEEPNESS = 900;
/** Bruit qui ronge le bord : octaves du relief (375 m à 9 cm), amplitude de la première (m), et gain. */
export const SNOW_OCTAVES = [4, 16];
export const SNOW_FRAY = 110;
export const SNOW_FRAY_GAIN = 0.77;
/** Langues de neige dans la pente : leur fréquence (radians par longueur d'onde). */
export const SNOW_TONGUES = 10;
/** Épaisseur de neige que percent les pierres. */
export const SNOW_PEBBLES = 90;
/** Pente des bosses de la neige, hauteur du bourrelet au bord (m), et épaisseur sur laquelle il s'arrondit. */
export const SNOW_BUMPS = 0.035;
export const SNOW_RIM = 0.4;
export const SNOW_RIM_WIDTH = 10;
/** Rugosité (au carré, GGX) de l'éclat rasant. */
export const SNOW_GLOSS = 0.12;

/** Longueurs d'onde (m) des octaves du bruit 3D de la roche (couleur et creusement des parois). */
export const ROCK_WAVELENGTHS = [120, 48, 18, 7, 2.6, 1];

/**
 * Aspérités des parois, dans l'ombrage seulement : facteurs d'échelle (entiers) des deux dernières octaves de la roche,
 * prises tour à tour (longueurs d'onde : 1,3 m, 50 cm, 24 et 9 cm), et hauteur relative à la longueur d'onde. Les écailles sont trois fois plus minces dans un sens.
 */
export const ROCK_GRAIN_SCALES = [2, 2, 11, 11];
export const ROCK_GRAIN_RELIEF = 0.07;

// ---------- Sol nu et pierres ----------

/** Octaves du relief (23 m à 9 cm) dont dépendent les nuances et le micro-relief du sol nu, dans l'ombrage seulement. */
export const GROUND_OCTAVES = [8, 16];
/** Hauteur de ce micro-relief, relative à la longueur d'onde. */
export const GROUND_RELIEF = 0.035;
/**
 * Pierres des versants, dans l'ombrage seulement : une par cellule au plus, à sept échelles. Octave du relief des plus
 * grosses (cellules de 5,9 m) ; les suivantes sont deux fois plus petites, dans une grille tournée de 37°.
 */
export const STONE_OCTAVE = 10;
/** Part des cellules occupées à chaque échelle, ajoutée à une densité locale (pente, creux, coulées) : les grosses sont rares. */
export const STONE_DENSITY = [-0.55, -0.2, 0.2, 0.4, 0.5, 0.55, 0.6];
/** Rayons extrêmes des pierres, relatifs à leur cellule (le plus grand tient dans une demi-cellule, angles compris). */
export const STONE_RADIUS = [0.15, 0.45];
/** Octave du relief dont chaque cellule (23 m) porte une coulée de pierres ou de terre dans la pente. */
export const STONE_SLIDE_OCTAVE = 8;

// ---------- Versants ----------

/**
 * Formes de 5 à 100 m des versants : niveaux de relief et pentes entre lesquels elles apparaissent. Elles suivent la
 * pente des formes plus larges que WALL_DETAIL_WAVELENGTH.
 */
export const HILL_LEVEL = [0.5, 0.62];
export const HILL_SLOPE = [0.12, 0.4];
/**
 * Bancs de roche dure, dans le relief : hauteur maximale (m) du ressaut, et pente de sa face, ajoutée à celle du versant.
 * Leur somme dépasse peu LAND_MAX_SLOPE (raymarch.glsl) : plus raide, la face serait traversée par les rayons.
 */
export const LEDGE_HEIGHT = 8;
export const LEDGE_SLOPE = 0.85;
/** Pentes de versant entre lesquelles les bancs apparaissent, un peu plus douces que celles des ravines. */
export const LEDGE_HILL_SLOPE = [0.07, 0.33];
/**
 * Ravines, dans l'ombrage seulement : octaves du relief (190 à 12 m) de leurs cellules, fréquence (radians par longueur
 * d'onde, deux ravines par tour) et profondeur relative à la longueur d'onde.
 */
export const RILL_OCTAVES = [5, 9];
export const RILL_FREQUENCY = 5.5;
export const RILL_DEPTH = 0.1;
/** Profondeur relative de chaque échelle de ravines par rapport à la précédente. */
export const RILL_GAIN = 0.75;

// ---------- Végétation ----------

/**
 * Arbres, jeunes arbres, buissons et touffes de deux tailles : octave du relief dont les cellules, divisées par un facteur entier, en
 * portent une au plus (cellules de 7,8 m, 5,9 m, 2,9 m, 73 et 37 cm).
 */
export const PLANT_OCTAVES = [8, 10, 11, 13, 14];
export const PLANT_SCALES = [3, 1, 1, 1, 1];
/** Nombre de cellules que survole au plus, entre le sommet des plantes et le sol, le rayon de vue, puis celui du soleil. */
export const PLANT_REACH = [3, 2];
/** Gazon, dans l'ombrage : octaves du relief (1,5 m à 2 cm) dont la somme donne la hauteur des brins, et leurs poids. */
export const MEADOW_OCTAVES = [12, 14, 16, 17, 18];
export const MEADOW_WEIGHTS = [0.2, 0.2, 0.35, 0.33, 0.3];
/** Distance horizontale que parcourt au plus le rayon de vue dans le gazon, relative à la hauteur de l'herbe. */
export const MEADOW_REACH = 2.5;

// ---------- Dunes ----------

/**
 * Couches de dunes : les dunes ordinaires, et quelques grandes qui les portent. Distance (m) entre deux crêtes, qui est
 * aussi la largeur d'une dune le long d'une crête, hauteur (m), et part des dunes présentes. Le shader suppose deux
 * couches.
 */
export const DUNE_LAYERS = [
  { spacing: 135, height: 38, share: 0.85 },
  { spacing: 620, height: 75, share: 0.45 },
] as const;
/**
 * Les longueurs suivantes sont relatives à la distance entre deux crêtes. Position d'une arête dans sa rangée : avancée
 * maximale sous le vent, à un nœud, moins le décalage de la rangée, celui du nœud, et la baie qui creuse la crête entre
 * deux nœuds (bombée si elle est négative). L'arête reste ainsi entre 0 et 1.
 */
export const DUNE_ADVANCE = 0.92;
export const DUNE_STAGGER = 0.12;
export const DUNE_MEANDER = 0.38;
export const DUNE_BAY = [-0.08, 0.4];
/** Part des nœuds où deux dunes voisines ne sont pas soudées. */
export const DUNE_GAP = 0.35;
/** Largeur des cellules en travers du vent, relative à la distance entre deux crêtes, par couche. */
export const DUNE_BREADTH = [1.8, 1.3];
/** Barkhanes isolées : bornes de leur demi-largeur, hauteur relative à leur largeur, et part des cellules occupées. */
export const DUNE_BARCHAN_SIZE = [0.14, 0.46];
export const DUNE_BARCHAN_ASPECT = 0.07;
export const DUNE_BARCHAN_SHARE = 0.5;
/** Distance à une arête sur laquelle s'efface le relief porté, par couche (moins de DUNE_FOOT : voir duneRidges). */
export const DUNE_CLEARING = [0.35, 0.5];
/** Hauteur, relative à celle de la dune, sur laquelle s'aplatit le bout des arêtes, par couche (voir duneRidges). */
export const DUNE_LOW = [0.015, 0.08];
/** Facteur qui rend aux dunes la hauteur que cet aplatissement leur retire. */
export const DUNE_RAISE = [1.05, 1.25];
/** Distance du pied du dos des dunes au bord amont de leur rangée. */
export const DUNE_FOOT = 0.75;
/** Déformation des rangées : amplitudes (m) d'un déplacement le long du vent et en travers. */
export const DUNE_WAVE = [120, 100];
/** Pente de la face d'avalanche (30° : les raccords et l'ondulation des arêtes l'amènent par endroits à 33° et plus). */
export const DUNE_LEE_SLOPE = Math.tan((30 * Math.PI) / 180);
/** Largeur maximale (m) du raccord adouci entre deux dunes. */
export const DUNE_MERGE = 2.5;
/** Épaisseur (m) du sable entre les dunes, qui couvre le sol dur tant que le sable ne manque pas. */
export const DUNE_BASE = 4;
/** Arêtes secondaires entre les dunes : hauteur (m), et étroitesse. */
export const DUNE_SWELL = 4;
export const DUNE_HOLLOW = 1.2;
/** Ondulation des arêtes (m) et longueur d'onde (m) du bruit qui la donne, commun avec celle du sable sous les dunes. */
export const DUNE_WOBBLE = 6;
export const DUNE_SWELL_WAVELENGTH = 90;
/** Rotation du vent : longueur d'onde et amplitude (m) d'un déplacement le long du vent (jusqu'à une trentaine de degrés). */
export const DUNE_WARP_WAVELENGTH = 5000;
export const DUNE_WARP = 900;
/** Valeurs du même bruit (-1 à 1) entre lesquelles on passe du sol nu à l'erg complet. */
export const DUNE_ABUNDANCE = [-0.75, 0];
/**
 * Langues de sable et couloirs de sol dur au bord des ergs : amplitude, relative à l'intervalle précédent, et fréquences
 * du bruit qui les donne, multiples de celle du vent, dans son sens et en travers. Il déforme aussi les rangées : plus
 * allongé, il alignerait les dunes dans le sens du vent.
 */
export const DUNE_STREAK = 0.3;
export const DUNE_STREAK_SCALE = [7, 8];
/** Abondance (0 à 1) en deçà de laquelle les dunes sont des barkhanes isolées, et au-delà de laquelle l'erg est continu. */
export const DUNE_SCARCITY = [0.25, 0.95];
/** Hauteur (m) du sol au-dessus de l'eau à partir de laquelle les dunes ont toute leur taille. */
export const DUNE_SHORE_HEIGHT = 14;
/** Épaisseur moyenne (m) d'un erg, qui remplace ses dunes au loin et contre le relief. */
export const DUNE_MEAN = 11;
/**
 * Borne haute (m) de l'épaisseur de sable : une ordinaire au plus haut, à mi-dos d'une grande. Leurs hauteurs ne
 * s'ajoutent pas, puisque les ordinaires s'effacent près des grandes arêtes. À recalculer (maximum de duneSand sur le
 * recul, la hauteur et la distance à l'arête) quand on change les hauteurs, DUNE_FOOT ou DUNE_CLEARING.
 */
export const DUNE_MAX_HEIGHT = 86;
/** Octaves du relief conservées sous le sable (la plus fine : 190 m avec l'échelle par défaut). */
export const SAND_OCTAVES = 6;
/** Aridité (0 à 1) entre laquelle les dunes apparaissent : en dessous, la plaine semi-aride garde son herbe et son relief. */
export const ERG_ARIDITY = [0.6, 0.95];
/**
 * Rides du sable des ergs, dans l'ombrage seulement. Octave du relief dont chaque cellule (1,5 m) porte un train de rides,
 * nombre de rides par cellule (longueur d'onde : 42 cm, et quatre fois moins pour les rides fines), hauteur relative à la
 * longueur d'onde, et écart maximal de leur direction à celle du vent (tangente).
 */
export const ERG_RIPPLE_OCTAVE = 12;
export const ERG_RIPPLES_PER_CELL = 3.5;
export const ERG_RIPPLE_HEIGHT = 0.1;
export const ERG_RIPPLE_TURN = 0.35;
/** Plaques de grandes rides (1,7 m) : octave et hauteur, comme ci-dessus. */
export const ERG_COARSE_RIPPLE_OCTAVE = 10;
export const ERG_COARSE_RIPPLE_HEIGHT = 0.06;
/** Octave du relief dont chaque cellule (6 m) porte une coulée de sable, sur les faces d'avalanche. */
export const ERG_STREAK_OCTAVE = 10;
/** Composante verticale de la normale entre laquelle on passe d'une face d'avalanche (28°) au dos d'une dune (18°). */
export const ERG_LEE_NORMAL = [0.88, 0.95];
/** Pentes du relief entre lesquelles les dunes fondent en une nappe de sable. Plus serrées, une grande dune y ferait un mur. */
export const DUNE_CONTACT_SLOPE = [0, 0.45];

// ---------- Eau ----------

/** Octaves du relief (23 m à 73 cm) dont les bruits font le clapot, et pente quadratique moyenne de chacune. */
export const WAVE_OCTAVES = [8, 13];
export const WAVE_SLOPE = 0.026;
/** Pente quadratique moyenne des rides trop fines pour être dessinées. */
export const WAVE_CAPILLARY = 0.025;
/** Houle du large : octave du relief (cellules de 94 m), vagues par cellule (longueur d'onde : 59 m) et pente. */
export const SWELL_OCTAVE = 6;
export const SWELL_PER_CELL = 1.6;
export const SWELL_SLOPE = 0.014;
/** Largeurs de pixel (m) entre lesquelles le reflet du relief se perd dans celui du ciel. */
export const MIRROR_FOOTPRINT = [7, 14];
/** Déferlement : distance (m) entre deux lignes d'écume, et largeur (m) de la zone sur une côte face à la houle. */
export const SURF_SPACING = 13;
export const SURF_WIDTH = 55;
/** Longueur moyenne (m) dont la dernière vague monte sur le sable, sur une côte face à la houle. */
export const RUNUP = 8;
/** Octave du relief des plus gros galets des plages (cellules de 37 cm) ; deux autres tailles suivent. */
export const BEACH_STONE_OCTAVE = 14;

/**
 * Joncs des rives de lac : octave du relief dont chaque cellule (37 cm) porte REED_STEMS tiges, hauteur et demi-largeur au
 * pied (m), et distance (m) où ils ont disparu. Le rayon les cherche dans REED_SECTIONS tronçons de REED_CELLS cellules au plus.
 */
export const REED_OCTAVE = 14;
export const REED_STEMS = 4;
export const REED_HEIGHT = 1.4;
export const REED_WIDTH = 0.014;
export const REED_DISTANCE = 180;
export const REED_SECTIONS = 6;
export const REED_CELLS = 16;

// ---------- Terre ----------

/**
 * Rayon de courbure du monde (m) : rayon terrestre, multiplié par 7/6 pour la réfraction atmosphérique standard. Un
 * point à la distance d paraît abaissé de d²/(2 EARTH_RADIUS) : depuis 12 m, l'horizon marin est à 13 km.
 */
export const EARTH_RADIUS = (6371000 * 7) / 6;

// ---------- Nuages ----------

/** Cumulus : altitude (m) de leur base plate, au-dessus de presque tous les sommets, et épaisseur maximale (m). */
export const CUMULUS_BASE = 3000;
export const CUMULUS_THICKNESS = 1350;
/** Longueur d'onde (m) des plus gros cumulus, et des régions plus ou moins nuageuses. */
export const CUMULUS_SIZE = 6000;
export const CUMULUS_REGION = 45000;
/** Épaisseur (m) à partir de laquelle un cumulus devient opaque. */
export const CUMULUS_SOFTNESS = 160;
/** Forme (voir cumulusShape) sous laquelle leur bord s'amincit. */
export const CUMULUS_EDGE = 0.2;
/** Pas (m) d'un rayon qui entre dans la couche des cumulus, et ce qu'il gagne par mètre de distance à cette entrée. */
export const CUMULUS_STEP = [130, 0.01];
/** Plus longue traversée (m) de leur couche suivie par un rayon rasant. */
export const CUMULUS_REACH = 40000;
/** Altitudes (m) des voiles d'altocumulus et de cirrus. */
export const ALTOCUMULUS_ALTITUDE = 7000;
export const CIRRUS_ALTITUDE = 10500;
/** Distance (m) au-delà de laquelle aucun nuage n'est cherché : la brume les a effacés. */
export const CLOUD_HORIZON = 400000;
/** Part du soleil direct arrêtée au cœur de l'ombre d'un cumulus, soleil bas puis haut. */
export const CLOUD_SHADOW = [0.4, 0.85];

// ---------- Passes de rendu ----------

/**
 * Côté (px) des blocs de pixels qui partagent une même marche grossière (render/cone.frag.glsl). Leur cône s'arrête
 * d'autant plus loin du relief qu'ils sont grands : avec 8, l'image est 4 % plus lente.
 */
export const BLOCK_SIZE = 4;

// ---------- Export vers le shader ----------

const GLSL_INTS: Record<string, number> = {
  BLOCK_SIZE,
  CLIFF_HEIGHT_OCTAVE,
  CLIFF_COVE_OCTAVE,
  SWELL_OCTAVE,
  REED_OCTAVE,
  BEACH_STONE_OCTAVE,
  REED_STEMS,
  REED_SECTIONS,
  REED_CELLS,
  CLIFF_JITTER_OCTAVE_FINE: CLIFF_JITTER_OCTAVES[1],
  CLIFF_JITTER_OCTAVE: CLIFF_JITTER_OCTAVES[0],
  ERG_RIPPLE_OCTAVE,
  ERG_COARSE_RIPPLE_OCTAVE,
  ERG_STREAK_OCTAVE,
  WAVE_FIRST_OCTAVE: WAVE_OCTAVES[0],
  WAVE_LAST_OCTAVE: WAVE_OCTAVES[1],
  GROUND_FIRST_OCTAVE: GROUND_OCTAVES[0],
  GROUND_LAST_OCTAVE: GROUND_OCTAVES[1],
  RILL_FIRST_OCTAVE: RILL_OCTAVES[0],
  RILL_LAST_OCTAVE: RILL_OCTAVES[1],
  SNOW_FIRST_OCTAVE: SNOW_OCTAVES[0],
  SNOW_LAST_OCTAVE: SNOW_OCTAVES[1],
  STONE_OCTAVE,
  STONE_SLIDE_OCTAVE,
  MAX_OCTAVES,
  ALPINE_OCTAVES,
  BIOME_COUNT: BIOME_STOPS.length,
  FIELD_COUNT: FIELDS.length,
  FIELD_OCTAVES,
  ROCK_OCTAVES: ROCK_WAVELENGTHS.length,
  // Facteurs d'échelle des dunes : vent, ondulation, puis un par couche (voir duneScales)
  DUNE_SCALE_COUNT: 2 + DUNE_LAYERS.length,
};

const GLSL_FLOATS: Record<string, number | readonly number[]> = {
  BIOME_STOPS,
  FIELD_RATIO: FIELDS.map((field) => field.ratio),
  RANGE_WARP,
  CLIFF_HEIGHT,
  CLIFF_WIDTH,
  CLIFF_MIN_SLOPE,
  CLIFF_SETBACK,
  STEEP_SLOPE,
  ROCK_ROUGHNESS,
  CRAG_BASE,
  SLOPE_ROUGHNESS,
  SLOPE_WEAR,
  MOUNTAIN_WEAR_LEVEL,
  GULLY_MIN_WAVELENGTH,
  GULLY_FREQUENCY,
  GULLY_AMPLITUDE,
  GULLY_WALL,
  CRAG_MIN_WAVELENGTH,
  CRAG_AMPLITUDE,
  RIDGE_SIGN_SOFTNESS,
  ALPINE_LEVEL,
  ALPINE_GRADIENT,
  CREST_BASE,
  CREST_SOFTNESS,
  CREST_WEIGHT,
  CREST_AMPLITUDE,
  CREST_VALLEY,
  CREST_EROSION,
  WALL_SLOPE,
  WALL_DETAIL_WAVELENGTH,
  WALL_LOCAL_WAVELENGTH,
  WALL_LOCAL_SLOPE,
  SNOW_SMOOTH_WAVELENGTH,
  SNOW_FLATTENING,
  SNOW_LINE_SHIFT,
  SNOW_DESERT_RISE,
  SNOW_REACH,
  SNOW_SUN,
  SNOW_WIND_DRIFT,
  SNOW_HOLLOW,
  SNOW_STEEPNESS,
  SNOW_FRAY,
  SNOW_FRAY_GAIN,
  SNOW_TONGUES,
  SNOW_PEBBLES,
  SNOW_BUMPS,
  SNOW_RIM,
  SNOW_RIM_WIDTH,
  SNOW_GLOSS,
  ROCK_WAVELENGTHS,
  ROCK_GRAIN_SCALES,
  ROCK_GRAIN_RELIEF,
  GROUND_RELIEF,
  HILL_LEVEL,
  HILL_SLOPE,
  LEDGE_HEIGHT,
  LEDGE_HILL_SLOPE,
  LEDGE_SLOPE,
  RILL_FREQUENCY,
  RILL_DEPTH,
  RILL_GAIN,
  STONE_DENSITY,
  STONE_RADIUS,
  PLANT_OCTAVES,
  PLANT_SCALES,
  PLANT_REACH,
  MEADOW_OCTAVES,
  MEADOW_WEIGHTS,
  MEADOW_REACH,
  DUNE_HEIGHTS: DUNE_LAYERS.map((layer) => layer.height),
  DUNE_SHARE: DUNE_LAYERS.map((layer) => layer.share),
  DUNE_MAX_HEIGHT,
  DUNE_STAGGER,
  DUNE_MEANDER,
  DUNE_ADVANCE,
  DUNE_BAY,
  DUNE_FOOT,
  DUNE_CLEARING, DUNE_LOW, DUNE_RAISE,
  DUNE_WAVE,
  DUNE_LEE_SLOPE,
  DUNE_MERGE,
  DUNE_WOBBLE,
  DUNE_BASE,
  DUNE_SWELL,
  DUNE_GAP, DUNE_BREADTH, DUNE_BARCHAN_SIZE, DUNE_BARCHAN_ASPECT, DUNE_BARCHAN_SHARE,
  DUNE_HOLLOW,
  DUNE_WARP,
  DUNE_ABUNDANCE,
  DUNE_STREAK, DUNE_STREAK_SCALE, DUNE_SCARCITY, DUNE_SHORE_HEIGHT,
  DUNE_MEAN,
  SAND_OCTAVES,
  ERG_ARIDITY,
  ERG_RIPPLES_PER_CELL,
  ERG_RIPPLE_HEIGHT,
  ERG_COARSE_RIPPLE_HEIGHT,
  ERG_RIPPLE_TURN,
  ERG_LEE_NORMAL,
  DUNE_CONTACT_SLOPE,
  WAVE_SLOPE,
  WAVE_CAPILLARY,
  SWELL_PER_CELL,
  SWELL_SLOPE,
  MIRROR_FOOTPRINT,
  SURF_SPACING,
  SURF_WIDTH,
  RUNUP,
  REED_HEIGHT,
  REED_WIDTH,
  REED_DISTANCE,
  EARTH_RADIUS,
  CUMULUS_BASE,
  CUMULUS_THICKNESS,
  CUMULUS_SIZE,
  CUMULUS_REGION,
  CUMULUS_SOFTNESS,
  CUMULUS_EDGE,
  CUMULUS_STEP,
  CUMULUS_REACH,
  ALTOCUMULUS_ALTITUDE,
  CIRRUS_ALTITUDE,
  CLOUD_HORIZON,
  CLOUD_SHADOW,
};

function glslFloat(value: number): string {
  return Number.isInteger(value) ? `${value}.0` : `${value}`;
}

/** Déclarations GLSL de toutes les constantes partagées. */
export function glslConstants(): string {
  const ints = Object.entries(GLSL_INTS).map(([name, value]) => `const int ${name} = ${value};`);
  const floats = Object.entries(GLSL_FLOATS).map(([name, value]) =>
    typeof value === 'number'
      ? `const float ${name} = ${glslFloat(value)};`
      : `const float ${name}[${value.length}] = float[${value.length}](${value.map(glslFloat).join(', ')});`,
  );
  return [...ints, ...floats].join('\n');
}
