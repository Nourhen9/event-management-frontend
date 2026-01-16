import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventParticipants } from './event-participants';

describe('EventParticipants', () => {
  let component: EventParticipants;
  let fixture: ComponentFixture<EventParticipants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EventParticipants]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventParticipants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
