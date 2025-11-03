import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { SkillSelectionComponent } from './components/skill-selection/skill-selection.component';
import { TestComponent } from './components/test/test.component';
import { ResultComponent } from './components/result/result.component';
import { AddSkillComponent } from './components/add-skill/add-skill.component';
import { AddQuestionComponent } from './components/add-question/add-question.component';

import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard'; // Make sure this file exists
import { AdminHomeComponent } from './components/admin-home/admin-home.component';
import { HomeComponent } from './components/home/home.component';
import { AdminResultsComponent } from './components/admin-results/admin-results.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'select-skill', component: SkillSelectionComponent, canActivate: [AuthGuard] },
  { path: 'test/:skillId/:complexity', component: TestComponent, canActivate: [AuthGuard] },
  { path: 'result/:id', component: ResultComponent, canActivate: [AuthGuard] },
  { path: 'admin/admin-home', component: AdminHomeComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'Admin' } },
  { path: 'admin/add-skill', component: AddSkillComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'Admin' } },
    { path: 'admin/results', component: AdminResultsComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'Admin' } },
  { path: 'admin/add-question', component: AddQuestionComponent, canActivate: [AuthGuard, RoleGuard], data: { role: 'Admin' } }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
