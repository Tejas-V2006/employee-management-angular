import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../employee';

@Component({
  selector: 'app-edit-employee',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {
  id!: number; // <-- Fixes Error 1
  employee: Employee = { name: '', dept: '', age: 18, salary: 0 };
  isLoading = true;
  isSaving = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.id) {
      this.router.navigate(['/not-found']);
      return;
    }

    this.employeeService.getEmployeeById(this.id).subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Employee not found or unable to load details.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  updateEmployee(): void {
    this.isSaving = true;
    this.errorMessage = '';

    // Pass both this.id and this.employee <-- Fixes Error 2
    this.employeeService.updateEmployee(this.id, this.employee).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/view-employees']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Unable to update employee.';
        this.isSaving = false;
        console.error(err);
      }
    });
  }
}