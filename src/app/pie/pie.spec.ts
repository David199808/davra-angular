import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pie } from './pie';
import { provideRouter } from '@angular/router';

describe('Pie', () => {
  let component: Pie;
  let fixture: ComponentFixture<Pie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pie],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Pie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
