import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ComplexityLevel, Question } from '../Models/question.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private baseUrl = 'http://localhost:5004/api/questions';

  constructor(private http: HttpClient) {}

getQuestionsBySkill(skillId: number): Observable<Question[]> {
  return this.http.get<Question[]>(`${this.baseUrl}/skill/${skillId}`);
}

  addQuestion(question: Question): Observable<any> {
    return this.http.post(`${this.baseUrl}`, question);
  }

  getQuestionsBySkillAndComplexity(skillId: number, complexity: number, count: number = 15): Observable<Question[]> {
  return this.http.get<Question[]>(
    `${this.baseUrl}/skill/${skillId}/complexity/${complexity}?count=${count}`
  );
}

}
