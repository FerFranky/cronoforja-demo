// Sprites 16×16 de la Edad de Piedra para el demo jugable (vista cenital 3/4, luz de arriba a la izquierda).
// Una letra = un píxel; "." = transparente. Las filas se alinean abajo: si hay menos de 16, se rellena arriba.
// Lo dibuja Aseprite por el MCP con `node tools/art/aseprite-sprites.js`.

const PAL = {
  K: '#17110d', k: '#2a1e16',                                   // contorno y sombra
  a: '#2f4a2c', g: '#3e5c36', G: '#4f6e3f', h: '#6e8a4a', H: '#8fa65a', // pasto
  d: '#4d3524', D: '#694a30', e: '#84603e', E: '#9e7a50',        // tierra
  w: '#4a2e1c', W: '#74492a', y: '#9a6838', Y: '#c08a4c',        // madera
  s: '#3b3c42', S: '#5e6068', t: '#8a8b8e', T: '#b4b2aa',        // piedra
  v: '#23402a', V: '#2f5a34', l: '#467a3e', L: '#6a9e4a',        // follaje
  r: '#7a1e2a', R: '#c23a3a', p: '#f07a6a',                      // bayas
  f: '#2c2a3a', F: '#4c4660', i: '#8a80a8',                      // pedernal
  c: '#5a4632', C: '#7e6648', b: '#a08a62',                      // capa de arpillera
  x: '#8c8a82', X: '#bdb8aa', z: '#4e4a44',                      // rostro de piedra y grietas
  o: '#ffe08a', O: '#ffaa3c', q: '#e0582a', Q: '#9a2a1e',        // fuego
  B: '#a8502e', n: '#c87048',                                    // ladrillo
  m: '#8a5a3c', M: '#b07850',                                    // barro
  u: '#d07a3a', U: '#f0a060', j: '#3e8a6a', J: '#6ad0a0',        // cobre y mineral
  P: '#b8a050', Z: '#d8c070',                                    // fibra y paja
  A: '#1f1f22', I: '#3a3a40', N: '#9a9a9a',                      // carbón y humo
  8: '#3a5a6a', 9: '#5a8a9a',                                    // agua
};

// Aldeanos: misma figura, distinto pelo (#), piel ($), túnica (%) y sombra de túnica (^).
const FOLK_ROWS = [
  '......KKKK......',
  '.....K####K.....',
  '....K##$$##K....',
  '....K#$$$$#K....',
  '....K$K$$K$K....',
  '.....K$$$$K.....',
  '....KK%%%%KK....',
  '...K%%%^^%%%K...',
  '...K$%%%%%%$K...',
  '....K%%^^%%K....',
  '....K^%%%%^K....',
  '....KwwKKwwK....',
  '....KkK..KkK....',
  '....aaaaaaaa....',
];
const FOLK = [
  ['#2a1a10', '#d8a07a', '#7a3a3a', '#5a2626'],
  ['#6a3a1a', '#b07a5a', '#3a5a7a', '#2a4058'],
  ['#c0a060', '#8a5a3a', '#6a6a2a', '#4a4a1c'],
  ['#2a1a10', '#b07a5a', '#5a3a6a', '#40284c'],
  ['#8a8a8a', '#d8a07a', '#7e6648', '#5a4632'],
  ['#6a3a1a', '#8a5a3a', '#3a6a4a', '#284a34'],
  ['#c0a060', '#d8a07a', '#9a5a2a', '#6a3e1c'],
  ['#2a1a10', '#8a5a3a', '#4a4a5a', '#32323e'],
];

// El despertado: capucha de arpillera, rostro de piedra agrietado. Cuadro 1 quieto, 2–5 caminando.
const PLAYER_TOP = [
  '......KKKK......',
  '.....KcCCcK.....',
  '....KcCbbCcK....',
  '....KcXXXxcK....',
  '....KcKXxKcK....',
  '....KcXzxxcK....',
  '...KccCxxCccK...',
  '..KcCCbCCbCCcK..',
  '..KcCbCCCCbCcK..',
];
const PLAYER_ARMS = {
  quieto: ['..KxKCCCCCCKxK..', '...KcCCCCCCcK...'],
  izq:    ['...KxCCCCCCKxK..', '...KcCCCCCCcK...'],
  der:    ['..KxKCCCCCCxK...', '...KcCCCCCCcK...'],
};
const PLAYER_LEGS = {
  quieto: ['...KccCCCCccK...', '....KwwKKwwK....', '....KkK..KkK....', '....aaaaaaaa....'],
  paso1:  ['...KccCCCCccK...', '...KwwK..KwwK...', '...KkK....KkK...', '...aaaaaaaaaa...'],
  pasa:   ['...KccCCCCccK...', '.....KwwwwK.....', '.....KkKKkK.....', '....aaaaaaaa....'],
  paso2:  ['...KccCCCCccK...', '....KwwKKwwK....', '...KkK....KkK...', '...aaaaaaaaaa...'],
};
const player = (arms, legs) => [...PLAYER_TOP, ...PLAYER_ARMS[arms], ...PLAYER_LEGS[legs]];

