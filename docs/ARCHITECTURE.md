# Architecture

- `client/`: React + TypeScript + Vite UI; Apollo Client sends GraphQL operations to the API.
- `client/src/offline.ts`: localStorage queue for tasks created while offline.
- `client/vite.config.ts`: PWA manifest, service worker generation and Apollo code chunk.
- `server/`: Apollo Server GraphQL API, TypeScript and Mongoose models.
- `server/src/models/Task.ts`: task schema and unique sparse index on `clientId`.
- `server/src/graphql/resolvers.ts`: task query and mutations; repeated create requests with the same `clientId` return the existing record.
- `api/hello.ts`: sample Vercel serverless function endpoint.

Offline sync sequence: browser generates a UUID -> stores task in local queue if offline -> listens for the `online` event -> submits GraphQL create mutation with the same UUID -> API checks existing ID and unique index -> local queue entry is removed after success.
