import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../employee';

@Component({
  selector: 'app-view-employees',
  templateUrl: './view-employees.component.html',
  styleUrls: ['./view-employees.component.css']
})
export class ViewEmployeesComponent implements OnInit {
  allEmployees: Employee[] = [];
  employees: Employee[] = [];
  departments: string[] = [];

  selectedDept = 'ALL';
  searchQuery = '';
  searchId: number | null = null;
  sortField: 'id' | 'name' | 'salary' = 'id';
  sortAsc = true;

  message = '';
  errorMessage = '';

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  get averageSalary(): number {
    if (this.allEmployees.length === 0) return 0;
    const total = this.allEmployees.reduce((sum, e) => sum + (e.salary || 0), 0);
    return Math.round(total / this.allEmployees.length);
  }

  loadEmployees(): void {
    this.searchId = null;
    this.searchQuery = '';
    this.selectedDept = 'ALL';
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        this.allEmployees = data;
        this.departments = Array.from(new Set(data.map(e => e.dept).filter(Boolean)));
        this.applyFilters();
      },
      error: (error) => {
        this.errorMessage = 'Unable to connect to backend server.';
        console.error(error);
      }
    });
  }

  selectDept(dept: string): void {
    this.selectedDept = dept;
    this.applyFilters();
  }

  applyFilters(): void {
    let list = [...this.allEmployees];

    if (this.selectedDept !== 'ALL') {
      list = list.filter(e => e.dept.toLowerCase() === this.selectedDept.toLowerCase());
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.dept.toLowerCase().includes(q) ||
        String(e.id) === q
      );
    }

    list.sort((a, b) => {
      const valA = a[this.sortField] ?? 0;
      const valB = b[this.sortField] ?? 0;
      if (valA < valB) return this.sortAsc ? -1 : 1;
      if (valA > valB) return this.sortAsc ? 1 : -1;
      return 0;
    });

    this.employees = list;
  }

  sortBy(field: 'id' | 'name' | 'salary'): void {
    if (this.sortField === field) {
      this.sortAsc = !this.sortAsc;
    } else {
      this.sortField = field;
      this.sortAsc = true;
    }
    this.applyFilters();
  }

  findById(): void {
    if (!this.searchId) {
      this.loadEmployees();
      return;
    }
    this.errorMessage = '';
    this.message = '';
    this.employeeService.getEmployeeById(this.searchId).subscribe({
      next: (emp) => {
        this.employees = emp ? [emp] : [];
      },
      error: () => {
        this.employees = [];
        this.errorMessage = `No employee record found with ID #${this.searchId}.`;
      }
    });
  }

  deleteEmployee(id?: number): void {
    if (!id) return;
    if (!confirm(`Delete Employee #${id}? This action cannot be undone.`)) return;

    this.message = '';
    this.errorMessage = '';
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        this.allEmployees = this.allEmployees.filter(emp => emp.id !== id);
        this.departments = Array.from(new Set(this.allEmployees.map(e => e.dept).filter(Boolean)));
        this.applyFilters();
        this.message = `Employee #${id} has been removed from the directory.`;
      },
      error: (err) => {
        this.errorMessage = 'Failed to delete employee.';
        console.error(err);
      }
    });
  }
}