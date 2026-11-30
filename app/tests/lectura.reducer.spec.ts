import { leerAhora } from '../src/app/store/lectura.actions';
import { estadoInicial, lecturaReducer } from '../src/app/store/lectura.reducer';
import { selectLeerAhora } from '../src/app/store/lectura.selectors';

const noticia = (id: number) => ({
  id,
  titulo: `Noticia ${id}`,
  resumen: 'Resumen',
  categoria: 'Prueba',
});

describe('Reducer de lectura (Redux)', () => {
  it('devuelve el estado inicial ante una acción desconocida', () => {
    const estado = lecturaReducer(undefined, { type: 'accion-desconocida' });

    expect(estado).toEqual({ items: [] });
  });

  it('agrega una noticia con la acción leerAhora', () => {
    const estado = lecturaReducer(estadoInicial, leerAhora({ noticia: noticia(1) }));

    expect(estado.items).toEqual([noticia(1)]);
  });

  it('coloca la lectura más reciente al inicio', () => {
    const primero = lecturaReducer(estadoInicial, leerAhora({ noticia: noticia(1) }));
    const segundo = lecturaReducer(primero, leerAhora({ noticia: noticia(2) }));

    expect(segundo.items.map((n) => n.id)).toEqual([2, 1]);
  });

  it('no duplica una noticia repetida', () => {
    const previo = { items: [noticia(2), noticia(1)] };
    const estado = lecturaReducer(previo, leerAhora({ noticia: noticia(1) }));

    expect(estado.items.map((n) => n.id)).toEqual([1, 2]);
  });

  it('no modifica el estado anterior', () => {
    const previo = Object.freeze({ items: Object.freeze([noticia(1)]) as any });
    const estado = lecturaReducer(previo, leerAhora({ noticia: noticia(2) }));

    expect(estado).not.toBe(previo);
    expect(previo.items.length).toBe(1);
  });

  it('el selector entrega la lista de lectura', () => {
    const lectura = { items: [noticia(3)] };

    expect(selectLeerAhora({ lectura })).toEqual([noticia(3)]);
  });
});
