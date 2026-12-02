# TaskFlow API

A RESTful task management API built with Node.js, Express.js, Sequelize ORM, and TiDB Cloud.

TaskFlow API allows students to create accounts, verify their email addresses using OTP authentication, securely log in, and manage their personal tasks.

The API implements JWT-based authentication and authorization to ensure that users can only access and manage their own tasks.

## Live API

https://taskflow-api-1-oti9.onrender.com

## GitHub Repository

https://github.com/olajidepraisekehinde-coder/Taskflow_api

## Features

- **User Registration:** Allows students to create accounts.
- **Email Verification:** Uses OTP (One-Time Password) verification to activate newly registered accounts.
- **OTP Resend:** Allows users to request a new OTP when the previous one expires.
- **Secure Authentication:** Implements JWT (JSON Web Token) authentication.
- **Password Hashing:** Securely hashes user passwords.
- **OTP Security:** Implements OTP expiration and a maximum of five incorrect verification attempts.
- **Task Management:** Allows authenticated users to create, view, update, and delete tasks.
- **Authorization:** Ensures users can only access and manage their own tasks.
- **Email Notifications:** Sends verification emails using the Gmail API.
- **Database Management:** Uses Sequelize ORM for database operations.
- **Rate Limiting:** Limits repeated registration, login, and OTP requests.
- **RESTful API:** Provides structured HTTP endpoints for client-server communication.

## Technologies Used

### Backend
- Node.js
- Express.js

### Database
- TiDB Cloud (MySQL-compatible database)
- Sequelize ORM

### Authentication & Security
- JSON Web Token (JWT)
- bcrypt
- express-rate-limit

### Email Service
- Gmail API
- Google OAuth 2.0

### Development & Deployment Tools
- Postman
- Git & GitHub
- Render
- dotenv

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/olajidepraisekehinde-coder/Taskflow_api.git
```

### 2. Navigate to the Project Directory

```bash
cd Taskflow_api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure the following variables:

```env
PORT=5000

DB_USERNAME=
DB_PASSWORD=
DB_NAME=
DB_HOST=
DB_PORT=
DB_DIALECT=mysql

JWT_SECRET=

GMAIL_CLIENT_ID=
GMAIL_CLIENT_SECRET=
GMAIL_REDIRECT_URI=
GMAIL_REFRESH_TOKEN=
EMAIL_USER=
```

Fill in the values using your own database credentials and Google OAuth credentials.

**Important:** Never upload your `.env`, `credentials.json`, or `token.json` files to GitHub.

### 5. Run Database Migrations

```bash
npx sequelize-cli db:migrate
```

Ensure your database is created and your database configuration is correct before running migrations.

### 6. Start the Development Server

```bash
npm start
```

The API should now be running locally.

## API Documentation

### Base URL

Production:

```text
https://taskflow-api-1-oti9.onrender.com
```

Local development:

```text
http://localhost:3000
```

### 1. Authentication Endpoints

Base route: `/api/auth`

| HTTP Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/login` | Authenticate a user and generate a JWT token. | No |
| POST | `/api/auth/logout` | Log out an authenticated user. | Yes |

### 2. User Management Endpoints

Base route: `/api/users`

| HTTP Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/users/register` | Register a new user. | No |
| POST | `/api/users/verify-email` | Verify email using OTP. | No |
| POST | `/api/users/resend-otp` | Resend email verification OTP. | No |
| GET | `/api/users` | Retrieve all registered users. | Yes |
| GET | `/api/users/:id` | Retrieve a user by ID. | Yes |
| PUT | `/api/users/:id` | Update user information. | Yes |
| DELETE | `/api/users/:id` | Delete a user account. | Yes |

**Note:** The `GET /api/users` endpoint is currently restricted because administrator functionality has not yet been implemented. It returns a 403 Forbidden response.

Authenticated users can access, update, and delete their own accounts, subject to the application's authorization rules.

### 3. Task Management Endpoints

Base route: `/api/tasks`

All task management endpoints require JWT authentication.

| HTTP Method | Endpoint | Description | Authentication |
|---|---|---|---|
| GET | `/api/tasks/protected` | Test access to a protected route. | Yes |
| POST | `/api/tasks` | Create a new task. | Yes |
| GET | `/api/tasks` | Retrieve the authenticated user's tasks. | Yes |
| GET | `/api/tasks/:id` | Retrieve a specific task. | Yes |
| PUT | `/api/tasks/:id` | Update an existing task. | Yes |
| DELETE | `/api/tasks/:id` | Delete a task. | Yes |

## Authentication

TaskFlow API uses JSON Web Tokens (JWT) to authenticate users and protect restricted endpoints.

After successfully logging in, the API returns an authentication token.

Include the token in the request header when accessing protected endpoints:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Replace `YOUR_JWT_TOKEN` with the token returned by the login endpoint.

## Authorization

TaskFlow API implements authorization to ensure that users can only access and manage their own resources.

Authenticated users cannot access, update, or delete another user's tasks or account information.

## Error Handling

The API uses standard HTTP status codes to communicate the result of requests.

Common responses include:

| Status Code | Meaning |
|---|---|
| 200 | OK – Request completed successfully. |
| 201 | Created – Resource created successfully. |
| 400 | Bad Request – Invalid request data. |
| 401 | Unauthorized – Authentication required or token invalid. |
| 403 | Forbidden – Access to the requested resource is restricted. |
| 404 | Not Found – Requested resource does not exist. |
| 429 | Too Many Requests – Rate limit exceeded. |
| 500 | Internal Server Error – Unexpected server error. |

## Deployment

TaskFlow API is deployed on Render and uses TiDB Cloud as its production database.

Production environment variables and database credentials are configured separately from the source code.

## Author

**Olajide Praise Kehinde**

Full Stack Developer

GitHub: https://github.com/olajidepraisekehinde-coder