// Categorías de producto de Estampados Simon. El servidor valida contra la misma lista
// (server/lib/categorias.js) y la app Android tiene una copia (Categorias.kt): mantén las tres iguales.
export const CATEGORIAS = [
  { id: 'poleras-dibujos-animados', nombre: 'Poleras Dibujos animados', icon: '👕' },
  { id: 'polerones-rock-metal-indie-alternativo-punk', nombre: 'Polerones Rock Metal Indie Alternativo Punk', icon: '🧥' },
  { id: 'tazas', nombre: 'Tazas', icon: '☕' },
  { id: 'poleron-full-print-musica-latina', nombre: 'Poleron Full Print Música Latina', icon: '🧥' },
  { id: 'sudadera', nombre: 'Sudadera', icon: '🧥' },
  { id: 'lleveros', nombre: 'Lleveros', icon: '🔑' },
  { id: 'gorro-visera-curva', nombre: 'Gorro visera curva', icon: '🧢' },
  { id: 'gorro-visera-plana', nombre: 'Gorro visera plana', icon: '🧢' },
  { id: 'gorro-invierno', nombre: 'Gorro invierno', icon: '🧣' },
  { id: 'poster', nombre: 'Poster', icon: '🖼️' },
  { id: 'polerones-hip-hop-trap-reggaeton', nombre: 'Polerones Hip Hop Trap Reggaeton', icon: '🧥' },
  { id: 'polerones-anime', nombre: 'Polerones Anime', icon: '🧥' },
  { id: 'poleras-rock-metal-indie-alternativo-punk', nombre: 'Poleras Rock Metal Indie Alternativo Punk', icon: '👕' },
  { id: 'poleron-full-print-rock-metal-indie-alternativo', nombre: 'Poleron Full Print Rock Metal Indie Alternativo', icon: '🧥' },
  { id: 'poleron-full-print-hip-hop-trap-reggaeton', nombre: 'Poleron Full Print Hip Hop Trap Reggaeton', icon: '🧥' },
  { id: 'poleron-full-print-pop', nombre: 'Poleron Full Print Pop', icon: '🧥' },
  { id: 'polerones-full-print-reggae-dancehall-y-ska', nombre: 'Polerones Full Print Reggae Dancehall y Ska', icon: '🧥' }
];

export const categoriaNombre = id => CATEGORIAS.find(c => c.id === id)?.nombre || '';
