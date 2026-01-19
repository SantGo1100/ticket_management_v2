# TicketV2 - Professional Ticketing System

TicketV2 is a modern, scalable, role-based ticketing system designed for efficient issue tracking and resolution. It provides a clean separation of concerns with a dedicated frontend and backend, ensuring flexibility and maintainability.

## 🏗 System Architecture

The project is structured as a mono-repo containing two main applications:

- **`ticket_front`**: A React/Vite-based Single Page Application (SPA) serving as the user interface.
- **`ticket_back`**: A Node.js/Express/TypeScript backend providing RESTful APIs and business logic.

These two components communicate via HTTP JSON APIs.

## 👥 User Roles

The system is designed around specific user roles, each with distinct permissions:

- **Requester**: The end-user who creates tickets and tracks their status.
- **Assignee**: Support staff responsible for viewing, managing, and resolving tickets.
- **Admin**: System administrators (future scope: user management, advanced configuration).

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+ recommended)
- `npm` or `yarn`
- A Supabase project (for Authentication & Database)

### Setup

1. **Frontend**: Navigate to `ticket_front` and follow the [Frontend README](./ticket_front/README.md).
2. **Backend**: Navigate to `ticket_back` and follow the [Backend README](./ticket_back/README.md).

## 🗄️ Database & Auth

The system relies on **Supabase** for:
- **Authentication**: Usage of Supabase Auth for secure user registration and login.
- **Database**: PostgreSQL database for storing users, profiles, and tickets.
