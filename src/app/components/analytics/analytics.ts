import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../modules/material-module';
import { Employee } from '../../interfaces/employee';
import { AnalyticsTable } from '../analytics-table/analytics-table';
import { DepartmentsService } from '../../services/departments';
import { Department } from '../../interfaces/department';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, MaterialModule, AnalyticsTable],
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.scss']
})
export class Analytics {
  private departmentsService: DepartmentsService = inject(DepartmentsService);
  departments$: Observable<Department[]> = this.departmentsService.getDepartments();
}