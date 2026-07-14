# Security Specification: Agentic AI Roadmap

## 1. Data Invariants
- A `RoadmapProgress` document MUST only be accessible by the user whose `userId` matches the document ID and `request.auth.uid`.

## 2. The "Dirty Dozen" Payloads (Examples)
1. Unauthorized read of another user's progress: `get(/databases/$(database)/documents/roadmap_progress/other_uid)`
2. Write of another user's progress: `set(/databases/$(database)/documents/roadmap_progress/other_uid, {userId: 'other_uid', checkedItems: []})`
3. Malicious document ID: `set(/databases/$(database)/documents/roadmap_progress/../../etc/passwd, {...})`
4. Payload with invalid field type (e.g., number instead of array): `set(/databases/$(database)/documents/roadmap_progress/my_uid, {userId: 'my_uid', checkedItems: 123})`
5. ... (other payloads would follow similar logic to break invariants)

## 3. Test Runner (firestore.rules.test.ts)
*   *Note: This is a placeholder for the required test file.*
```typescript
// Example test case
assert.fails(db.collection('roadmap_progress').doc('other_uid').get());
assert.succeeds(db.collection('roadmap_progress').doc('my_uid').get());
```
