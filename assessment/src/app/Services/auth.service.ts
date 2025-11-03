import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../Models/user.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5004/api/auth';

  constructor(private http: HttpClient) {}

  register(user: Partial<User>): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/register`, user);
  }

  login(credentials: { username: string; password: string }): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/login`, credentials);
  }
}
