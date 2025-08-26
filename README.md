# 🚀 Project Management App (Full Stack)

A comprehensive full-stack project management application built with the MERN (MongoDB, Express, React, Node.js) stack. This app allows users to manage projects and tasks efficiently, with different roles and permissions.

---

## 💻 Server (Backend)
The backend is built with **Node.js** and **Express.js**, using **MongoDB** with **Mongoose** for the database. It provides a RESTful API for all project management functionalities.

### **Setup**

1.  Navigate to the `server` directory:

    ```bash
    cd server
    ```

2.  Install all required dependencies:

    ```bash
    npm install
    ```

3.  Create a `.env` file in the `server` directory based on the `.env.example`. This file will store your environment variables.

    ```
    MONGO_URI=mongodb://localhost:27017/project-management
    PORT=5000
    JWT_SECRET=your_jwt_secret
    ```

    * `MONGO_URI`: Your MongoDB connection string.
    * `PORT`: The port on which the server will run.
    * `JWT_SECRET`: A secret key for signing JSON Web Tokens (JWT) for authentication.

4.  Start the development server:

    ```bash
    npm run dev
    ```

### **Database Seeding (Optional)**

To populate your database with default users, projects, and tasks for development purposes, you can run the seeding script:

```bash
node seed.js
```


## 💻Client (Frontend)

The frontend is a single-page application built with **React** and managed with **Redux** for state management.

### **Setup**

1.  Navigate to the `client` directory:

    ```bash
    cd client
    ```

2.  Install all required dependencies:

    ```bash
    npm install
    ```

3.  Start the React development server:

   ```bash
    npm run dev
   ```
  