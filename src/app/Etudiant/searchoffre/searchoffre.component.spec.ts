import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchoffreComponent } from './searchoffre.component';

describe('SearchoffreComponent', () => {
  let component: SearchoffreComponent;
  let fixture: ComponentFixture<SearchoffreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchoffreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchoffreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
