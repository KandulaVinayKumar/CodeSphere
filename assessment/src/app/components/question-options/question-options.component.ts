import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Option } from 'src/app/Models/option.model';

@Component({
  selector: 'app-question-options',
  templateUrl: './question-options.component.html',
  styleUrls: ['./question-options.component.css']
})
export class QuestionOptionsComponent {
  @Input() options: Option[] = [];
  @Input() questionId!: number;
  @Input() selectedOptionId?: number;
  @Output() optionSelected = new EventEmitter<number>();

  onSelect(optionId: number) {
    this.optionSelected.emit(optionId);
  }
}