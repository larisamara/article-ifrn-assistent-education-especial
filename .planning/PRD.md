# Product Requirements Document - Nexus Edu Inclusivo

## 1. Overview
**Nexus Edu Inclusivo** is a platform to support and manage processes in special education. It aims to provide tools for teachers, coordinators, and managers to handle student inclusion, specialized educational services (AEE), and team collaboration.

## 2. Goals
- Streamline administrative and pedagogical tasks in special education.
- Provide a secure and accessible platform for education professionals.
- Facilitate the management of students with special needs and their development plans.

## 3. Core Features
- **Authentication & Authorization:** Secure login with JWT, role-based access control (Professor, Coordinator, Manager).
- **Dashboard:** Overview of relevant information based on the user's role.
- **Student Management:** CRUD for students, tracking development, and individual educational plans (PEI).
- **Communication:** Tools for team communication and attendance alerts.
- **Library:** Repository of educational resources.

## 4. Technical Stack
- **Backend:** NestJS, TypeORM, PostgreSQL, Passport/JWT, Bcrypt.
- **Frontend:** Angular, RxJS, Angular Material.
- **Project Management:** GSD Core (Git, Ship, Done).

## 5. Roles & Permissions
- **Professor:** Focuses on student interaction, PEI management, and daily reports.
- **Coordinator:** Oversees teachers, reviews PEIs, and manages student assignments.
- **Manager:** Full administrative access, system configuration, and high-level reports.