const SPRITES = {
  arbol_redondo: [
    '.....KKKKK......',
    '...KKlLLlLKK....',
    '..KlLLLLLLlVK...',
    '.KlLLlLLLLlVVK..',
    '.KlLLLLLlLlVVK..',
    'KVlLLlLLLLlVVVK.',
    'KVllLLLLlllVVVK.',
    'KVVllllllllVVvK.',
    '.KVVVllVVVVVvK..',
    '.KvVVVVVVVvvvK..',
    '..KKvvVVvvvKK...',
    '....KKwWWKK.....',
    '......wWyK......',
    '......wWyK......',
    '.....KwWWyK.....',
    '....aakkkkaa....',
  ],
  arbol_pino: [
    '.......KK.......',
    '......KlLK......',
    '.....KlLLVK.....',
    '....KlLLlVVK....',
    '.....KlLlVK.....',
    '....KlLLLlVVK...',
    '...KlLLlLlVVVK..',
    '....KKlLlVVKK...',
    '...KlLLLllVVVK..',
    '..KlLLlLLlVVVVK.',
    '.KlLLLLllVVVVvvK',
    '..KKVVVVVVvvKK..',
    '....KKKwWKKK....',
    '.......wWK......',
    '......KwWyK.....',
    '.....aakkkaa....',
  ],
  arbol_joven: [
    '......KKKK......',
    '....KKlLLlKK....',
    '...KlLLLLlVVK...',
    '...KlLlLLlVVK...',
    '..KlLLLLllVVVK..',
    '..KVlLLlllVVvK..',
    '..KVVllllVVvvK..',
    '...KVVVVVVvvK...',
    '....KKvvvvKK....',
    '......KwWK......',
    '......KwyK......',
    '......KwWK......',
    '.....KwWWyK.....',
    '....aakkkkaa....',
  ],
  fogata: [
    '....KKK..KKK....',
    '...KYyWKKWyYK...',
    '....KKyWWyKK....',
    '..tSKKWyyWKKSt..',
    '.tTSsKKWWKKsSTt.',
    '..SssSKKKKSssS..',
    '...sk......ks...',
  ],
  techo: [
    '.......KK.......',
    '......KZZK......',
    '.....KZPZPK.....',
    '....KZZPZPPK....',
    '...KZPZZPZPPK...',
    '...KZZPZPPZPK...',
    '..KZPZZPZZPZPK..',
    '..KZZPZPZPZZPK..',
    '.KZPZZPZPPZPZPK.',
    '.KZZPZPZZPZPZPK.',
    'KZPZZPZPZPPZPZPK',
    'KPPPPPPPPPPPPPPK',
    'KwwwwwwwwwwwwwwK',
    '.KKKKKKKKKKKKKK.',
  ],
  muro: [
    '.KWyWyWyWyWyWyK.',
    '.KeEeeEeeEeeEeK.',
    '.KEeeKKKKKKEeeK.',
    '.KeEeKkkkkKeEeK.',
    '.KEeeKkkkkKEeeK.',
    '.KeEeKkkkkKeEeK.',
    '.KEeeKkkkkKEeeK.',
    '.KeEeKkkkkKeEeK.',
    '.KEeeKkkkkKEeeK.',
    '.KeEeKkkkkKeEeK.',
    '.KWyWKkkkkKWyWK.',
    '.KddDKkkkkKDddK.',
    '.KKKKKKKKKKKKKK.',
    '..aaaaaaaaaaaa..',
    '................',
    '................',
  ],
  enredadera: [
    '..........lL....',
    '.........lVl....',
    '....L...lV......',
    '...lVl.lV.......',
    '....Vl.V..lL....',
    '.....VlV.lVl....',
    '......VVlV......',
    '.....lVVV.......',
    '....lV.lV.......',
    '...lV...Vl......',
    '................',
  ],
  nodo_ramas: [
    '...........KK...',
    '..KK......KyK...',
    '.KyWK....KyWK...',
    '..KyWK..KyWK....',
    '...KyWKKyWK.....',
    '..KKKyWyWKKKK...',
    '.KYyyyWWWyyyyK..',
    '..KKKKWyWKKKKK..',
    '...KyWK..KyWK...',
    '....aa....aa....',
  ],
  nodo_fibra: [
    '......P....Z....',
    '...Z..PZ..PZ....',
    '...ZP.PZ.PZ..Z..',
    '....ZPPZ.PZ.ZP..',
    '..Z.ZPhZPZ.ZP...',
    '..ZP.ZhPZhZP....',
    '...ZPZhhPhZP.Z..',
    '....hZhGhhPZZP..',
    '..h.hhGhGhhP....',
    '...hGhGgGhGh....',
    '..KhGgGgGgGhK...',
    '...KKgggggKK....',
    '....aaaaaaa.....',
  ],
  nodo_bayas: [
    '......KKKK......',
    '....KKlLLlKK....',
    '...KlLRlLLlVK...',
    '..KlLRpRlLRVVK..',
    '..KlLLRlLRpRVK..',
    '.KlLRLlLLlRVVVK.',
    '.KlRpRlLlRlVRVK.',
    '.KVlRlllRpRVRpK.',
    '.KVVllVVlRVVVRK.',
    '..KVVRVVVVVvvK..',
    '...KKvvvvvvKK...',
    '.....KKKKKK.....',
    '....aaaaaaaa....',
  ],
  nodo_piedra: [
    '.....KKKKK......',
    '...KKTTtttKK....',
    '..KTTtTttSSSK...',
    '.KTtttttSSSssK..',
    '.KtTttSSSSsssK..',
    'KtttSSSSsssssK..',
    'KSSSSSssssssK...',
    '.KKsssssssKK....',
    '..aaKKKKKKaaa...',
  ],
  nodo_pedernal: [
    '...........O....',
    '.......KKK......',
    '.....KKFiFK.....',
    '....KFiiFFfK....',
    '...KFiFFFffK....',
    '...KFFFfffffK...',
    '....KffffffK....',
    '.....KKKKKK.....',
    '....aaaaaaaa....',
  ],
  horno_fundicion: [
    '......KKKK......',
    '......KssK......',
    '......KStK......',
    '....KKKSsKKK....',
    '...KBnBnBnBnK...',
    '..KBnBnBnBnBnK..',
    '..KnBnBnBnBnBK..',
    '..KBnBKKKKnBnK..',
    '..KnBKQQQQKnBK..',
    '..KBnKQqqQKBnK..',
    '..KnBKqOOqKnBK..',
    '..KBnKOooOKBnK..',
    '..KSSSSSSSSSSK..',
    '..KsssssssssSK..',
    '...KKKKKKKKKK...',
    '...aaaaaaaaaa...',
  ],
  horno_alfarero: [
    '.....KKKKKK.....',
    '....KMMMMmmK....',
    '...KMMMmMmmmK...',
    '..KMMmMMmmmmmK..',
    '..KMmMMmmmmmmK..',
    '..KMMmKKKKmmmK..',
    '..KMmKQqqQKmmK..',
    '..KmMKqOOqKmmK..',
    '..KmmKOooOKmmK..',
    '..KmmmmmmmmmmK..',
    '..KDDDDDDDDDDK..',
    '...KKKKKKKKKK...',
    '...aaaaaaaaaa...',
    '................',
  ],
  oficio_lenador: [
    '..........KKK...',
    '.........KTtSK..',
    '........KTtSsK..',
    '.........KSsK...',
    '........KyK.....',
    '.......KyK......',
    '......KyWK......',
    '...KKKKWKKKKK...',
    '..KYyYyWyYyYyK..',
    '..KyWwWwWwWwyK..',
    '..KWyWyWyWyWWK..',
    '...KKKKKKKKKK...',
    '...aaaaaaaaaa...',
  ],
  oficio_forrajero: [
    '......KKKK......',
    '.....K....K.....',
    '....K.RpRR.K....',
    '...KRpRRpRRRK...',
    '..KYyYyYyYyYyK..',
    '..KyWyWyWyWyWK..',
    '..KYyYyYyYyYyK..',
    '...KyWyWyWyWK...',
    '....KKKKKKKK....',
    '....aaaaaaaa....',
  ],
  oficio_fibrero: [
    '....Z.ZP.PZ.Z...',
    '....ZPZPZPZPZ...',
    '.....ZPZPZPZ....',
    '.....ZPZPZPZ....',
    '......ZPZPZ.....',
    '......KcCcK.....',
    '......ZPZPZ.....',
    '.....ZPZPZPZ....',
    '....ZPZPZPZPZ...',
    '...ZPZPZPZPZPZ..',
    '...KKKKKKKKKKK..',
    '....aaaaaaaaa...',
  ],
  oficio_ramero: [
    '...KKKKKKKKKK...',
    '..KyWyWyWyWyWK..',
    '..KKKKKKKKKKKK..',
    '.KYyWyWyWyWyWyK.',
    '.KKKKKKKKKKKKKK.',
    '.KyWyWyWyWyWyWK.',
    '..aaaaaaaaaaaa..',
  ],
  oficio_cantero: [
    '...KKK....KKK...',
    '..KtTTK..KTTtK..',
    '...KKtTKKTtKK...',
    '.....KtTTtK.....',
    '......KyWK......',
    '......KyWK......',
    '.....KTyWK......',
    '....KTtyWSK.....',
    '...KTttWSSsK....',
    '..KTtttSSsssK...',
    '..KtSSSSssssK...',
    '...KsssssssK....',
    '....KKKKKKK.....',
    '...aaaaaaaaa....',
  ],
  oficio_carbonera: [
    '.......N........',
    '......N.N.......',
    '.......NN.......',
    '......N.........',
    '.......N........',
    '......KKK.......',
    '.....KIAIK......',
    '....KIAIAIK.....',
    '...KIAIAIAIK....',
    '..KAIAOAIAIAK...',
    '..KIAIAIAqAIK...',
    '.KAIAIAIAIAIAK..',
    '.KdDdDdDdDdDdK..',
    '..KKKKKKKKKKK...',
    '..aaaaaaaaaaa...',
  ],
  oficio_pozo: [
    '....KKKKKKKK....',
    '...KMmMmMmMmK...',
    '..KmM8888889mK..',
    '..KM88889988MK..',
    '..Km89888888mK..',
    '..KMm888889mMK..',
    '...KMmMmMmMmK...',
    '....KKKKKKKK....',
    '....aaaaaaaa....',
  ],
  oficio_alfarero: [
    '......KKKK......',
    '.....KMnnMK.....',
    '......KmmK......',
    '.....KMnnmK.....',
    '....KMnnnnmK....',
    '...KMnMnnnnmK...',
    '...KnMnnnnnmK...',
    '...KMBBBBBBmK...',
    '...KnnnnnnnmK...',
    '....KMnnnnmK....',
    '.....KKKKKK.....',
    '....aaaaaaaa....',
    '................',
  ],
  oficio_mina: [
    '...KKKKKKKKKK...',
    '..KYyYyYyYyYyK..',
    '..KWKKKKKKKKWK..',
    '..KyKkkkkkkKyK..',
    '..KWKkkkkkkKWK..',
    '..KyKkkkkkkKyK..',
    '..KWKkkkkkkKWK..',
    '..KyKkkkkkkKyK..',
    '.KSWKKKKKKKKWSK.',
    'KSjSStSjJSSStSSK',
    'KSSJjSSSSStSjSSK',
    '.KssssssssssssK.',
    '..KKKKKKKKKKKK..',
    '..aaaaaaaaaaaa..',
  ],
  oficio_fundidor: [
    '....K.......K...',
    '....KK.....KK...',
    '...KSKKKKKKKSK..',
    '...KSUUuUUuuSK..',
    '...KSuUUuuuuSK..',
    '....KSSSSSSSK...',
    '....KSsssssSK...',
    '.....KSsssSK....',
    '..KqOqKKKKKqOqK.',
    '..KKKKKKKKKKKKK.',
    '..aaaaaaaaaaaaa.',
  ],
  jugador_quieto: player('quieto', 'quieto'),
  jugador_paso1: player('izq', 'paso1'),
  jugador_pasa1: player('quieto', 'pasa'),
  jugador_paso2: player('der', 'paso2'),
  jugador_pasa2: player('quieto', 'pasa'),
};
FOLK.forEach((_, i) => { SPRITES[`aldeano_${i + 1}`] = FOLK_ROWS; });

