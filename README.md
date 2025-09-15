# NYT Spelling Bee Node Solver

A Node.js port of the Python Spelling Bee solver with endpoints mirroring the Flask API plus a daily puzzle scraper.

## Endpoints

- `GET /api/status` -> `200`
- `GET /api/create?out=abcdef&middle=g` -> `{ words: [ ... ] }` flat list of valid dictionary words that include the middle letter and length >= 4.
- `GET /api/create/grouped?out=abcdef&middle=g` -> grouped object `{ "4": [..], "5": [..] }`.
- `GET /api/daily` -> `{ center: 'x', outer: ['a',...], answers: { '4': [...], ... } }`
- `GET /api/daily/answers` -> grouped answers only.

## Run

```
npm install
npm start
```

Server defaults to port 3000 (override with `PORT` env var).

## Dictionary

Uses `words_alpha.txt` from the Python project. Adjust path in `solver.js` `loadDictionary()` if your folder layout changes.

## Notes

- Scraping relies on NYT `window.gameData` format; may break if NYT changes page structure.
- This does not bypass any paywall logic; it simply parses publicly delivered HTML/JS.
- Brute force grows rapidly; current approach duplicates Python strategy.

## Future Ideas

- Cache daily answers to avoid repeated fetch.
- Add pangram detection and scoring.
- Add rate limiting / simple in-memory cache.
