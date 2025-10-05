import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentUtilComponent } from './document-util.component';

describe('DocumentUtilComponent', () => {
  let component: DocumentUtilComponent;
  let fixture: ComponentFixture<DocumentUtilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentUtilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentUtilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
