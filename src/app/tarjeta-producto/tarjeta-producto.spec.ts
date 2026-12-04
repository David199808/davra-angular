import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaProducto } from './tarjeta-producto';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';

describe('TarjetaProducto', () => {
  let component: TarjetaProducto;
  let fixture: ComponentFixture<TarjetaProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaProducto],
      providers: [provideRouter([]), MessageService],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaProducto);
    fixture.componentRef.setInput('producto', {
      id: 1,
      nombre: 'Camisa de prueba',
      precio: 50000,
      imagen: 'prueba.jpg',
      tallas: ['S', 'M'],
      categoria: 'hombre',
      descripcion: 'tela de algodon',
    });
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('muestra el nombre del producto', () => {
    const html = fixture.nativeElement as HTMLElement;

    expect(html.querySelector('h2')?.textContent).toContain('Camisa de prueba');
  });
});
