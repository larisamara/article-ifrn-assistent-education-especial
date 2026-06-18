import { Injectable, signal, computed } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  // O Service atua como o "Model" que gerencia os dados e a lógica de negócio
  private studentsSignal = signal<Student[]>([
    { 
      id: 1, 
      name: 'Lucas Oliveira', 
      age: 8,
      grade: '4º Ano A',
      status: 'Atenção',
      needs: ['TEA', 'Hipersensibilidade'],
      emotionalState: 'Ansioso',
      frequency: 75,
      lastUpdate: '2026-04-01',
      avatarColor: '#6366f1'
    },
    { 
      id: 2, 
      name: 'Mariana Santos', 
      age: 9,
      grade: '4º Ano A',
      status: 'Estável',
      needs: ['TDAH'],
      emotionalState: 'Animada',
      frequency: 92,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 3, 
      name: 'João Pedro Lima', 
      age: 9,
      grade: '4º Ano A',
      status: 'Estável',
      needs: ['TEA', 'Comunicação não-verbal'],
      emotionalState: 'Calmo',
      frequency: 80,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 4, 
      name: 'Pedro Costa', 
      age: 10,
      grade: '4º Ano A',
      status: 'Evoluindo',
      needs: ['Altas Habilidades', 'Superdotação'],
      emotionalState: 'Entediado',
      frequency: 88,
      lastUpdate: '2026-04-02',
      avatarColor: '#6366f1'
    },
    { 
      id: 5, 
      name: 'Ana Paula Silva', 
      age: 7,
      grade: '4º Ano A',
      status: 'Evoluindo',
      needs: ['Dislexia'],
      emotionalState: 'Confiante',
      frequency: 95,
      lastUpdate: '2026-04-01',
      avatarColor: '#6366f1'
    }
  ]);

  // Read-only access to the data
  students = computed(() => this.studentsSignal());

  // Business Logic
  getStudentById(id: number): Student | undefined {
    return this.studentsSignal().find(s => s.id === id);
  }

  addStudent(student: Partial<Student>): void {
    const newStudent: Student = {
      ...student,
      id: Date.now(),
      lastUpdate: new Date().toISOString().split('T')[0],
      avatarColor: student.avatarColor || '#6366f1'
    } as Student;

    this.studentsSignal.update(list => [...list, newStudent]);
  }

  updateStudent(student: Partial<Student>): void {
    this.studentsSignal.update(list => 
      list.map(s => s.id === student.id ? { ...s, ...student } : s)
    );
  }

  deleteStudent(id: number): void {
    this.studentsSignal.update(list => list.filter(s => s.id !== id));
  }
}
