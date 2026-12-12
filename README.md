\# HabitFlow — Personal Habit \& Progress Platform



HabitFlow is a full-stack web application designed to help users manage their habits, track daily completions, monitor streaks, and analyze their personal progress.



\## Features



\- Create, view, update, and delete habits

\- Track daily habit completions

\- View current and longest streaks

\- Monitor total completions and completion rates

\- Analyze weekly and monthly progress with charts

\- View individual habit details and completion history

\- Unlock achievement milestones

\- Validate habit completion dates and prevent duplicate daily completions



\## Tech Stack



\### Frontend

\- React

\- JavaScript

\- Vite

\- React Router

\- Recharts

\- HTML and CSS



\### Backend

\- Java 17

\- Spring Boot

\- Spring Data JPA

\- REST APIs

\- Maven



\### Database

\- MySQL 8



\## Project Structure



```text

HabitFlow-Project/

├── backend/       # Spring Boot REST API

├── frontend/      # React web application

├── .gitignore

└── README.md

```



\## Prerequisites



Install the following before running the project:



\- JDK 17

\- Maven

\- Node.js and npm

\- MySQL Server 8

\- Git



\## Setup and Run



\### 1. Configure MySQL



Create a database named `habitflow` in MySQL.



Configure the database connection in:



`backend/src/main/resources/application.properties`



Set your own MySQL username and password. Do not commit real credentials to GitHub.



\### 2. Start the Backend



Open a terminal and run:



```bash

cd backend

mvn spring-boot:run

```



The backend runs on:



`http://localhost:8080`



\### 3. Start the Frontend



Open a separate terminal and run:



```bash

cd frontend

npm install

npm run dev

```



Open the local URL printed by Vite, usually:



`http://localhost:5173`



\## API Endpoints



The backend exposes REST endpoints for habit management and completion tracking.



\- `/api/habits` — Habit management

\- `/api/completions` — Habit completion tracking



Additional endpoints support streaks, analytics, completion history, and achievement statistics.



\## Future Improvements



\- User authentication and personal accounts

\- Cloud deployment

\- Enhanced accessibility and mobile experience

\- Automated backend and frontend tests



\## Author



Developed as a full-stack learning project using Java, Spring Boot, React, and MySQL.

