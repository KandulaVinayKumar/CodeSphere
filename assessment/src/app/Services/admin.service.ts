import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question } from '../Models/question.model';
import { Skill } from '../Models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = 'http://localhost:5004/api/admin';

  constructor(private http: HttpClient) {}

  // Skills
  
  getSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(`${this.baseUrl}/skills`);
  }

  addSkill(skill: Skill): Observable<any> {
    return this.http.post(`${this.baseUrl}/skills`, skill);
  }

  // Questions
  getQuestions(): Observable<Question[]> {
    return this.http.get<Question[]>(`${this.baseUrl}/questions`);
  }

  addQuestion(question: Question): Observable<any> {
    return this.http.post(`${this.baseUrl}/questions`, question);
  }

  updateQuestion(question: Question): Observable<any> {
    return this.http.put(`${this.baseUrl}/questions/${question.id}`, question);
  }

  deleteQuestion(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/questions/${id}`);
  }
}
