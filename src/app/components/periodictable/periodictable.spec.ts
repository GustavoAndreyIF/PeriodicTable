import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Periodictable } from './periodictable';

describe('Periodictable', () => {
  let component: Periodictable;
  let fixture: ComponentFixture<Periodictable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Periodictable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Periodictable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
