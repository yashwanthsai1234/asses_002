# Database Schema

## Tables

### Users
Stores user account information.

| Column      | Type     | Constraints                | Description                    |
|-------------|----------|----------------------------|--------------------------------|
| id          | INTEGER  | PRIMARY KEY, AUTOINCREMENT | Unique user identifier         |
| email       | TEXT     | UNIQUE, NOT NULL           | User's email address           |
| password    | TEXT     | NOT NULL                   | Hashed password                |
| created_at  | DATETIME | DEFAULT CURRENT_TIMESTAMP  | Account creation timestamp     |

### Survey
Stores survey definitions.

| Column      | Type     | Constraints                | Description                    |
|-------------|----------|----------------------------|--------------------------------|
| id          | INTEGER  | PRIMARY KEY, AUTOINCREMENT | Unique survey identifier       |
| title       | TEXT     | NOT NULL                   | Survey title                   |
| description | TEXT     |                            | Survey description             |
| questions   | TEXT     | NOT NULL                   | JSON string of questions       |
| created_at  | DATETIME | DEFAULT CURRENT_TIMESTAMP  | Survey creation timestamp      |

#### Questions JSON Format
```json
[
  {
    "id": "q1",
    "text": "Question text here?",
    "type": "text|multiple_choice|rating|yes_no",
    "options": ["Option 1", "Option 2"],
    "required": true
  }
]
```

### Responses
Stores user survey responses.

| Column       | Type     | Constraints                | Description                    |
|--------------|----------|----------------------------|--------------------------------|
| id           | INTEGER  | PRIMARY KEY, AUTOINCREMENT | Unique response identifier     |
| user_id      | INTEGER  | NOT NULL, FOREIGN KEY      | Reference to users.id          |
| survey_id    | INTEGER  | NOT NULL, FOREIGN KEY      | Reference to survey.id         |
| answers      | TEXT     | NOT NULL                   | JSON string of answers         |
| submitted_at | DATETIME | DEFAULT CURRENT_TIMESTAMP  | Response submission timestamp  |

#### Answers JSON Format
```json
[
  {
    "question_id": "q1",
    "value": "Answer text or selected option"
  }
]
```

## Indexes

- `idx_responses_user_id` - On responses(user_id) for fast user lookup
- `idx_responses_survey_id` - On responses(survey_id) for fast survey lookup
- `idx_users_email` - On users(email) for fast email lookup

## Foreign Keys

- `responses.user_id` → `users.id` (CASCADE on delete)
- `responses.survey_id` → `survey.id` (CASCADE on delete)

## TypeScript Models

See `/src/models/` for TypeScript interfaces:
- `User.ts` - User and CreateUserInput
- `Survey.ts` - Survey, Question, SurveyWithQuestions, CreateSurveyInput
- `Response.ts` - Response, Answer, ResponseWithAnswers, CreateResponseInput
