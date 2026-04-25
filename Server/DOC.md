# Learning Management System (LMS) API

A Node.js/Express.js REST API project with MongoDB as the database, using Mongoose as the ODM. This is a complete learning management system that supports course creation, lesson management, student enrollment, commenting, and course ratings.

## Table of Contents

- [Overview](#overview)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database Models](#database-models)
- [API Endpoints](#api-endpoints)
- [Authentication & Authorization](#authentication--authorization)
- [Error Handling](#error-handling)
- [Validation](#validation)
- [Middleware](#middleware)
- [Development Conventions](#development-conventions)
- [Frontend Integration](#frontend-integration)

---

## Overview

This API powers a Learning Management System where:

- **Teachers** can create courses and manage lessons
- **Students** can enroll in courses, view lessons, comment, and rate courses
- **Admins** have full control over all resources

---

## Technologies

| Category       | Technology                |
| -------------- | ------------------------- |
| Runtime        | Node.js                   |
| Web Framework  | Express.js                |
| Database       | MongoDB with Mongoose ODM |
| Validation     | express-validator         |
| Authentication | JSON Web Tokens (JWT)     |
| Security       | bcryptjs                  |
| Configuration  | dotenv                    |
| Development    | nodemon, morgan           |

---

## Project Structure

```
Project/
├── app.js                     # Entry point - starts server and connects to DB
├── source.js                  # Express app configuration and middleware setup
├── package.json               # Dependencies and scripts
├── .env                       # Environment variables
│
├── DB/
│   ├── dbConnection.js       # MongoDB connection handler
│   └── models/
│       ├── user.model.js      # User schema (student, teacher, admin)
│       ├── course.model.js    # Course schema
│       ├── lesson.model.js    # Lesson schema
│       ├── comment.model.js    # Comment schema
│       ├── enrollment.model.js # Enrollment schema
│       └── rate.model.js      # Rating schema
│
├── middleware/
│   ├── globalHandler.js       # Centralized error handling
│   └── notFound.js            # 404 handler
│
├── error/
│   ├── asyncHandler.js        # Wrapper for async route handlers
│   └── HTTPError.js           # Custom HTTP error class
│
├── modules/
│   ├── Auth/
│   │   ├── controller.js      # Login & Register
│   │   ├── router.js
│   │   ├── middlewares/
│   │   │   ├── authenticate.js # JWT verification
│   │   │   └── authorizeTo.js   # Role-based access
│   │   └── validation/
│   │       ├── loginValid.js
│   │       ├── registerValid.js
│   │       └── result.js
│   │
│   ├── admin/
│   │   ├── controller.js      # Admin creation
│   │   └── router.js
│   │
│   ├── course/
│   │   ├── controller.js
│   │   ├── router.js
│   │   └── validation/
│   │       ├── courseValid.js
│   │       └── result.js
│   │
│   ├── lesson/
│   │   ├── controller.js
│   │   ├── router.js
│   │   └── validation/
│   │       ├── lessonValid.js
│   │       └── result.js
│   │
│   ├── comment/
│   │   ├── controller.js
│   │   ├── router.js
│   │   └── validation/
│   │       ├── commentValid.js
│   │       └── result.js
│   │
│   ├── enrollment/
│   │   ├── controller.js
│   │   ├── router.js
│   │   └── validation/
│   │       ├── enrollmentValid.js
│   │       └── result.js
│   │
│   └── rate/
│       ├── controller.js
│       ├── router.js
│       └── validation/
│           ├── rateValid.js
│           └── result.js
│
├── design/
│   └── entities.drawio        # Entity relationship diagram
│
├── scripts/
│   └── adminSeed.js           # Admin seeding script
│
└── test.js                    # Testing file
```

---

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URL=mongodb://localhost:27017/lms
ACCESS_TOKEN_SECRET=your_super_secret_key_here
```

### Running the Application

**Development Mode:**

```bash
npm run dev
```

**Production Mode:**

```bash
npm start
```

---

## Database Models

### User Model

| Field      | Type   | Required | Description                         |
| ---------- | ------ | -------- | ----------------------------------- |
| userName   | String | Yes      | Display name (min 3 chars)          |
| email      | String | Yes      | Unique email address                |
| password   | String | Yes      | Hashed password (min 6 chars)       |
| role       | String | Yes      | Enum: `student`, `teacher`, `admin` |
| timestamps | Date   | Auto     | Created/Updated timestamps          |

### Course Model

| Field             | Type     | Required | Description                       |
| ----------------- | -------- | -------- | --------------------------------- |
| courseName        | String   | Yes      | Course title (min 3 chars)        |
| courseDescription | String   | Yes      | Course details (min 10 chars)     |
| createdBy         | ObjectId | Yes      | Reference to User (teacher/admin) |
| timestamps        | Date     | Auto     | Created/Updated timestamps        |

### Lesson Model

| Field         | Type     | Required | Description                |
| ------------- | -------- | -------- | -------------------------- |
| lessonName    | String   | Yes      | Lesson title (min 3 chars) |
| lessonContent | String   | Yes      | Lesson body (min 10 chars) |
| order         | Number   | No       | Display order              |
| courseId      | ObjectId | Yes      | Reference to Course        |
| timestamps    | Date     | Auto     | Created/Updated timestamps |

### Comment Model

| Field          | Type     | Required | Description                 |
| -------------- | -------- | -------- | --------------------------- |
| commentContent | String   | Yes      | Comment text (min 10 chars) |
| createdBy      | ObjectId | Yes      | Reference to User           |
| lessonId       | ObjectId | Yes      | Reference to Lesson         |
| timestamps     | Date     | Auto     | Created/Updated timestamps  |

### Enrollment Model

| Field      | Type     | Required | Description                 |
| ---------- | -------- | -------- | --------------------------- |
| userId     | ObjectId | Yes      | Reference to User (student) |
| courseId   | ObjectId | Yes      | Reference to Course         |
| timestamps | Date     | Auto     | Created/Updated timestamps  |

### Rate Model

| Field      | Type     | Required | Description                |
| ---------- | -------- | -------- | -------------------------- |
| userId     | ObjectId | Yes      | Reference to User          |
| courseId   | ObjectId | Yes      | Reference to Course        |
| rate       | Number   | Yes      | Rating value (0-5)         |
| timestamps | Date     | Auto     | Created/Updated timestamps |

---

## API Endpoints

### Base URL

```
http://localhost:3000/api
```

### Authentication (`/api/auth`)

| Method | Endpoint       | Description       | Access |
| ------ | -------------- | ----------------- | ------ |
| POST   | `/auth/login`  | User login        | Public |
| POST   | `/auth/regist` | User registration | Public |

#### Login

```json
POST /api/auth/login
Body: { "email": "user@example.com", "password": "password123" }
Response: { "message": "login success!", "token": "Bearer <jwt_token>" }
```

#### Register

```json
POST /api/auth/regist
Body: { "userName": "John", "email": "john@example.com", "password": "password123", "role": "student" }
Response: { "message": "register success!", "user": { ... } }
```

---

### Admin (`/api/admin`)

| Method | Endpoint        | Description       | Access     |
| ------ | --------------- | ----------------- | ---------- |
| POST   | `/admin/create` | Create admin user | Admin only |

---

### Courses (`/api/course`)

| Method | Endpoint      | Description       | Access        |
| ------ | ------------- | ----------------- | ------------- |
| GET    | `/course`     | Get all courses   | Public        |
| GET    | `/course/:id` | Get course by ID  | Public        |
| POST   | `/course`     | Create new course | Teacher/Admin |
| PATCH  | `/course/:id` | Update course     | Creator/Admin |
| DELETE | `/course/:id` | Delete course     | Creator/Admin |

#### Create Course

```json
POST /api/course
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "courseName": "Introduction to Node.js",
  "courseDescription": "Learn Node.js from scratch..."
}
```

---

### Lessons (`/api/lesson`)

| Method | Endpoint                   | Description                  | Access               |
| ------ | -------------------------- | ---------------------------- | -------------------- |
| GET    | `/lesson/course/:courseId` | Get all lessons for a course | Public               |
| GET    | `/lesson/:id`              | Get lesson by ID             | Public               |
| POST   | `/lesson`                  | Create new lesson            | Course Creator/Admin |
| PATCH  | `/lesson/:id`              | Update lesson                | Course Creator/Admin |
| DELETE | `/lesson/:id`              | Delete lesson                | Course Creator/Admin |

#### Create Lesson

```json
POST /api/lesson
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "lessonName": "Getting Started",
  "lessonContent": "In this lesson we will...",
  "order": 1,
  "courseId": "60d5ecb74b..."
}
```

---

### Comments (`/api/comment`)

| Method | Endpoint                    | Description                   | Access        |
| ------ | --------------------------- | ----------------------------- | ------------- |
| GET    | `/comment/lesson/:lessonId` | Get all comments for a lesson | Public        |
| POST   | `/comment`                  | Add comment to a lesson       | Authenticated |
| PATCH  | `/comment/:id`              | Update comment                | Comment Owner |
| DELETE | `/comment/:id`              | Delete comment                | Owner/Admin   |

#### Create Comment

```json
POST /api/comment
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "commentContent": "This is a great lesson!",
  "lessonId": "60d5ecb74b..."
}
```

---

### Enrollment (`/api/enrollment`)

| Method | Endpoint                       | Description              | Access               |
| ------ | ------------------------------ | ------------------------ | -------------------- |
| POST   | `/enrollment`                  | Enroll in a course       | Authenticated        |
| GET    | `/enrollment/my`               | Get my enrolled courses  | Authenticated        |
| GET    | `/enrollment/course/:courseId` | Get students in a course | Course Creator/Admin |
| DELETE | `/enrollment/:courseId`        | Unenroll from course     | Authenticated        |

#### Enroll in Course

```json
POST /api/enrollment
Headers: { "Authorization": "Bearer <token>" }
Body: { "courseId": "60d5ecb74b..." }
```

---

### Ratings (`/api/rate`)

| Method | Endpoint                 | Description                  | Access         |
| ------ | ------------------------ | ---------------------------- | -------------- |
| GET    | `/rate/course/:courseId` | Get all ratings for a course | Public         |
| POST   | `/rate`                  | Rate a course                | Enrolled Users |
| PATCH  | `/rate/:id`              | Update your rating           | Rating Owner   |
| DELETE | `/rate/:id`              | Delete rating                | Owner/Admin    |

#### Rate a Course

```json
POST /api/rate
Headers: { "Authorization": "Bearer <token>" }
Body: {
  "courseId": "60d5ecb74b...",
  "rate": 4.5
}
```

#### Get Course Ratings Response

```json
{
  "rates": [ ... ],
  "stats": {
    "avgRate": 4.2,
    "count": 15
  }
}
```

---

## Authentication & Authorization

### JWT Token Structure

```json
{
  "userId": "60d5ecb74b...",
  "role": "student"
}
```

### Token Usage

Include the token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

### Roles & Permissions

| Role    | Capabilities                                                        |
| ------- | ------------------------------------------------------------------- |
| student | Enroll in courses, comment, rate courses, manage own comments/rates |
| teacher | Create courses, manage own courses/lessons, view enrolled students  |
| admin   | Full access to all resources, create admin users                    |

### Authorization Middleware

`authorizeTo(...roles)` - Restricts access to specific roles:

```javascript
router.post(
  "/course",
  authenticate,
  authorizeTo("teacher", "admin"),
  controller.addCourse,
);
```

---

## Error Handling

### Error Response Format

```json
{
  "status": 404,
  "message": "Course not found",
  "errors": [ ... ] // validation errors if applicable
}
```

### HTTP Status Codes

| Code | Meaning                              |
| ---- | ------------------------------------ |
| 200  | Success                              |
| 201  | Created                              |
| 400  | Bad Request / Validation Error       |
| 401  | Unauthorized (missing/invalid token) |
| 403  | Forbidden (insufficient permissions) |
| 404  | Not Found                            |
| 500  | Internal Server Error                |

### Error Classes

**HTTPError** - Custom error with status code:

```javascript
throw new HttpError("Resource not found", 404);
```

**asyncHandler** - Wraps async functions to catch errors:

```javascript
export const getCourse = asyncHandler(async (req, res, next) => {
  const course = await Course.findById(req.params.id);
  if (!course) throw new HttpError("Course not found", 404);
  res.status(200).json({ course });
});
```

---

## Validation

Validation is handled using `express-validator`. Each module has its own validation schemas.

### Validation Flow

1. Define validation rules in `*Valid.js` files
2. Apply to routes
3. Use `result` middleware to check for errors

### Example Validation

```javascript
export const addCourseValid = [
  body("courseName")
    .trim()
    .notEmpty()
    .withMessage("Course name is required")
    .isLength({ min: 3 })
    .withMessage("Course name must be at least 3 characters long"),
  body("courseDescription")
    .trim()
    .notEmpty()
    .withMessage("Course description is required")
    .isLength({ min: 10 })
    .withMessage("Description must be at least 10 characters long"),
];
```

---

## Middleware

### Global Middleware (`source.js`)

```javascript
app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Enable CORS
app.use(morgan("dev")); // HTTP logging
```

### Custom Middleware

| Middleware              | Purpose                                      |
| ----------------------- | -------------------------------------------- |
| `authenticate`          | Verifies JWT token, attaches user to request |
| `authorizeTo(...roles)` | Checks if user has required role             |
| `globalHandler`         | Formats and sends error responses            |
| `notFound`              | Handles 404 for undefined routes             |

---

## Development Conventions

### Code Style

- ES Modules (`import`/`export`)
- 2-space indentation
- Async/await with asyncHandler wrapper
- Thin controllers, logic in models/services

### File Naming

- Models: `PascalCase.model.js`
- Controllers: `camelCase.controller.js`
- Validators: `camelCaseValid.js`
- Result middleware: `result.js`

### Module Structure

Each module follows this pattern:

```
module/
├── controller.js    # Route handlers
├── router.js        # Express router with routes
└── validation/
    ├── moduleValid.js
    └── result.js
```

---

## Frontend Integration

### API Base Configuration

```javascript
const API_BASE = "http://localhost:3000/api";

// Add token to requests
const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("token")}`,
};
```

### Authentication Flow

1. User registers/logs in
2. Store JWT token in localStorage
3. Include token in subsequent requests
4. Handle token expiration (401) - redirect to login

### Common Integration Patterns

**Fetching Courses:**

```javascript
GET / api / course;
```

**Enrolling in Course:**

```javascript
POST /api/enrollment
Body: { "courseId": "..." }
```

**Adding Comment:**

```javascript
POST /api/comment
Body: { "lessonId": "...", "commentContent": "..." }
```

**Rating Course:**

```javascript
POST /api/rate
Body: { "courseId": "...", "rate": 5 }
```

---

## Future Improvements

1. **Refresh Token Mechanism** - Implement token refresh to handle expired access tokens
2. **API Documentation** - Add Swagger/OpenAPI documentation
3. **Test Suite** - Implement comprehensive unit and integration tests
4. **Rate Limiting** - Protect against API abuse
5. **Logging** - Production-ready logging with Winston/Pino
6. **Email Verification** - Verify user emails on registration
7. **Password Reset** - Forgot password functionality
8. **File Uploads** - Support for course images, lesson attachments
9. **Caching** - Redis caching for frequently accessed data

---

_Last updated: April 23, 2026_
_Project started by: Original Developer_
_Continued by: Trae Assistant_
