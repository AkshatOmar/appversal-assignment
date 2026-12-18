# Steps 4–10 — All remaining features, explained simply

Plain CSS. React + JavaScript (.jsx). No Tailwind. Nothing extra
beyond what the assignment asks for.

## Step 4 — Content: Introduction

`App.jsx` — `setNumberOfPages(n)`:
- Clamps to 1–10, then if the new number is bigger, adds blank
  questions with `makeQuestion(id)`. If smaller, `slice(0, n)`
  removes questions from the end.
- `ContentPage.jsx` has one NumberField for it. Type 3 → Question
  1, 2, 3 appear. Type 2 → Question 3 disappears.

## Step 5 — Content: Question page

`components/QuestionEditor.jsx` — one editor per question:
- Title / Subtitle: text inputs → `updateQuestion(id, { title })`.
- Options: a list of text inputs. `addOption` appends
  `Option ${length + 1}`. `deleteOption` removes one, but only if
  more than 2 remain (min 2). `updateOption` changes one option
  by its index, using `map`.
- Additional comments: a Toggle → `showComments`. The preview
  shows a textarea only when this is on.
- Logic (mock): a Toggle, then two dropdowns — "If user picks"
  and "Go to question". Stored as `q.logic = { enabled, ifOption, goTo }`.
  The preview's `goNext()` checks it (see Step 10).
- Submit button text: a text input.

## Step 6 — Content: Thank You page

`ContentPage.jsx`, bottom section:
- Toggle `thankYou.enabled`. Everything below only shows when on.
- Upload: `<input type="file" accept=".png,.jpg,.jpeg,.gif,.json">`.
  `URL.createObjectURL(file)` makes a temporary URL the preview
  can show as an `<img>`. A `.json` file is treated as Lottie and
  shown as a labelled box (no Lottie player added — the assignment
  only asks for upload support).
- Title, subtitle, CTA button text: text inputs.
- Redirect: dropdown None / URL. If URL, a text input for the URL.
  The preview CTA opens it with `window.open(url, '_blank')`.

## Step 7 — Styling: Appearance

`pages/StylingPage.jsx`, Appearance section:
- Background colour → `styling.backgroundColor`, applied to the
  phone with `style={{ backgroundColor }}`.
- Corner radius: 4 number inputs → `cornerRadius.topLeft` etc.,
  applied as the phone's 4 border radii.
- Delay: seconds → `styling.delaySeconds`. Preview uses
  `setTimeout` in a `useEffect` to hide itself for that long.
- Backdrop: colour + opacity (0–1). Preview converts the hex
  colour to `rgba(r, g, b, opacity)` and puts it behind the phone.

`updateStyling(path, value)` in App.jsx is the generic helper:
`setByPath` splits `'questionTitle.color'` on `.`, copies each
level with `...`, and sets only the last field. That is how one
function can update any nested styling field.

## Step 8 — Styling: Text and Options

`components/TextStyleEditor.jsx` is reused for Question Title,
Subtitle, Thank You Title and Thank You Subtitle:
- Colour, font family (dropdown), font size, font weight,
  Bold / Italic / Underline toggles, alignment, margins (4 sides).
- `textStyleToCss()` turns that object into a React inline style:
  `fontWeight: bold ? 700 : fontWeight`, `fontStyle: italic ?
  'italic' : 'normal'`, `textDecoration: underline ? 'underline' : 'none'`,
  plus colour, size, alignment and margins.

Options section:
- Layout dropdown: radio / checkbox / filled / alternative.
  The preview adds a class `layout-radio` etc. and draws the
  bullet differently (checkbox shows ✓ when selected).
- Height, bullet spacing, option spacing, corner radius.
- Selected vs Unselected: each has border colour, text colour,
  background colour, border width, font size. The preview's
  `optionStyle(isSelected)` picks one of the two and builds the
  inline style for that option button.

Additional comment styling: border / text / background colour,
border width, font size — applied to the preview textarea.

## Step 9 — Styling: Buttons and Cross

CTA button section: full-width toggle, border / text / background
colour, font size, height, width (used only when not full width),
border width, 4 corner radii, alignment.
`ctaStyle()` in the preview builds the inline style, handling
both a single corner-radius number (Thank You button) and a
4-corner object (CTA button).

Cross button: enable toggle, style dropdown (default / circle /
square / minimal), cross colour, fill colour, stroke colour, size.
The preview shows a × button in the top-right of the phone;
clicking it closes the preview (with a Reopen button).

Thank You styling: title + subtitle reuse `TextStyleEditor`,
image width / height, and a Thank You button with the same
fields as the CTA button (full width, colours, size, radius).

## Step 10 — Live Preview

`components/PreviewPhone.jsx` — it only reads `campaign`:
- Local state only: `index` (which question), `selected`
  (`{ questionId: option }`), `comment`, `showThankYou`,
  `closed`, `visible` (for the delay).
- Next: `goNext()` first checks logic — if enabled and the
  picked option matches `ifOption`, it jumps to `goTo`.
  Otherwise it goes to the next question, or to Thank You
  on the last one. Submit is disabled until an option is picked.
- Back button goes to the previous question.
- All styling from Steps 7–9 is applied here with inline
  styles, so any change on the left shows at once.

## What was deliberately NOT added

No backend, no database, no save / publish flow, no Lottie
player library, no extra pages — the assignment asks for a
front-end builder with a live preview, and that is what this is.

## Verified

`npm run build` passes.

## Still to do (Step 11)

Push to GitHub and deploy on Vercel, then put the live URL in
the README. Say the word and I will do that next.
