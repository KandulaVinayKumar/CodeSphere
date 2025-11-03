import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/Services/auth.service';
import { User } from 'src/app/Models/user.model';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    const credentials = { username: this.username, password: this.password };

    this.authService.login(credentials).subscribe({
      next: (user: User) => {
        localStorage.setItem('user', JSON.stringify(user));

        if (user.role === 'Admin') {
          this.router.navigate(['/admin/admin-home']);
        } else {
          this.router.navigate(['/select-skill']);
        }
      },
      error: () => {
        this.error = 'Invalid credentials';
      }
    });
  }
}
