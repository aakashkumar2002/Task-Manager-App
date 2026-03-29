TASK MANAGER API

A Scalable REST API with authentication, role-based access control, and task management system. Built as a part of a backend developer assignment.

Features

Authentication:
 User registartion & login
 password hashing using bcrypt
 JWT-based authentication

Role-Based Access
 Roles: user & Admin
 Users manage their own tasks
 Admin can access all tasks
 
Task Management (CRUD)
 Create task
 Get tasks
 Update task
 Delete task


Security & Validation
 Input validation using express-validator
 Protected routes using JWT middlware
 Secure API structure

API Documentation
 Swagger UI for interactive API testing
 Endpoint testing directly from browser


Tech Stack

Backend:
 Node.js
 Express.js
 MongoDB + Mongoose

Security & Tools:
 JWT (jsonwebtoken)
 bcryptjs
 express-validator
 Swagger(swagger-ui-express)


Project Structure
 src/
    config/
    controllers/
    middleware/
    models/
    routes/
    app.js
    server.js


Setup Instructions

1. Clone the repository
    git clone 
    cd primetrage-assigment

2. Install dependencies
    npm install

3. Create .env file
    PORT = 5000
    MONGO_URI = 
    JWT_SECRET=

4. Run the server
    npm run dev


API Endpoints

Auth
    POST /api/v1/auth/register
    POST /api/v1/auth/login

Tasks
    GET /api/v1/tasks
    POST /api/v1/tasks
    PUT /api/v1/tasks/:id
    DELETE /api/v1/tasks/:id


API Documentation

Swagger UI available at:
    http://localhost:5000/api-docs
    ![Swagger UI](./assets/Swagger_UI.png)

Authentication
    Use JWT token in headers:
    Authorization: Bearer <token>

Scalablility
    Follows modular MVC architecture
    Uses JWT for stateless authenthication
    support database optimisation with indexing

Future Improvements
    Add pagination & filtering
    Improve frontend dashboard


Author: Aakash Kumar

