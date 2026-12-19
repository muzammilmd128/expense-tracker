# Expense Tracker (Splitwise-lite)

Full-stack personal + shared expense tracking application built with **React (Vite)** + **Spring Boot**.

Inspired by real-world apps like Splitwise, Tricount, and Settle Up.

## Current Status (Starter Scaffold)

This repository contains the project structure and initial setup discussed so far:

- Backend: Spring Boot 3 + H2 (in-memory) + Spring Security (JWT planned) + JPA
- Frontend: Vite + React (ready for development)
- Entities defined: User, Category, Expense, ExpenseGroup, GroupMember
- H2 console enabled for easy database inspection

**Next steps** (we will continue together):
1. JWT Authentication (Register / Login)
2. Repositories + Services + Controllers
3. Frontend Auth pages + protected routes
4. Expense CRUD
5. Groups & splitting logic
6. Dashboard with charts
7. Deployment

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React + Vite + React Router + Axios |
| Backend   | Spring Boot 3, Spring Security, JWT |
| Database  | H2 (dev) → can switch to PostgreSQL later |
| Build     | Maven (backend), npm (frontend)     |

## Project Structure

```
expense-tracker/
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/example/expensetracker/
│   │   ├── entity/           # JPA entities
│   │   ├── config/
│   │   ├── controller/
│   │   ├── dto/
│   │   ├── repository/
│   │   ├── service/
│   │   ├── security/
│   │   └── exception/
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
├── frontend/                 # Vite + React
├── .gitignore
└── README.md
```

## How to Run (Current Scaffold)

### Backend
```bash
cd backend
./mvnw spring-boot:run
# or
mvn spring-boot:run
```
- API base: http://localhost:8080
- H2 Console: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:expense_db`
  - Username: `sa`
  - Password: (leave empty)

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Usually opens at http://localhost:5173

## Author Notes

This is a personal project built while on bench to demonstrate full-stack skills (React + Spring Boot) for future opportunities, including international roles.

Feel free to fork and extend.
