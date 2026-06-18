import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AuthComponent } from './auth';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '@domains/shared/util-alert/alert.service';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { provideRouter } from '@angular/router';

describe('AuthComponent (Integração)', () => {
  let component: AuthComponent;
  let fixture: ComponentFixture<AuthComponent>;
  let alertService: AlertService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthComponent, ReactiveFormsModule],
      providers: [
        provideRouter([{ path: 'dashboard', component: class {} }]),
        AlertService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuthComponent);
    component = fixture.componentInstance;
    alertService = TestBed.inject(AlertService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('deve disparar alerta de sucesso e navegar ao dashboard no login', fakeAsync(() => {
    const navigateSpy = vi.spyOn(router, 'navigate');
    
    component.authForm.patchValue({ email: 'test@test.com', password: 'password123' });
    component.onSubmit();

    // Simula o delay de 1.5s do componente
    tick(1500);

    expect(alertService.alert()?.message).toContain('Bem-vindo');
    expect(navigateSpy).toHaveBeenCalledWith(['/dashboard']);
  }));
});
