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
- **Task Management:** Allows authenticated users to create, view, update, and delete tasks.
- **Authorization:** Ensures users can only access and manage their own tasks.
- **Email Notifications:** Sends verification emails using the Gmail API.
- **Database Management:** Uses Sequelize ORM for database operations.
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

Fill in the values using your own database and Google OAuth credentials.

**Important:** Never upload your `.env`, `credentials.json`, or `token.json` files to GitHub.

### 5. Run Database Migrations

```bash
npx sequelize-cli db:migrate
```

### 6. Start the Development Server

```bash
npm start
```

The API should now be running locally.

### Authentication Routes

| Method | Endpoint | Description | Authentication Required |
|---|---|---|---|
| POST | `/login` | Authenticate a user and generate a JWT token. | No |
| POST | `/logout` | Log out an authenticated user. | Yes |


### User Routes

| Method | Endpoint | Description | Authentication Required |
|---|---|---|---|
| POST | `/register` | Register a new user. | No |
| POST | `/verify-email` | Verify a user's email address using OTP. | No |
| POST | `/resend-otp` | Resend an email verification OTP. | No |
| GET | `/` | Retrieve all registered users. | No |
| GET | `/:id` | Retrieve a user by ID. | No |
| PUT | `/:id` | Update user information. | No |
| DELETE | `/:id` | Delete a user account. | No |



### Task Routes

All task management routes require JWT authentication.

| Method | Endpoint | Description | Authentication Required |
|---|---|---|---|
| GET | `/protected` | Tests access to a protected route and returns authenticated user details. | Yes |
| POST | `/` | Creates a new task. | Yes |
| GET | `/` | Retrieves the authenticated user's tasks. | Yes |
| GET | `/:id` | Retrieves a specific task. | Yes |
| PUT | `/:id` | Updates an existing task. | Yes |
| DELETE | `/:id` | Deletes a task. | Yes |


## API Endpoints

Base URL:

`https://taskflow-api-1-oti9.onrender.com`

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
| GET | `/api/users` | Retrieve all registered users. | No |
| GET | `/api/users/:id` | Retrieve a user by ID. | No |
| PUT | `/api/users/:id` | Update user information. | No |
| DELETE | `/api/users/:id` | Delete a user account. | No |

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

### Authentication

Protected endpoints require a valid JWT token.

Include the token in the request header:

`Authorization: Bearer YOUR_JWT_TOKEN`