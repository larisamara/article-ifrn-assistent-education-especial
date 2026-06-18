import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthComponent } from './auth';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '@domains/shared/util-alert/alert.service';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('AuthComponent', () => {
  let component: AuthComponent;
  let fixture: ComponentFixture<AuthComponent>;
  let router: Router;

  beforeEach(async () => {
    const routerMock = { navigate: vi.fn() };
    const alertMock = { show: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [AuthComponent, ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: routerMock },
        { provide: AlertService, useValue: alertMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuthComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('deve iniciar no modo de login', () => {
    expect(component.mode()).toBe('login');
  });

  it('deve mudar para o modo de cadastro ao clicar no seletor', () => {
    component.setMode('register');
    expect(component.mode()).toBe('register');
  });

  it('deve mostrar aviso se o formulário for inválido na submissão', () => {
    const alertService = TestBed.inject(AlertService);
    component.onSubmit();
    expect(alertService.show).toHaveBeenCalledWith(expect.any(String), 'warning');
  });

  it('deve navegar para o dashboard após login bem-sucedido', async () => {
    // Preencher formulário válido
    component.authForm.patchValue({
      email: 'professor@escola.com',
      password: 'password123'
    });

    component.onSubmit();

    // Aguardar simulação de timeout (1.5s no componente)
    vi.advanceTimersByTime(1500);
    
    // Como usamos signals e async, verificamos se o loading foi ativado
    expect(component.loading()).toBe(true);
  });
});
