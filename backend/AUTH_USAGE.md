# Authentication Usage Guide

This document explains how to use the authentication utilities in your application.

## Setup

Make sure you have set `JWT_SECRET` in your `.env` file:

```env
JWT_SECRET=your-secret-key-here-change-in-production
```

## Authentication Utilities

### 1. Hash Password

Use when creating a new user account:

```typescript
import { hashPassword } from './utils/auth';

const plainPassword = 'userPassword123';
const hashedPassword = await hashPassword(plainPassword);
// Store hashedPassword in database
```

### 2. Verify Password

Use when logging in a user:

```typescript
import { verifyPassword } from './utils/auth';

const plainPassword = 'userPassword123';
const hashedPassword = user.password; // From database

const isValid = await verifyPassword(plainPassword, hashedPassword);
if (isValid) {
  // Login successful
} else {
  // Invalid password
}
```

### 3. Generate Token

Use after successful login:

```typescript
import { generateToken } from './utils/auth';

const payload = {
  userId: user.id,
  email: user.email
};

const token = generateToken(payload); // Default: 24h expiration
// OR with custom expiration
const token = generateToken(payload, '7d'); // 7 days
```

### 4. Verify Token

Use to validate a token:

```typescript
import { verifyToken } from './utils/auth';

try {
  const decoded = verifyToken(token);
  console.log(decoded.userId, decoded.email);
} catch (error) {
  // Token is invalid or expired
  console.error(error.message);
}
```

### 5. Extract Token from Header

Use to get token from Authorization header:

```typescript
import { extractTokenFromHeader } from './utils/auth';

const authHeader = req.headers.authorization; // "Bearer eyJhbGc..."
const token = extractTokenFromHeader(authHeader);
```

## Middleware Usage

### Protect Routes

Use `authenticateToken` middleware to protect routes that require authentication:

```typescript
import { authenticateToken, AuthRequest } from './middleware/authMiddleware';

// Protected route
app.get('/api/profile', authenticateToken, (req: AuthRequest, res) => {
  // req.user is available here
  const userId = req.user?.userId;
  res.json({ message: `User ${userId} profile` });
});
```

### Optional Authentication

Use `optionalAuth` for routes where authentication is optional:

```typescript
import { optionalAuth, AuthRequest } from './middleware/authMiddleware';

app.get('/api/surveys', optionalAuth, (req: AuthRequest, res) => {
  if (req.user) {
    // User is authenticated
    console.log('Authenticated user:', req.user.userId);
  } else {
    // User is not authenticated
    console.log('Anonymous user');
  }
  res.json({ surveys: [] });
});
```

## Complete Login Example

```typescript
import { dbGet } from './database/db';
import { verifyPassword, generateToken } from './utils/auth';

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Get user from database
    const user = await dbGet('SELECT * FROM users WHERE email = ?', [email]);

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValid = await verifyPassword(password, user.password);

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken({
      userId: user.id,
      email: user.email
    });

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});
```

## Complete Registration Example

```typescript
import { dbRun } from './database/db';
import { hashPassword, generateToken } from './utils/auth';

app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Insert user into database
    const result = await dbRun(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );

    // Generate token
    const token = generateToken({
      userId: result.lastID,
      email: email
    });

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: result.lastID,
        email: email
      }
    });
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT') {
      return res.status(400).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});
```

## Token Expiration Times

Common expiration formats:
- `'1h'` - 1 hour
- `'24h'` - 24 hours (default)
- `'7d'` - 7 days
- `'30d'` - 30 days
- `'60'` - 60 seconds
- `'2m'` - 2 minutes

## Security Best Practices

1. Always use HTTPS in production
2. Use a strong, random JWT_SECRET (at least 32 characters)
3. Don't store sensitive data in JWT payload (it's base64 encoded, not encrypted)
4. Set appropriate token expiration times
5. Never log or expose JWT tokens
6. Hash passwords before storing (already done by hashPassword)
7. Use bcrypt salt rounds of at least 10 (default in our implementation)
