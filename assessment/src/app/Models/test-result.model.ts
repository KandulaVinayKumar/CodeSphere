import { TestAnswer } from './test-answer.model';
import { Skill } from './skill.model';
import { User } from './user.model';

export interface TestResult {
  id: number;
  userId: number;
  skillId: number;
  score: number;
  submittedAt: Date;
  user?: User;
  skill?: Skill;
  answers: TestAnswer[];
}
