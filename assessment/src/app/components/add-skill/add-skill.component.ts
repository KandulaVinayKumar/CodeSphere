import { Component } from '@angular/core';
import { SkillService } from 'src/app/Services/skill.service';
import { Router } from '@angular/router';
import { Skill } from 'src/app/Models/skill.model';

@Component({
  selector: 'app-add-skill',
  templateUrl: './add-skill.component.html',
  styleUrls: ['./add-skill.component.css']
})
export class AddSkillComponent {
  skillName = '';
  message = '';

  constructor(private skillService: SkillService, private router: Router) {}

  addSkill() {
    const skill: Skill = { id: 0, name: this.skillName.trim() };

    if (!skill.name) {
      this.message = 'Skill name cannot be empty.';
      return;
    }

    this.skillService.addSkill(skill).subscribe({
      next: (response) => {
        if (response.message === 'Skill already exists') {
          this.message = 'Skill already exists.';
        } else {
          this.message = 'Skill added successfully!';
          this.skillName = '';
          this.router.navigate(['/admin/admin-home']);
        }
      },
      error: (error) => {
        console.error('Error adding skill:', error);
        this.message = 'Failed to add skill.';
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/']);
  }

  goToAdminHome() {
    this.router.navigate(['/admin/admin-home']);
  }
}