import { useState, useEffect } from 'react';
import { getUserResponses } from '../../services';
import type { SurveyResponse } from '../../types';

export const ResponseList = () => {
  const [responses, setResponses] = useState<SurveyResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchResponses();
  }, []);

  const fetchResponses = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getUserResponses();
      setResponses(response.responses);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch responses');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading your responses...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="response-list">
      <h2>My Responses</h2>
      {responses.length === 0 ? (
        <p>You haven't submitted any responses yet</p>
      ) : (
        <div className="responses">
          {responses.map((response) => (
            <div key={response.id} className="response-item">
              <h3>Survey #{response.survey_id}</h3>
              <p className="submitted-date">
                Submitted: {new Date(response.submitted_at).toLocaleString()}
              </p>
              <div className="answers">
                {response.answers.map((answer, index) => (
                  <div key={index} className="answer">
                    <strong>Question {answer.question_id}:</strong>{' '}
                    {Array.isArray(answer.value) ? answer.value.join(', ') : answer.value}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
