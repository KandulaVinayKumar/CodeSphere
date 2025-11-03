import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-question-header',
  templateUrl: './question-header.component.html',
  styleUrls: ['./question-header.component.css']
})
export class QuestionHeaderComponent {
  @Input() questionNumber!: number;
  @Input() maxMark: number = 1;
  @Input() negativeMark: number = 0;
  @Input() timeLeftFormatted!: string;
}