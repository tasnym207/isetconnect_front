import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcceuiletudiantComponent } from './acceuiletudiant.component';

describe('AcceuiletudiantComponent', () => {
  let component: AcceuiletudiantComponent;
  let fixture: ComponentFixture<AcceuiletudiantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcceuiletudiantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcceuiletudiantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
