import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterOrganisateur } from './register-organisateur';

describe('RegisterOrganisateur', () => {
  let component: RegisterOrganisateur;
  let fixture: ComponentFixture<RegisterOrganisateur>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterOrganisateur]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterOrganisateur);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
