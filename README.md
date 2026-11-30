# freezer

A small single-screen app to track what's in the freezer: when each item was added, what it is, how much, and when it expires.

React + TypeScript + Vite + Tailwind 4, with a swappable storage layer (localStorage in dev, Firestore in prod) mirroring the `fuel` / `vernyomas` apps.

## Development

```bash
npm install
npm run dev      # http://localhost:5176/
```

In dev, authentication is bypassed and all data is kept in `localStorage` — no Firebase calls are made. Seed some rows for local dev with `VITE_MOCK_ITEMS` (a JSON array of items) in `.env.development`.

## Production

Production uses Google sign-in and Firestore. Before deploying:

1. Replace the placeholder config in `src/services/firebase.ts` with your own Firebase project.
2. Set `VITE_FIREBASE_API_KEY` as a GitHub Actions secret.

```bash
npm run build    # → docs/
npm run preview
```

Pushing to `main` builds and deploys to GitHub Pages at `/freezer/`.

## Data model

```ts
interface Item {
  id: string;
  name: string;
  category: 'alapanyag' | 'keszetel';
  quantity: number;
  unit: 'kg' | 'db';
  added: string; // ISO yyyy-MM-dd
  expires: string; // ISO yyyy-MM-dd
}
```

Items are listed soonest-to-expire first. Expiration shows in red once passed, amber within 7 days.
