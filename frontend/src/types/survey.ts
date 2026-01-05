export type QuestionType = 'text' | 'multiple_choice' | 'rating' | 'yes_no';

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  description?: string;
  page?: number;
  options?: string[];
  required?: boolean;
}

export interface Survey {
  id: number;
  title: string;
  description: string;
  questions: Question[];
  created_at: string;
}

export interface CreateSurveyRequest {
  title: string;
  description: string;
  questions: Question[];
}

export interface GetAllSurveysResponse {
  success: boolean;
  count: number;
  surveys: Survey[];
}

export interface GetSurveyResponse {
  success: boolean;
  survey: Survey;
}
