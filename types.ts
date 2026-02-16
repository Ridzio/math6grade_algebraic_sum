
import { ReactNode } from 'react';

export type ExerciseType = 'input' | 'choice' | 'multi-step';

export interface ExerciseData {
  id: string;
  question: ReactNode;
  description?: string;
  correctAnswer: string | string[];
  type: ExerciseType;
  options?: string[];
  placeholder?: string;
  hint?: string;
}

export interface StepData {
  label: string;
  correctAnswer: string;
  placeholder?: string;
}
