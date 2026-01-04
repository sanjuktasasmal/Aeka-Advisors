# REST Backend : "Smart ToDo API"
Smart ToDo API is a robust backend system designed to manage tasks efficiently.
It allows users to register and login securely and perform full CRUD operations on their tasks.
The system stores user information and tasks in MongoDB and uses JWT-based authentication for secure access.
## Features
**User Authentication**
- Secure login and registration using JWT tokens (or sessions).

**Task Management (CRUD)**

#### Users can Create, Read, Update, and Delete tasks easily.
- POST /tasks – Create a new task

- GET /tasks – Retrieve all tasks

- PUT /tasks/{id} – Update a specific task

- DELETE /tasks/{id} – Delete a specific task

**Database Integration**
- All user data and tasks are stored in MongoDB, a flexible NoSQL database that scales easily.
# Technologies Used
- Backend: Node.js with Express.js

- Database: MongoDB

- Authentication: JWT (JSON Web Tokens)

# Installation
1.Clone the repository
 ```bash
 git clone https://github.com/sanjuktasasmal/Aeka-Advisors.git
 ```
2.Install dependencies
 ```bash
 npm install
 ```
 3.Set up environment variables
 ```bash
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
PORT=5000
 ```

4.Run the server
```bash
npm start
 ```