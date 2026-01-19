# Backend Architecture

## Technology Stack
- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Security**: Helmet, CORS
- **Logging**: Morgan

## Structure
- \`src/server.ts\`: Entry point, starts the server.
- \`src/app.ts\`: App configuration, middleware, and route mounting.
- \`src/routes/\`: API route definitions.
- \`src/controllers/\`: Request handling logic.
- \`src/services/\`: Business logic (to be added).
- \`src/models/\`: Data models (to be added).

## Design Decisions
- **Decoupling**: The backend is strictly API-first. Frontend communicates via HTTP JSON APIs.
- **Scalability**: Stateless architecture allows horizontal scaling.
- **Maintainability**: TypeScript ensures type safety matching the frontend.

## Next Steps
- Implement Authentication (if needed for Requester/Assignee).
- Connect to Database (Supabase/Postgres).
- define API endpoints for Tickets.

## Database Schema (Supabase)

### \`profiles\`
- \`id\` (UUID, PK, FK -> auth.users)
- \`email\` (Text)
- \`role\` (Enum: requester, assignee, admin)

### \`tickets\`
- \`id\` (BigInt, PK)
- \`subject\` (Text)
- \`description\` (Text)
- \`priority\` (Enum: Critical, High, Normal, Low)
- \`status\` (Enum: open, in_progress, pending, resolved)
- \`channel\` (Enum: Email, Slack, WhatsApp, Call, Web)
- \`requester_id\` (UUID, FK -> profiles.id)
- \`assignee_id\` (UUID, FK -> profiles.id)
- \`sla_deadline\` (Timestamptz)
- Timestamps (created_at, updated_at, resolved_at)
