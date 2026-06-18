import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentsComponent } from './students';
import { ReactiveFormsModule } from '@angular/forms';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('StudentsComponent', () => {
  let component: StudentsComponent;
  let fixture: ComponentFixture<StudentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentsComponent, ReactiveFormsModule, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve listar alunos iniciais', () => {
    const cards = fixture.nativeElement.querySelectorAll('.user-card');
    expect(cards.length).toBeGreaterThan(0);
  });

  it('deve filtrar alunos por nome', () => {
    component.searchText.set('Lucas');
    fixture.detectChanges();
    
    const filtered = component.filteredUsers();
    expect(filtered.every(u => u.name.includes('Lucas'))).toBe(true);
  });

  it('deve abrir o modal ao clicar em Novo Aluno', () => {
    component.openModal();
    expect(component.isModalOpen()).toBe(true);
    expect(component.isEditing()).toBe(false);
  });

  it('deve carregar dados no modal ao clicar em Editar', () => {
    const student = component.users()[0];
    component.openModal(student);
    
    expect(component.isModalOpen()).toBe(true);
    expect(component.isEditing()).toBe(true);
    expect(component.regForm.get('name')?.value).toBe(student.name);
  });
});
