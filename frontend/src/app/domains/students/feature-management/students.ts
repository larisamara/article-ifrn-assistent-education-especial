import { Component, signal, inject, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormArray } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertComponent } from '@domains/shared/ui-alert/alert';
import { AlertService } from '@domains/shared/util-alert/alert.service';
import { StudentService } from '../services/student.service';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, AlertComponent],
  templateUrl: './students.html',
  styleUrls: ['./students.scss']
})
export class StudentsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private alertService = inject(AlertService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private studentService = inject(StudentService);

  // Estados da UI (Controller state)
  searchText = signal('');
  currentFilter = signal('Todos');
  isModalOpen = signal(false);
  isEditing = signal(false);
  loading = signal(false);

  // Accessing the Model data
  users = this.studentService.students;

  // Colunas do Kanban (UI Config)
  columns = [
    { id: 'Atenção', label: 'Necessita Atenção', color: 'red' },
    { id: 'Estável', label: 'Estável', color: 'purple' },
    { id: 'Evoluindo', label: 'Evoluindo', color: 'green' }
  ];

  // Opções de NEE (UI Config)
  neeOptions = ['TEA', 'TDAH', 'Dislexia', 'Altas Habilidades', 'Deficiência Visual', 'Deficiência Auditiva', 'Hipersensibilidade'];

  // Formulário Reativo (Controller-managed view state)
  regForm: FormGroup = this.createForm();

  createForm() {
    return this.fb.group({
      id: [null],
      name: ['', [Validators.required, Validators.minLength(3)]],
      birthDate: ['', Validators.required],
      grade: ['', Validators.required],
      age: [null, Validators.required],
      address: [''],
      status: ['Estável', Validators.required],
      needs: [[]], 
      emotionalState: ['Calmo'],
      frequency: [100],
      guardians: this.fb.array([this.createGuardian()])
    });
  }

  createGuardian() {
    return this.fb.group({
      name: ['', Validators.required],
      relationship: ['Mãe', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.email]],
      whatsapp: ['']
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['edit']) {
        const student = this.studentService.getStudentById(+params['edit']);
        if (student) {
          setTimeout(() => this.openModal(student), 100);
        }
      }
    });
  }

  get guardians() {
    return this.regForm.get('guardians') as FormArray;
  }

  addGuardian() {
    this.guardians.push(this.createGuardian());
  }

  removeGuardian(index: number) {
    if (this.guardians.length > 1) {
      this.guardians.removeAt(index);
    }
  }

  toggleNeed(need: string) {
    const currentNeeds = this.regForm.get('needs')?.value as string[];
    if (currentNeeds.includes(need)) {
      this.regForm.get('needs')?.setValue(currentNeeds.filter(n => n !== need));
    } else {
      this.regForm.get('needs')?.setValue([...currentNeeds, need]);
    }
  }

  isNeedSelected(need: string): boolean {
    return (this.regForm.get('needs')?.value as string[]).includes(need);
  }

  // Filtragem reativa (Controller logic for View optimization)
  filteredUsers = computed(() => {
    const search = this.searchText().toLowerCase();
    const filter = this.currentFilter();
    
    return this.users().filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(search) || 
                          u.needs.some((t: string) => t.toLowerCase().includes(search));
      const matchesFilter = filter === 'Todos' || u.status === filter;
      return matchesSearch && matchesFilter;
    });
  });

  // Agrupamento por status para o layout Kanban
  studentsByStatus(status: string) {
    return this.filteredUsers().filter(u => u.status === status);
  }

  setFilter(filter: string) {
    this.currentFilter.set(filter);
  }

  // Estatísticas (Delegated to Model or computed from it)
  totalStudents = computed(() => this.users().length);
  neeStudents = computed(() => this.users().filter(u => u.needs.length > 0).length);

  viewStudent(student: Student) {
    this.router.navigate(['/turmas', student.id]);
  }

  // Controle do Modal
  openModal(user: any = null) {
    this.isEditing.set(!!user);
    this.regForm.reset({ 
      status: 'Estável', 
      emotionalState: 'Calmo', 
      frequency: 100,
      needs: [],
      guardians: []
    });
    
    while (this.guardians.length) {
      this.guardians.removeAt(0);
    }

    if (user) {
      if (user.guardians) {
        user.guardians.forEach(() => this.addGuardian());
      } else {
        this.addGuardian();
      }
      this.regForm.patchValue(user);
    } else {
      this.addGuardian();
    }
    
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  onSubmit() {
    if (this.regForm.invalid) {
      this.alertService.show('Verifique os campos obrigatórios.', 'warning');
      return;
    }

    this.loading.set(true);

    // Simulando delay de API (Model interaction)
    setTimeout(() => {
      const data = this.regForm.value;
      
      if (this.isEditing()) {
        this.studentService.updateStudent(data);
        this.alertService.show('Dados do aluno atualizados!', 'success');
      } else {
        this.studentService.addStudent(data);
        this.alertService.show('Aluno matriculado com sucesso!', 'success');
      }

      this.loading.set(false);
      this.closeModal();
    }, 800);
  }

  updateSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchText.set(value);
  }
}
