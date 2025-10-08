import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTFilter } from './ptfilter';

describe('PTFilter', () => {
  let component: PTFilter;
  let fixture: ComponentFixture<PTFilter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PTFilter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PTFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
