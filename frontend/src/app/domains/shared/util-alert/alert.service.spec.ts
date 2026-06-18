import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AlertService } from './alert.service';
import { describe, it, expect, beforeEach } from 'vitest';

describe('AlertService', () => {
  let service: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlertService);
  });

  it('deve iniciar com alerta nulo', () => {
    expect(service.alert()).toBeNull();
  });

  it('deve definir um alerta e depois limpá-lo', () => {
    service.show('Mensagem de Teste', 'success');
    expect(service.alert()).toEqual({ message: 'Mensagem de Teste', type: 'success' });
    
    service.clear();
    expect(service.alert()).toBeNull();
  });

  it('deve limpar o alerta automaticamente após 4 segundos', fakeAsync(() => {
    service.show('Auto close', 'error');
    expect(service.alert()).not.toBeNull();
    
    tick(4000);
    expect(service.alert()).toBeNull();
  }));
});
