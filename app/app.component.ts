import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  quickEditId: number | null = null;

  constructor(private router: Router) {}

  goToEmployee(): void {
    if (this.quickEditId && this.quickEditId > 0) {
      this.router.navigate(['/edit-employee', this.quickEditId]);
      this.quickEditId = null;
    }
  }
}