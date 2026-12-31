// ---------- Caméra et passes ----------
// L'image est calculée en trois passes, par bandes de lignes, chacune lisant les distances écrites par la précédente :
// - cone.frag.glsl : distance libre commune à chaque bloc de BLOCK_SIZE x BLOCK_SIZE pixels ;
// - march.frag.glsl : distance du relief pour chaque pixel, cherchée à partir de là ;
// - terrain.frag.glsl : couleur du pixel.
// Un seul shader ferait la même image, plus lentement : pendant la marche, le GPU réserverait les registres qu'exige
// l'ombrage.

// Première ligne de l'image calculée par la bande, écrite sur la première ligne des textures de distances
uniform int uBandStart;
// Distances de la passe précédente. Ces flottants sont rangés bit à bit dans des entiers : dessiner dans une texture
// flottante exigerait une extension
uniform highp usampler2D uDistances;

float previousDistance(ivec2 texel) {
  return uintBitsToFloat(texelFetch(uDistances, texel, 0).r);
}

void setPixelAngles() {
  pixelAngle = 2.0 / (uResolution.y * uFocal);
  lodPixelAngle = 2.0 / (uLodHeight * uFocal);
}

vec3 cameraPosition() {
  return vec3(0.0, uCamY, 0.0);
}

// Direction du rayon qui passe par ce point de l'image (px), décalage de lissage compris
vec3 cameraRay(vec2 point) {
  vec2 uv = (2.0 * (point + uJitter) - uResolution) / uResolution.y;
  return normalize(uCamRot * vec3(uv, uFocal));
}

// Distance de la surface de l'eau, sphérique, ou -1 au-delà de l'horizon marin. Un rayon qui passe à moins d'un pixel
// au-dessus de cet horizon y touche l'eau : sinon il ramperait au ras du fond marin jusqu'à épuiser ses pas
float waterDistance(vec3 ro, vec3 rd) {
  float t = rayToLevel(ro, rd, uWater);
  return t < 0.0 ? rayGrazesLevel(ro, rd, uWater) : t;
}
