# Step 1 — Setup, explained line by line

Plain CSS, as you asked. No Tailwind installed. The assignment allows
CSS / Tailwind / SCSS, so plain CSS is fine for submission.

## What was created

`npm create vite@latest appversal-survey-builder -- --template react`
made the project. Then the demo content (counter, logos) was removed.

## The files

### package.json
- `"react"` and `"react-dom"` — the library that builds the UI.
- `"vite"` — the tool that runs the app while you develop (`npm run dev`)
  and builds it for deployment (`npm run build`).
- `"scripts"`: `dev` starts the local server, `build` makes the
  production version, `preview` lets you check that build locally.

### index.html
The one HTML page. It has `<div id="root"></div>` — an empty box.
React fills this box with your app.

### src/main.jsx — the entry point
```js
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
- `document.getElementById('root')` finds the empty box in index.html.
- `createRoot(...).render(<App />)` puts your App component inside it.
- `import './index.css'` loads the global styles.
- `StrictMode` is a React helper that warns about mistakes while
  developing. It changes nothing in the final app.

### src/App.jsx — the main component
Right now it only shows a heading and two lines of text. In Step 3
this is where the one central state object will live:
```js
campaign = { questions: [], styling: {}, thankYou: {} }
```
Content, Styling and Preview will all use that same object.

### src/index.css — global styles
Loaded once, from main.jsx. Only page-wide rules: box sizing, body
margin, font, background and text colour.

### src/App.css — App-only styles
Loaded from App.jsx (`import './App.css'`). Only styles the `.app`
box, its heading and its text. One CSS file per component is the
pattern we will keep — it is why plain CSS stays easy to follow here.

### src/components / src/pages / src/data — empty folders for now
- `components/` — reusable pieces (editor tabs, preview phone, buttons)
- `pages/` — Content page, Styling page, Preview page
- `data/` — default survey data (starting questions, styling)

## How to run it

```bash
cd appversal-survey-builder
npm install     # downloads React and Vite (once)
npm run dev     # starts the local server
```

Open the URL Vite prints (usually http://localhost:5173). Edit any
file, save, and the page updates instantly — that is Vite's hot reload,
and it is what will make the live preview feel instant later.

## Verified

`npm run build` passes — the project builds cleanly with plain CSS.
