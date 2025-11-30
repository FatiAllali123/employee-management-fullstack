import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-edit.html',
  styleUrls: ['./employee-edit.css']
})
export class EmployeeEditComponent implements OnInit {
  employee: Employee = {
    firstName: '',
    lastName: '',
    email: '',
    salary: 0
  };
  employeeId: number = 0;
  errorMessage: string = '';
  isLoading: boolean = false;
  isLoadingData: boolean = false;
  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    // Récupérer l'ID depuis l'URL
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployee();
  }
  loadEmployee(): void {
    this.isLoadingData = true;
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoadingData = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'employé', error);
        this.errorMessage = 'Impossible de charger les données de l\'employé';
        this.isLoadingData = false;
      }
    });
  }
  onSubmit(): void {
    this.errorMessage = '';
    this.isLoading = true;
    this.employeeService.updateEmployee(this.employeeId, this.employee).subscribe({
      next: (response) => {
        console.log('Employé modifié avec succès', response);
        // Rediriger vers la liste
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Erreur lors de la modification', error);
        this.isLoading = false;
        if (error.error && error.error.message) {
          this.errorMessage = error.error.message;
        } else {
          this.errorMessage = 'Une erreur est survenue lors de la modification';
        }
      }
    });
  }
  cancel(): void {
    this.router.navigate(['/employees']);
  }
}
