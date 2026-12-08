# TaskFlow Pro — Test checklist

## Build checks
- [ ] `cd server && npm run build` completes without TypeScript errors.
- [ ] `cd client && npm run build` completes and generates `dist/manifest.webmanifest` and `dist/sw.js`.

## GraphQL checks
- [ ] `query { health }` returns the API health message.
- [ ] Create a task with a unique `clientId`.
- [ ] Repeat the same create mutation with the same `clientId`; verify the returned task ID is unchanged.
- [ ] Update task status and verify the change.
- [ ] Delete the task and verify it is absent.

## PWA/offline checks
- [ ] Open production preview once while online.
- [ ] Verify the app shell opens with DevTools Offline enabled.
- [ ] Add a task offline and verify “Waiting to sync”.
- [ ] Reconnect and verify the task appears once in GraphQL.
- [ ] Verify local pending queue becomes `[]`.
- [ ] Check install option in supported browser.

## Responsive checks
- [ ] Desktop width around 1440px.
- [ ] Tablet width around 768px.
- [ ] Mobile width around 375px.

Record actual outcomes and screenshots; do not mark unchecked tests as passed.
