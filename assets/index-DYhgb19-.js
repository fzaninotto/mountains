(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={seed:1,scale:6e3,height:2200,gain:.5,biomeScale:12e4,mountainCoverage:.5,desertCoverage:.5,detail:1,step:.4,water:-60,vegetation:1400,snow:2e3,sunElevation:12,sunAzimuth:250,fog:.3,clouds:.4,exposure:1.1,fov:55,speed:300,targetFps:30,movingScale:.5,pixelRatio:Math.min(typeof window>`u`?1:window.devicePixelRatio,2),exportScale:2};function t(){let t=e.sunElevation*Math.PI/180,n=e.sunAzimuth*Math.PI/180;return[Math.cos(t)*Math.sin(n),Math.sin(t),-Math.cos(t)*Math.cos(n)]}var n=[0,.2,.3,.45,.68,1],r=[{ratio:1,salt:0},{ratio:1.37,salt:7919},{ratio:.55,salt:104729},{ratio:.12,salt:15485863}],i=.35,a=.02,o=[5,7],s=[.25,.6],c=[.45,1.15],l=[.15,.45],u=.25,d=.7,f=[.36,.6],p=[5.5,2.8],m=[.25,.8],h=.45,ee=.6,te=.01,ne=[.6,.75],re=.7,ie=[800,1600],ae=.008,oe=[.4,.85],se=.75,ce=.4,le=.1,ue=[.45,.9],de=[.65,1.1],fe=.85,pe=[4,16],me=.77,he=.035,ge=.4,_e=.12,g=[120,48,18,7,2.6,1],ve=[2,2,11,11],ye=.07,be=[8,16],xe=.035,Se=[-.55,-.2,.2,.4,.5,.55,.6],Ce=[.15,.45],we=[.5,.62],Te=[.12,.4],Ee=.85,De=[.07,.33],Oe=[5,9],ke=5.5,Ae=.1,je=.75,Me=[8,10,11,13,14],Ne=[3,1,1,1,1],Pe=[3,2],Fe=[12,14,16,17,18],Ie=[.2,.2,.35,.33,.3],Le=2.5,_=[{spacing:135,height:38,share:.85},{spacing:620,height:75,share:.45}],Re=.92,ze=.12,Be=.38,Ve=[-.08,.4],He=.35,Ue=[1.8,1.3],We=[.14,.46],Ge=.07,Ke=.5,qe=[.35,.5],Je=[.015,.08],Ye=[1.05,1.25],Xe=.75,Ze=[120,100],Qe=Math.tan(30*Math.PI/180),$e=2.5,et=1.2,tt=5e3,nt=[-.75,0],rt=.3,it=[7,8],at=[.25,.95],ot=[.6,.95],st=3.5,ct=.1,lt=.35,ut=.06,dt=[.88,.95],ft=[0,.45],v=[8,13],pt=.026,mt=.025,ht=1.6,gt=.014,_t=[7,14],vt=1.4,yt=.014,bt=44597e3/6,xt=3e3,St=1350,Ct=6e3,wt=45e3,Tt=.2,Et=[130,.01],Dt=4e4,Ot=7e3,kt=10500,At=4e5,jt=[.4,.85],Mt={BLOCK_SIZE:4,CLIFF_HEIGHT_OCTAVE:2,CLIFF_COVE_OCTAVE:3,SWELL_OCTAVE:6,REED_OCTAVE:14,BEACH_STONE_OCTAVE:14,REED_STEMS:4,REED_SECTIONS:6,REED_CELLS:16,CLIFF_JITTER_OCTAVE_FINE:o[1],CLIFF_JITTER_OCTAVE:o[0],ERG_RIPPLE_OCTAVE:12,ERG_COARSE_RIPPLE_OCTAVE:10,ERG_STREAK_OCTAVE:10,WAVE_FIRST_OCTAVE:v[0],WAVE_LAST_OCTAVE:v[1],GROUND_FIRST_OCTAVE:be[0],GROUND_LAST_OCTAVE:be[1],RILL_FIRST_OCTAVE:Oe[0],RILL_LAST_OCTAVE:Oe[1],SNOW_FIRST_OCTAVE:pe[0],SNOW_LAST_OCTAVE:pe[1],STONE_OCTAVE:10,STONE_SLIDE_OCTAVE:8,MAX_OCTAVES:20,ALPINE_OCTAVES:3,BIOME_COUNT:n.length,FIELD_COUNT:r.length,FIELD_OCTAVES:3,ROCK_OCTAVES:g.length,DUNE_SCALE_COUNT:2+_.length},Nt={BIOME_STOPS:n,FIELD_RATIO:r.map(e=>e.ratio),RANGE_WARP:i,CLIFF_HEIGHT:70,CLIFF_WIDTH:6,CLIFF_MIN_SLOPE:a,CLIFF_SETBACK:30,STEEP_SLOPE:s,ROCK_ROUGHNESS:c,CRAG_BASE:l,SLOPE_ROUGHNESS:u,SLOPE_WEAR:d,MOUNTAIN_WEAR_LEVEL:f,GULLY_MIN_WAVELENGTH:40,GULLY_FREQUENCY:p,GULLY_AMPLITUDE:m,GULLY_WALL:h,CRAG_MIN_WAVELENGTH:60,CRAG_AMPLITUDE:ee,RIDGE_SIGN_SOFTNESS:te,ALPINE_LEVEL:ne,ALPINE_GRADIENT:re,CREST_BASE:ie,CREST_SOFTNESS:ae,CREST_WEIGHT:oe,CREST_AMPLITUDE:se,CREST_VALLEY:ce,CREST_EROSION:le,WALL_SLOPE:ue,WALL_DETAIL_WAVELENGTH:150,WALL_LOCAL_WAVELENGTH:30,WALL_LOCAL_SLOPE:de,SNOW_SMOOTH_WAVELENGTH:60,SNOW_FLATTENING:fe,SNOW_LINE_SHIFT:-60,SNOW_DESERT_RISE:400,SNOW_REACH:450,SNOW_SUN:260,SNOW_WIND_DRIFT:160,SNOW_HOLLOW:6,SNOW_STEEPNESS:900,SNOW_FRAY:110,SNOW_FRAY_GAIN:me,SNOW_TONGUES:10,SNOW_PEBBLES:90,SNOW_BUMPS:he,SNOW_RIM:ge,SNOW_RIM_WIDTH:10,SNOW_GLOSS:_e,ROCK_WAVELENGTHS:g,ROCK_GRAIN_SCALES:ve,ROCK_GRAIN_RELIEF:ye,GROUND_RELIEF:xe,HILL_LEVEL:we,HILL_SLOPE:Te,LEDGE_HEIGHT:8,LEDGE_HILL_SLOPE:De,LEDGE_SLOPE:Ee,RILL_FREQUENCY:ke,RILL_DEPTH:Ae,RILL_GAIN:je,STONE_DENSITY:Se,STONE_RADIUS:Ce,PLANT_OCTAVES:Me,PLANT_SCALES:Ne,PLANT_REACH:Pe,MEADOW_OCTAVES:Fe,MEADOW_WEIGHTS:Ie,MEADOW_REACH:Le,DUNE_HEIGHTS:_.map(e=>e.height),DUNE_SHARE:_.map(e=>e.share),DUNE_MAX_HEIGHT:86,DUNE_STAGGER:ze,DUNE_MEANDER:Be,DUNE_ADVANCE:Re,DUNE_BAY:Ve,DUNE_FOOT:Xe,DUNE_CLEARING:qe,DUNE_LOW:Je,DUNE_RAISE:Ye,DUNE_WAVE:Ze,DUNE_LEE_SLOPE:Qe,DUNE_MERGE:$e,DUNE_WOBBLE:6,DUNE_BASE:4,DUNE_SWELL:4,DUNE_GAP:He,DUNE_BREADTH:Ue,DUNE_BARCHAN_SIZE:We,DUNE_BARCHAN_ASPECT:Ge,DUNE_BARCHAN_SHARE:Ke,DUNE_HOLLOW:et,DUNE_WARP:900,DUNE_ABUNDANCE:nt,DUNE_STREAK:rt,DUNE_STREAK_SCALE:it,DUNE_SCARCITY:at,DUNE_SHORE_HEIGHT:14,DUNE_MEAN:11,SAND_OCTAVES:6,ERG_ARIDITY:ot,ERG_RIPPLES_PER_CELL:st,ERG_RIPPLE_HEIGHT:ct,ERG_COARSE_RIPPLE_HEIGHT:ut,ERG_RIPPLE_TURN:lt,ERG_LEE_NORMAL:dt,DUNE_CONTACT_SLOPE:ft,WAVE_SLOPE:pt,WAVE_CAPILLARY:mt,SWELL_PER_CELL:ht,SWELL_SLOPE:gt,MIRROR_FOOTPRINT:_t,SURF_SPACING:13,SURF_WIDTH:55,RUNUP:8,REED_HEIGHT:vt,REED_WIDTH:yt,REED_DISTANCE:180,EARTH_RADIUS:bt,CUMULUS_BASE:xt,CUMULUS_THICKNESS:St,CUMULUS_SIZE:Ct,CUMULUS_REGION:wt,CUMULUS_SOFTNESS:160,CUMULUS_EDGE:Tt,CUMULUS_STEP:Et,CUMULUS_REACH:Dt,ALTOCUMULUS_ALTITUDE:Ot,CIRRUS_ALTITUDE:kt,CLOUD_HORIZON:At,CLOUD_SHADOW:jt};function Pt(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function Ft(){let e=Object.entries(Mt).map(([e,t])=>`const int ${e} = ${t};`),t=Object.entries(Nt).map(([e,t])=>typeof t==`number`?`const float ${e} = ${Pt(t)};`:`const float ${e}[${t.length}] = float[${t.length}](${t.map(Pt).join(`, `)});`);return[...e,...t].join(`
`)}var It=4294967296,y=e=>e-Math.floor(e/It)*It;function b(){return[Math.imul(e.seed,2654435761)>>>0,Math.imul(e.seed^1540483477,2246822507)>>>0]}function Lt(e,t){return[2*(.8*e+.6*t),2*(-.6*e+.8*t)]}function Rt(e,t,n,r,i,a,o){let s=Math.floor(r),c=Math.floor(i);e[n*2]=r-s,e[n*2+1]=i-c,t[n*2]=y(s+a),t[n*2+1]=y(c+o)}function x(t,n){let[r,i]=b(),a=new Float32Array(40),o=new Uint32Array(40),s=t/e.scale,c=n/e.scale;for(let e=0;e<20;e++)Rt(a,o,e,s,c,r,i),[s,c]=Lt(s,c);return{frac:a,cell:o}}function S(t,n){let[i,a]=b(),o=new Float32Array(r.length*3*2),s=new Uint32Array(r.length*3*2);return r.forEach(({ratio:r,salt:c},l)=>{let u=e.biomeScale*r,d=t/u,f=n/u;for(let e=0;e<3;e++)Rt(o,s,l*3+e,d,f,i+c,a+c),[d,f]=Lt(d,f)}),{frac:o,cell:s}}function zt(e,t){let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t);return[n,a*r,-i*r,0,i,a,r,-a*n,i*n]}var C=g.map((e,t)=>zt(.7+t*1.3,.5+t*.9));function w(e,t){let[n,r]=b(),i=[n,r,n+r],a=new Float32Array(g.length*3),o=new Uint32Array(g.length*3);return g.forEach((n,r)=>{let s=C[r];for(let c=0;c<3;c++){let l=(s[c]*e+s[6+c]*t)/n,u=Math.floor(l);a[r*3+c]=l-u,o[r*3+c]=y(u+i[c])}}),{frac:a,cell:o,rotation:new Float32Array(C.flat())}}function Bt(){let t=t=>Math.max(1,Math.round(e.biomeScale/t));return new Uint32Array([t(tt),t(90),..._.map(e=>t(e.spacing))])}var Vt=2,Ht=1.45,T=2e4,Ut=[`seed`,`scale`,`height`,`gain`,`biomeScale`,`mountainCoverage`,`desertCoverage`,`water`,`snow`,`sunElevation`,`sunAzimuth`],Wt=class{renderer;x=0;y=0;z=0;yaw=.6;pitch=-.08;keys=new Set;looked=!1;pendingAltitude=null;probed=null;arrived=null;probing=!1;latency=.05;velocity=[0,0];constructor(t,n){this.renderer=n,window.addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||this.keys.add(e.code)}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.keys.clear()),t.addEventListener(`pointerdown`,e=>t.setPointerCapture(e.pointerId)),t.addEventListener(`pointermove`,n=>{if(!t.hasPointerCapture(n.pointerId))return;let r=e.fov*Math.PI/180/window.innerHeight;this.yaw-=n.movementX*r,this.pitch=Math.max(-1.45,Math.min(Ht,this.pitch+n.movementY*r)),this.looked=!0}),t.addEventListener(`wheel`,t=>{t.preventDefault(),e.speed=Math.max(2,Math.min(T,e.speed*Math.exp(-t.deltaY*.001)))},{passive:!1})}placeAboveGround(e){this.pendingAltitude=e}ready(){return this.pendingAltitude===null&&this.probed!==null}settled(){return this.ready()&&this.probed.key===this.key()}async settle(){for(;!this.settled();)this.sync(),await new Promise(e=>setTimeout(e,2))}altitude(){return this.pendingAltitude===null?this.probed?this.y-Math.max(this.probed.result.ground,e.water):0:this.pendingAltitude}climate(){return this.probed?.result.climate??null}sync(){let e=this.arrived;this.arrived=null;let t=e?this.apply(e):!1;return!this.probing&&this.probed?.key!==this.key()&&this.probe(),t}speed(){let t=this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)?5:1;return e.speed*t}update(e){let t=(e,t)=>Number(e.some(e=>this.keys.has(e)))-Number(t.some(e=>this.keys.has(e))),n=t([`KeyW`,`ArrowUp`],[`KeyS`,`ArrowDown`]),r=t([`KeyD`,`ArrowRight`],[`KeyA`,`ArrowLeft`]),i=t([`KeyR`,`Space`],[`KeyF`]),a=this.looked;if(this.looked=!1,this.velocity=[0,0],!n&&!r&&!i)return a;let[o,s,c]=this.forward(),[l,,u]=E(o,c),d=this.speed();return this.velocity=[(o*n+l*r)*d,(c*n+u*r)*d],this.x+=this.velocity[0]*e,this.y+=(s*n+i)*d*e,this.z+=this.velocity[1]*e,this.clampToGround(),!0}view(){let t=this.forward(),n=E(t[0],t[2]),r=[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]];return{camY:this.y,rotation:new Float32Array([...n,...r,...t]),focal:1/Math.tan(e.fov*Math.PI/360),octaves:x(this.x,this.z),fields:S(this.x,this.z),rock:w(this.x,this.z),sunVisible:this.probed?.result.sunVisible??1,sunShadow:this.probed?.result.sunShadow??[0,0]}}key(){return[this.x,this.y,this.z,this.pendingAltitude,...Ut.map(t=>e[t])].join()}probe(){let e=this.key(),{x:t,z:n,pendingAltitude:r}=this,i=Math.max(.05,2*this.latency),a=performance.now();this.probing=!0,this.renderer.probe([{x:t,z:n,y:r??this.y,relative:r!==null,ahead:[this.velocity[0]*i,this.velocity[1]*i]}]).then(([r])=>{this.probing=!1,this.latency+=.2*((performance.now()-a)/1e3-this.latency),this.arrived={key:e,x:t,z:n,result:r}})}apply(t){let n=this.y;return this.pendingAltitude===null?(this.probed=t,this.clampToGround(),this.y!==n):t.key===this.key()&&(this.y=Math.max(t.result.ground,e.water)+this.pendingAltitude,this.pendingAltitude=null,this.probed={...t,key:this.key()},!0)}clampToGround(){if(this.pendingAltitude!==null||!this.probed)return;let{x:t,z:n,result:r}=this.probed,i=t===this.x&&n===this.z?r.ground:r.groundAhead;this.y=Math.max(this.y,Math.max(i,e.water)+Vt)}forward(){let e=Math.cos(this.pitch);return[Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e]}};function E(e,t){let n=Math.hypot(e,t);return[-t/n,0,e/n]}var Gt=`#version 300 es

out vec2 vUv;

void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Kt=`#version 300 es
precision highp float;

