import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mujer } from './mujer';
import { provideRouter } from '@angular/router';
import { MessageService } from 'primeng/api';

describe('Mujer', () => {
  let component: Mujer;
  let fixture: ComponentFixture<Mujer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mujer],
      providers: [provideRouter([]), MessageService],
    }).compileComponents();

    fixture = TestBed.createComponent(Mujer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