// Pasto y tierra: textura con ruido fijo (semilla), para que los mosaicos no se vean repetidos.
function tile(seed, base, spots) {
  let s = seed;
  const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const rows = [];
  for (let y = 0; y < 16; y++) {
    let r = '';
    for (let x = 0; x < 16; x++) {
      const v = rnd();
      let ch = base;
      for (const [c, p] of spots) if (v < p) { ch = c; break; }
      r += ch;
    }
    rows.push(r);
  }
  return rows;
}
SPRITES.pasto_1 = tile(7, 'g', [['a', .08], ['G', .22], ['h', .25]]);
SPRITES.pasto_2 = tile(19, 'g', [['a', .06], ['G', .30], ['h', .36], ['H', .38]]);
SPRITES.pasto_3 = tile(41, 'g', [['a', .12], ['G', .20]]);
SPRITES.tierra = tile(5, 'D', [['d', .14], ['e', .30], ['E', .34], ['k', .36]]);

// Leyenda por sprite: la paleta + los colores propios de cada aldeano.
function legendFor(name) {
  const m = /^aldeano_(\d+)$/.exec(name);
  if (!m) return PAL;
  const [hair, skin, tunic, shade] = FOLK[+m[1] - 1];
  return { ...PAL, '#': hair, $: skin, '%': tunic, '^': shade };
}

module.exports = { PAL, SPRITES, legendFor };