in vec2 vUv;
uniform sampler2D uTexture;
// Portion utilisée de la texture source (l'aperçu n'en occupe qu'un coin)
uniform vec2 uSourceScale;
out vec4 outColor;

void main() {
  // Bornée au centre du dernier texel utilisé, pour ne pas filtrer avec le reste de la texture
  vec2 halfTexel = 0.5 / vec2(textureSize(uTexture, 0));
  outColor = texture(uTexture, min(vUv * uSourceScale, uSourceScale - halfTexel));
}
`,qt=`// Entrées du shader de terrain. Les constantes partagées (MAX_OCTAVES, BIOME_COUNT…) sont générées depuis
// src/terrain/constants.ts et placées avant ce fichier.

// Caméra : la position horizontale est l'origine du repère (x, z relatifs), seule l'altitude est absolue
uniform vec2 uResolution;
uniform float uCamY;
uniform mat3 uCamRot;
uniform float uFocal;
// Décalage sous-pixel (px) des passes de lissage
uniform vec2 uJitter;
// Part visible du soleil depuis la caméra (relief, hauteur du soleil), relue des sondes (probe.frag.glsl)
uniform float uSunVisible;
// Relief qui cache le soleil : distance (m) et profondeur (m) du rayon vers le soleil sous son sommet, 0 sans relief
uniform vec2 uSunShadow;

// Réglages (voir src/params.ts)
uniform vec3 uSunDir;
uniform float uScale;
uniform float uBiomeScale;
uniform float uMountainBias;
uniform float uDesertBias;
uniform float uDetail;
uniform float uStep;
uniform float uWater;
uniform float uVegetation;
uniform float uSnow;
uniform float uFog;
// Abondance des nuages (0 : ciel pur, 1 : ciel chargé)
uniform float uClouds;
uniform float uExposure;
// 1 pendant les déplacements : aperçu allégé (ombres et reflets réduits, relief inchangé)
uniform float uPreview;
// Hauteur d'image (px) qui fixe le niveau de détail du relief, indépendante de la résolution de calcul
uniform float uLodHeight;

// Biomes le long du niveau de relief : (altitude de base, amplitude, gain)
uniform vec3 uBiomes[BIOME_COUNT];
// Borne haute du relief : au-dessus, un rayon qui monte ne peut plus rien toucher
uniform float uMaxH;

// Origines des bruits à la position de la caméra (voir src/terrain/origins.ts) : partie fractionnaire et cellule
uniform vec2 uOctFrac[MAX_OCTAVES];
uniform uvec2 uOctCell[MAX_OCTAVES];
uniform vec2 uFieldFrac[FIELD_COUNT * FIELD_OCTAVES];
uniform uvec2 uFieldCell[FIELD_COUNT * FIELD_OCTAVES];
uniform vec3 uRockFrac[ROCK_OCTAVES];
uniform uvec3 uRockCell[ROCK_OCTAVES];
uniform mat3 uRockRot[ROCK_OCTAVES];
// Facteurs d'échelle entiers des dunes (voir duneScales() dans src/terrain/origins.ts)
uniform uint uDuneScale[DUNE_SCALE_COUNT];

// Rotation entre deux octaves successives
const mat2 M2 = mat2(0.8, -0.6, 0.6, 0.8);
// Distance maximale de rendu (m)
const float TMAX = 80000.0;

// Valeurs calculées une fois par pixel dans main()
// Angle d'un pixel calculé (précision du raymarching, normales) et d'un pixel de référence (niveau de détail)
float pixelAngle;
float lodPixelAngle;
vec3 sunCol;

// Toujours nul, ce que le compilateur ignore : ajouté à la borne d'une boucle, il l'empêche de la dérouler. Déroulées, elles
// allongeraient la compilation du shader, pendant laquelle la page est figée
uniform int uZero;
`,Jt=`// ---------- Bruits ----------
// Les cellules sont des uint décalés par l'origine de la caméra (voir src/terrain/origins.ts) : x est la position
// fractionnaire dans l'espace du bruit, cell la cellule entière qui s'y ajoute.

// Hash entier « Integer Hash III » d'Inigo Quilez
uint hashBits(uvec2 x) {
  uvec2 q = 1103515245u * ((x >> 1u) ^ x.yx);
  return 1103515245u * (q.x ^ (q.y >> 3u));
}

// hashBits() sur quatre cellules (x, y) à la fois
uvec4 hashBits4(uvec4 x, uvec4 y) {
  return 1103515245u * ((1103515245u * ((x >> 1u) ^ y)) ^ ((1103515245u * ((y >> 1u) ^ x)) >> 3u));
}

// Le même, dans [0, 1]
float hash(uvec2 x) {
  return float(hashBits(x)) * (1.0 / 4294967295.0);
}

float hash3(uvec3 i) {
  return hash(uvec2(i.x ^ (i.y * 2654435761u), i.z));
}

// Value noise 2D avec dérivées analytiques : (valeur dans [-1, 1], d/dx, d/dy)
vec3 noised(vec2 x, uvec2 cell) {
  vec2 fl = floor(x);
  vec2 f = x - fl;
  uvec2 i = uvec2(ivec2(fl)) + cell;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  float a = hash(i);
  float b = hash(i + uvec2(1u, 0u));
  float c = hash(i + uvec2(0u, 1u));
  float d = hash(i + uvec2(1u, 1u));
  float k1 = b - a, k2 = c - a, k4 = a - b - c + d;
  return vec3(
    -1.0 + 2.0 * (a + k1 * u.x + k2 * u.y + k4 * u.x * u.y),
    2.0 * du * vec2(k1 + k4 * u.y, k2 + k4 * u.x)
  );
}

// Value noise 2D mêlé (part g) d'un bruit de gradient tiré des mêmes hachages, avec dérivées : (valeur dans [-1, 1],
// d/dx, d/dy). Avec g = 0, c'est exactement noised(). Le value noise seul, plat à chaque sommet de sa grille, y pose
// dômes et cuvettes ; le bruit de gradient seul y passe toujours par zéro, et ses crêtes 1 - |n| y feraient des cônes
// réguliers
vec3 hybridNoised(vec2 x, uvec2 cell, float g) {
  vec2 fl = floor(x);
  vec2 f = x - fl;
  uvec2 i = uvec2(ivec2(fl)) + cell;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  uvec4 h = uvec4(hashBits(i), hashBits(i + uvec2(1u, 0u)), hashBits(i + uvec2(0u, 1u)), hashBits(i + uvec2(1u, 1u)));
  vec4 value = vec4(h) * (1.0 / 4294967295.0);
  // Gradients unitaires tirés des bits du même hachage, sans multiplication ni table : la seconde composante (bits
  // forts mêlés aux faibles) est indépendante de la valeur (bits forts) comme de la première (bits faibles)
  vec4 gx = vec4(h & 0xffffu) * (1.0 / 32767.5) - 1.0;
  vec4 gy = vec4((h ^ (h >> 16u)) & 0xffffu) * (1.0 / 32767.5) - 1.0;
  vec4 norm = inversesqrt(gx * gx + gy * gy + 1e-6);
  gx *= norm;
  gy *= norm;
  vec2 ga = vec2(gx.x, gy.x), gb = vec2(gx.y, gy.y), gc = vec2(gx.z, gy.z), gd = vec2(gx.w, gy.w);
  vec4 dots = vec4(dot(ga, f), dot(gb, f - vec2(1.0, 0.0)), dot(gc, f - vec2(0.0, 1.0)), dot(gd, f - vec2(1.0, 1.0)));
  // Valeurs aux sommets : value noise (dans [-1, 1]) et bruit de gradient (×1,4, vers la même étendue), mêlés
  vec4 v = (1.0 - g) * (2.0 * value - 1.0) + (1.4 * g) * dots;
  float k1 = v.y - v.x, k2 = v.z - v.x, k4 = v.x - v.y - v.z + v.w;
  // Gradients aux sommets, interpolés (seulement pour la part de gradient)
  vec2 gi = (1.4 * g) * (ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd));
  return vec3(v.x + k1 * u.x + k2 * u.y + k4 * u.x * u.y, du * vec2(k1 + k4 * u.y, k2 + k4 * u.x) + gi);
}

// Gradient unitaire pseudo-aléatoire, uniforme sur la sphère
vec3 gradient3(uvec3 i) {
  float angle = hash3(i) * 6.2831853;
  float z = hash3(i + uvec3(40503u, 2654435u, 97u)) * 2.0 - 1.0;
  float r = sqrt(1.0 - z * z);
  return vec3(r * cos(angle), r * sin(angle), z);
}

// Bruit de gradient 3D (type Perlin), environ dans [-1, 1] : contrairement au value noise, il ne laisse pas
// deviner de cellules cubiques. Gradients uniformes sur la sphère, plus coûteux : il sert à la couleur de la roche
float gradientNoise3(vec3 x, uvec3 cell) {
  vec3 fl = floor(x);
  vec3 f = x - fl;
  uvec3 i = uvec3(ivec3(fl)) + cell;
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(gradient3(i), f);
  float b = dot(gradient3(i + uvec3(1u, 0u, 0u)), f - vec3(1.0, 0.0, 0.0));
  float c = dot(gradient3(i + uvec3(0u, 1u, 0u)), f - vec3(0.0, 1.0, 0.0));
  float d = dot(gradient3(i + uvec3(1u, 1u, 0u)), f - vec3(1.0, 1.0, 0.0));
  float e = dot(gradient3(i + uvec3(0u, 0u, 1u)), f - vec3(0.0, 0.0, 1.0));
  float g = dot(gradient3(i + uvec3(1u, 0u, 1u)), f - vec3(1.0, 0.0, 1.0));
  float h = dot(gradient3(i + uvec3(0u, 1u, 1u)), f - vec3(0.0, 1.0, 1.0));
  float k = dot(gradient3(i + uvec3(1u, 1u, 1u)), f - vec3(1.0, 1.0, 1.0));
  return 1.8 * mix(mix(mix(a, b, u.x), mix(c, d, u.x), u.y), mix(mix(e, g, u.x), mix(h, k, u.x), u.y), u.z);
}

// Rides voisines d'une direction : à chaque sommet de la grille, une onde de phase aléatoire, constante le long de la
// pente et de crêtes espacées selon across (travers de la pente, en radians par cellule). Leur mélange fait fourcher et
// s'interrompre les rides ; uneven (0 à 1) donne à chaque sommet un espacement et une direction propres, sans quoi elles
// paraissent peignées. Avec dérivées, à direction constante : (valeur dans [-1, 1], d/dx, d/dy)
vec3 gullyNoised(vec2 x, uvec2 cell, vec2 across, float uneven) {
  vec2 fl = floor(x);
  vec2 f = x - fl;
  uvec2 i = uvec2(ivec2(fl)) + cell;
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  uvec4 h = hashBits4(i.x + uvec4(0u, 1u, 0u, 1u), i.y + uvec4(0u, 0u, 1u, 1u));
  vec4 spacing = 1.0 + uneven * ((0.55 / 255.0) * vec4(h & 255u) - 0.35);
  vec4 turn = uneven * ((0.8 / 255.0) * vec4((h >> 8u) & 255u) - 0.4);
  // Vecteur d'onde de chaque sommet
  vec4 kx = spacing * across.x - turn * across.y, ky = spacing * across.y + turn * across.x;
  vec4 phase = (6.2831853 / 4294967295.0) * vec4(h) + kx * (f.x - vec4(0.0, 1.0, 0.0, 1.0)) + ky * (f.y - vec4(0.0, 0.0, 1.0, 1.0));
  vec4 v = cos(phase);
  vec4 dv = -sin(phase) * vec4((1.0 - u.x) * (1.0 - u.y), u.x * (1.0 - u.y), (1.0 - u.x) * u.y, u.x * u.y);
  float k1 = v.y - v.x, k2 = v.z - v.x, k4 = v.x - v.y - v.z + v.w;
  return vec3(v.x + k1 * u.x + k2 * u.y + k4 * u.x * u.y,
    du * vec2(k1 + k4 * u.y, k2 + k4 * u.x) + vec2(dot(dv, kx), dot(dv, ky)));
}
`,Yt=`// ---------- Biomes, falaises et dunes ----------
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

// Position de x dans l'espace de l'octave \`octave\` du relief, sans sa cellule entière uOctCell[octave], et dq/dx
vec2 octaveSpace(vec2 x, int octave, out mat2 jacobian) {
  vec2 q = x / uScale;
  jacobian = mat2(1.0 / uScale);
  for (int i = 0; i < octave; i++) {
    q = 2.0 * (M2 * q);
    jacobian = 2.0 * (M2 * jacobian);
  }
  return uOctFrac[octave] + q;
}

// Value noise de l'octave \`octave\` du relief, décalé de \`offset\` pour ne pas reproduire ses formes,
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

