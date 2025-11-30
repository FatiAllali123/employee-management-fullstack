import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-add.html',
  styleUrls: ['./employee-add.css']
})
export class EmployeeAddComponent {
  employee: Employee = {
    firstName: '',
    lastName: '',
    email: '',
    salary: 0
  };
  errorMessage: string = '';
  isLoading: boolean = false;
  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}
  onSubmit(): void {
    this.errorMessage = '';
    this.isLoading = true;
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (response) => {
        console.log('Employé créé avec succès', response);
        // Rediriger vers la liste
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Erreur lors de la création', error);
        this.isLoading = false;
        if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else {
          this.errorMessage = 'Une erreur est survenue lors de la création';
        }
      }
    });
  }
  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
