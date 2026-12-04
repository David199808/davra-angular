import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Detalle } from './detalle';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';

describe('Detalle', () => {
  let component: Detalle;
  let fixture: ComponentFixture<Detalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detalle],
      providers: [provideRouter([]), MessageService],
    }).compileComponents();

    fixture = TestBed.createComponent(Detalle);
    fixture.componentRef.setInput('id', '1'); // como si la URL fuera /producto/1
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
