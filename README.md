# Working Hours Web App (static HTML)

An Express application serving three static HTML pages (Home, Our Services,
Contact us) that is only accessible **Monday to Friday, 9:00–17:00**. Outside
those hours a styled "closed" page is shown.

## Tech
- **Express** — server, routing, and `express.static` for serving files
- **Plain HTML** — one file per page in `public/` (no template engine)
- **Custom middleware** — checks the request time and blocks access outside working hours
- **CSS** — styling in `public/css/style.css`

## Run
```bash
npm install
npm start
```
Then open http://localhost:3000

## Project structure
```
working-hours-app/
├── server.js              # Express server + workingHours middleware
├── package.json
└── public/
    ├── home.html          # served at /
    ├── services.html      # served at /services
    ├── contact.html       # served at /contact
    ├── closed.html        # shown outside working hours
    └── css/style.css      # styles
```

## How the time check works
The `workingHours` middleware runs before the routes:
- Requests to `/css/...` are always allowed, so the closed page stays styled.
- Otherwise it reads the server's current day and hour. Allowed: Monday (1)
  through Friday (5), hours 9 up to (but not including) 17.
- If allowed, the request continues; otherwise it serves `closed.html` with a
  403 status.

## Note on the navbar
Without a template engine, the navbar markup is repeated in each HTML file, and
the active page is marked directly with `class="active"`. Editing the nav means
updating all three files — that's the tradeoff for dropping the template engine.
