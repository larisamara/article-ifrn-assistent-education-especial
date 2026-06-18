import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertService } from '@domains/shared/util-alert/alert.service';
import { AlertComponent } from '@domains/shared/ui-alert/alert';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertComponent],
  templateUrl: './auth.html',
  styleUrls: ['./auth.scss']
})
export class AuthComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private alertService = inject(AlertService);

  mode = signal<'login' | 'register' | 'recovery'>('login');
  loading = signal(false);

  authForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  setMode(m: 'login' | 'register' | 'recovery') {
    this.mode.set(m);
    this.authForm.reset();
  }

  onSubmit() {
    if (this.authForm.invalid && this.mode() !== 'recovery') {
      this.alertService.show('Preencha os dados corretamente.', 'warning');
      return;
    }

    this.loading.set(true);

    // Simulação de autenticação
    setTimeout(() => {
      this.loading.set(false);
      
      if (this.mode() === 'recovery') {
        this.alertService.show('Link de recuperação enviado para o seu e-mail!', 'success');
        this.setMode('login');
      } else {
        this.alertService.show('Bem-vindo ao EduConnect!', 'success');
        this.router.navigate(['/dashboard']);
      }
    }, 1500);
  }

  loginGoogle() {
    this.loading.set(true);
    setTimeout(() => {
      this.loading.set(false);
      this.alertService.show('Autenticado com Google!', 'success');
      this.router.navigate(['/dashboard']);
    }, 1000);
  }
}
