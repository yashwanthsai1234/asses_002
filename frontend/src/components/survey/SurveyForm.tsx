import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { submitResponse, getUserResponses } from '../../services';
import type { Survey, Answer } from '../../types';

export const SurveyForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const survey = location.state?.survey as Survey;

  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [submittedResponse, setSubmittedResponse] = useState<any | null>(null);

  if (!survey) {
    return <div>No survey selected</div>;
  }

  const totalPages = Math.max(
    1,
    ...survey.questions.map((q) => (q.page ? q.page : 1))
  );

  const handleChange = (questionId: string, value: string | number) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Convert answers object to array format
      const answersArray: Answer[] = Object.entries(answers).map(([question_id, value]) => ({
        question_id,
        value,
      }));

      await submitResponse({
        survey_id: survey.id,
        answers: answersArray,
      });

      navigate('/responses');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit response');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchUserResponses = async () => {
      try {
        const res = await getUserResponses();
        const existing = res.responses.find((r) => r.survey_id === survey.id);
        if (existing) {
          setSubmittedResponse(existing);
        }
      } catch (err) {
        // ignore - user may be not authenticated
      }
    };

    fetchUserResponses();
  }, [survey]);

  const isPageValid = (page: number) => {
    const pageQuestions = survey.questions.filter((q) => (q.page ? q.page : 1) === page);
    for (const q of pageQuestions) {
      if (q.required) {
        const val = answers[q.id];
        if (val === undefined || val === null || val === '') return false;
      }
    }
    return true;
  };

  if (submittedResponse) {
    return (
      <div className="survey-submitted">
        <h2>{survey.title} — Your Response</h2>
        <p>You've already completed this survey. Below are your answers.</p>
        <ul>
          {submittedResponse.answers.map((a: Answer) => {
            const q = survey.questions.find((qq) => qq.id === a.question_id);
            return (
              <li key={a.question_id}>
                <strong>{q ? q.text : a.question_id}:</strong> {String(a.value)}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  return (
    <div className="survey-form">
      <h2>{survey.title}</h2>
      <p>{survey.description}</p>

      <form onSubmit={handleSubmit}>
        {(survey.questions.filter((q) => (q.page ? q.page : 1) === currentPage) || []).map((question) => (
          <div key={question.id} className="question">
            <label>
              {question.text}
              {question.required && <span className="required">*</span>}
            </label>
            {question.description && <p className="question-desc">{question.description}</p>}

            {question.type === 'text' && (
              <input
                type="text"
                value={answers[question.id] || ''}
                onChange={(e) => handleChange(question.id, e.target.value)}
                required={question.required}
              />
            )}

            {question.type === 'multiple_choice' && (
              <div className="options">
                {question.options?.map((option) => (
                  <label key={option} className="option">
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answers[question.id] === option}
                      onChange={(e) => handleChange(question.id, e.target.value)}
                      required={question.required}
                    />
                    {option}
                  </label>
                ))}
              </div>
            )}

            {question.type === 'rating' && (
              <input
                type="number"
                min="1"
                max="5"
                value={answers[question.id] || ''}
                onChange={(e) => handleChange(question.id, parseInt(e.target.value))}
                required={question.required}
              />
            )}

            {question.type === 'yes_no' && (
              <div>
                <label>
                  <input
                    type="radio"
                    name={question.id}
                    value="Yes"
                    checked={answers[question.id] === 'Yes'}
                    onChange={(e) => handleChange(question.id, e.target.value)}
                    required={question.required}
                  />
                  Yes
                </label>
                <label>
                  <input
                    type="radio"
                    name={question.id}
                    value="No"
                    checked={answers[question.id] === 'No'}
                    onChange={(e) => handleChange(question.id, e.target.value)}
                    required={question.required}
                  />
                  No
                </label>
              </div>
            )}
          </div>
        ))}

        {error && <p className="error">{error}</p>}

        <div className="pagination-controls">
          {currentPage > 1 && (
            <button type="button" onClick={() => setCurrentPage((p) => p - 1)}>
              Previous
            </button>
          )}

          {currentPage < totalPages && (
            <button
              type="button"
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled={!isPageValid(currentPage)}
            >
              Next
            </button>
          )}

          {currentPage === totalPages && (
            <button type="submit" disabled={loading || !isPageValid(currentPage)}>
              {loading ? 'Submitting...' : 'Submit Response'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
