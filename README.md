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
| GET | `/api/users/me` | Retrieve the authenticated user's own profile. | Yes |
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




### User Registration

Registers a new student account and sends an OTP to the provided email address for verification.

**Endpoint:**

```http
POST /api/users/register
```

**Request Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "Password123",
    "gender": "male"
}
```

**Request Fields:**

| Field | Data Type | Required | Description |
|---|---|---|---|
| firstName | String | Yes | User's first name. |
| lastName | String | Yes | User's last name. |
| email | String | Yes | User's email address. |
| password | String | Yes | Account password (minimum 8 characters). |
| gender | String | No | User's gender. |

**Successful Response (201 Created):**

```json
{
    "success": true,
    "message": "User account created successfully",
    "data": {
        "id": 1,
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com",
        "gender": "male",
        "status": "pending"
    }
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 400 | First name, last name, email and password are required | Required fields are missing. |
| 400 | Password must be at least 8 characters | Password does not meet the minimum length. |
| 409 | Email already exists | An account with the email address already exists. |
| 500 | Unable to complete registration. Please try again. | An unexpected server error occurred. |

**How It Works:**

1. The user submits their registration details.
2. The API validates the required information.
3. The email address is normalized to lowercase.
4. The API checks whether the email address already exists.
5. The user's password is securely hashed before storage.
6. A new account is created with a pending status.
7. An OTP is generated and sent to the user's email address.
8. The user must verify their email before logging in.




### Email Verification

Verifies a newly registered user's email address using the six-digit OTP sent during registration.

**Endpoint:**

```http
POST /api/users/verify-email
```

**Request Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
    "email": "john@example.com",
    "otp": "123456"
}
```

**Request Fields:**

| Field | Data Type | Required | Description |
|---|---|---|---|
| email | String | Yes | Email address used during registration. |
| otp | String | Yes | Six-digit verification code sent to the user's email. |

**Successful Response (200 OK):**

```json
{
    "success": true,
    "message": "Email verified successfully. Your account is now active."
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 400 | Email and verification otp are required | Required fields are missing. |
| 400 | Invalid or expired OTP | The submitted OTP is incorrect or unavailable. |
| 400 | OTP has expired | The verification code has expired. |
| 400 | Too many incorrect attempts. Please request a new OTP. | The maximum number of incorrect attempts has been reached. |
| 404 | User not found | No account matches the supplied email address. |
| 500 | Internal server error | An unexpected server error occurred. |

**How It Works:**

1. The user submits their registered email address and OTP.
2. The API checks whether the account exists.
3. The API checks whether the account has already been verified.
4. The submitted OTP is compared against the stored hashed OTP.
5. The OTP must be valid, unused and unexpired.
6. After successful verification, the account status changes from `pending` to `active`.
7. The user can now log in.


### Resend Email Verification OTP

Allows users with pending accounts to request a new email verification OTP when their previous code expires or becomes invalid.

**Endpoint:**

```http
POST /api/users/resend-otp
```

**Request Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
    "email": "john@example.com"
}
```

**Request Fields:**

| Field | Data Type | Required | Description |
|---|---|---|---|
| email | String | Yes | Email address used during registration. |

**Successful Response (200 OK):**

```json
{
    "success": true,
    "message": "A new verification OTP has been sent"
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 400 | Email is required | Email address was not provided. |
| 404 | User not found | No account matches the supplied email address. |
| 409 | This account cannot request email verification | The account is not pending verification. |
| 429 | Too Many OTP requests. Please try again later. | OTP request rate limit has been exceeded. |
| 500 | Unable to resend verification OTP | An unexpected server error occurred. |

**How It Works:**

1. The user submits their registered email address.
2. The API checks whether the account exists.
3. The API confirms that the account has a `pending` status.
4. Any previous unused OTP is invalidated.
5. A new six-digit OTP is generated.
6. The new OTP is sent to the user's email address.
7. The user can use the new OTP to verify their email address.

**OTP Expiration:** Verification OTPs expire after 10 minutes.


### User Login

Authenticates an existing user using their email address and password. Upon successful authentication, the API generates a JWT token that allows the user to access protected endpoints.

**Endpoint:**

```http
POST /api/auth/login
```

**Request Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
    "email": "john@example.com",
    "password": "Password123"
}
```

**Request Fields:**

| Field | Data Type | Required | Description |
|---|---|---|---|
| email | String | Yes | Registered email address. |
| password | String | Yes | Account password. |

**Successful Response (200 OK):**

```json
{
    "message": "Login successfully",
    "data": {
        "user": {
            "id": 1,
            "firstName": "John",
            "lastName": "Doe",
            "email": "john@example.com",
            "gender": "male",
            "status": "active"
        },
        "token": "YOUR_JWT_TOKEN"
    },
    "success": true
}
```

The user object above is illustrative. The actual response contains the user's available fields, excluding the password.

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 400 | Email and Password is required | Email or password was not provided. |
| 400 | Email not found | No account matches the supplied email address. |
| 401 | Please verify your email before logging | The account has not been activated. |
| 401 | Invalid email or password please recheck | The supplied password is incorrect. |
| 429 | Too many login attempts. Please try again after 15 minutes. | Login rate limit has been exceeded. |
| 500 | Internal server error | An unexpected server error occurred. |

**How It Works:**

1. The user submits their email address and password.
2. The API normalizes the email address.
3. The database is checked for an existing account.
4. The API verifies that the account status is `active`.
5. The submitted password is compared against the stored password hash.
6. If authentication succeeds, a JWT token is generated.
7. The user's information and JWT token are returned.
8. The user can now access protected endpoints using the token.

**JWT Authentication:**

Include the returned token in the Authorization header when accessing protected routes:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```




