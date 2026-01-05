# API Routes Documentation

## Authentication Endpoints

Base URL: `http://localhost:3000/api/auth`

### 1. Sign Up (Register)

**Endpoint:** `POST /api/auth/signup`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "message": "User created successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

**Error Responses:**
- `400` - Email and password are required
- `400` - Password must be at least 6 characters
- `400` - Email already exists
- `500` - Server error

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

---

### 2. Login

**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2024-01-04 14:30:00"
  }
}
```

**Error Responses:**
- `400` - Email and password are required
- `401` - Invalid credentials
- `500` - Server error

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

---

## Survey Endpoints

Base URL: `http://localhost:3000/api/surveys`

**Note:** All survey endpoints require authentication. Include the JWT token in the Authorization header.

### 1. Get All Surveys

**Endpoint:** `GET /api/surveys`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "surveys": [
    {
      "id": 1,
      "title": "Water Quality Assessment",
      "description": "Survey about water quality in your area",
      "questions": [
        {
          "id": "q1",
          "text": "How would you rate the water quality?",
          "type": "rating",
          "required": true
        }
      ],
      "created_at": "2024-01-04 14:30:00"
    }
  ]
}
```

**Error Responses:**
- `401` - Access token required
- `403` - Invalid or expired token
- `500` - Server error

**cURL Example:**
```bash
curl http://localhost:3000/api/surveys \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

### 2. Get Single Survey

**Endpoint:** `GET /api/surveys/:id`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**URL Parameters:**
- `id` - Survey ID (integer)

**Success Response (200):**
```json
{
  "success": true,
  "survey": {
    "id": 1,
    "title": "Water Quality Assessment",
    "description": "Survey about water quality in your area",
    "questions": [
      {
        "id": "q1",
        "text": "How would you rate the water quality?",
        "type": "rating",
        "options": ["1", "2", "3", "4", "5"],
        "required": true
      },
      {
        "id": "q2",
        "text": "Do you use tap water for drinking?",
        "type": "yes_no",
        "required": true
      }
    ],
    "created_at": "2024-01-04 14:30:00"
  }
}
```

**Error Responses:**
- `401` - Access token required
- `403` - Invalid or expired token
- `404` - Survey not found
- `500` - Server error

**cURL Example:**
```bash
curl http://localhost:3000/api/surveys/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Response Endpoints

Base URL: `http://localhost:3000/api/responses`

**Note:** All response endpoints require authentication. Include the JWT token in the Authorization header.

### 1. Submit Survey Response

**Endpoint:** `POST /api/responses`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Request Body:**
```json
{
  "survey_id": 1,
  "answers": [
    {
      "question_id": "q1",
      "value": "Very satisfied"
    },
    {
      "question_id": "q2",
      "value": 4
    }
  ]
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Response submitted successfully",
  "response": {
    "id": 1,
    "user_id": 1,
    "survey_id": 1,
    "answers": [
      {
        "question_id": "q1",
        "value": "Very satisfied"
      },
      {
        "question_id": "q2",
        "value": 4
      }
    ],
    "submitted_at": "2024-01-04T14:30:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Survey ID and answers are required
- `400` - Answers must be a non-empty array
- `401` - Access token required
- `403` - Invalid or expired token
- `404` - Survey not found
- `500` - Server error

**cURL Example:**
```bash
curl -X POST http://localhost:3000/api/responses \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "survey_id": 1,
    "answers": [
      {"question_id": "q1", "value": "Great"},
      {"question_id": "q2", "value": 5}
    ]
  }'
```

---

### 2. Get User's Responses

**Endpoint:** `GET /api/responses`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Description:** Returns all survey responses submitted by the authenticated user.

**Success Response (200):**
```json
{
  "success": true,
  "count": 2,
  "responses": [
    {
      "id": 1,
      "user_id": 1,
      "survey_id": 1,
      "answers": [
        {
          "question_id": "q1",
          "value": "Very satisfied"
        },
        {
          "question_id": "q2",
          "value": 4
        }
      ],
      "submitted_at": "2024-01-04 14:30:00"
    },
    {
      "id": 2,
      "user_id": 1,
      "survey_id": 2,
      "answers": [
        {
          "question_id": "q1",
          "value": "Yes"
        }
      ],
      "submitted_at": "2024-01-04 15:00:00"
    }
  ]
}
```

**Error Responses:**
- `401` - Access token required
- `403` - Invalid or expired token
- `500` - Server error

**cURL Example:**
```bash
curl http://localhost:3000/api/responses \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Using Protected Routes

After login/signup, use the returned token in the Authorization header:

```bash
curl http://localhost:3000/api/protected-route \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**JavaScript/Fetch Example:**
```javascript
const response = await fetch('http://localhost:3000/api/protected-route', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

---

## Testing with Postman/Thunder Client

1. **Sign Up:**
   - Method: POST
   - URL: `http://localhost:3000/api/auth/signup`
   - Body (JSON):
     ```json
     {
       "email": "test@example.com",
       "password": "test123"
     }
     ```

2. **Login:**
   - Method: POST
   - URL: `http://localhost:3000/api/auth/login`
   - Body (JSON):
     ```json
     {
       "email": "test@example.com",
       "password": "test123"
     }
     ```

3. **Save the token** from the response and use it in the Authorization header for protected routes.

---

## Validation Rules

- **Email:** Required, must be unique
- **Password:** Required, minimum 6 characters
- **Token:** Valid for 24 hours by default
