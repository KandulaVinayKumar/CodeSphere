import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TestService } from 'src/app/Services/test.service';
import { TestResult } from 'src/app/Models/test-result.model';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent implements OnInit {
  result!: TestResult;
  resultId!: number;

  constructor(private route: ActivatedRoute, private testService: TestService, private router: Router) {}

  ngOnInit(): void {
    this.resultId = Number(this.route.snapshot.paramMap.get('id'));
    this.testService.getResult(this.resultId).subscribe({
      next: (data) => {
        this.result = data;
      },
      error: (err) => {
        console.error('Failed to load result', err);
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/']);
  }

  NewSkillTest() {
    this.router.navigate(['/select-skill']);
  }

  get totalQuestions(): number {
  return this.result.answers.length;
}

get correctCount(): number {
  return this.result.answers.filter(a => a.isCorrect).length;
}

get attemptedCount(): number {
  return this.result.answers.filter(a => a.selectedOption).length;
}

get unattemptedCount(): number {
  return this.result.answers.filter(a => !a.selectedOption).length;
}

get score(): number {
  return this.correctCount; // Score is number of correct answers
}

get percentage(): number {
  return this.totalQuestions ? Math.round((this.correctCount / this.totalQuestions) * 100) : 0;
}

get accuracy(): number {
  return this.attemptedCount ? Math.round((this.correctCount / this.attemptedCount) * 100) : 0;

}
}