### User Logout

Allows an authenticated user to log out of their current session.

**Endpoint:**

```http
POST /api/auth/logout
```

**Request Headers:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

A valid JWT token is required.

**Request Body:**

No request body is required.

**Successful Response (200 OK):**

```json
{
    "message": "Logout successfully",
    "sucess": true
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 401 | Unauthorized access | The authenticated user could not be found. |
| 401 | Unauthorized | Authentication token is missing, invalid or expired. |
| 500 | Logout failed | An unexpected server error occurred. |

**How It Works:**

1. The user sends a logout request with their JWT token.
2. The authentication middleware verifies the token.
3. The API retrieves the authenticated user.
4. If the user exists, a successful logout response is returned.

**Important:** The current implementation does not revoke the JWT token on the server. The client should discard its stored token after logout. The token may remain valid until its expiration time.


### Get My Profile

Retrieves the profile of the currently authenticated user using the user ID attached to the verified JWT token. The client does not need to provide a user ID in the URL.

**Endpoint:**

```http
GET /api/users/me
```

**Request Headers:**

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

A valid JWT token is required. No request body is required.

**Successful Response (200 OK):**

The API returns the authenticated user's profile information, excluding the password. The exact fields depend on the user record.

**Possible Error Responses:**

| Status Code | Meaning |
|---|---|
| 401 | Unauthorized – Authentication token is missing, invalid or expired. |
| 404 | Not Found – The authenticated user's account could not be found. |
| 500 | Internal Server Error – An unexpected server error occurred. |

**How It Works:**

1. The client sends a request to `/api/users/me` with a valid Bearer token.
2. The authentication middleware verifies the JWT and attaches the authenticated user's details to `req.user`.
3. The controller uses `req.user.id` to retrieve that user's account.
4. The API returns the user's profile without the password.

**Difference Between Profile Endpoints:**

- `GET /api/users/me` retrieves the profile of the currently authenticated user. No ID is supplied by the client.
- `GET /api/users/:id` retrieves a profile by ID and remains subject to the API's ownership authorization rules.

## Task Management

TaskFlow API allows authenticated users to create, retrieve, update, and delete their personal tasks.

All task management endpoints require a valid JWT token.

### Authentication Header

Include the JWT token in every request:

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### 1. Create a Task

Creates a new task for the authenticated user.

**Endpoint:**

```http
POST /api/tasks
```

**Request Body:**

```json
{
    "title": "Complete backend project",
    "description": "Finish TaskFlow API documentation",
    "status": "pending",
    "dueDate": "2026-12-15"
}
```

**Request Fields:**

| Field | Data Type | Required | Description |
|---|---|---|---|
| title | String | Yes | Title of the task. |
| description | String | No | Additional task details. |
| status | String | No | Current task status. |
| dueDate | Date | No | Task deadline. |

**Successful Response (201 Created):**

```json
{
    "message": "Task created successfully",
    "data": {
        "id": 1,
        "userId": 1,
        "title": "Complete backend project",
        "description": "Finish TaskFlow API documentation",
        "status": "pending",
        "dueDate": "2026-12-15"
    },
    "success": true
}
```

The response above is illustrative. The actual response may include additional model fields and timestamps.

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 400 | Task title is required | Task title was not provided. |
| 401 | Unauthorized | Authentication token is missing or invalid. |
| 500 | Internal server error | An unexpected server error occurred. |

### 2. Get All Tasks

Retrieves all tasks belonging to the authenticated user.

**Endpoint:**

```http
GET /api/tasks
```

**Request Body:**

No request body is required.

**Successful Response (200 OK):**

```json
{
    "message": "Tasks retrieved successfully",
    "success": true,
    "data": [
        {
            "id": 1,
            "userId": 1,
            "title": "Complete backend project",
            "description": "Finish TaskFlow API documentation",
            "status": "pending",
            "dueDate": "2026-12-15"
        }
    ]
}
```

If the user has no tasks, the API returns an empty array.

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 401 | Unauthorized | Authentication token is missing or invalid. |
| 500 | Internal server error | An unexpected server error occurred. |

### 3. Get a Task by ID

Retrieves a specific task belonging to the authenticated user.

**Endpoint:**

```http
GET /api/tasks/:id
```

**Example:**

```http
GET /api/tasks/1
```

**URL Parameters:**

| Parameter | Data Type | Description |
|---|---|---|
| id | Integer | Unique identifier of the task. |

**Successful Response (200 OK):**

```json
{
    "success": true,
    "message": "Task retrieved successfully",
    "data": {
        "id": 1,
        "userId": 1,
        "title": "Complete backend project",
        "description": "Finish TaskFlow API documentation",
        "status": "pending",
        "dueDate": "2026-12-15"
    }
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 401 | Unauthorized | Authentication token is missing or invalid. |
| 404 | Task not found | Task does not exist or does not belong to the authenticated user. |
| 500 | Internal server error | An unexpected server error occurred. |

### 4. Update a Task

Updates an existing task belonging to the authenticated user.

**Endpoint:**

```http
PUT /api/tasks/:id
```

**Example:**

```http
PUT /api/tasks/1
```

**Request Body:**

```json
{
    "title": "Complete TaskFlow documentation",
    "description": "Finish API documentation and Postman collection",
    "status": "completed",
    "dueDate": "2026-12-20"
}
```

**Request Fields:**

| Field | Data Type | Description |
|---|---|---|
| title | String | Updated task title. |
| description | String | Updated task description. |
| status | String | Updated task status. |
| dueDate | Date | Updated task deadline. |

**Successful Response (200 OK):**

```json
{
    "message": "Task updated successfully",
    "success": true,
    "data": {
        "id": 1,
        "userId": 1,
        "title": "Complete TaskFlow documentation",
        "description": "Finish API documentation and Postman collection",
        "status": "completed",
        "dueDate": "2026-12-20"
    }
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 401 | Unauthorized | Authentication token is missing or invalid. |
| 404 | Tasks not found | Task does not exist or does not belong to the authenticated user. |
| 500 | Internal server error | An unexpected server error occurred. |

### 5. Delete a Task

Deletes a specific task belonging to the authenticated user.

**Endpoint:**

```http
DELETE /api/tasks/:id
```

**Example:**

```http
DELETE /api/tasks/1
```

**Request Body:**

No request body is required.

**Successful Response (200 OK):**

```json
{
    "message": "Tasks deleted successfully"
}
```

**Possible Error Responses:**

| Status Code | Message | Description |
|---|---|---|
| 401 | Unauthorized | Authentication token is missing or invalid. |
| 404 | Task not found | Task does not exist or does not belong to the authenticated user. |
| 500 | Internal server error | An unexpected server error occurred. |

### Task Ownership and Authorization

TaskFlow API implements ownership-based authorization to protect user resources.

Every task operation uses the authenticated user's ID (`req.user.id`) to identify the task owner.

This ensures that:

- Users can only retrieve their own tasks.
- Users cannot view another user's tasks.
- Users cannot update another user's tasks.
- Users cannot delete another user's tasks.

This prevents unauthorized access to other users' task data.