// Dunes de la couche \`layer\` : leur épaisseur (m), et la part conservée du relief qu'elles portent, qui s'annule autour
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
`,Xt=`// ---------- Roche en 3D ----------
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
`,Zt=`// ---------- Relief ----------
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

// Banc de roche dure en x (voir LEDGE_HEIGHT), là où une strate perce le versant : \`phase\`, position dans la strate, \`ramp\`,
// début et fin de sa face, \`presence\`, sa part (0 à 1, les autres ne valent que si elle est positive), \`rate\`, strates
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

// Altitude du sol (m) en x, de climat c (climate), avec \`octaves\` octaves (fractionnaire : la dernière est fondue).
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
`,Qt=`// ---------- Courbure terrestre ----------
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
`,$t=`// ---------- Caméra et passes ----------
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
`,en=`// ---------- Passe cone ----------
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
`,tn=`// ---------- Passe march ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock, height, raymarch et camera.
// Distance du relief vu par chaque pixel, -1 si le rayon trouve d'abord l'eau ou le ciel.

out highp uint outDistance;

void main() {
  setPixelAngles();
  ivec2 pixel = ivec2(gl_FragCoord.xy) + ivec2(0, uBandStart);
  vec3 ro = cameraPosition(), rd = cameraRay(vec2(pixel) + 0.5);
  float start = previousDistance(pixel / BLOCK_SIZE - ivec2(0, uBandStart / BLOCK_SIZE));

  // Le terrain n'est cherché que jusqu'à la surface de l'eau : au-delà de l'horizon marin, le rayon passe
  float tWater = waterDistance(ro, rd);
  // Juste au-dessus de l'horizon, le rayon longe longtemps la mer avant d'atteindre les terres lointaines : il lui
  // faut plus de pas qu'ailleurs
  float t = march(ro, rd, start, tWater > 0.0 ? tWater : TMAX, 0.0, 1.0, 1500);
  // Un fond marin peu profond peut être « touché » juste avant la surface, à la précision d'impact près (des dizaines
  // de mètres au loin) : c'est de l'eau. Un rayon qui épuise ses pas au-dessus de la mer, au-delà de l'horizon, voit
  // le ciel. Bien au-dessus de l'eau, la question ne se pose pas
  if (t > 0.0 && rayPoint(ro, rd, t).y < uWater + 100.0 + 0.01 * t && terrain(ro.xz + rd.xz * t, lod(t)) < uWater) t = -1.0;
  outDistance = floatBitsToUint(t);
}
`,nn=`// ---------- Atmosphère ----------
// Deux composantes, intégrées analytiquement le long des rayons :
// - la diffusion de Rayleigh (molécules d'air), plus forte dans le bleu : elle bleuit le ciel et les lointains,
//   et rougit le soleil quand il est bas ;
// - les aérosols (brume, poussières), gris et concentrés dans les basses couches : voile des vallées et halo
//   lumineux autour du soleil.
// Le ciel est la même intégrale prise jusqu'à l'infini : il se raccorde sans jointure à la brume des lointains.

// Extinction de Rayleigh au niveau de la mer (1/m) et hauteurs d'échelle (m)
const vec3 RAYLEIGH = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float RAYLEIGH_HEIGHT = 8000.0;
const float AEROSOL_HEIGHT = 1200.0;
// Absorption par la couche d'ozone (épaisseur optique verticale, bande de Chappuis) : sans elle, le ciel vire au vert
// quand le soleil est bas
const vec3 OZONE = vec3(0.0098, 0.0282, 0.0013);
// Anisotropie des aérosols : la lumière est surtout diffusée vers l'avant, d'où le halo autour du soleil
const float AEROSOL_G = 0.85;
// Part de la lumière arrêtée par les aérosols qui est diffusée (le reste est absorbé)
const float AEROSOL_ALBEDO = 0.3;
// Éclairement du sol par le soleil direct, et intensité de la lumière diffusée par l'atmosphère : la même
// lumière, π convertissant l'éclairement en luminance d'une surface blanche (sans ce lien, la brume prend le pas
// sur le relief dès qu'on baisse l'éclairement)
const float SUN_IRRADIANCE = 2.6;
const float SCATTER_INTENSITY = SUN_IRRADIANCE * 3.14159;
// Part isotrope approchant la diffusion multiple (sans elle, le ciel à l'opposé du soleil serait trop sombre), soleil
// bas puis haut : l'air reçoit alors bien plus de lumière du sol et du reste du ciel, qui pâlit
const vec2 MULTIPLE_SCATTERING = vec2(0.15, 0.85);
// Sinus de la hauteur du soleil entre lesquels on passe de l'un à l'autre (12° et 55°)
const vec2 HIGH_SUN = vec2(0.208, 0.82);
// Aérosols supplémentaires, relatifs à uFog, soleil haut : brassage de l'air par la chaleur, et poussières du désert
const vec2 MIDDAY_HAZE = vec2(0.15, 0.4);

// Extinction des aérosols au niveau de la mer (1/m) et diffusion multiple, sous le soleil et le climat du moment ;
// calculées une fois par pixel dans main() par setAir()
float haze;
float multipleScattering;

// aridity : poids du désert sous la caméra
void setAir(float aridity) {
  float high = smoothstep(HIGH_SUN.x, HIGH_SUN.y, uSunDir.y);
  haze = uFog * (1.0 + high * (MIDDAY_HAZE.x + MIDDAY_HAZE.y * aridity));
  // Le sable clair renvoie vers le ciel bien plus de lumière que les autres sols
  multipleScattering = mix(MULTIPLE_SCATTERING.x, MULTIPLE_SCATTERING.y * (1.0 + 0.4 * aridity), high);
}

// Intégrale de la densité exp(-y/H) le long d'un rayon parti de l'altitude y, de pente verticale dy, sur t mètres
float opticalLength(float y, float dy, float t, float scaleHeight) {
  float k = dy / scaleHeight;
  float density = exp(-y / scaleHeight);
  return density * (abs(k) > 1e-7 ? (1.0 - exp(min(-t * k, 80.0))) / k : t);
}

// Même intégrale le long d'un rayon parti de l'altitude y jusqu'à l'infini, courbure comprise : le rayon s'élève de
// a t² au-dessus de la sphère (voir rayPoint). Finie à l'horizon, elle se prolonge sous l'horizon géométrique, où le
// rayon descend jusqu'à son point tangent avant de remonter. Loin de l'horizon, elle rejoint opticalLength()
float skyOpticalLength(float y, vec3 rd, float scaleHeight) {
  float a = CURVE * max(dot(rd.xz, rd.xz), 1e-6);
  float x = 0.5 * rd.y * inversesqrt(a * scaleHeight);
  // exp(x²) erfc(x), approché à 2 % près, et prolongé aux x négatifs par erfc(-x) = 2 - erfc(x)
  float erfcx = 2.0 / (1.7724539 * (abs(x) + sqrt(x * x + 1.2732395)));
  float density = exp(-y / scaleHeight);
  float integral = x >= 0.0 ? density * erfcx : 2.0 * exp(min(x * x - y / scaleHeight, 80.0)) - density * erfcx;
  return sqrt(3.14159265 * scaleHeight / (4.0 * a)) * integral;
}

// Part de l'épaisseur d'air au-dessus du point moyen de diffusion de Rayleigh (une hauteur d'échelle : exp(-1)) :
// le ciel est éclairé par un soleil moins rougi que celui qui arrive au sol
const float RAYLEIGH_SCATTER_AIR = 0.37;

// La lumière qui éclaire l'air en altitude quand le soleil est bas traverse la couche d'ozone presque à l'horizontale,
// sur une bien plus grande longueur que celle qui arrive au sol : l'ozone y absorbe le jaune-vert et garde le ciel
// du couchant bleu ou rose. Masse d'ozone relative et terme qui la borne quand le soleil est à l'horizon
const vec2 OZONE_GROUND = vec2(1.0, 0.008);
const vec2 OZONE_ALOFT = vec2(1.3, 0.00005);

// Soleil vu depuis l'altitude où l'air diffuse le ciel au-dessus de l'horizon, et depuis celle de la caméra, où il
// diffuse les rayons rasants (lueur du couchant sur l'horizon) ; calculés une fois par pixel dans main()
vec3 sunColAloft;
vec3 sunColLow;
// Soleil qui éclaire l'air sous l'horizon, entre l'œil et le sol : à mi-chemin de celui des basses couches, plus
// rouge et plus faible qu'en altitude (sans quoi, soleil bas, cet air prend le pas sur le relief qu'il recouvre)
vec3 sunColDown;

// Anisotropie des aérosols utilisée par inScatter() : réduite pour l'éclairement venu du ciel (SKY_AEROSOL_G)
float aerosolG = AEROSOL_G;

// Couleur du soleil après la traversée d'une part airScale de l'atmosphère (masse d'air de Kasten et Young)
vec3 sunColor(vec3 sunDir, float airScale, vec2 ozone) {
  float zenith = degrees(acos(clamp(sunDir.y, -1.0, 1.0)));
  float airMass = 1.0 / (max(sunDir.y, 0.0) + 0.50572 * pow(max(96.07995 - zenith, 0.01), -1.6364));
  // L'ozone, vers 25 km, est traversé sous un angle moins rasant que les basses couches
  float ozoneMass = ozone.x * inversesqrt(sunDir.y * sunDir.y + ozone.y);
  vec3 tau = (RAYLEIGH * RAYLEIGH_HEIGHT + haze * AEROSOL_HEIGHT) * airMass * airScale + OZONE * ozoneMass;
  return exp(-tau) * smoothstep(-0.05, 0.02, sunDir.y);
}

// Distance qui désigne un rayon sans fin (ciel) : l'air y est intégré jusqu'à l'infini, courbure comprise
const float SKY_DISTANCE = 1e7;

// Longueurs optiques jusqu'à l'infini : molécules, aérosols
vec2 skyAir(float y, vec3 rd) {
  return vec2(skyOpticalLength(y, rd, RAYLEIGH_HEIGHT), skyOpticalLength(y, rd, AEROSOL_HEIGHT));
}

// inScatter() pour des longueurs optiques air déjà connues
vec3 airLight(vec2 air, vec3 rd, float sunLit, out vec3 transmittance) {
  vec3 tauR = RAYLEIGH * air.x;
  vec3 tauA = vec3(haze * air.y);
  transmittance = exp(-(tauR + tauA));
  float mu = dot(rd, uSunDir);
  float phaseR = 0.0596831 * (1.0 + mu * mu);
  float g2 = aerosolG * aerosolG;
  float phaseA = 0.0795775 * (1.0 - g2) / pow(1.0 + g2 - 2.0 * aerosolG * mu, 1.5);
  vec3 sunR = rd.y < 0.0
    ? mix(sunColDown, sunColLow, smoothstep(-0.1, 0.0, rd.y))
    : mix(sunColLow, sunColAloft, smoothstep(0.0, 0.1, rd.y));
  // Vers le bas, l'air est pris entre l'œil et le sol : il garde sa clarté du soir, pour ne pas voiler le relief
  float multiple = mix(min(multipleScattering, 2.0 * MULTIPLE_SCATTERING.x), multipleScattering, smoothstep(-0.25, 0.0, rd.y));
  vec3 lightR = sunR * (phaseR * SCATTER_INTENSITY * sunLit + multiple);
  vec3 lightA = sunCol * (phaseA * SCATTER_INTENSITY * AEROSOL_ALBEDO * sunLit + multiple);
  vec3 tau = tauR + tauA;
  return (tauR * lightR + tauA * lightA) / max(tau, vec3(1e-9)) * (1.0 - transmittance);
}

// Lumière diffusée vers l'œil le long du rayon (ro, rd) sur t mètres ; transmittance : part de la lumière du fond
// qui traverse ce segment. sunLit : part de l'air du segment éclairée par le soleil direct (la diffusion multiple
// n'en dépend pas)
vec3 inScatter(vec3 ro, vec3 rd, float t, float sunLit, out vec3 transmittance) {
  vec2 air = t < SKY_DISTANCE
    ? vec2(opticalLength(ro.y, rd.y, t, RAYLEIGH_HEIGHT), opticalLength(ro.y, rd.y, t, AEROSOL_HEIGHT))
    : skyAir(ro.y, rd);
  return airLight(air, rd, sunLit, transmittance);
}

// Longueur (m) du rayon de la caméra qui reste dans l'ombre portée du relief cachant le soleil. Cette ombre est
// bornée par le plan parallèle au soleil qui passe par le sommet du relief (voir uSunShadow) : un rayon qui monte
// plus que le soleil en sort, un rayon qui monte moins y reste jusqu'au relief. Elle s'estompe sur les côtés
float shadowedLength(vec3 rd) {
  if (uSunShadow.y <= 0.0) return 0.0;
  float lateral = smoothstep(0.5, 0.9, dot(normalize(rd.xz + 1e-6), normalize(uSunDir.xz + 1e-6)));
  float rise = rd.y - uSunDir.y;
  return lateral * (rise > 0.0 ? min(uSunShadow.x, uSunShadow.y / rise) : uSunShadow.x);
}

// inScatter() dont les shaded premiers mètres sont dans l'ombre du relief, éclairés à uSunVisible seulement
vec3 scatter(vec3 ro, vec3 rd, float t, float shaded, out vec3 transmittance) {
  if (shaded <= 0.0) return inScatter(ro, rd, t, 1.0, transmittance);
  shaded = min(shaded, t);
  vec3 nearTransmittance;
  vec3 near = inScatter(ro, rd, shaded, uSunVisible, nearTransmittance);
  vec3 far = inScatter(ro + rd * shaded, rd, t < SKY_DISTANCE ? t - shaded : t, 1.0, transmittance);
  transmittance *= nearTransmittance;
  return near + nearTransmittance * far;
}

// Lumière diffusée par l'atmosphère vue depuis la caméra, sans le disque solaire ; shaded : voir scatter()
vec3 skyScatter(vec3 rd, float shaded) {
  vec3 transmittance;
  return scatter(vec3(0.0, uCamY, 0.0), rd, SKY_DISTANCE, shaded, transmittance);
}

// Ciel vu depuis la caméra, disque solaire compris ; shaded : voir scatter()
vec3 sky(vec3 rd, float shaded) {
  return skyScatter(rd, shaded) + sunCol * 40.0 * smoothstep(0.99985, 0.99995, dot(rd, uSunDir));
}

