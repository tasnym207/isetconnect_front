import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntreprisedashboardComponent } from './entreprisedashboard.component';

describe('EntreprisedashboardComponent', () => {
  let component: EntreprisedashboardComponent;
  let fixture: ComponentFixture<EntreprisedashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntreprisedashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EntreprisedashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
