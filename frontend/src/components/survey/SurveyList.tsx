import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllSurveys } from '../../services';
import type { Survey } from '../../types';

export const SurveyList = () => {
  const navigate = useNavigate();
  const [surveys, setSurveys] = useState<Survey[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSurveys();
  }, []);

  const fetchSurveys = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getAllSurveys();
      setSurveys(response.surveys);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch surveys');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading surveys...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="survey-list">
      <h2>Available Surveys</h2>
      {surveys.length === 0 ? (
        <p>No surveys available</p>
      ) : (
        <div className="surveys">
          {surveys.map((survey) => (
            <div key={survey.id} className="survey-item">
              <h3>{survey.title}</h3>
              <p>{survey.description}</p>
              <p className="question-count">
                {survey.questions.length} question{survey.questions.length !== 1 ? 's' : ''}
              </p>
              <button onClick={() => navigate(`/survey/${survey.id}`, { state: { survey } })}>
                Take Survey
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
