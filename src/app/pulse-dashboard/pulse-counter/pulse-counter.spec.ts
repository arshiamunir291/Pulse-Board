import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PulseCounter } from './pulse-counter';

describe('PulseCounter', () => {
  let component: PulseCounter;
  let fixture: ComponentFixture<PulseCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PulseCounter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PulseCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
