import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PulseDashboard } from './pulse-dashboard';

describe('PulseDashboard', () => {
  let component: PulseDashboard;
  let fixture: ComponentFixture<PulseDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PulseDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PulseDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
