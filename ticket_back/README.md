# TicketV2 Backend

The backend for TicketV2 is a robust, stateless Node.js application built with TypeScript and Express. It serves as the central data hub for the ticketing system, handling authentication, data persistence, and business logic.

## 🛠 Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database / Auth**: Supabase (PostgreSQL)
- **Security**: Helmet, CORS
- **Logging**: Morgan

## 📂 Project Structure

```
ticket_back/
├── src/
│   ├── controllers/   # Request processing logic
│   ├── middlewares/   # Auth verification & error handling
│   ├── models/        # TypeScript interfaces & data shapes
│   ├── routes/        # API endpoint definitions
│   ├── services/      # Business logic (SLAs, DB interactions)
│   ├── lib/           # Shared utilities (Supabase client)
│   ├── app.ts         # App configuration
│   └── server.ts      # Entry point
├── dist/              # Compiled JavaScript (after build)
└── ...config files
```

## 🔐 Authentication

Authentication is handled via **Supabase**. The backend validates JWTs sent by the frontend in the `Authorization` header (`Bearer <token>`).

- **Registration**: Users utilize Supabase Auth to sign up. A database trigger automatically creates a corresponding public profile.
- **Authorization**: Middleware (`auth.middleware.ts`) verifies tokens and enforces Role-Based Access Control (RBAC) by checking the user's role in the `profiles` table.

## 🗄️ Database Schema

The backend connects to a Supabase Postgres database containing:

- **`profiles`**: Public user information and roles (`requester`, `assignee`, `admin`).
- **`tickets`**: The core entity, linking Requesters and Assignees.
  - Fields: `status`, `priority`, `sla_deadline`, `channel`, etc.

## 🚀 Getting Started

### Prerequisites

- Node.js installed.
- A Supabase project set up.

### Environment Variables

Create a `.env` file in the `ticket_back` root:

```env
PORT=3001
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Development Mode** (with hot-reload):
   ```bash
   npm run dev
   ```

3. **Build & Run Production**:
   ```bash
   npm run build
   npm start
   ```

The server runs on `http://localhost:3001` by default.

## 🧪 Testing

You can test the endpoints using tools like Postman, cURL, or VS Code's Thunder Client. Ensure you include a valid Supabase JWT in the headers for protected routes.
