import { Injectable, signal } from '@angular/core';

export type AlertType = 'success' | 'error' | 'warning';

export interface Alert {
  message: string;
  type: AlertType;
}

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  // Signal para armazenar o alerta atual (reativo e leve)
  alert = signal<Alert | null>(null);

  show(message: string, type: AlertType = 'success') {
    this.alert.set({ message, type });
    
    // O alerta desaparece automaticamente após 4 segundos
    setTimeout(() => {
      this.alert.set(null);
    }, 4000);
  }

  clear() {
    this.alert.set(null);
  }
}
