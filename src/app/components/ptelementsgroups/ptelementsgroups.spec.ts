import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ptelementsfamily } from './ptelementsgroups';

describe('Ptelementsfamily', () => {
  let component: Ptelementsfamily;
  let fixture: ComponentFixture<Ptelementsfamily>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ptelementsfamily],
    }).compileComponents();

    fixture = TestBed.createComponent(Ptelementsfamily);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
