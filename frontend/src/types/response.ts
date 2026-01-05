export interface Answer {
  question_id: string;
  value: string | string[] | number;
}

export interface SurveyResponse {
  id: number;
  user_id: number;
  survey_id: number;
  answers: Answer[];
  submitted_at: string;
}

export interface SubmitResponseRequest {
  survey_id: number;
  answers: Answer[];
}

export interface SubmitResponseResponse {
  success: boolean;
  message: string;
  response: SurveyResponse;
}

export interface GetUserResponsesResponse {
  success: boolean;
  count: number;
  responses: SurveyResponse[];
}
