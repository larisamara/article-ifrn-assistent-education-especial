import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-attention',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-attention.html',
  styleUrls: ['./student-attention.scss']
})
export class StudentAttentionComponent {
  students = [
    { 
      name: 'Lucas Oliveira', 
      condition: 'TEA, Hipersensibilidade', 
      tagLabel: 'Ansioso', 
      tagType: 'critical',
      avatarColor: '#f87171'
    }
  ];
}
