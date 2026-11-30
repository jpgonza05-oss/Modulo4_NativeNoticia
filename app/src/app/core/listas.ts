// Funciones puras (sin dependencias) para manejar listas sin mutarlas.
import type { Noticia } from './noticia.model';

/** Agrega la noticia si no está; si ya está, la quita. */
export function alternar(lista: Noticia[], noticia: Noticia): Noticia[] {
  return lista.some((n) => n.id === noticia.id)
    ? lista.filter((n) => n.id !== noticia.id)
    : [...lista, noticia];
}

/** Pone la noticia al inicio de la lista, sin duplicarla. */
export function alInicio(lista: Noticia[], noticia: Noticia): Noticia[] {
  return [noticia, ...lista.filter((n) => n.id !== noticia.id)];
}
