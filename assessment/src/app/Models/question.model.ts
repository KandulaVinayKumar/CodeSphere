
import { Option } from './option.model';

// export type ComplexityLevel = 0 | 1 | 2; // 0: Basic, 1: Intermediate, 2: Advanced

export enum ComplexityLevel {
  Basic = 0,
  Intermediate = 1,
  Advanced = 2
}

export interface Question {
  id: number;
  skillId: number;
  questionText: string;
  explanation: string;
  complexity: ComplexityLevel; // New field
  options: Option[];
}

