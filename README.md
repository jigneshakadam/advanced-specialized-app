# TaskFlow Pro

A responsive task workspace built with React + TypeScript, Apollo Client, GraphQL, Node.js, TypeScript, MongoDB/Mongoose and a Progressive Web App service worker.

## Requirements
- Node.js 20 or newer (Node 22 LTS recommended)
- MongoDB Atlas connection string or local MongoDB

## Setup
1. Open this folder in VS Code.
2. Install backend dependencies: `cd server` then `npm install`.
3. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`. Do not commit or share this file.
4. Start the API: `npm run dev`. GraphQL runs at `http://localhost:4000/`.
5. Open a second terminal, go to `client`, run `npm install`, then `npm run dev`.
6. Open the Vite URL, normally `http://localhost:5173/`.

## Production build
- Backend: from `server`, run `npm run build`.
- Frontend: from `client`, run `npm run build`; preview with `npm run preview`.

## Features
- Task create, list, update status and delete through GraphQL.
- MongoDB persistence.
- Idempotent offline task creation: the browser generates one `clientId`; MongoDB has a unique sparse index and the resolver returns the existing task for repeated submissions using that ID.
- Offline task queue in browser localStorage; queued tasks sync when connectivity returns.
- PWA manifest, service worker and installable app shell.
- Lazy-loaded insights view and separate Apollo bundle.
- Responsive desktop/tablet/mobile layout.
- Example Vercel serverless endpoint in `/api/hello.ts`.

## GraphQL smoke test
Open `http://localhost:4000/` and run:

```graphql
query { health tasks { id clientId title status priority } }
```

Create a task with a stable client ID to test idempotency:

```graphql
mutation {
  createTask(input: { clientId: "manual-test-unique-001", title: "Idempotency test", priority: HIGH }) {
    id clientId title priority
  }
}
```
Run the exact mutation again with the same `clientId`. It should return the same task ID rather than insert a second record. Use a new clientId for each new logical task.

## Offline test
1. Run the production preview (`npm run build`, then `npm run preview`) and open its URL once while online.
2. In Chrome DevTools > Application > Service Workers, enable Offline.
3. Add a task. It should appear locally with “Waiting to sync”.
4. Disable Offline. The app should sync the task; refresh the GraphQL query to verify it exists once.
5. `localStorage.getItem('taskflow_pending_tasks')` should return `[]` after successful sync.

## Important scope notes
- This is a demonstration/internship project, not a production multi-user SaaS. It currently has no authentication, billing, authorization, push-notification delivery, or live collaboration.
- The `/api/hello.ts` file is a deployable-style Vercel serverless example; it is not invoked by the local GraphQL server.
- Offline app-shell caching is provided by the PWA service worker. GraphQL data requires a connection except for tasks held in the local pending queue and Apollo's in-memory cache.
- Do not submit secrets. Keep `server/.env` private.
