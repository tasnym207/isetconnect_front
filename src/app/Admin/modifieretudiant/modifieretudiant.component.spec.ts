import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifieretudiantComponent } from './modifieretudiant.component';

describe('ModifieretudiantComponent', () => {
  let component: ModifieretudiantComponent;
  let fixture: ComponentFixture<ModifieretudiantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifieretudiantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifieretudiantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
