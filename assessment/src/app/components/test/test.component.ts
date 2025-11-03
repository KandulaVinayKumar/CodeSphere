import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuestionService } from 'src/app/Services/question.service';
import { TestService } from 'src/app/Services/test.service';
import { ComplexityLevel, Question } from 'src/app/Models/question.model';

@Component({
  selector: 'app-test',
  templateUrl: './test.component.html',
  styleUrls: ['./test.component.css']
})
export class TestComponent implements OnInit {
  questions: Question[] = [];
  selectedOptions: { [questionId: number]: number } = {};
  skillId!: number;
  complexity!: number;
  userId!: number;
  timeLeft = 1800;
  timer: any;
  showWarning = false;
  currentQuestionIndex = 0;

  constructor(
    private questionService: QuestionService,
    private testService: TestService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.skillId = Number(this.route.snapshot.paramMap.get('skillId'));
    this.complexity = Number(this.route.snapshot.paramMap.get('complexity')) as ComplexityLevel;

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.userId = user.id;

    this.questionService.getQuestionsBySkillAndComplexity(this.skillId, this.complexity, 10).subscribe({
      next: (data) => {
        this.questions = data;
        this.startTimer();
      },
      error: () => {
        console.error('Failed to load questions');
      }
    });
  }

  startTimer() {
    this.timer = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        if (this.timeLeft === 300) {
          this.showWarning = true;
        }
      } else {
        clearInterval(this.timer);
        this.submitTest();
      }
    }, 1000);
  }

  formatTime(seconds: number): string {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
  }

  getProgress(): number {
    return ((1800 - this.timeLeft) / 1800) * 100;
  }

  selectOption(questionId: number, optionId: number) {
    this.selectedOptions[questionId] = optionId;
  }

  goToPrevious() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  goToNext() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  clearResponse() {
    const questionId = this.questions[this.currentQuestionIndex].id;
    delete this.selectedOptions[questionId];
  }

  submitTest() {
    const totalQuestions = this.questions.length;
    const attemptedQuestions = Object.keys(this.selectedOptions).length;

    if (attemptedQuestions < totalQuestions) {
      alert('Please attempt all questions before submitting the test.');
      return;
    }

    clearInterval(this.timer);

    const answers = Object.entries(this.selectedOptions).map(([questionId, selectedOptionId]) => ({
      questionId: Number(questionId),
      selectedOptionId: selectedOptionId
    }));

    const testData = {
      userId: this.userId,
      skillId: this.skillId,
      complexity: this.complexity,
      answers: answers
    };

    this.testService.submitTest(testData).subscribe({
      next: (result) => {
        this.router.navigate(['/result', result.id]);
      },
      error: () => {
        console.error('Test submission failed');
      }
    });
  }
}