// Brume entre l'œil (ro) et le point p (voir rayPoint), le long de leur corde ; shaded : voir scatter()
vec3 applyFog(vec3 col, vec3 ro, vec3 p, float shaded) {
  vec3 chord = p - ro;
  float len = length(chord);
  vec3 transmittance;
  vec3 scattered = scatter(ro, chord / max(len, 1e-6), len, shaded, transmittance);
  return col * transmittance + scattered;
}

// Anisotropie des aérosols pour l'éclairement venu du ciel : le halo, très étroit, serait mal estimé par quelques
// directions, mais le ciel reste plus clair du côté du soleil
const float SKY_AEROSOL_G = 0.7;

// Éclairement venu du ciel reçu à l'altitude y par une surface de normale n : quelques directions de l'hémisphère
// (zénith, puis à 19° de hauteur vers le soleil, à l'opposé et de part et d'autre), pondérées selon leur angle avec
// la normale. Une face tournée vers le soleil caché voit ainsi le ciel lumineux de ce côté. L'air est pris à
// l'altitude du sol éclairé et non à celle de l'œil : vu d'avion, le sol reçoit toujours le ciel de sa propre
// altitude. Le disque solaire en est exclu : le soleil direct est compté à part
// Celui du sol plat, level, dont on a presque toujours besoin aussi, vient des mêmes directions
vec3 skyIrradiance(float y, vec3 n, out vec3 level) {
  aerosolG = SKY_AEROSOL_G;
  float scattering = multipleScattering;
  // Le ciel pâli de midi n'éclaire pas davantage le sol : il en effacerait le modelé
  multipleScattering = MULTIPLE_SCATTERING.x;
  y = max(y, 0.0);
  vec3 side = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(1e-4, 0.0, 0.0));
  vec3 across = vec3(-side.z, 0.0, side.x);
  vec3 dirs[5] = vec3[5](
    vec3(0.0, 1.0, 0.0),
    normalize(side + vec3(0.0, 0.35, 0.0)),
    normalize(-side + vec3(0.0, 0.35, 0.0)),
    normalize(across + vec3(0.0, 0.35, 0.0)),
    normalize(-across + vec3(0.0, 0.35, 0.0))
  );
  // Les quatre dernières, de même hauteur, traversent autant d'air
  vec2 air = skyAir(y, dirs[0]), airLow = skyAir(y, dirs[1]);
  vec3 sum = vec3(0.0);
  level = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    vec3 transmittance;
    vec3 light = airLight(i == 0 ? air : airLow, dirs[i], 1.0, transmittance);
    sum += light * max(dot(n, dirs[i]) + 0.5, 0.0);
    level += light * (dirs[i].y + 0.5);
  }
  aerosolG = AEROSOL_G;
  multipleScattering = scattering;
  // Le sol plat reçoit 2,5 fois la luminance moyenne de ces directions (poids total 4,8)
  level *= 0.52;
  return sum * 0.52;
}

// Éclairement venu du ciel reçu par un sol plat à l'altitude y
vec3 skyIrradiance(float y) {
  vec3 level;
  skyIrradiance(y, vec3(0.0, 1.0, 0.0), level);
  return level;
}
`,rn=`// ---------- Nuages ----------
// Trois étages, attachés au monde : des cumulus à base plate et sommet bourgeonnant, dessinés comme un relief posé
// sur une sphère (quelques pas suffisent pour en voir les flancs), et deux voiles sans épaisseur, altocumulus et cirrus.
// Une montagne ou une caméra plus haute que les cumulus les traverse : ils s'y estompent sur quelques centaines de
// mètres. Les deux voiles passent au-dessus de tout, et s'effacent avant que la caméra ne les atteigne.

// Lumière du ciel reçue par un sol plat, sous l'œil ; calculée une fois par pixel dans main()
vec3 skyFlat;

// Bruit des nuages : (valeur dans [-1, 1], gradient par mètre). Comme pour les dunes, sa fréquence est un multiple entier de
// celle d'une octave (0 à 2) du premier champ de biomes, dont l'origine en double précision est ainsi réutilisée ; les
// trois octaves sont tournées l'une par rapport à l'autre. stretch : resserrement selon le second axe de l'octave
vec3 cloudNoise(vec2 x, float wavelength, int octave, vec2 offset, float stretch) {
  float scale = uBiomeScale / float(1 << octave);
  vec2 n = max(round(scale / wavelength * vec2(1.0, stretch)), 1.0);
  mat2 turn = octave == 0 ? mat2(1.0) : octave == 1 ? M2 : M2 * M2;
  vec3 v = hybridNoised(n * uFieldFrac[octave] + n / scale * (turn * x) + offset, uvec2(n) * uFieldCell[octave], 0.65);
  return vec3(v.x, transpose(turn) * (n / scale * v.yz));
}

// Abondance locale (voir cumulusCover) sous laquelle aucun cumulus ne se forme
const float CUMULUS_NONE = -0.95;

// Abondance locale des cumulus : de grandes régions, plus chargées sur les reliefs et les côtes, presque vides en désert
float cumulusCover(vec2 x, vec3 c) {
  float region = cloudNoise(x, CUMULUS_REGION, 0, vec2(4.7, 9.2), 1.0).x;
  float coast = smoothstep(0.08, 0.2, c.x) * (1.0 - smoothstep(0.26, 0.34, c.x));
  return (2.4 - 0.95 * uClouds) * uClouds - 1.0 + 0.65 * region + 0.12 * smoothstep(0.35, 0.7, c.x) + 0.15 * coast - 0.55 * c.y;
}

// Glissement des octaves fines des cumulus avec la hauteur (m/m)
const vec2 CUMULUS_SHEAR[3] = vec2[3](vec2(0.9, 0.3), vec2(-0.7, 0.6), vec2(-0.1, -0.9));

// Forme des cumulus en x : épaisseur relative (0 à 1) avant arrondi, négative hors des nuages, et son gradient. Les octaves
// plus fines que footprint sont ignorées. y : hauteur au-dessus de la base ; les octaves fines y glissent, chacune dans sa
// direction : sans cela, le détail des flancs ferait des draperies verticales
vec3 cumulusShape(vec2 x, float y, float cover, float footprint, int octaves) {
  vec3 d = vec3(cover, 0.0, 0.0);
  float wavelength = CUMULUS_SIZE, amplitude = 0.6;
  for (int i = 0; i < octaves; i++) {
    // Trop loin d'un nuage pour que les octaves suivantes en fassent un
    if (i > 0 && d.x < (i == 1 ? -0.9 : -0.5)) break;
    float fade = smoothstep(1.0, 2.5, wavelength / footprint);
    if (fade <= 0.0) break;
    vec3 n = cloudNoise(x + (i < 2 ? 0.0 : y) * CUMULUS_SHEAR[i % 3], wavelength, i % 3, vec2(3.3, 1.9) * float(i), 1.0);
    // Au-delà des deux premières octaves, des dômes séparés par des sillons, au fond adouci : vifs, ils feraient des écailles
    if (i >= 2) {
      float dome = sqrt(n.x * n.x + 0.005);
      n = vec3(2.0 * dome - 0.6, 2.0 * n.x / dome * n.yz);
    }
    d += fade * amplitude * n;
    wavelength *= 0.45;
    amplitude *= i == 0 ? 0.6 : 0.52;
  }
  return d;
}

// Épaisseur (m) d'un cumulus de forme d : bord mince, flancs raides, sommet arrondi
float cumulusHeight(float d) {
  d = clamp(d, 0.0, 1.0);
  return CUMULUS_THICKNESS * d * inversesqrt(d + CUMULUS_EDGE);
}

// Hauteur (m) d'un point, à l'altitude y, au-dessus de la surface des cumulus de forme d : négative dedans. Hors d'eux,
// cette surface se prolonge sous leur base avec la même pente, pour que l'interpolation entre deux points tombe juste
float cumulusGap(float y, float d) {
  return y - CUMULUS_BASE - cumulusHeight(d) - min(d, 0.0) * CUMULUS_THICKNESS / sqrt(CUMULUS_EDGE);
}

// Part d'un segment passée dans le nuage, d'après cette hauteur à ses deux bouts
float insideShare(float a, float b) {
  return clamp(max(-a, -b) / max(abs(a - b), 1.0), 0.0, 1.0);
}

// Distance à laquelle le rayon atteint l'altitude y en montant (courbure comprise)
float rayUpTo(vec3 ro, vec3 rd, float y) {
  float a = CURVE * dot(rd.xz, rd.xz), h = y - ro.y;
  return 2.0 * h / max(rd.y + sqrt(max(rd.y * rd.y + 4.0 * a * h, 0.0)), 1e-6);
}

// Portion du rayon comprise dans l'épaisseur des cumulus (vide si y < x)
vec2 cumulusSpan(vec3 ro, vec3 rd) {
  float top = CUMULUS_BASE + cumulusHeight(1.0);
  if (ro.y > top) {
    float enter = rayToLevel(ro, rd, top);
    if (enter < 0.0) return vec2(0.0, -1.0);
    float leave = rayToLevel(ro, rd, CUMULUS_BASE);
    return vec2(enter, leave < 0.0 ? enter + CUMULUS_REACH : leave);
  }
  if (ro.y > CUMULUS_BASE) {
    float leave = rayToLevel(ro, rd, CUMULUS_BASE);
    return vec2(0.0, leave < 0.0 ? rayUpTo(ro, rd, top) : leave);
  }
  return vec2(rayUpTo(ro, rd, CUMULUS_BASE), rayUpTo(ro, rd, top));
}

// Cumulus vus le long du rayon jusqu'à la distance tmax : couleur, brume comprise, et opacité. steps : nombre de pas au
// plus ; step : leur longueur (m) dans les nuages proches ; c : climat, cherché sous les nuages si c.x < 0
vec4 cumulus(vec3 ro, vec3 rd, float tmax, float shaded, float spread, int steps, float step, vec3 c) {
  vec2 span = cumulusSpan(ro, rd);
  span.y = min(min(span.y, span.x + CUMULUS_REACH), tmax);
  if (span.y <= span.x || span.x > CLOUD_HORIZON) return vec4(0.0);
  vec2 start = ro.xz + rd.xz * span.x;
  bool local = c.x >= 0.0;
  // Abondance à l'entrée, et ce qu'elle gagne jusqu'à la sortie quand la traversée est longue
  vec2 cover = vec2(cumulusCover(start, local ? c : climate(start)), 0.0);
  float crossing = span.y - span.x, far = smoothstep(8000.0, 12000.0, crossing);
  if (far > 0.0 && !local) {
    vec2 end = ro.xz + rd.xz * span.y;
    cover.y = far * (cumulusCover(end, climate(end)) - cover.x);
  }
  if (max(cover.x, cover.x + cover.y) < CUMULUS_NONE) return vec4(0.0);
  // Pas courts dans les nuages et près d'eux : dehors, la forme négative dit à quelle distance est le plus proche. La
  // longueur parcourue dedans, interpolée entre deux points, donne l'opacité : ni tranches, ni bord découpé
  float least = min(crossing / float(steps), step + CUMULUS_STEP[1] * span.x);
  // Une longue traversée est couverte jusqu'au bout par des pas qui s'allongent
  float lengthening = 1.3 * log2(max(crossing / (float(steps) * least), 1.0)) / float(steps);
  float footprint = max(span.x * spread, 1.0);
  // Ce qui est plus petit qu'un pas serait vu ou manqué selon la hauteur du rayon : des tranches
  vec2 blur = vec2(max(footprint, 0.7 * least), 0.3 * lengthening);
  float gap = 0.0, y = 0.0, last = 0.0, t = span.x, clear = 1.0, tMean = 0.0;
  // Forme au point précédent, et sa dérivée le long du rayon
  vec2 shapeBefore = vec2(0.0);
  for (int i = 0; i < steps; i++) {
    vec3 p = rayPoint(ro, rd, t);
    vec3 n = cumulusShape(p.xz, p.y - CUMULUS_BASE, cover.x + cover.y * (t - span.x) / crossing, blur.x + blur.y * (t - span.x), 6);
    vec2 d = vec2(n.x, dot(n.yz, rd.xz));
    float g = cumulusGap(p.y, d.x);
    if (i > 0) {
      // Les dérivées donnent la forme à mi-chemin : un petit nuage entre deux points n'est pas manqué
      float middle = 0.5 * (shapeBefore.x + d.x) + 0.125 * last * (shapeBefore.y - d.y);
      float gMiddle = cumulusGap(0.5 * (y + p.y), middle);
      float entry = insideShare(gap, gMiddle), leave = insideShare(gMiddle, g);
      // Le bord des bases, très mince, est diffus : vu en rasant, il ferait des lames
      float dense = smoothstep(0.0, 0.12, 0.5 * middle + 0.25 * (d.x + shapeBefore.x) + 0.03);
      // Fondu tout près de la caméra. Avant cela, un nuage qui approche se ronge par son bord mince : seulement translucide,
      // il ferait des bulles. Le rayon continue au-delà, vers les nuages que celui-ci cachait
      float tMiddle = t - 0.5 * last, eaten = 0.8 * (1.0 - smoothstep(300.0, 3800.0, tMiddle));
      dense *= smoothstep(300.0, 2000.0, tMiddle) * mix(1.0, smoothstep(eaten - 0.15, eaten, middle), min(5.0 * eaten, 1.0));
      float through = exp(-0.5 * (entry + leave) * dense * last / CUMULUS_SOFTNESS);
      // Le bord d'entrée, plutôt que le milieu du pas
      float start = gap <= 0.0 ? 0.0 : gMiddle <= 0.0 ? 0.5 - 0.5 * entry : 1.0 - 0.5 * leave;
      tMean += clear * (1.0 - through) * (t - last + start * last);
      clear *= through;
      if (clear < 0.03) break;
    }
    gap = g;
    y = p.y;
    shapeBefore = d;
    last = max(least + lengthening * (t - span.x), max(-700.0 * d.x, 0.5 * min(g, y - CUMULUS_BASE)));
    if (t >= span.y) break;
    last = min(last, span.y - t);
    t += last;
  }
  float alpha = (1.0 - clear) / 0.97;
  if (alpha <= 0.004) return vec4(0.0);
  float tHit = tMean / (1.0 - clear);
  float coverHit = cover.x + cover.y * (tHit - span.x) / crossing;
  // Au bout d'une longue traversée, le détail bien plus fin que les pas ne serait qu'un grain, qui scintillerait
  footprint = max(max(footprint, tHit * spread), 0.5 * blur.y * (tHit - span.x));
  vec3 p = rayPoint(ro, rd, tHit);
  vec3 shape = cumulusShape(p.xz, p.y - CUMULUS_BASE, coverHit, footprint, 6);
  float h = cumulusHeight(shape.x);
  vec2 slope = shape.yz * 0.5 * CUMULUS_THICKNESS / sqrt(max(shape.x, CUMULUS_EDGE));
  y = clamp(p.y - CUMULUS_BASE, 0.0, max(h, 1.0));
  // Le détail laissé de côté par les pas effiloche le bord
  alpha = min(alpha, 1.0);
  // Un reflet étalé par les vagues n'a pas de contour net
  if (steps <= 8) alpha *= smoothstep(0.0, 8.0 * spread, shape.x);
  else alpha = clamp(alpha + 9.0 * alpha * (1.0 - alpha) * (shape.x - cumulusShape(p.xz, p.y - CUMULUS_BASE, coverHit, blur.x + blur.y * (tHit - span.x), 6).x), 0.0, 1.0);
  // Fondu contre une montagne
  alpha *= smoothstep(0.0, 1200.0, tmax - tHit);

  // Ombre du nuage sur lui-même : épaisseur traversée vers le soleil
  float depth = 0.0;
  for (int i = 1; i <= 2; i++) {
    float s = 350.0 * float(i * i);
    depth += max(cumulusHeight(cumulusShape(p.xz + uSunDir.xz * s, y + uSunDir.y * s, coverHit, 200.0, 3).x) - y - uSunDir.y * s, 0.0);
  }
  // Le ventre n'est éclairé qu'à travers le nuage, les flancs le sont de face
  float side = smoothstep(0.0, 0.3, y / CUMULUS_THICKNESS);
  float facing = 0.5 + 0.5 * dot(normalize(vec3(-slope.x, 1.0, -slope.y)), uSunDir);
  float through = exp(-(h - y) / 350.0);
  float direct = mix(0.6 * through + 0.06, facing, side) * mix(0.25, 1.0, exp(-depth / 400.0));
  float mu = max(dot(rd, uSunDir), 0.0);
  direct += 1.5 * pow(mu, 12.0) * exp(-h / 200.0);
  vec3 sun = sunCol * SUN_IRRADIANCE;
  vec3 col = 0.6 * sun * direct + skyFlat * mix(0.45, 0.9, max(side, through));
  return vec4(applyFog(col, ro, p, shaded), alpha);
}

