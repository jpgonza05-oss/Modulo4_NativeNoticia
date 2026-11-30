// Pasa a minúsculas y quita tildes: "Música" -> "musica"
const normalizar = (texto) =>
  String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Devuelve las noticias que contienen "q" en el título, resumen o categoría. */
function filtrarNoticias(noticias, q) {
  // ?q=a&q=b llega como arreglo: solo se acepta texto
  const termino = typeof q === 'string' ? normalizar(q) : '';
  if (!termino) return noticias;
  return noticias.filter((n) =>
    [n.titulo, n.resumen, n.categoria].some((campo) => normalizar(campo).includes(termino))
  );
}

module.exports = { filtrarNoticias };
