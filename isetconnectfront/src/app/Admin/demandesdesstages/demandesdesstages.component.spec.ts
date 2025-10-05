import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemandesdesstagesComponent } from './demandesdesstages.component';

describe('DemandesdesstagesComponent', () => {
  let component: DemandesdesstagesComponent;
  let fixture: ComponentFixture<DemandesdesstagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemandesdesstagesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemandesdesstagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
