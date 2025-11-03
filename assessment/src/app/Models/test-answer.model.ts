import { Question } from './question.model';
import { Option } from './option.model';

export interface TestAnswer {
  id: number;
  testResultId: number;
  questionId: number;
  selectedOptionId: number;
  isCorrect: boolean;
  question?: Question;
  selectedOption?: Option;
}
