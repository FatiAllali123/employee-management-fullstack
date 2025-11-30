import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { AuthService } from '../../services/auth.service';
import { Employee } from '../../models/employee.model';
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  currentUsername: string | null = '';
  showingMyEmployees: boolean = true; // ✅ Par défaut : mes employés
  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.currentUsername = this.authService.getUsername();
    // ✅ Charger MES employés par défaut
    this.loadMyEmployees();
  }
  // ✅ Charger MES employés
  loadMyEmployees(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.showingMyEmployees = true;
    this.employeeService.getMyEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement de vos employés', error);
        this.errorMessage = 'Impossible de charger vos employés';
        this.isLoading = false;
      }
    });
  }
  // Charger TOUS les employés (si nécessaire)
  loadAllEmployees(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.showingMyEmployees = false;
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des employés', error);
        this.errorMessage = 'Impossible de charger les employés';
        this.isLoading = false;
      }
    });
  }
  // ✅ MÉTHODES POUR LES STATISTIQUES
  getAverageSalary(): number {
    if (this.employees.length === 0) return 0;
    const total = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
    return total / this.employees.length;
  }
  getTotalSalary(): number {
    return this.employees.reduce((sum, emp) => sum + emp.salary, 0);
  }
  viewDetails(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/employees/details', id]);
    }
  }
  editEmployee(id: number | undefined): void {
    if (id) {
      this.router.navigate(['/employees/edit', id]);
    }
  }
  deleteEmployee(id: number | undefined): void {
    if (!id) return;
    if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          console.log('Employé supprimé avec succès');
          // Recharger la liste (mes employés ou tous)
          if (this.showingMyEmployees) {
            this.loadMyEmployees();
          } else {
            this.loadAllEmployees();
          }
        },
        error: (error) => {
          console.error('Erreur lors de la suppression', error);
          alert('Impossible de supprimer cet employé');
        }
      });
    }
  }
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
