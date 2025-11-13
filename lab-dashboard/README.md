# Laboratory Dashboard Web Application

## Overview
The Laboratory Dashboard is a web application designed to provide an intuitive interface for managing laboratory results and user authentication. The application is built using React for the frontend and Node.js with Express for the backend, ensuring a seamless user experience and efficient data handling.

## Project Structure
The project is organized into two main directories: `frontend` and `backend`.

### Frontend
- **Technologies**: React, TypeScript, CSS
- **Key Files**:
  - `src/index.tsx`: Entry point of the React application.
  - `src/App.tsx`: Main application component that sets up routing.
  - `src/pages/Home.tsx`: Home page component.
  - `src/pages/Results.tsx`: Results page component.
  - `src/pages/Auth.tsx`: User authentication component.
  - `src/components/`: Contains reusable components such as Header, Sidebar, and ResultsTable.

### Backend
- **Technologies**: Node.js, Express, TypeScript
- **Key Files**:
  - `src/server.ts`: Entry point of the backend application.
  - `src/app.ts`: Initializes the Express application and sets up routes.
  - `src/controllers/`: Contains controllers for handling requests related to authentication and results.
  - `src/routes/`: Defines the API routes for authentication and results management.
  - `src/services/`: Contains business logic for authentication and results.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Docker (for containerized deployment)

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```

### Backend Setup
1. Navigate to the `backend` directory:
   ```
   cd backend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the backend server:
   ```
   npm run dev
   ```

### Docker Setup
To run the application using Docker, ensure Docker is installed and running, then execute:
```
docker-compose up
```

## Usage
- Access the application in your web browser at `http://localhost:3000`.
- Use the authentication screen to log in and access the laboratory results.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.