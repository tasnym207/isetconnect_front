import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EspaceStageComponent } from './espace-stage.component';

describe('EspaceStageComponent', () => {
  let component: EspaceStageComponent;
  let fixture: ComponentFixture<EspaceStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EspaceStageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EspaceStageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
