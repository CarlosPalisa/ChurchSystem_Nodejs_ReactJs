# Church Management System – Modular Member & Activity Management Platform

Church Management System is a modular backend platform designed to manage
members, family groups, activities, and role-based access control within
a church organization.

The project focuses on domain modeling, hierarchical relationships,
and clean architecture principles.

---

## 🚀 Tech Stack

### Backend
- Node.js
- NestJS (modular architecture)
- MongoDB (NoSQL)
- Mongoose / Prisma (depending on your implementation)
- TypeScript

### Architecture
- Domain-oriented modules
- Separation between application, domain, and infrastructure layers
- Role-based access control (RBAC)

---

## 🧠 Architecture Overview

The system is structured following a modular architecture approach:

- Application layer (use cases)
- Domain layer (entities & business rules)
- Infrastructure layer (database & repositories)

Each domain module is self-contained and responsible for its own logic,
ensuring scalability and maintainability.

The architecture promotes:
- Explicit business rules
- Separation of concerns
- Independent feature evolution

---

## 👥 Core Domain Concepts

### Members
Represents individuals registered within the organization.

### Family Groups
Hierarchical relationship between members
(father, mother, children).

### Activities
Organized events or church activities
with member participation tracking.

### Roles & Permissions
Role-based access control to manage system authorization.

---

## 🔗 Why MongoDB?

MongoDB was selected due to:

- Flexible document structure
- Natural modeling of hierarchical data
- Efficient handling of nested relationships
- Schema evolution flexibility

This allows easier modeling of family groups and activity relationships.

---

## 🔐 Access Control

The system implements Role-Based Access Control (RBAC),
allowing different user roles to interact with the system
according to predefined permissions.

---

## 📌 Core Features

- Member registration and management
- Family group structuring
- Activity creation and assignment
- Role-based authentication
- Modular backend organization
- Extensible domain structure

---

## 🐳 Running Locally

1. Clone repository

2. Configure environment variables:


3. Start MongoDB (Docker recommended)

4. Start application:


---

## 📈 Future Improvements

- Event-driven activity tracking
- Notification system
- Reporting dashboard
- CI/CD integration
- Production deployment
- Frontend integration (React / Next.js)

---

## 🧑‍💻 About This Project

This system was fully designed and implemented by me,
including:

- Domain modeling
- Architecture decisions
- Business logic implementation
- Role-based authorization structure

The project is continuously evolving as I refine
architecture patterns and apply production-grade improvements.

