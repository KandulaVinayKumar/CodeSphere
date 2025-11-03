import { Component, OnInit } from '@angular/core';
import { SkillService } from 'src/app/Services/skill.service';
import { QuestionService } from 'src/app/Services/question.service';
import { Skill } from 'src/app/Models/skill.model';
import { ComplexityLevel, Question } from 'src/app/Models/question.model';
import { Option } from 'src/app/Models/option.model';
import { Router } from '@angular/router';
import { AdminService } from 'src/app/Services/admin.service';

@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrls: ['./add-question.component.css']
})
export class AddQuestionComponent implements OnInit {
  skills: Skill[] = [];
  selectedSkillId: number = 0;
  questionText = '';
  explanation = '';
  complexity: ComplexityLevel =0;// ✅ Matches backend enum
  options: Option[] = [
    { id: 0, questionId: 0, optionText: '', isCorrect: false },
    { id: 0, questionId: 0, optionText: '', isCorrect: false },
    { id: 0, questionId: 0, optionText: '', isCorrect: false },
    { id: 0, questionId: 0, optionText: '', isCorrect: false }
  ];
  message = '';

  constructor(
    private skillService: SkillService,
    private questionService: QuestionService,
    private router: Router,
    private adminService: AdminService
  ) {}

  ngOnInit(): void {
    this.skillService.getSkills().subscribe({
      next: (data: Skill[] | any) => {
        //  Ensure it's an array
        if (Array.isArray(data)) {
          this.skills = data;
        } else if (data && Array.isArray(data.skills)) {
          this.skills = data.skills;
        } else {
          console.error('Unexpected response format:', data);
          this.skills = [];
        }
      },
      error: (err) => {
        console.error('Failed to load skills', err);
        this.skills = [];
      }
    });
  }

  addQuestion(): void {
    const question: Question = {
      id: 0,
      skillId: this.selectedSkillId,
      questionText: this.questionText,
      explanation: this.explanation,
      complexity: Number(this.complexity),
      options: this.options
    };
     console.log('Submitting Question:', question); // ✅ Add this line

    this.questionService.addQuestion(question).subscribe({
      next: () => {
        this.message = 'Question added successfully!';
        this.resetForm();
      },
      error: (err) => {
        console.error('Failed to add question', err);
        this.message = 'Failed to add question.';
      }
    });
  }

  resetForm(): void {
    this.questionText = '';
    this.explanation = '';
    this.complexity = 0;
    this.options = this.options.map(option => ({
      ...option,
      optionText: '',
      isCorrect: false
    }));
  }
  goToLogin() {
    this.router.navigate(['/']);
  }

  goToAdminHome() {
    this.router.navigate(['/admin/admin-home']);
  }
}
