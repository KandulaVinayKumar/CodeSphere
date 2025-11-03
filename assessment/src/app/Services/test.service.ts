import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TestResult } from '../Models/test-result.model';

@Injectable({
  providedIn: 'root'
})
export class TestService {
  private baseUrl = 'http://localhost:5004/api/test';

  constructor(private http: HttpClient) {}

  submitTest(answers: any): Observable<TestResult> {
    return this.http.post<TestResult>(`${this.baseUrl}/submit`, answers);
  }

  getResult(resultId: number): Observable<TestResult> {
    return this.http.get<TestResult>(`${this.baseUrl}/result/${resultId}`);
  }
}