// Densité (0 à 1) des altocumulus : des bancs de petits éléments serrés, alignés par endroits
float altocumulus(vec2 x, float footprint) {
  float bank = cloudNoise(x, 34000.0, 1, vec2(7.9, 2.4), 1.0).x + 0.35 * cloudNoise(x, 9000.0, 2, vec2(1.7, 5.4), 1.0).x;
  bank = smoothstep(0.95 - 1.6 * uClouds, 1.45 - 1.6 * uClouds, bank);
  if (bank <= 0.0) return 0.0;
  float d = 0.0, amplitude = 0.6, wavelength = 1300.0;
  for (int i = 0; i < 4; i++) {
    float fade = smoothstep(1.0, 2.5, wavelength / footprint);
    if (fade <= 0.0) break;
    d += fade * amplitude * cloudNoise(x, wavelength, (i + 1) % 3, vec2(2.7, 8.1) * float(i + 1), i == 0 ? 2.0 : 1.0).x;
    amplitude *= 0.6;
    wavelength *= 0.42;
  }
  return bank * smoothstep(-0.25, 0.6, d + 0.6 * bank - 0.3);
}

// Densité (0 à 1) des cirrus : filaments étirés par le vent d'altitude, dont un bruit plus large courbe les mèches
float cirrus(vec2 x, float footprint) {
  vec3 bend = cloudNoise(x, 26000.0, 0, vec2(6.1, 3.8), 1.0);
  float bank = smoothstep(0.55 - 1.2 * uClouds, 1.5 - 1.2 * uClouds, bend.x + 0.5 * cloudNoise(x, 60000.0, 2, vec2(8.3, 0.6), 1.0).x);
  if (bank <= 0.0) return 0.0;
  vec2 q = x + 2200.0 * vec2(bend.x, cloudNoise(x, 11000.0, 1, vec2(0.4, 6.6), 1.0).x);
  float d = 0.0, amplitude = 0.55, wavelength = 14000.0;
  for (int i = 0; i < 4; i++) {
    // Tous les filaments suivent le même axe : même octave d'origine
    float stretch = 5.0 + float(i);
    float fade = smoothstep(1.0, 2.5, wavelength / stretch / footprint);
    if (fade <= 0.0) break;
    d += fade * amplitude * cloudNoise(q, wavelength, 1, vec2(5.2, 3.7) * float(i + 1), stretch).x;
    amplitude *= 0.62;
    wavelength *= 0.43;
  }
  return bank * smoothstep(-0.35, 0.9, d + 0.4 * bank);
}

// Voile sans épaisseur à l'altitude donnée, posé sur la couleur col du ciel
vec3 cloudVeil(vec3 col, vec3 ro, vec3 rd, float shaded, float spread, float altitude, bool high) {
  float weight = 1.0 - smoothstep(altitude - 2500.0, altitude - 800.0, ro.y);
  float t = rayUpTo(ro, rd, altitude);
  if (weight <= 0.0 || t > CLOUD_HORIZON) return col;
  vec3 p = rayPoint(ro, rd, t);
  float slant = max(rayDir(rd, t).y, 0.02);
  float footprint = t * spread / sqrt(slant);
  float d = high ? cirrus(p.xz, footprint) : altocumulus(p.xz, footprint);
  if (d <= 0.0) return col;
  float mu = max(dot(rd, uSunDir), 0.0);
  float direct = 0.42 + 0.9 * pow(mu, 10.0) * (1.0 - 0.6 * d);
  // Face au soleil, les bancs épais s'assombrissent au cœur
  if (!high) direct *= 1.0 - 0.45 * d;
  vec3 sun = sunColor(uSunDir, high ? 0.6 : 0.8, OZONE_GROUND) * SUN_IRRADIANCE;
  float alpha = weight * (high ? 0.55 * d : 0.85 * d);
  return mix(col, applyFog(sun * direct + 0.6 * skyFlat, ro, p, shaded), alpha);
}

// Voiles de haute altitude, devant le ciel de couleur col
vec3 addVeils(vec3 col, vec3 ro, vec3 rd, float shaded, float spread) {
  if (rd.y <= -0.05) return col;
  col = cloudVeil(col, ro, rd, shaded, spread, CIRRUS_ALTITUDE, true);
  return cloudVeil(col, ro, rd, shaded, spread, ALTOCUMULUS_ALTITUDE, false);
}

// Cumulus vus de la caméra jusqu'à la distance tmax (SKY_DISTANCE : le ciel) : couleur et opacité
vec4 cumulusAhead(vec3 ro, vec3 rd, float tmax, float shaded) {
  if (uClouds <= 0.0) return vec4(0.0);
  return cumulus(ro, rd, tmax, shaded, 1.5 * pixelAngle, uPreview > 0.5 ? 26 : 54, CUMULUS_STEP[0], vec3(-1.0));
}

// Tous les nuages, devant le ciel de couleur col vu de la caméra
vec3 addClouds(vec3 col, vec3 ro, vec3 rd, float shaded) {
  if (uClouds <= 0.0) return col;
  col = addVeils(col, ro, rd, shaded, 1.5 * pixelAngle);
  vec4 near = cumulusAhead(ro, rd, SKY_DISTANCE, shaded);
  return mix(col, near.rgb, near.a);
}

// Reflet des nuages sur le ciel de couleur col, vu du point p de l'eau, en peu de pas. roughness : étalement (radians) dû
// aux vagues invisibles ; c : climat au point p, supposé le même sous les nuages reflétés
vec3 reflectClouds(vec3 col, vec3 p, vec3 rd, float roughness, vec3 c) {
  if (uClouds <= 0.0) return col;
  float spread = max(1.5 * pixelAngle, roughness);
  col = addVeils(col, p, rd, 0.0, spread);
  vec4 near = cumulus(p, rd, SKY_DISTANCE, 0.0, spread, 5, 3.0 * CUMULUS_STEP[0], c);
  return mix(col, near.rgb, near.a);
}

// Part du soleil direct qui traverse les cumulus jusqu'au point p, de climat c : l'ombre est celle du nuage placé dans la
// direction du soleil, adoucie
float cloudShade(vec3 p, vec3 c) {
  float rise = CUMULUS_BASE - p.y;
  if (uClouds <= 0.0 || rise <= 0.0) return 1.0;
  vec2 x = p.xz + uSunDir.xz * rise / max(uSunDir.y, 0.05);
  float cover = cumulusCover(x, c);
  if (cover < CUMULUS_NONE) return 1.0;
  float d = cumulusShape(x, 0.0, cover, 1.0, 3).x;
  // Plus légère soleil bas : la plaine entière s'éteindrait
  float strength = mix(CLOUD_SHADOW[0], CLOUD_SHADOW[1], smoothstep(0.1, 0.5, uSunDir.y));
  return 1.0 - strength * smoothstep(-0.05, 0.25, d) * smoothstep(0.0, 500.0, rise);
}
`,an=`// ---------- Matériaux et éclairage ----------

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

// fBm des octaves first à last du relief, décalé, de gain \`gain\`. Chaque octave s'efface sous deux pixels (footprint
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

// Value noise de l'octave \`octave\` du relief, ses coordonnées multipliées par \`scale\` (entiers : il reste attaché au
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

// Bruit de phase (« phasor noise ») : chaque cellule de l'octave \`octave\` du relief porte un train d'ondes de phase, de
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
// cellule de l'octave \`octave\` du relief, un peu plus claires ou plus sombres que la face. Renvoie (valeur dans [-1, 1]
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

// Ajoute à \`stones\`, sous les pierres déjà posées, celles de l'octave \`octave\` du relief : au plus une par cellule,
// n'importe où dans la cellule, présente là où \`density\` dépasse un seuil tiré au hasard. Beaucoup de petites, peu de
// grosses. Chacune est un polyèdre convexe, minimum de huit plans d'orientations tirées au hasard : quatre flancs raides
// et quatre facettes de dessus, dont le contour est un polygone irrégulier. Elle est mesurée dans le plan du versant de
// normale \`ground\`, d'où une forme sans étirement quelle que soit la pente. Son ombre sur le sol est exacte pour un sol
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

// Sol nu : bosses et mottes de terre, de 23 m à 9 cm. Renvoie (nuance, pente), et dans \`patches\` la nuance des deux plus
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

// Aspérités d'une paroi à l'échelle \`scale\` (entiers : elles restent attachées au sol) de l'octave i de la roche, une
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
// la hauteur \`from\`. La plante \`self\` est ignorée. Le rayon reste au-dessus de quelques rangées de cellules, parcourues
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

// Horizontal d'un rayon par unité de hauteur au-dessus du sol de normale \`ground\`, borné : très rasant, il ne survole
// que \`reach\` cellules avant de sortir des plantes, qui paraissent alors plus basses
vec2 plantSlant(vec3 ray, vec3 ground, float top, float reach) {
  vec2 m = ray.xz * ground.y / max(dot(ray, ground), 1e-3);
  return m * min(1.0, reach / (top * length(m) + 1e-6));
}

// Une plante plus haute que l'œil serait coupée à l'horizon : tout près, le promeneur est toujours dans une clairière.
// Renvoie la part des plantes de hauteur \`height\` qui y restent, au point du sol p relatif à l'œil
float plantPresence(vec3 p, vec3 view, vec3 ground, float height) {
  float distance = length(p);
  float eyeHeight = max(-dot(view, ground), 0.0) * distance / ground.y;
  return max(smoothstep(2.0, 3.6, eyeHeight / height), smoothstep(12.0, 30.0, distance / height));
}

// Ajoute à \`plants\`, derrière celles déjà vues, les plantes de l'espèce donnée, de l'octave \`octave\` du relief, ses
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

// Gazon vu de près : le rayon descend dans l'herbe, de hauteur \`tall\` (m), jusqu'au premier brin plus haut que lui, ce qui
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
// et en mer (sea = 1) une houle orientée. Ce qui est plus fin que le pixel s'efface de la pente et passe dans \`variance\`,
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
`,on=`// ---------- Passe image ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock, height,
// raymarch, camera, atmosphere, clouds et shading.
// Couleur de chaque pixel, la distance du relief étant déjà connue.

out vec4 outColor;

// Éblouissement : voile large et halo serré autour du soleil, pondérés par uSunVisible
const float GLARE_WIDE = 0.03;
const float GLARE_NARROW = 0.5;
// Assombrissement relatif des coins de l'image
const float VIGNETTE = 0.3;
// Exposition adaptée à l'éclairement d'un sol plat, comme un appareil photo : uExposure vaut pour DAYLIGHT_REF
// (soleil à 12°) ; EXPOSURE_ADAPT est la part de l'écart compensée (en plein soleil la roche ne sature plus, au
// couchant le sol reste lisible)
const float DAYLIGHT_REF = 0.5;
const float EXPOSURE_ADAPT = 0.6;
// Altitude (m) au-delà de laquelle ce sol de référence n'est plus pris sous l'œil : vu d'avion, on regarde le sol
const float GROUND_REF = 2000.0;
// Gain d'exposition supplémentaire quand on regarde vers un soleil bas
const float BACKLIGHT_ADAPT = 0.6;
// Baisse d'exposition dans le désert, soleil haut
const float DESERT_ADAPT = 0.25;
// Amplitude du grain, qui sert aussi de tramage contre les aplats en escalier
const float GRAIN = 1.0 / 255.0;

