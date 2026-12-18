# Step 3 — Central state, explained line by line

Plain CSS. React + JavaScript (.jsx). No Tailwind.

## The idea in one line

There is ONE `campaign` object. Content edits it, Styling edits it,
Preview only reads it. Change it once, both sides update at once —
that is why there is no Save button.

```
App.jsx holds campaign
   ├── EditorPanel → ContentPage / StylingPage  (read + edit)
   └── PreviewPhone                              (read only)
```

## The files

### src/data/defaultCampaign.js — the starting data
```js
const defaultCampaign = {
  questions: [ { id, title, subtitle, options, showComments, submitButtonText } ],
  styling:   { backgroundColor, questionTitle: { color, fontSize } },
  thankYou:  { enabled, title, subtitle, buttonText },
}
```
- `questions` is a list. Each question is one object in that list.
- `styling` and `thankYou` are separate sections, so later steps can
  grow them without touching the questions.
- This file has no React in it — it is just plain data. App imports
  it once as the starting value.

### src/App.jsx — where the state lives
```js
const [campaign, setCampaign] = useState(defaultCampaign)
```
- `campaign` is the current value, starting from `defaultCampaign`.
- `setCampaign` is the only way to change it.

```js
const updateQuestion = (id, changes) => {
  setCampaign((prev) => ({
    ...prev,
    questions: prev.questions.map((q) =>
      q.id === id ? { ...q, ...changes } : q
    ),
  }))
}
```
This is the most important function in the whole project. Read it
inside out:
- `setCampaign((prev) => ...)` — `prev` is the old campaign. We build
  a NEW one from it. Never change `prev` directly.
- `...prev` — the spread operator. It copies every field of the old
  object into the new one.
- `questions: prev.questions.map(...)` — `map` makes a NEW list by
  going through every question once.
- `q.id === id ? { ...q, ...changes } : q` — if this is the question
  we want, copy it and overwrite only the fields in `changes`
  (for example `{ title: 'New title' }`). Every other question is
  returned unchanged.
- React sees a new object, so it re-renders App, EditorPanel and
  PreviewPhone — all from one change.

Why not just do `campaign.questions[0].title = '...'`?
React would not notice the change, because the object is the same
one. Making a new object is how React knows to update the screen.

```js
<EditorPanel campaign={campaign} updateQuestion={updateQuestion} />
<PreviewPhone campaign={campaign} />
```
Both sides get the SAME object as a prop. The editor also gets the
function to change it. The preview does not — it only reads.

### src/components/EditorPanel.jsx — passing it along
```js
function EditorPanel({ activeTab, onTabChange, campaign, updateQuestion })
```
It receives `campaign` and `updateQuestion` from App and passes them
to the open page. It changes nothing itself. Passing props down
through a middle component like this is called "prop drilling".

### src/pages/ContentPage.jsx — reading the state
```js
{campaign.questions.map((q) => (
  <li key={q.id}>Question {q.id}: {q.title}</li>
))}
```
`map` turns the questions list into a list of `<li>` items.
`key={q.id}` helps React tell the items apart — always use a stable
id, never the list position, as the key.

Step 4 will add inputs here that call `updateQuestion(id, { title })`.

### src/pages/StylingPage.jsx — reading the styling
It only shows the values for now:
`campaign.styling.backgroundColor` and
`campaign.styling.questionTitle.color / fontSize`.
Steps 7–9 add the inputs that edit them.

### src/components/PreviewPhone.jsx — reading the same state
```js
const firstQuestion = campaign.questions[0]
```
For Step 3 it always shows Question 1. Step 10 adds Next / Back
so you can move through all questions.

```js
<div style={{ backgroundColor: campaign.styling.backgroundColor }}>
<h3 style={{ color: ..., fontSize: ... }}>{firstQuestion.title}</h3>
```
`style={{ ... }}` is an inline style. The double braces are:
outer `{ }` = "this is JavaScript inside JSX", inner `{ }` = the
style object. We use inline styles here (not a CSS class) because
the values come from state and can change at any time — a class
name cannot hold a colour the user just picked.

Try it: change the title in `defaultCampaign.js`, save, and both
the Content list on the left AND the phone on the right change.

## How to run it

```bash
cd appversal-survey-builder
npm run dev
```
Open the URL Vite prints (usually http://localhost:5173).

## Verified

`npm run build` passes.

## Next

Step 4 — Content: Introduction. One input for the number of pages
that creates / removes Question sections, and inputs to edit each
question's title, subtitle and options.
