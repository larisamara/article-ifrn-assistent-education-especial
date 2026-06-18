import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamComponent } from './team';
import { ReactiveFormsModule } from '@angular/forms';
import { describe, it, expect, beforeEach } from 'vitest';

describe('TeamComponent', () => {
  let component: TeamComponent;
  let fixture: ComponentFixture<TeamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamComponent, ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(TeamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve calcular estatísticas da equipe corretamente', () => {
    const stats = component.teamStats();
    expect(stats.total).toBe(2);
    expect(stats.professores).toBe(1);
    expect(stats.gestores).toBe(1);
  });

  it('deve filtrar apenas professores', () => {
    component.setEquipeFilter('professor');
    fixture.detectChanges();
    
    const filtered = component.filteredUsers();
    expect(filtered.every(u => u.type === 'professor')).toBe(true);
  });

  it('deve alternar o tipo de cadastro no modal', () => {
    component.openModal();
    component.regForm.patchValue({ type: 'gestor' });
    expect(component.regForm.get('type')?.value).toBe('gestor');
  });
});
