import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfosetudiantComponent } from './infosetudiant.component';

describe('InfosetudiantComponent', () => {
  let component: InfosetudiantComponent;
  let fixture: ComponentFixture<InfosetudiantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfosetudiantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfosetudiantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
