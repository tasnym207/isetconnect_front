import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionetudiantComponent } from './gestionetudiant.component';

describe('GestionetudiantComponent', () => {
  let component: GestionetudiantComponent;
  let fixture: ComponentFixture<GestionetudiantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionetudiantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionetudiantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
