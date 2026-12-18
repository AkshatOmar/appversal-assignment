# Step 2 — Main layout, explained line by line

Plain CSS, as you asked. No Tailwind. React + JavaScript (.jsx).

## What you see now

Left side: an editor with two tabs — Content and Styling. Clicking a tab
switches the page below it.
Right side: a phone frame. It is empty for now — Step 10 fills it with
the real live preview.

On a small screen the phone moves below the editor.

## The files

### src/App.jsx — the main component
```js
import { useState } from 'react'
```
`useState` is React's way to remember a value that can change.
Here it remembers which tab is open.

```js
const [activeTab, setActiveTab] = useState('content')
```
- `activeTab` is the current value. It starts as `'content'`.
- `setActiveTab` is the function that changes it.
- When you click Styling, we call `setActiveTab('styling')`, React
  re-renders, and the Styling page appears.

```js
<main className="layout">
  <section className="editor">
    <EditorPanel activeTab={activeTab} onTabChange={setActiveTab} />
  </section>
  <section className="preview">
    <PreviewPhone />
  </section>
</main>
```
- `activeTab={activeTab}` passes the current tab down as a prop.
- `onTabChange={setActiveTab}` passes the change function down, so the
  child button can change the parent's state. This is called
  "lifting state up" — the state lives in App, both sides can use it.
- `PreviewPhone` needs no props yet. In Step 3 it will receive the
  campaign data as a prop.

### src/components/EditorPanel.jsx — the left side
```js
<button onClick={() => onTabChange('content')}>Content</button>
```
Clicking calls the function App passed down, with `'content'`.

```js
className={activeTab === 'content' ? 'tab active' : 'tab'}
```
If this tab is the active one, add the `active` class so it looks
selected (black background). Otherwise just `tab`.

```js
{activeTab === 'content' ? <ContentPage /> : <StylingPage />}
```
A simple if: show ContentPage when the tab is Content, else StylingPage.

### src/pages/ContentPage.jsx and src/pages/StylingPage.jsx
Placeholder pages for now — just a heading and one line.
Steps 4–6 fill in ContentPage, Steps 7–9 fill in StylingPage.
They live in `pages/` because each one is a whole tab page.

### src/components/PreviewPhone.jsx — the right side
Only the phone shape for now: a white box with a thick black border
and rounded corners. Step 10 puts the real question, options and
buttons inside it.

### src/App.css — the layout styles
```css
.layout { display: flex; gap: 24px; }
.editor { flex: 1; }
.preview { width: 380px; flex-shrink: 0; }
```
`flex` puts editor and preview side by side. The editor takes all
remaining space, the preview stays 380px wide and never shrinks.

```css
@media (max-width: 800px) {
  .layout { flex-direction: column; }
  .preview { width: 100%; }
}
```
On screens narrower than 800px, stack them vertically instead.

### src/components/EditorPanel.css and PreviewPhone.css
One CSS file per component — the pattern we keep. EditorPanel.css
styles the tabs, PreviewPhone.css styles the phone frame.

## How to run it

```bash
cd appversal-survey-builder
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).
Click Content / Styling and watch the left side switch.

## Verified

`npm run build` passes.

## Next

Step 3 — the central state: one `campaign` object in App.jsx that
Content, Styling and Preview will all share.
