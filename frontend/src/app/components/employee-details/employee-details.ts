import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';
@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-details.html',
  styleUrls: ['./employee-details.css']
})
export class EmployeeDetailsComponent implements OnInit {
  employee: Employee | null = null;
  employeeId: number = 0;
  isLoading: boolean = false;
  errorMessage: string = '';
  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployee();
  }
  loadEmployee(): void {
    this.isLoading = true;
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement de l\'employé', error);
        this.errorMessage = 'Impossible de charger les données de l\'employé';
        this.isLoading = false;
      }
    });
  }
  goBack(): void {
    this.router.navigate(['/employees']);
  }
  editEmployee(): void {
    this.router.navigate(['/employees/edit', this.employeeId]);
  }
  deleteEmployee(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
      this.employeeService.deleteEmployee(this.employeeId).subscribe({
        next: () => {
          console.log('Employé supprimé avec succès');
          this.router.navigate(['/employees']);
        },
        error: (error) => {
          console.error('Erreur lors de la suppression', error);
          alert('Impossible de supprimer cet employé');
        }
      });
    }
  }
}
