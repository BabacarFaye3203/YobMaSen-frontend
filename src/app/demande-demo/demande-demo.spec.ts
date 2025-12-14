import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandeDemo } from './demande-demo';

describe('DemandeDemo', () => {
  let component: DemandeDemo;
  let fixture: ComponentFixture<DemandeDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandeDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandeDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
