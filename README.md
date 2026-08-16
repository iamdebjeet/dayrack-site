# Dayrack — Daily Utility Deck

A single-page toolbox of everyday utilities — text tools, converters,
calculators, color tools, and more — organized by category. Almost
everything runs 100% in the browser: no backend, no database, no API keys,
no sign-up. The one exception is the **Todo Board**, a separate, small
full-stack feature (Express + a local JSON database) — see below.

## Structure

Home (categories grid) -> Category page (tool list) -> Tool page (the actual tool).

```
src/
  data/categories.js      the registry: category + tool metadata (names, descriptions)
  tools/index.js          maps each tool id -> its React component
  tools/<category>/*.jsx  the tool components themselves
  components/ToolUI.jsx   shared Panel / Input / Button / Readout / CopyButton
  components/Header.jsx   top nav bar
  pages/Home.jsx          category grid
  pages/CategoryPage.jsx  tool list for one category
  pages/ToolPage.jsx      renders the selected tool
  todo/                   the Todo Board frontend (kept separate, see below)
  App.jsx                 routes

server/
  index.js                Express app entry (serves the API + uploaded images)
  db.js                   lowdb (JSON file) setup
  routes/todos.js         CRUD routes for todos
  uploads/                uploaded todo images (gitignored, kept via .gitkeep)
  data.json               the database file itself (gitignored, created on first run)
```

## Running it

The client-only tools need nothing but Vite:

```bash
npm install
npm run dev       # local dev server, http://localhost:5173
npm run build     # production build -> dist/
```

The **Todo Board** additionally needs the API server running, since it's the
one tool that persists data server-side:

```bash
npm run server         # API server on http://localhost:5174
# or, to run both the frontend and API together with auto-restart:
npm run dev:all
```

Vite proxies `/api` and `/uploads` to the API server in dev, so the frontend
always just calls `/api/todos` regardless of which port it's served from.

## Adding a new tool

1. Build the component in `src/tools/<category>/YourTool.jsx` (use the
   shared primitives from `src/components/ToolUI.jsx` to match the look).
2. Add its metadata (id, name, description) to the matching category's
   `tools` array in `src/data/categories.js`.
3. Import it and register it by id in `src/tools/index.js`.

That's it — it will automatically show up in the category page and be
reachable at `/category/<categoryId>/<toolId>`.

## Adding a new category

Add a new object to the `categories` array in `src/data/categories.js`
with an `id`, `name`, `icon` (a short glyph, 1-3 characters), `description`,
and a `tools` array. It appears on the home page automatically.

## What's included (66 tools across 15 categories)

- Text Tools - case converter, word/character counter, text diff,
  duplicate line remover, slug generator, typing speed test
- Dev & Formatting - JSON formatter, Base64, URL encode/decode, UUID
  generator, hash generator (SHA-1/256/512), timestamp converter, CSS
  gradient generator, box shadow generator, .gitignore generator, README
  generator, meta tag & Open Graph generator, user-agent parser
- Calculators - unit converter, percentage calculator, age calculator,
  BMI calculator, tip & split calculator, GST calculator, income tax
  calculator (India, new regime), CTC to in-hand salary calculator,
  CGPA to percentage converter, invoice generator (PDF)
- Color Tools - HEX/RGB/HSL converter, palette generator, contrast
  checker, color mixer, random color generator
- Math & Science - prime checker, GCD/LCM, number base converter
- Productivity - Pomodoro timer, scratchpad (autosaves locally),
  decision spinner, flashcard app, exam countdown
- Security - password generator, password strength checker
- Time & Scheduling - world clock, stopwatch, countdown timer
- Random Generators - random number generator, dice roller
- Document Tools - QR code generator, signature pad, receipt maker (items,
  taxes/charges, discount, PDF export)
- Graphics & Design - favicon generator, image compressor, image
  resizer/cropper, image format converter, placeholder image generator,
  letter avatar generator
- Government / Form Helpers - photo & signature resizer (Aadhaar, SSC,
  UPSC, Passport, PAN presets)
- File Tools - file hash calculator, ZIP creator, file size converter
- Marketing & SEO - UTM link builder, sitemap.xml generator, robots.txt
  generator
- Fun & Misc - coin flip, ASCII art generator

## The Todo Board (the one backend-powered tool)

Add todos with text and an optional image, edit or delete them, and move
them between statuses (Backlog, Pending, Active, In Progress, Done). Data is
persisted server-side so it survives a page reload or a different device on
the same network — unlike everything else in this app, it does not use
localStorage.

- **Why it's separate**: every other tool here is a pure client-side
  function of its own inputs, listed in `categories.js` and reachable at
  `/category/<id>/<tool>`. The Todo Board needs a server and a database, so
  it lives at its own route (`/todo`), with its own nav link in the header,
  and its own `src/todo/` folder — it is intentionally not part of the
  tools registry.
- **Stack**: Express (`server/index.js`) + [lowdb](https://github.com/typicode/lowdb)
  (a small JSON-file database — chosen because it needs no native
  compilation, no external account, and no cost; `better-sqlite3` was tried
  first but needs Python + native build tools that aren't set up on this
  machine). Images are uploaded via `multer` and stored as files under
  `server/uploads/`, referenced by URL from the todo record.
- **API**: `GET/POST /api/todos`, `PATCH/DELETE /api/todos/:id`. POST and
  PATCH accept `multipart/form-data` (title, description, status, and an
  optional `image` file).

## Notes on going further

- The 66 tools in the registry above are client-side only, by design — no
  server cost, no data leaves the browser.
- The Todo Board is the template for adding more backend-powered features:
  give it its own route and folder (not the tools registry), its own API
  routes under `server/routes/`, and reuse the same `lowdb` instance or add
  a new JSON file/collection as needed.
