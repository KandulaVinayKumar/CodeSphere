import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent {
  constructor(private router: Router) {}

  goToAddSkill() {
    this.router.navigate(['/admin/add-skill']);
  }

  goToAddQuestion() {
    this.router.navigate(['/admin/add-question']);
  }
  
logout() {
    localStorage.removeItem('user'); // Optional: clear user session
    this.router.navigate(['/']);
  }
  goToResults() {
  this.router.navigate(['/admin/results']);
}
}

