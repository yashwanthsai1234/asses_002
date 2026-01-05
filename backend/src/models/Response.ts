export interface Answer {
  question_id: string;
  value: string | string[] | number;
}

export interface Response {
  id: number;
  user_id: number;
  survey_id: number;
  answers: string; // JSON string
  submitted_at: string;
}

export interface ResponseWithAnswers extends Omit<Response, 'answers'> {
  answers: Answer[];
}

export interface CreateResponseInput {
  user_id: number;
  survey_id: number;
  answers: Answer[];
}
