import { Router, Response } from 'express';
import { dbRun, dbGet, dbAll } from '../database/db';
import { authenticateToken, AuthRequest } from '../middleware/authMiddleware';
import { Response as SurveyResponse, ResponseWithAnswers } from '../models/Response';

const router = Router();

/**
 * POST /api/responses
 * Submit a new survey response (requires authentication)
 */
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;
    const { survey_id, answers } = req.body;

    // Validation
    if (!survey_id || !answers) {
      res.status(400).json({ error: 'Survey ID and answers are required' });
      return;
    }

    if (!Array.isArray(answers) || answers.length === 0) {
      res.status(400).json({ error: 'Answers must be a non-empty array' });
      return;
    }

    // Check if survey exists
    const survey = await dbGet('SELECT id FROM survey WHERE id = ?', [survey_id]);
    if (!survey) {
      res.status(404).json({ error: 'Survey not found' });
      return;
    }

    // Convert answers to JSON string
    const answersJson = JSON.stringify(answers);

    // Insert response into database
    const result = await dbRun(
      'INSERT INTO responses (user_id, survey_id, answers) VALUES (?, ?, ?)',
      [userId, survey_id, answersJson]
    );

    res.status(201).json({
      success: true,
      message: 'Response submitted successfully',
      response: {
        id: result.lastID,
        user_id: userId,
        survey_id: survey_id,
        answers: answers,
        submitted_at: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Submit response error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/responses
 * Get all responses for the authenticated user (requires authentication)
 */
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;

    const responses = await dbAll<SurveyResponse>(
      'SELECT * FROM responses WHERE user_id = ? ORDER BY submitted_at DESC',
      [userId]
    );

    // Parse answers JSON for each response
    const responsesWithAnswers: ResponseWithAnswers[] = responses.map(response => ({
      id: response.id,
      user_id: response.user_id,
      survey_id: response.survey_id,
      answers: JSON.parse(response.answers),
      submitted_at: response.submitted_at
    }));

    res.json({
      success: true,
      count: responsesWithAnswers.length,
      responses: responsesWithAnswers
    });
  } catch (error) {
    console.error('Get responses error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
