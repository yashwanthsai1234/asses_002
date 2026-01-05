export interface Question {
  id: string;
  text: string;
  type: 'text' | 'multiple_choice' | 'rating' | 'yes_no';
  options?: string[];
  required?: boolean;
}

export interface Survey {
  id: number;
  title: string;
  description: string;
  questions: string; // JSON string
  created_at: string;
}

export interface SurveyWithQuestions extends Omit<Survey, 'questions'> {
  questions: Question[];
}

export interface CreateSurveyInput {
  title: string;
  description: string;
  questions: Question[];
}
