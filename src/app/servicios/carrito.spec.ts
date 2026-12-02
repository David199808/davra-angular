import { TestBed } from '@angular/core/testing';
import { Carrito } from './carrito';

describe('Carrito', () => {
  let service: Carrito;

  beforeEach(() => {
    localStorage.clear(); // casillero limpio antes de cada prueba
    TestBed.configureTestingModule({});
    service = TestBed.inject(Carrito);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('agrega una prenda nueva con cantidad 1', () => {
    service.agregar({ id: 1, talla: 'M' });

    expect(service.items().length).toBe(1);
    expect(service.items()[0].cantidad).toBe(1);
  });

  it('no repite la misma prenda, suma la cantidad', () => {
    service.agregar({ id: 1, talla: 'M' });
    service.agregar({ id: 1, talla: 'M' });

    expect(service.items().length).toBe(1);
    expect(service.items()[0].cantidad).toBe(2);
  });

  it('mismo id diferente talla en 2 lineas', () => {
    service.agregar({ id: 1, talla: 'M' });
    service.agregar({ id: 1, talla: 'L' });

    expect(service.items().length).toBe(2);
    expect(service.items()[0].cantidad).toBe(1);
  });

  it('restar baja la cantidad en 1', () => {
    service.agregar({ id: 1, talla: 'L' });
    service.agregar({ id: 1, talla: 'L' });

    service.restar(1, 'L');

    expect(service.items().length).toBe(1);
    expect(service.items()[0].cantidad).toBe(1);
  });

  it('restar solo esa prenda deja carrito vacio', () => {
    service.agregar({ id: 1, talla: 'L' });

    service.restar(1, 'L');

    expect(service.items().length).toBe(0);
  });

  it('quitar una talla diferente misma prenda y que quede una sola linea', () => {
    service.agregar({ id: 1, talla: 'L' });
    service.agregar({ id: 1, talla: 'M' });

    service.quitar(1, 'M');

    expect(service.items().length).toBe(1);
    expect(service.items()[0].talla).toBe('L');
  });

  it('cantidad total por prendas', () => {
    service.agregar({ id: 1, talla: 'M' });
    service.agregar({ id: 1, talla: 'M' });
    service.agregar({ id: 1, talla: 'L' });

    expect(service.items().length).toBe(2);
    expect(service.cantidad()).toBe(3);
  });

  it('guarda el carrito en localStorage', () => {
    service.agregar({ id: 1, talla: 'M' });
    TestBed.tick(); // "Angular, ejecuta los efectos pendientes"

    const guardado = localStorage.getItem('davra-carrito');
    expect(guardado).toContain('"talla":"M"');
  });
});
