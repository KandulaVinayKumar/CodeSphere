import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  role: 'Student' | 'Admin' = 'Student';
  email = '';
  error = '';
  success = '';

  constructor(private authService: AuthService, private router: Router) {}

  register() {
    const user = {
      username: this.username,
      password: this.password,
      role: this.role,
      email: this.email
    };

    this.authService.register(user).subscribe({
      next: (response) => {
        this.success = response.message;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Registration failed', err);
        this.error = err.error?.message || 'Username already exists';
      }
    });
  }
}
