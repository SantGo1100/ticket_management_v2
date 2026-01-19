# TicketV2 Frontend

The Frontend for TicketV2 is a modern, responsive Single Page Application (SPA) built with React and Vite. It provides an intuitive interface for users to report issues and for support staff to manage them.

## 🌟 Features

- **Role-Based UI**: Adapts the interface based on the user's role (Requester vs. Assignee).
- **Modern Design**: Built with a focus on aesthetics and user experience (using standardized CSS/Components).
- **Real-Time Feedback**: Interactive forms and status updates.

## 🛠 Technology Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS Modules / Global Styles)

## 🗺️ Application Overview

### User Flows

1. **Authentication**:
   - Login / Registration pages integration with Supabase.
   - Session management.

2. **Requester Dashboard**:
   - View own ticket history.
   - Create new tickets with ease.
   - Track status of open requests.

3. **Assignee Dashboard**:
   - Queue management (View all open/unassigned tickets).
   - Filter tickets by status or priority.
   - Update ticket details and status.
   - View basic analytics/KPIs.

## 🚀 Getting Started

### Prerequisites

- Node.js installed.
- The `ticket_back` service running locally (usually on port 3001).

### Environment Variables

Create a `.env.local` file in the `ticket_front` root:

```env
VITE_API_URL=http://localhost:3001/api
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

### Running Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173` (by default).

## 🔌 API Integration

The frontend communicates with the backend via REST APIs. All authenticated requests must include the user's JWT token in the `Authorization` header.

## 🧪 Development within Antigravity

If you are previewing this within the Google Antigravity environment, ensure both the frontend and backend servers are running. The environment manages the ports, but you may need to ensure your environment variables behave as expected relative to the internal network.
