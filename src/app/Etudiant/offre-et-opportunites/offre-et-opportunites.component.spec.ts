import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffreEtOpportunitesComponent } from './offre-et-opportunites.component';

describe('OffreEtOpportunitesComponent', () => {
  let component: OffreEtOpportunitesComponent;
  let fixture: ComponentFixture<OffreEtOpportunitesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffreEtOpportunitesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffreEtOpportunitesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