void main() {
  setPixelAngles();

  vec3 here = climate(vec2(0.0));
  setAir(here.y);
  sunCol = sunColor(uSunDir, 1.0, OZONE_GROUND);
  sunColAloft = sunColor(uSunDir, RAYLEIGH_SCATTER_AIR, OZONE_ALOFT);
  // La lueur rasante n'existe que soleil bas : plus haut, l'horizon est éclairé comme le reste du ciel
  sunColLow = mix(sunColor(uSunDir, exp(-uCamY / RAYLEIGH_HEIGHT), OZONE_GROUND), sunColAloft, smoothstep(0.03, 0.15, uSunDir.y));
  sunColDown = sunColor(uSunDir, mix(exp(-min(uCamY, GROUND_REF) / RAYLEIGH_HEIGHT), RAYLEIGH_SCATTER_AIR, 0.5), OZONE_GROUND);
  skyFlat = skyIrradiance(min(uCamY, GROUND_REF));
  vec3 flatGround = sunCol * SUN_IRRADIANCE * max(uSunDir.y, 0.0) + skyFlat;
  float daylight = dot(flatGround, vec3(0.2126, 0.7152, 0.0722));
  float exposure = uExposure * clamp(pow(DAYLIGHT_REF / daylight, EXPOSURE_ADAPT), 0.4, 4.0);
  // Le sable, bien plus clair que les autres sols, serait surexposé en plein soleil
  exposure *= 1.0 - DESERT_ADAPT * here.y * smoothstep(HIGH_SUN.x, HIGH_SUN.y, uSunDir.y);
  // À contre-jour, on regarde surtout des faces à l'ombre : l'œil s'y adapte en partie
  vec3 forward = uCamRot[2];
  float backlit = smoothstep(0.2, 0.9, dot(normalize(forward.xz + 1e-6), normalize(uSunDir.xz + 1e-6)))
    * (1.0 - smoothstep(0.2, 0.5, uSunDir.y));
  exposure *= 1.0 + BACKLIGHT_ADAPT * backlit;

  vec3 ro = cameraPosition(), rd = cameraRay(gl_FragCoord.xy);
  float tWater = waterDistance(ro, rd);
  float t = previousDistance(ivec2(gl_FragCoord.xy) - ivec2(0, uBandStart));

  // En aperçu, ombres moins précises ; le relief (march, calcNormal) reste celui de l'image nette
  int shadowSteps = uPreview > 0.5 ? 12 : SHADOW_STEPS;
  float shaded = shadowedLength(rd);
  vec3 col;
  bool wet = t <= 0.0 && tWater > 0.0;
  if (t > 0.0 || wet) {
    float seen = wet ? tWater : t;
    vec3 p = rayPoint(ro, rd, seen);
    // Le relief vu directement ou dans l'eau est ombré par le même appel : dupliqué, il ralentirait tout le shader
    vec3 ground = p, down = rd;
    float travelled = seen, share = 1.0;
    WaterSurface water;
    if (wet) {
      down = rayDir(rd, tWater);
      water = waterSurface(p, down, tWater);
      share = traceReflection(p, tWater, water.reflected, ground, travelled);
      shadowSteps = uPreview > 0.5 ? 0 : 24;
    }
    // Une montagne ou une caméra plus haute que les cumulus : il peut s'en trouver devant le sol. Celui que cache un nuage
    // opaque n'est pas ombré
    vec4 front = max(ro.y, p.y) > CUMULUS_BASE ? cumulusAhead(ro, rd, seen, shaded) : vec4(0.0);
    if (front.a >= 1.0) share = 0.0;
    col = share > 0.0 ? shadeTerrain(ground, travelled, shadowSteps, !wet) : vec3(0.0);
    if (wet) {
      vec3 reflection = reflectClouds(sky(water.reflected, 0.0), p, water.reflected, sqrt(water.variance), water.climate);
      if (share > 0.0) reflection = mix(reflection, applyFog(col, p, ground, 0.0), share);
      col = shadeWater(p, down, tWater, water, reflection);
    }
    col = applyFog(addReeds(col, p, rd, seen), ro, p, shaded);
    col = mix(col, front.rgb, front.a);
  } else col = addClouds(sky(rd, shaded), ro, rd, shaded);

  float mu = max(dot(rd, uSunDir), 0.0);
  // Un nuage devant le soleil atténue l'éblouissement ; loin du soleil, il est négligeable
  float veiled = mu > 0.6 ? cloudShade(ro, here) : 1.0;
  col += sunCol * uSunVisible * veiled * (GLARE_WIDE * pow(mu, 8.0) + GLARE_NARROW * pow(mu, 400.0));

  col = pow(aces(col * exposure), vec3(1.0 / 2.2));
  vec2 p = (gl_FragCoord.xy + uJitter) / uResolution - 0.5;
  col *= 1.0 - VIGNETTE * dot(p, p);
  // Grain fixe par pixel : identique d'une passe de lissage à l'autre, il survit à la moyenne
  col += (2.0 * hash(uvec2(gl_FragCoord.xy)) - 1.0) * GRAIN;
  outColor = vec4(col, 1.0);
}
`,sn=`// ---------- Sondes ----------
// Assemblé par renderer.ts à la suite de : constantes générées, uniforms, noise, climate, rock et height.
// Chaque ligne de la cible répond à une sonde placée en (0, uCamY, 0), l'origine des bruits étant celle du point
// sondé ; chaque pixel de la ligne calcule une valeur (voir PROBE_VALUES dans renderer.ts). Les flottants sont écrits
// bit à bit dans les quatre octets d'un pixel RGBA8 : la relecture est exacte, sans extension.

// Octaves du sol sondé (détail d'environ 10 cm)
const float GROUND_OCTAVES = 16.0;
// Recherche du relief entre la caméra et le soleil : nombre de pas et distance du dernier (m)
const int SUN_STEPS = 10;
const float SUN_RANGE = 50000.0;
// Rayon apparent du soleil (rad) : le relief le masque progressivement sur cette marge
const float SUN_RADIUS = 0.01;
// Points sondés le long du trajet prévu de la caméra
const int AHEAD_STEPS = 6;

// Trajet horizontal prévu de la caméra d'ici la prochaine réponse (m)
uniform vec2 uAhead;
// 1 : uCamY est une hauteur au-dessus du sol (ou de l'eau), et non une altitude
uniform float uRelative;

out vec4 outColor;

float ground(vec2 x) {
  vec3 c = climate(x);
  vec2 slope;
  float wallSlope, duneCover;
  vec3 cliffFront;
  Hill hill;
  float h = terrainHeight(x, c, GROUND_OCTAVES, -1e9, slope, wallSlope, cliffFront, duneCover, hill);
  return h + ledgeHeight(x, c.x, GROUND_OCTAVES, hill);
}

// Relief entre la caméra et le soleil, sondé vers le soleil par pas croissants, le premier à la hauteur de la caméra
// au-dessus du sol, le dernier à SUN_RANGE : (part visible du soleil, distance et profondeur sous son sommet du rayon
// vers le soleil quand le relief le cache)
vec3 sunOcclusion(float camY, float below) {
  float visible = 1.0, shadowDistance = 0.0, shadowDepth = 0.0;
  float first = max(5.0, camY - below);
  float growth = max(1.2, pow(SUN_RANGE / first, 1.0 / float(SUN_STEPS - 1)));
  float d = first;
  for (int i = 0; i < SUN_STEPS; i++, d *= growth) {
    // Le rayon vers le soleil s'élève au-dessus de la sphère (voir rayPoint)
    float y = camY + uSunDir.y * d + d * d * dot(uSunDir.xz, uSunDir.xz) * 0.5 / EARTH_RADIUS;
    if (y > uMaxH) break;
    float g = max(ground(uSunDir.xz * d), uWater);
    visible = min(visible, smoothstep(-SUN_RADIUS, SUN_RADIUS, (y - g) / d));
    if (g - y > shadowDepth) {
      shadowDistance = d;
      shadowDepth = g - y;
    }
  }
  // Le soleil couché n'éblouit plus
  return vec3(visible * smoothstep(-0.02, 0.05, uSunDir.y), shadowDistance, shadowDepth);
}

float probe(int index) {
  float h = ground(vec2(0.0));
  if (index == 0) return h;
  if (index <= 3) return climate(vec2(0.0))[index - 1];
  if (index == 4) {
    float highest = h;
    for (int i = 1; i <= AHEAD_STEPS; i++) highest = max(highest, ground(uAhead * float(i) / float(AHEAD_STEPS)));
    return highest;
  }
  float below = max(h, uWater);
  return sunOcclusion(uRelative > 0.5 ? below + uCamY : uCamY, below)[index - 5];
}

