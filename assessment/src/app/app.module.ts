import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http'; 
// ✅ Import this

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { SkillSelectionComponent } from './components/skill-selection/skill-selection.component';
import { TestComponent } from './components/test/test.component';
import { ResultComponent } from './components/result/result.component';
import { AddSkillComponent } from './components/add-skill/add-skill.component';
import { AddQuestionComponent } from './components/add-question/add-question.component';
import { AdminHomeComponent } from './components/admin-home/admin-home.component';
import { AppRoutingModule } from './app-routing.module';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { QuestionHeaderComponent } from './components/question-header/question-header.component';
import { QuestionOptionsComponent } from './components/question-options/question-options.component';
import { HomeComponent } from './components/home/home.component';
import { AdminResultsComponent } from './components/admin-results/admin-results.component';


// import other components...

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    SkillSelectionComponent,
    TestComponent,
    ResultComponent,
    AddSkillComponent,
    AddQuestionComponent,
    AdminHomeComponent,
    NavbarComponent,
    QuestionHeaderComponent,
    QuestionOptionsComponent,
    HomeComponent,
    AdminResultsComponent
   
    // other components...
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule, // ✅ Include this
    RouterModule
 // ✅ Add this here
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
