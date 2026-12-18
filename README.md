# Survey Campaign Builder

A simplified Survey Campaign Builder. Configure a survey from the
**Content** and **Styling** tabs on the left, and see a **live mobile
preview** on the right that updates instantly — no Save button.

## Tech Stack

- React 19 + JavaScript (JSX, no TypeScript)
- Vite
- Plain CSS (no Tailwind)

## Setup Instructions

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

Build for production:

```bash
npm run build
npm run preview
```

## How it works

One `campaign` object in `src/App.jsx` is the single source of truth:

```js
campaign = {
  questions: [{ id, title, subtitle, options, showComments, submitButtonText, logic }],
  styling: { backgroundColor, cornerRadius, delaySeconds, backdrop, questionTitle, subtitle, options, comment, ctaButton, crossButton, thankYouTitle, thankYouSubtitle, thankYouImage, thankYouButton },
  thankYou: { enabled, mediaUrl, mediaName, mediaType, title, subtitle, buttonText, redirectType, redirectUrl },
}
```

Content edits it, Styling edits it, Preview only reads it. Every change
is made by creating a new object with `...` spread, so React re-renders
both sides at once.

## Features

**Content**
- Introduction: number of survey pages (1–10) creates / removes questions
- Per question: title, subtitle, options (min 2, add / delete, unlimited), additional comments toggle, mock conditional logic (if option X, go to question Y), submit button text
- Thank You page: enable / disable, media upload (PNG, JPG, JPEG, GIF, Lottie .json), title, subtitle, CTA button text, redirect (None / URL)

**Styling**
- Appearance: background colour, corner radius (4 corners), delay in seconds, backdrop colour + opacity
- Question title & subtitle: colour, font, size, weight, bold / italic / underline, alignment, margins
- Options: radio / checkbox / filled / alternative layout, height, bullet + option spacing, corner radius, separate selected / unselected styling
- Additional comment, CTA button (full width, colours, font, height, width, radius, alignment), cross button (enable, style, colours, size)
- Thank You: title, subtitle, image size, button styling

**Live Mobile Preview**
- Shows one question at a time, with Back / Next, option selection, comments box (only if enabled), cross button to close, delay before it appears, backdrop behind the phone
- Mock logic jumps to the chosen question; last question goes to the Thank You page (or a simple end screen if it is disabled)
- Thank You CTA opens the redirect URL in a new tab when set

## Folder Structure

```
src/
  App.jsx                 # central campaign state + layout
  main.jsx                # entry point
  index.css               # global + shared editor styles
  App.css                 # main layout styles
  data/
    defaultCampaign.js    # starting campaign data
  pages/
    ContentPage.jsx       # Content tab
    StylingPage.jsx       # Styling tab
  components/
    EditorPanel.jsx       # left tabs
    PreviewPhone.jsx      # live mobile preview
    QuestionEditor.jsx    # one question's editor
    TextStyleEditor.jsx   # title / subtitle style editor
    fields.jsx            # reusable text / number / colour / select / toggle inputs
```

Step-by-step notes: `STEP-1-NOTES.md`, `STEP-2-NOTES.md`, `STEP-3-NOTES.md`, `STEP-4-TO-10-NOTES.md`

## Deployment Link

Add the Vercel / Netlify URL here after deploying.
