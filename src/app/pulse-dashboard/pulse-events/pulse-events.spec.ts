import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PulseEvents } from './pulse-events';

describe('PulseEvents', () => {
  let component: PulseEvents;
  let fixture: ComponentFixture<PulseEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PulseEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PulseEvents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
