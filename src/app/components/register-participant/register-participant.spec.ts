import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterParticipant } from './register-participant';

describe('RegisterParticipant', () => {
  let component: RegisterParticipant;
  let fixture: ComponentFixture<RegisterParticipant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterParticipant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterParticipant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
