import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoirStageComponent } from './voir-stage.component';

describe('VoirStageComponent', () => {
  let component: VoirStageComponent;
  let fixture: ComponentFixture<VoirStageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoirStageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoirStageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
