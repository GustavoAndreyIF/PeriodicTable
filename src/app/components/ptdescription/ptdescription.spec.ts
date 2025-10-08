import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ptdescription } from './ptdescription';

describe('Ptdescription', () => {
  let component: Ptdescription;
  let fixture: ComponentFixture<Ptdescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ptdescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ptdescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
