import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertService } from '@domains/shared/util-alert/alert.service';

@Component({
  selector: 'app-alert-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrls: ['./alert.scss']
})
export class AlertComponent {
  private alertService = inject(AlertService);
  alert = this.alertService.alert;
  clear() { this.alertService.clear(); }
}
