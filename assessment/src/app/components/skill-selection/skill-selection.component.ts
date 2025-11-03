
import { Component, OnInit } from '@angular/core';
import { SkillService } from 'src/app/Services/skill.service';
import { Skill } from 'src/app/Models/skill.model';
import { Router } from '@angular/router';
import { ComplexityLevel } from 'src/app/Models/question.model';

@Component({
  selector: 'app-skill-selection',
  templateUrl: './skill-selection.component.html',
  styleUrls: ['./skill-selection.component.css']
})
export class SkillSelectionComponent implements OnInit {
  skills: Skill[] = [];
  selectedSkillId: number | null = null;
  complexityLevels = [
    { label: 'Basic', value: 0 },
    { label: 'Intermediate', value: 1 },
    { label: 'Advanced', value: 2 }
  ];
  selectedComplexity: number = 0;

  constructor(private skillService: SkillService, private router: Router) {}

  ngOnInit(): void {
    this.skillService.getSkills().subscribe({
      next: (data) => {
        this.skills = Array.isArray(data) ? data : [];
      },
      error: () => {
        console.error('Failed to load skills');
      }
    });
  }

  startTest() {
    if (this.selectedSkillId !== null && this.selectedComplexity !== null) {
      this.router.navigate(['/test', this.selectedSkillId, this.selectedComplexity]);
    } else {
      window.alert('Please select both skill and complexity level before starting the test.');
    }
  }

  logout() {
    localStorage.removeItem('user'); // Optional: clear user session
    this.router.navigate(['']);
  }
}