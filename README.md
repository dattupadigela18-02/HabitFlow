# HabitFlow - Personal Habit & Progress Platform

A full-stack web application designed to help users build consistent habits, monitor daily progress, track streaks, and analyze their personal growth through an interactive dashboard.

## Project Overview

HabitFlow is a personal habit tracking and progress management platform developed using Java, Spring Boot, React, and MySQL.

The application allows users to create and manage habits, record daily completions, monitor current and longest streaks, and visualize their progress through analytics and achievement tracking.

The main objective is to provide a structured and interactive platform that encourages consistency and helps users understand their habit-building journey.

## Key Features

- **Dashboard:** View habit statistics, completion progress, and streak information.
- **Habit Management:** Create, view, update, and delete habits.
- **Habit Completion Tracking:** Record daily habit completions.
- **Streak Tracking:** Calculate current and longest habit streaks.
- **Habit Details:** View individual habit information and completion history.
- **Analytics:** Monitor progress through weekly and monthly statistics and charts.
- **Achievements:** Track milestones and personal progress.
- **REST API Integration:** Connect the React frontend with the Spring Boot backend.

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Backend | Java 17, Spring Boot |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| API | REST APIs |
| Build Tool | Maven |
| Development Tools | IntelliJ IDEA, VS Code |
| Version Control | Git and GitHub |

## Application Screenshots

### 1. Dashboard

![HabitFlow Dashboard](screenshots/dashboard.png)

### 2. My Habits

![My Habits](screenshots/my-habits.png)

### 3. Habit Details

![Habit Details](screenshots/habit-details.png)

### 4. Analytics

![HabitFlow Analytics](screenshots/analytics.png)

### 5. Achievements

![HabitFlow Achievements](screenshots/achievements.png)

## Project Structure

```text
HabitFlow-Project/
|
|-- backend/
|   |-- src/
|   |   |-- main/
|   |       |-- java/com/habitflow/
|   |       |-- resources/
|   |-- pom.xml
|   |-- mvnw
|
|-- frontend/
|   |-- src/
|   |-- public/
|   |-- package.json
|   |-- vite.config.js
|
|-- screenshots/
|   |-- dashboard.png
|   |-- my-habits.png
|   |-- habit-details.png
|   |-- analytics.png
|   |-- achievements.png
|
|-- .gitignore
|-- README.md
```

## Installation and Setup

### Prerequisites

- Java JDK 17
- Node.js and npm
- MySQL Server 8.0 or compatible
- Maven
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/dattupadigela18-02/HabitFlow.git
cd HabitFlow
```

### 2. Configure the Database

Create a MySQL database:

```sql
CREATE DATABASE habitflow;
```

Update the database configuration in:

`backend/src/main/resources/application.properties`

Configure the MySQL connection:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/habitflow
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

Set your actual MySQL password as an environment variable.

**Windows PowerShell:**

```powershell
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
```

Never commit your actual database password to GitHub.

### 3. Run the Backend

Open a terminal:

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Overview

The backend exposes REST endpoints for habit and completion management.

| Endpoint | Purpose |
|---|---|
| GET `/api/habits` | Retrieve all habits |
| POST `/api/habits` | Create a habit |
| GET `/api/habits/{id}` | Retrieve a habit by ID |
| PUT `/api/habits/{id}` | Update a habit |
| DELETE `/api/habits/{id}` | Delete a habit |
| `/api/completions` | Habit completion management |

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing RESTful backend applications using Spring Boot.
- Integrating React with a Java backend.
- Designing and managing relational databases using MySQL.
- Implementing CRUD operations using Spring Data JPA.
- Connecting frontend components with backend APIs.
- Managing application versions using Git and GitHub.
- Building interactive dashboards and progress analytics.

## Future Enhancements

- User registration and authentication.
- JWT-based application security.
- Personalized user dashboards.
- Notifications and reminders.
- Advanced habit analytics and reporting.

## Developer

**Dattu Padigela**

B.Tech - Electronics and Communication Engineering

GitHub: [@dattupadigela18-02](https://github.com/dattupadigela18-02)

---

If you find this project interesting, feel free to explore the repository!