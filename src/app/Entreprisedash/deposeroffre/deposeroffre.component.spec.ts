import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeposeroffreComponent } from './deposeroffre.component';

describe('DeposeroffreComponent', () => {
  let component: DeposeroffreComponent;
  let fixture: ComponentFixture<DeposeroffreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeposeroffreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeposeroffreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