void main() {
  uint bits = floatBitsToUint(probe(int(gl_FragCoord.x)));
  outColor = vec4(uvec4(bits, bits >> 8u, bits >> 16u, bits >> 24u) & 0xffu) / 255.0;
}
`,cn={base:0,amplitude:120,gain:.42},ln={base:150,amplitude:380,gain:.4},un={base:450,amplitude:950,gain:.47};function D(){return[{base:e.water-150,amplitude:120,gain:.45},{base:e.water+4,amplitude:30,gain:.45},cn,ln,un,{base:1500,amplitude:e.height,gain:e.gain}]}function dn(){return(e.mountainCoverage-.5)*1.2}function fn(){return(e.desertCoverage-.5)*1.2}function pn({base:e,amplitude:t,gain:n}){let r=se*(1+Math.sqrt(ae)),i=1,a=n;for(let e=1;e<3;e++)i+=r*a,a*=n;let o=e+t*(i+a/(1-n)),s=ie[1]+t*n/(1-n);return Math.max(o,s)}function mn(){let e=D(),t=e.slice(0,-1).map(e=>e.base+e.amplitude/(1-e.gain));return Math.max(...t,pn(e[e.length-1]))+100}var O=[`#version 300 es`,`precision highp float;`,`precision highp int;`,Ft(),qt,Jt,Yt,Xt,Zt],k=[...O,Qt,$t],hn=[...k,en].join(`
`),gn=[...k,tn].join(`
`),_n=[...k,nn,rn,an,on].join(`
`),vn=[...O,sn].join(`
`),A=1024,yn=`uResolution.uCamY.uCamRot.uFocal.uJitter.uSunVisible.uSunShadow.uSunDir.uScale.uBiomeScale.uMountainBias.uDesertBias.uDetail.uStep.uWater.uVegetation.uSnow.uFog.uClouds.uExposure.uPreview.uLodHeight.uBiomes.uMaxH.uOctFrac.uOctCell.uFieldFrac.uFieldCell.uRockFrac.uRockCell.uRockRot.uDuneScale.uBandStart.uAhead.uRelative`.split(`.`),j=8,M=64;function bn(e){return e===0?[0,0]:[xn(e,2)-.5,xn(e,3)-.5]}function xn(e,t){let n=0;for(let r=1/t,i=e;i>0;i=Math.floor(i/t),r/=t)n+=i%t*r;return n}var N=e=>new Promise(t=>setTimeout(t,e));function P(){let e=new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(()=>e())));return Promise.race([e,N(200)])}function Sn(e,t){let n=e.createProgram();for(let[r,i]of[[e.VERTEX_SHADER,Gt],[e.FRAGMENT_SHADER,t]]){let t=e.createShader(r);if(!t)throw Error(`createShader`);e.shaderSource(t,i),e.compileShader(t),e.attachShader(n,t)}return e.linkProgram(n),n}function Cn(e,t){if(e.getProgramParameter(t,e.LINK_STATUS))return;let n=(e.getAttachedShaders(t)??[]).map(t=>e.getShaderInfoLog(t));throw Error([...n,e.getProgramInfoLog(t)].filter(Boolean).join(`
`)||`link`)}var wn=class n{gl;blitProgram;maxSize;sourceScale;probePass;conePass;marchPass;imagePass;probeTarget;blockDistances;distances;fence=null;submittedAt=0;lastGpuTime=0;static async create(e,t){let r=e.getContext(`webgl2`,{antialias:!1,depth:!1});if(!r)throw Error(`WebGL2 non disponible`);t(`compile`);let i=[Kt,vn,hn,gn,_n].map(e=>Sn(r,e));await P();let a=r.getExtension(`KHR_parallel_shader_compile`);if(a)for(;!i.every(e=>r.getProgramParameter(e,a.COMPLETION_STATUS_KHR));)await N(20);i.forEach(e=>Cn(r,e));let[o,...s]=i,c=new n(r,o,s),{probePass:l,conePass:u,marchPass:d,imagePass:f,probeTarget:p,blockDistances:m,distances:h}=c,ee=[[`probes`,l,p],[`cone`,u,m],[`march`,d,h,m],[`image`,f,p,h]];for(let[e,n,r,i]of ee)t(e),await P(),await c.warmUp(n,r,i);return c}constructor(e,t,n){this.gl=e,this.blitProgram=t,this.maxSize=Math.min(e.getParameter(e.MAX_TEXTURE_SIZE),e.getParameter(e.MAX_VIEWPORT_DIMS)[0]),this.sourceScale=e.getUniformLocation(this.blitProgram,`uSourceScale`),[this.probePass,this.conePass,this.marchPass,this.imagePass]=n.map(e=>this.createPass(e)),this.probeTarget=this.createTarget(j,M,e.RGBA8),this.blockDistances=this.createTarget(1,A/4,e.R32UI),this.distances=this.createTarget(4,A,e.R32UI),e.bindVertexArray(e.createVertexArray())}async warmUp({program:e},t,n){let r=this.gl;for(r.useProgram(e),n&&this.bindTexture(n),r.bindFramebuffer(r.FRAMEBUFFER,t.framebuffer),r.viewport(0,0,1,1),r.drawArrays(r.TRIANGLES,0,3),this.markSubmitted();!this.gpuIdle();)await N(5)}ensureTarget(e,t,n){return e&&e.width===t&&e.height===n?e:(e&&this.deleteTarget(e),this.createTarget(t,n,this.gl.RGBA8))}deleteTarget(e){this.gl.deleteTexture(e.texture),this.gl.deleteFramebuffer(e.framebuffer)}createTarget(e,t,n){let r=this.gl,i=r.createTexture(),a=n===r.RGBA8?r.LINEAR:r.NEAREST;r.bindTexture(r.TEXTURE_2D,i),r.texStorage2D(r.TEXTURE_2D,1,n,e,t),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,i,0),{texture:i,framebuffer:o,width:e,height:t}}ensureDistances(e){e<=this.distances.width||(this.deleteTarget(this.blockDistances),this.deleteTarget(this.distances),this.blockDistances=this.createTarget(Math.ceil(e/4),A/4,this.gl.R32UI),this.distances=this.createTarget(e,A,this.gl.R32UI))}bindTexture(e){this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e.texture)}renderRows(e,t,n,r,i=e.width,a=e.height,o=!1,s=a,c=[0,0]){let l=this.gl;this.ensureDistances(i);let{conePass:u,marchPass:d,imagePass:f,blockDistances:p,distances:m}=this;for(let{program:e,uniforms:n}of[u,d,f])l.useProgram(e),this.setWorldUniforms(n,t),l.uniform2f(n.uResolution,i,a),l.uniform1f(n.uCamY,t.camY),l.uniformMatrix3fv(n.uCamRot,!1,t.rotation),l.uniform1f(n.uFocal,t.focal),l.uniform1f(n.uSunVisible,t.sunVisible),l.uniform2fv(n.uSunShadow,t.sunShadow),l.uniform1f(n.uPreview,+!!o),l.uniform1f(n.uLodHeight,s),l.uniform2f(n.uJitter,c[0],c[1]);for(let t=n,o;t<r;t=o){let n=Math.floor(t/4);o=Math.min(r,n*4+A);let s=Math.ceil(o/4)-n;this.useBand(u,t,p),l.viewport(0,0,Math.ceil(i/4),s),l.drawArrays(l.TRIANGLES,0,3),this.useBand(d,t,m),this.bindTexture(p),l.viewport(0,0,i,o-t),l.drawArrays(l.TRIANGLES,0,3),this.useBand(f,t,e),this.bindTexture(m),l.viewport(0,0,i,a),l.enable(l.SCISSOR_TEST),l.scissor(0,t,i,o-t),l.drawArrays(l.TRIANGLES,0,3),l.disable(l.SCISSOR_TEST)}}useBand({program:e,uniforms:t},n,r){let i=this.gl;i.useProgram(e),i.uniform1i(t.uBandStart,n),i.bindFramebuffer(i.FRAMEBUFFER,r.framebuffer)}probe(e){if(e.length>M)throw Error(`Au plus ${M} sondes par lot`);let t=this.gl,{program:n,uniforms:r}=this.probePass;t.useProgram(n),t.bindFramebuffer(t.FRAMEBUFFER,this.probeTarget.framebuffer),t.viewport(0,0,j,e.length),t.enable(t.SCISSOR_TEST),e.forEach((e,n)=>{t.scissor(0,n,j,1),this.setWorldUniforms(r,{octaves:x(e.x,e.z),fields:S(e.x,e.z),rock:w(e.x,e.z)}),t.uniform1f(r.uCamY,e.y),t.uniform1f(r.uRelative,+!!e.relative),t.uniform2fv(r.uAhead,e.ahead??[0,0]),t.drawArrays(t.TRIANGLES,0,3)}),t.disable(t.SCISSOR_TEST);let i=j*e.length*4,a=t.createBuffer();t.bindBuffer(t.PIXEL_PACK_BUFFER,a),t.bufferData(t.PIXEL_PACK_BUFFER,i,t.STREAM_READ),t.readPixels(0,0,j,e.length,t.RGBA,t.UNSIGNED_BYTE,0),t.bindBuffer(t.PIXEL_PACK_BUFFER,null);let o=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);return t.flush(),new Promise(n=>{let r=()=>{if(t.getSyncParameter(o,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(r,2);return}t.deleteSync(o);let s=new Uint8Array(i);t.bindBuffer(t.PIXEL_PACK_BUFFER,a),t.getBufferSubData(t.PIXEL_PACK_BUFFER,0,s),t.bindBuffer(t.PIXEL_PACK_BUFFER,null),t.deleteBuffer(a);let c=new Float32Array(s.buffer);n(e.map((e,t)=>{let n=c.subarray(t*j,(t+1)*j);return{ground:n[0],climate:[n[1],n[2],n[3]],groundAhead:n[4],sunVisible:n[5],sunShadow:[n[6],n[7]]}}))};setTimeout(r,0)})}copy(e,t,n=e.width,r=e.height,i=1){let a=this.gl;i<1&&(a.enable(a.BLEND),a.blendColor(0,0,0,i),a.blendFunc(a.CONSTANT_ALPHA,a.ONE_MINUS_CONSTANT_ALPHA)),a.useProgram(this.blitProgram),a.uniform2f(this.sourceScale,n/e.width,r/e.height),a.bindFramebuffer(a.FRAMEBUFFER,t?.framebuffer??null),a.viewport(0,0,t?.width??a.drawingBufferWidth,t?.height??a.drawingBufferHeight),this.bindTexture(e),a.drawArrays(a.TRIANGLES,0,3),a.disable(a.BLEND)}markSubmitted(){let e=this.gl;this.fence&&e.deleteSync(this.fence),this.fence=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0),this.submittedAt=performance.now(),e.flush();let{fence:t}=this,n=()=>{this.fence===t&&!this.gpuIdle()&&setTimeout(n,2)};setTimeout(n,2)}gpuIdle(){if(!this.fence)return!0;let e=this.gl;return e.getSyncParameter(this.fence,e.SYNC_STATUS)===e.SIGNALED&&(e.deleteSync(this.fence),this.fence=null,this.lastGpuTime=performance.now()-this.submittedAt,!0)}finish(e){let t=this.gl;t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4))}readPixels(e){let t=this.gl,n=new Uint8Array(e.width*e.height*4);return t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.readPixels(0,0,e.width,e.height,t.RGBA,t.UNSIGNED_BYTE,n),n}createPass(e){let t=yn.map(t=>[t,this.gl.getUniformLocation(e,t)]);return{program:e,uniforms:Object.fromEntries(t)}}setWorldUniforms(n,r){let i=this.gl;i.uniform3fv(n.uSunDir,t()),i.uniform1f(n.uScale,e.scale),i.uniform1f(n.uBiomeScale,e.biomeScale),i.uniform1f(n.uMountainBias,dn()),i.uniform1f(n.uDesertBias,fn()),i.uniform1f(n.uDetail,e.detail),i.uniform1f(n.uStep,e.step),i.uniform1f(n.uWater,e.water),i.uniform1f(n.uVegetation,e.vegetation),i.uniform1f(n.uSnow,e.snow),i.uniform1f(n.uFog,e.fog*1e-4),i.uniform1f(n.uClouds,e.clouds),i.uniform1f(n.uExposure,e.exposure),i.uniform3fv(n.uBiomes,D().flatMap(e=>[e.base,e.amplitude,e.gain])),i.uniform1f(n.uMaxH,mn()),i.uniform2fv(n.uOctFrac,r.octaves.frac),i.uniform2uiv(n.uOctCell,r.octaves.cell),i.uniform2fv(n.uFieldFrac,r.fields.frac),i.uniform2uiv(n.uFieldCell,r.fields.cell),i.uniform3fv(n.uRockFrac,r.rock.frac),i.uniform3uiv(n.uRockCell,r.rock.cell),i.uniformMatrix3fv(n.uRockRot,!1,r.rock.rotation),i.uniform1uiv(n.uDuneScale,Bt())}},Tn=150,En=.05,F=.01,Dn=5,On=1.5,kn=.6,An=250,jn=class{renderer;canvas;camera;onSharp;preview=null;levels=[null,null];shown=null;exportTarget=null;exportPass=null;refineJob=null;exportJob=null;dirty=!0;sharpDone=!1;changedAt=0;pixelBudget=25e4;movingScale=e.movingScale;lastPreviewAt=-1/0;jobSubmitted=!1;previewSubmitted=!1;previewTimes=[];previewSamples=[];constructor(e,t,n,r){this.renderer=e,this.canvas=t,this.camera=n,this.onSharp=r}invalidate(){this.dirty=!0,this.sharpDone=!1,this.refineJob=null,this.changedAt=performance.now()}requestExport(){let{canvas:t}=this,n=Math.min(e.exportScale,this.renderer.maxSize/Math.max(t.width,t.height));this.exportTarget=this.renderer.ensureTarget(this.exportTarget,Math.floor(t.width*n),Math.floor(t.height*n));let{width:r,height:i}=this.exportTarget,a=this.camera.view();this.exportJob={target:this.exportTarget,view:a,row:0,width:r,height:i,scale:n,lodHeight:i,pass:0}}hasImage(){return this.shown!==null}status(){let e=this.exportJob;if(e){let t=(e.pass*e.height+e.row)/(6*e.height);return`Export ${Math.round(100*t)} %`}let t=this.refineJob;return t?.pass?`Lissage ${t.pass+1}/6`:t?`Affinage ${Math.round(t.scale*100)} %`:this.sharpDone?`Net`:`Aperçu ${Math.round(this.movingScale*100)} % · ${this.previewFps()} img/s`}frame(e){if(this.camera.ready()&&this.renderer.gpuIdle()){if(this.jobSubmitted&&this.adaptPixelBudget(this.renderer.lastGpuTime),this.previewSubmitted&&this.renderer.lastGpuTime>An&&this.adaptMovingScale(this.renderer.lastGpuTime/1e3,this.renderer.lastGpuTime/1e3),this.jobSubmitted=!1,this.previewSubmitted=!1,this.resize(),this.exportJob){if(this.advance(this.exportJob)){let{width:e,height:t}=this.exportJob;this.exportPass=this.renderer.ensureTarget(this.exportPass,e,t),this.exportJob=this.nextPass(this.exportJob,this.exportTarget,this.exportPass),this.exportJob||this.saveExport(this.exportTarget)}}else if(this.dirty)this.drawPreview(e);else if(!this.sharpDone&&this.shown)this.refine(e);else return;this.renderer.markSubmitted()}}resize(){let t=Math.round(window.innerWidth*e.pixelRatio),n=Math.round(window.innerHeight*e.pixelRatio);(this.canvas.width!==t||this.canvas.height!==n)&&(this.canvas.width=t,this.canvas.height=n,this.invalidate())}drawPreview(t){let{canvas:n,renderer:r}=this;this.recordPreview(t),this.preview=r.ensureTarget(this.preview,Math.max(1,Math.round(n.width*e.movingScale)),Math.max(1,Math.round(n.height*e.movingScale))),this.movingScale=Math.min(this.movingScale,e.movingScale);let i=Math.max(1,Math.min(this.preview.width,Math.round(n.width*this.movingScale))),a=Math.max(1,Math.min(this.preview.height,Math.round(n.height*this.movingScale))),o=n.height*e.movingScale;r.renderRows(this.preview,this.camera.view(),0,a,i,a,!0,o),this.show({target:this.preview,width:i,height:a,scale:this.movingScale}),this.dirty=!1,this.previewSubmitted=!0}refine(e){if(!this.refineJob){if(e-this.changedAt<=Tn||!this.camera.settled())return;this.startLevel(this.camera.view())}let t=this.refineJob;if(!this.advance(t))return;if(t.scale<1){this.show(t),this.startLevel(t.view);return}t.pass===0&&(this.show(t),this.onSharp());let n=this.shown;this.refineJob=this.nextPass(t,n.target,this.spareLevel()),t.pass>0&&this.show(n),this.refineJob||(this.sharpDone=!0)}nextPass(e,t,n){return e.pass>0&&this.renderer.copy(e.target,t,e.width,e.height,1/(e.pass+1)),e.pass+1>=6?null:{...e,target:n,row:0,pass:e.pass+1}}startLevel(e){let{canvas:t}=this,n=this.shown.scale*2,r=n>=kn?1:n,i=Math.max(1,Math.round(t.width*r)),a=Math.max(1,Math.round(t.height*r)),o=t.height;this.refineJob={target:this.spareLevel(),view:e,row:0,width:i,height:a,scale:r,lodHeight:o,pass:0}}spareLevel(){let{canvas:e,renderer:t}=this,n=this.levels[0]&&this.shown.target===this.levels[0]?1:0;return this.levels[n]=t.ensureTarget(this.levels[n],e.width,e.height),this.levels[n]}show(e){this.renderer.copy(e.target,null,e.width,e.height),this.shown={target:e.target,width:e.width,height:e.height,scale:e.scale}}advance(e){this.jobSubmitted=!0;let t=Math.max(1,Math.floor(this.pixelBudget/e.width)),n=Math.min(e.height,e.row+t),{target:r,view:i,width:a,height:o,lodHeight:s,pass:c}=e;return this.renderer.renderRows(r,i,e.row,n,a,o,!1,s,bn(c)),e.row=n,n>=e.height}adaptPixelBudget(e){e>40?this.pixelBudget=Math.max(2e4,this.pixelBudget*.7):e<20&&(this.pixelBudget=Math.min(4e6,this.pixelBudget*1.15))}recordPreview(e){for(e-this.lastPreviewAt<An&&this.addSample((e-this.lastPreviewAt)/1e3,this.renderer.lastGpuTime/1e3),this.lastPreviewAt=e,this.previewTimes.push(e);e-this.previewTimes[0]>1e3;)this.previewTimes.shift()}addSample(t,n){let r=this.previewSamples;if(r.push({interval:t,gpuTime:n}),r.length>Dn&&r.shift(),r.length<Dn&&t*e.targetFps<2)return;let i=e=>e.sort((e,t)=>e-t)[e.length>>1];this.adaptMovingScale(i(r.map(e=>e.interval)),i(r.map(e=>e.gpuTime)))}adaptMovingScale(t,n){let r=1/e.targetFps,i=this.movingScale,a=i;if(t>r*1.15){let e=Math.max(.7,(r/t)**(1/On));a=Math.min(i-F,i*e)}else{let e=Math.max(i+F,i*1.1);n*(e/i)**On<r*.9&&(a=e)}a=Math.round(a/F)*F,a=Math.min(e.movingScale,Math.max(En,a)),a!==i&&(this.movingScale=a,this.previewSamples.length=0)}previewFps(){let e=this.previewTimes;return e.length<2?0:Math.round((e.length-1)*1e3/(e[e.length-1]-e[0]))}saveExport(t){let{canvas:n,camera:r}=this,{width:i,height:a}=n;n.width=t.width,n.height=t.height,this.renderer.copy(t,null);let o=document.createElement(`a`);o.download=`montagne-${e.seed}-${Math.round(r.x)}-${Math.round(r.z)}.png`,o.href=n.toDataURL(`image/png`),o.click(),n.width=i,n.height=a,this.invalidate()}},I=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled||(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e)),this}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},Mn=class extends I{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function L(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var Nn={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:L,toHexString:L},R={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},Pn=[Nn,R,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=R.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^(n*r|0);return R.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=R.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^(n*r|0);return R.toHexString(i)}}];function Fn(e){return Pn.find(t=>t.match(e))}var In=class extends I{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Fn(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=L(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},z=class extends I{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},Ln=class extends I{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},Rn=class extends I{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},zn=class extends I{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},Bn=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function Vn(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var Hn=!1,Un=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent?(this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement)):(this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!Hn&&o&&(Vn(Bn),Hn=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a)}add(e,t,n,r,i){if(Object(n)===n)return new Rn(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new Ln(this,e,t,n,r,i);case`boolean`:return new Mn(this,e,t);case`string`:return new zn(this,e,t);case`function`:return new z(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new In(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof z||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof z)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};function Wn(t){let n=new Un({title:`Montagnes`}),{viewChanged:r}=t;n.add(t,`newSeed`).name(`🎲 Nouvelle graine`),n.add(t,`teleport`).name(`🧭 Aller ailleurs`),n.add(e,`seed`,0,999999,1).name(`Graine`).onChange(r);let i=n.addFolder(`Relief`);i.add(e,`scale`,1e3,2e4,100).name(`Échelle (m)`).onChange(r),i.add(e,`height`,300,5e3,10).name(`Amplitude haute montagne (m)`).onChange(r),i.add(e,`gain`,.3,.65,.01).name(`Rugosité haute montagne`).onChange(r),i.add(e,`detail`,.5,4,.1).name(`Plus petit détail (px)`).onChange(r),i.add(e,`step`,.2,.9,.01).name(`Pas du raymarching`).onChange(r);let a=n.addFolder(`Biomes`);a.add(e,`biomeScale`,2e4,4e5,5e3).name(`Taille des biomes (m)`).onChange(r),a.add(e,`mountainCoverage`,0,1,.01).name(`Part de montagne`).onChange(r),a.add(e,`desertCoverage`,0,1,.01).name(`Part de désert`).onChange(r);let o=n.addFolder(`Rendu`);o.add(e,`water`,-3e3,2e3,10).name(`Niveau de l’eau (m)`).onChange(r),o.add(e,`vegetation`,-1e3,3e3,10).name(`Limite de végétation (m)`).onChange(r),o.add(e,`snow`,-500,4e3,10).name(`Limite des neiges (m)`).onChange(r),o.add(e,`sunElevation`,-5,90,.5).name(`Hauteur du soleil`).onChange(r),o.add(e,`sunAzimuth`,0,360,1).name(`Azimut du soleil`).onChange(r),o.add(e,`fog`,0,4,.05).name(`Brume`).onChange(r),o.add(e,`clouds`,0,1,.05).name(`Nuages`).onChange(r),o.add(e,`exposure`,.3,3,.05).name(`Exposition`).onChange(r),o.add(e,`fov`,20,100,1).name(`Champ de vision`).onChange(r);let s=n.addFolder(`Navigation et qualité`);s.add(e,`speed`,2,T,1).name(`Vitesse (m/s)`).listen(),s.add(e,`targetFps`,10,60,1).name(`Images/s visées en mouvement`),s.add(e,`movingScale`,.05,1,.05).name(`Résolution max en mouvement`).onChange(r),s.add(e,`pixelRatio`,.5,3,.25).name(`Densité de pixels`).onChange(r);let c=n.addFolder(`Export`);return c.add(e,`exportScale`,[1,2,3,4]).name(`Facteur de taille`),c.add(t,`exportImage`).name(`📷 Exporter en PNG`),n}var Gn={x:-277644,z:133728,alt:300,yaw:3.6,pitch:-.08};function Kn(t){let n=new URLSearchParams(window.location.hash.slice(1)),r=e=>n.has(e)?Number(n.get(e)):Gn[e];n.has(`seed`)&&(e.seed=Number(n.get(`seed`))),t.x=r(`x`),t.z=r(`z`),t.yaw=r(`yaw`),t.pitch=r(`pitch`),t.placeAboveGround(r(`alt`))}function qn(t){let n=(t.yaw%(2*Math.PI)+2*Math.PI)%(2*Math.PI);return`#x=${Math.round(t.x)}&z=${Math.round(t.z)}&alt=${Math.round(t.altitude())}&yaw=${n.toFixed(3)}&pitch=${t.pitch.toFixed(3)}&seed=${e.seed}`}function Jn(e,t){let n=t>.5;return e<.12?`Mer`:e<.25?n?`Côte désertique`:`Plage`:e<.375?n?`Désert`:`Plaine`:e<.565?n?`Collines arides`:`Collines`:e<.84?n?`Moyenne montagne aride`:`Moyenne montagne`:n?`Haute montagne aride`:`Haute montagne`}function Yn(e,t,n){let r=t.climate();e.textContent=[r?Jn(r[0],r[1]):`…`,`Altitude ${Math.round(t.y)} m`,`${Math.round(t.speed())} m/s`,n].join(` · `)+`
`+qn(t)}var B=400,V=240,Xn=480,Zn=5,Qn=`mountains-bench-baseline-${B}x${V}`,$n=[{name:`côte`,x:-277644,z:133728,alt:300,yaw:3.6,pitch:-.08},{name:`massif`,x:-183547,z:-38985,alt:1800,yaw:0,pitch:.02},{name:`paroi`,x:-183547,z:-44500,alt:250,yaw:0,pitch:.1},{name:`désert`,x:102860,z:16054,alt:60,yaw:.6,pitch:-.08},{name:`survol`,x:0,z:0,alt:9e3,yaw:.6,pitch:-.3},{name:`face`,x:-289749,z:138132,alt:416,yaw:1.778,pitch:.234},{name:`dunes`,x:454072,z:396061,alt:12,yaw:3.6,pitch:-.05},{name:`erg`,x:454072,z:396061,alt:400,yaw:3.6,pitch:-.2}];function er(e){let t=[...e].sort((e,t)=>e-t);return t[t.length>>1]}function tr(e,t,n,r){e.renderRows(t,n,0,V,B,V,r,Xn),e.finish(t);let i=[];for(let a=0;a<Zn;a++){let a=performance.now();e.renderRows(t,n,0,V,B,V,r,Xn),e.finish(t),i.push(performance.now()-a)}return Math.round(er(i)*10)/10}function nr(e,t){let n=0;for(let r=0;r<e.length;r++)n+=Math.abs(e[r]-t[r]);return n/e.length}function rr(e){let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)}function ir(e){return Uint8Array.from(atob(e),e=>e.charCodeAt(0))}function ar(e){let t=B/4,n=V/4,r=new Uint8Array(18e3);for(let i=0;i<n;i++)for(let n=0;n<t;n++)for(let a=0;a<3;a++){let o=0;for(let t=0;t<4;t++)for(let r=0;r<4;r++)o+=e[((i*4+t)*B+n*4+r)*4+a];r[(i*t+n)*3+a]=o/16}return r}async function or(e,t,n,r){let i=e.ensureTarget(null,B,V),a=localStorage.getItem(Qn),o=a&&!r?JSON.parse(a):{},s={},c=[];for(let r of $n){n.textContent=`Banc de mesure : ${r.name}…`,await new Promise(e=>setTimeout(e,0)),t.x=r.x,t.z=r.z,t.yaw=r.yaw,t.pitch=r.pitch,t.placeAboveGround(r.alt),await t.settle();let a=t.view(),l=tr(e,i,a,!0),u=tr(e,i,a,!1),d=ar(e.readPixels(i));s[r.name]=rr(d);let f=o[r.name];c.push({view:r.name,ms:u,diff:f?Math.round(nr(d,ir(f))*100)/100:null,previewMs:l})}r&&localStorage.setItem(Qn,JSON.stringify(s));let l=e=>Math.round(e.reduce((e,t)=>e+t,0)*10)/10,u=l(c.map(e=>e.ms)),d=l(c.map(e=>e.previewMs));window.__bench={results:c,total:u,previewTotal:d,saved:r},n.textContent=[`Banc de mesure (${B}×${V}, médiane de ${Zn})${r?` — référence enregistrée`:``}`,...c.map(e=>`${e.view} : ${e.ms} ms${e.diff===null?``:` · écart ${e.diff}`} · aperçu : ${e.previewMs} ms`),`total : ${u} ms · aperçu : ${d} ms`].join(`
`)}var H=1280,U=800,sr=100,cr=()=>new Promise(e=>requestAnimationFrame(e));async function lr(e){let t=document.createElement(`canvas`);t.width=H,t.height=U;let n=t.getContext(`2d`),r=n.createImageData(H,U);for(let t=0;t<U;t++)r.data.set(e.subarray((799-t)*H*4,(U-t)*H*4),t*H*4);return n.putImageData(r,0,0),new Promise(e=>t.toBlob(t=>e(t),`image/png`))}async function ur(t,n,r){let i=await(await fetch(`/__capture/views`)).json(),a=t.ensureTarget(null,H,U),o=t.ensureTarget(null,H,U),s={...e},c=[];for(let[l,u]of i.entries()){r.textContent=`Capture ${l+1}/${i.length} : ${u.name}…`,Object.assign(e,s,u.params??{}),n.x=u.x,n.z=u.z,n.yaw=u.yaw,n.pitch=u.pitch,n.placeAboveGround(u.alt),await n.settle();let d=n.view();for(let e=0;e<6;e++){let n=e===0?a:o;for(let r=0;r<U;r+=sr){let i=Math.min(U,r+sr);t.renderRows(n,d,r,i,H,U,!1,U,bn(e)),t.finish(n),await cr()}e>0&&t.copy(o,a,H,U,1/(e+1))}(await fetch(`/__capture/image?name=${u.name}`,{method:`POST`,body:await lr(t.readPixels(a))})).ok&&c.push(u.name)}Object.assign(e,s),window.__capture={saved:c,total:i.length},r.textContent=`Capture terminée : ${c.length}/${i.length} images dans captures/`}var W=[[124123,-156149,171.4118194580078,[.42503823656004214,1,0]],[105987,396705,-55.57765579223633,[.15807308688773997,.004000578752522778,0]],[143569,138499,-58.19006363103415,[.4654225890266179,.9266422940025634,0]],[-261842,306538,-208.45059574482468,[0,0,0]],[165819,262028,107.41287231445312,[.41176527617849606,0,.013480925419584677]],[191535,-129807,184.45458984375,[.435109283417936,1,0]],[235117,-246232,121.03092956542969,[.3223436095010207,.5995274828229615,.9089029104429875]],[63897,-212990,-87.32316589355469,[.14210605468633372,1,0]],[-232841,230059,-135.44023069159599,[.09481460575713975,.9679567005778754,.9882980053835971]],[297045,275190,61.57467200483631,[.31551737668254215,0,.9541601817712958]],[-310929,-23690,17.672033309936523,[.3,1,.2682401882561271]],[185067,-107189,955.5923461914062,[.8003545750694077,.37660873289347496,0]],[-176546,-105396,-184.51769511310025,[.042307698901639344,0,0]],[334980,296612,91.33433369898995,[.31022535079112373,0,.7366877256564729]],[-64585,-57076,-94.56572261002465,[.12435771503740425,0,.8418739616080522]],[255767,-261819,-50.353858328166524,[.2023532968984671,0,0]],[-273351,-145704,141.12144506886884,[.3938270474221163,0,0]],[-98417,3598,54.00282958683332,[.3,0,1]],[378379,-25972,49.73159408569336,[.392563574243021,.9941116584067223,.10744829092526069]],[202806,-219759,37.048179626464844,[.3,.9960537072742158,.7234888228474389]],[-51186,298749,-204.67095887845005,[.007987952663633667,1,0]],[255149,-153705,588.373046875,[.8414687328478463,1,0]],[28638,277257,-198.23025456315736,[.051269219516559536,.36574309684973194,0]],[160177,-311147,-57.78576743567629,[.1538708462183528,0,0]]],dr=.01,fr=1e-5,G=1e7,pr=5;async function mr(t,n){e.seed=1;let r=[...W.map(([e,t])=>({x:e,z:t,y:0})),{x:G,z:G,y:0},{x:10000001,z:G,y:0}],i=await t.probe(r),a=W.map(([e,t,n,r],a)=>{let o=i[a];return{x:e,z:t,height:n,probed:o.ground,heightError:Math.abs(o.ground-n),climateError:Math.max(...r.map((e,t)=>Math.abs(o.climate[t]-e)))}}),o=Math.abs(i[W.length].ground-i[W.length+1].ground),s=Math.max(...a.map(e=>e.heightError)),c=Math.max(...a.map(e=>e.climateError)),l=s<=dr&&c<=fr&&o<pr;window.__probeTest={passed:l,maxHeightError:s,maxClimateError:c,far:o,rows:a},n.textContent=[`Sondes GPU / références : ${l?`OK`:`ÉCHEC`}`,...a.map(e=>`(${e.x}, ${e.z}) : ${e.probed.toFixed(4)} m · réf. ${e.height.toFixed(4)} · écart ${e.heightError.toExponential(1)} m · climat ${e.climateError.toExponential(1)}`),`écart max : ${s.toExponential(2)} m (tolérance ${dr}) · climat ${c.toExponential(2)} (tolérance ${fr})`,`à ${G/1e3} km, 1 m d'écart horizontal : ${o.toFixed(3)} m (tolérance ${pr})`].join(`
`)}var K=`Étape 2 sur 3 : préparation du relief…`,hr={compile:{progress:3,text:`Étape 1 sur 3 : compilation des shaders…`},probes:{progress:15,text:K},cone:{progress:22,text:K},march:{progress:26,text:K},image:{progress:34,text:`Étape 3 sur 3 : préparation du rendu…
Au premier chargement, la page se fige quelques secondes : c’est normal.`}},q=document.querySelector(`#loading`),gr=q.querySelector(`progress`),_r=q.querySelector(`p`);async function vr(e){try{return await wn.create(e,e=>{gr.value=hr[e].progress,_r.textContent=hr[e].text})}catch(e){throw gr.remove(),_r.textContent=`Impossible de démarrer le rendu 3D sur cet appareil.\n${e.message.slice(0,300)}`,e}}function yr(){q.classList.add(`done`),q.addEventListener(`transitionend`,()=>q.remove(),{once:!0})}var br=5e5,xr=400,J=document.querySelector(`#view`),Y=document.querySelector(`#hud`),X=await vr(J),Z=new Wt(J,X),Q=new jn(X,J,Z,()=>history.replaceState(null,``,qn(Z)));Kn(Z);var Sr=Wn({viewChanged:()=>Q.invalidate(),newSeed(){e.seed=Math.floor(Math.random()*1e6),Sr.controllersRecursive().forEach(e=>e.updateDisplay()),Z.placeAboveGround(xr),Q.invalidate()},teleport(){Z.x=(Math.random()*2-1)*br,Z.z=(Math.random()*2-1)*br,Z.placeAboveGround(xr),Q.invalidate()},exportImage:()=>Q.requestExport()}),$=new URLSearchParams(window.location.hash.slice(1)),Cr=!0;[`bench`,`capture`,`probe-test`].some(e=>$.has(e))&&yr(),$.has(`bench`)?or(X,Z,Y,$.has(`save`)):$.has(`capture`)?ur(X,Z,Y):$.has(`probe-test`)?mr(X,Y):requestAnimationFrame(Tr);var wr=performance.now();function Tr(e){let t=Math.min(.5,(e-wr)/1e3);wr=e;let n=Z.update(t);(Z.sync()||n)&&Q.invalidate(),Q.frame(e),Yn(Y,Z,Q.status()),Cr&&Q.hasImage()&&(Cr=!1,yr()),requestAnimationFrame(Tr)}