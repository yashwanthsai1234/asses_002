import { apiRequest } from './api';
import type {
  SubmitResponseRequest,
  SubmitResponseResponse,
  GetUserResponsesResponse
} from '../types';

/**
 * Submit a survey response
 */
export const submitResponse = async (
  data: SubmitResponseRequest
): Promise<SubmitResponseResponse> => {
  return apiRequest<SubmitResponseResponse>('/responses', {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

/**
 * Get all responses for the authenticated user
 */
export const getUserResponses = async (): Promise<GetUserResponsesResponse> => {
  return apiRequest<GetUserResponsesResponse>('/responses', {
    method: 'GET',
  });
};
