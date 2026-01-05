import { Router, Response } from 'express';
import { dbGet, dbAll } from '../database/db';
import { Survey, SurveyWithQuestions } from '../models/Survey';
import { authenticateToken, AuthRequest } from '../middleware/authMiddleware';

const router = Router();

/**
 * GET /api/surveys
 * Get all surveys (requires authentication)
 */
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const surveys = await dbAll<Survey>('SELECT * FROM survey ORDER BY created_at DESC');

    // Parse questions JSON for each survey
    const surveysWithQuestions: SurveyWithQuestions[] = surveys.map(survey => ({
      id: survey.id,
      title: survey.title,
      description: survey.description,
      questions: JSON.parse(survey.questions),
      created_at: survey.created_at
    }));

    res.json({
      success: true,
      count: surveysWithQuestions.length,
      surveys: surveysWithQuestions
    });
  } catch (error) {
    console.error('Get all surveys error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /api/surveys/:id
 * Get a single survey by ID (requires authentication)
 */
router.get('/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const survey = await dbGet<Survey>('SELECT * FROM survey WHERE id = ?', [id]);

    if (!survey) {
      res.status(404).json({ error: 'Survey not found' });
      return;
    }

    // Parse questions JSON
    const surveyWithQuestions: SurveyWithQuestions = {
      id: survey.id,
      title: survey.title,
      description: survey.description,
      questions: JSON.parse(survey.questions),
      created_at: survey.created_at
    };

    res.json({
      success: true,
      survey: surveyWithQuestions
    });
  } catch (error) {
    console.error('Get survey error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
