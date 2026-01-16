import { TestBed } from '@angular/core/testing';
import { CanActivateFn, Router } from '@angular/router';
import { OrganisateurGuard } from './../guards/organisateur-guard';
import { AuthService } from '../services/auth.service';


describe('organisateurGuard', () => {
  const executeGuard: CanActivateFn = (route, state) => 
      TestBed.runInInjectionContext(() => {
        const authService = TestBed.inject(AuthService);
        const router = TestBed.inject(Router);
        return new OrganisateurGuard(authService, router).canActivate(route, state);
      });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService, Router]
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
