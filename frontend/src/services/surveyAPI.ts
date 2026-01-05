import { apiRequest } from './api';
import type {
  Survey,
  GetAllSurveysResponse,
  GetSurveyResponse,
  CreateSurveyRequest
} from '../types';

/**
 * Get all surveys
 */
export const getAllSurveys = async (): Promise<GetAllSurveysResponse> => {
  return apiRequest<GetAllSurveysResponse>('/surveys', {
    method: 'GET',
  });
};

/**
 * Get a single survey by ID
 */
export const getSurveyById = async (id: number): Promise<GetSurveyResponse> => {
  return apiRequest<GetSurveyResponse>(`/surveys/${id}`, {
    method: 'GET',
  });
};

/**
 * Create a new survey
 */
export const createSurvey = async (data: CreateSurveyRequest): Promise<Survey> => {
  return apiRequest<Survey>('/surveys', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};
