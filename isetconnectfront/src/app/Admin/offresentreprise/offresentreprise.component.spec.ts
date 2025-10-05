import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OffresentrepriseComponent } from './offresentreprise.component';

describe('OffresentrepriseComponent', () => {
  let component: OffresentrepriseComponent;
  let fixture: ComponentFixture<OffresentrepriseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffresentrepriseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OffresentrepriseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
