# SwimNotes

A report-card helper for swim instructors. Pick a class level, choose two
strengths and one area for growth (the "sandwich method"), and the app assembles a
comment from pre-written wording for each skill. Everything runs in the browser: no accounts, no server, no API keys, and no data leaves the device.

Live site: https://d4niel-devs.github.io/swimnotes/

## How comments are built

`intro, strength 1, area for growth, strength 2, closing`

- For each skill, the phrase bank holds its proper name (such as "the back glide"), 2 or 3 descriptions of what it looks like done well, and 2 things to try next.
- These are placed into one of 3 sentence styles per voice. Each style's sentences are written to follow one another, so a comment reads as one paragraph and every skill is named.
- Wording is picked at random; **Regenerate** and **Generate all comments** avoid repeating it between classmates. In a large class where many swimmers share a skill, some sentences will repeat.
- Optional note fields under Strength 1, Strength 2, and Area for growth are added right after that part of the comment.
- Voice follows the level: Parent & Tot (about the child, with next steps for the parent), Preschool / Swim For Life 1-8 (about the swimmer by name), Swim For Life 9-11 and Youth & Adult (addressed as "you").
- Student names are always capitalized, and comments use the first name only.
- Each student has an optional **Gender** toggle (shown for levels whose comments name the swimmer). Leave it off for "they" and "their", or press **Male** or **Female** to use "he/his" or "she/her". Press the same button again to clear it.

## Generated comments and PDF

**Generate all comments** scrolls to a "Generated comments" section (`Name:` then the comment).
**Download PDF** saves those comments on A4 pages as dashed-border slots (389 pt wide, at least 170 pt tall, Times 12 pt,
1.5 line spacing, four per page), matching the Word report-card template. A comment longer than a slot makes that slot taller.

## Choosing skills

Skills are listed under headings such as **Entries and exits**, **Kicks** and **Strokes and swimming**. A skill already picked for one of a swimmer's three choices is greyed out in the other two. Every dropdown also offers **None**, which leaves that sentence out (a typed note for it is still included). The area for growth also offers **Keep practising**, a general next step for a swimmer who has no particular skill to work on. Each skill's `group` in `data/*.js` sets its heading (see `SKILL_GROUPS` in `generate.js`).

## Multiple classes

Use **Add another class** to work on several classes in one session. Each class has its own level and students (choose its level with the level buttons while its tab is selected) and an optional name, such as "Tuesday 5 pm". **Generate all comments** writes every student in every class, and the Generated comments section groups them by class.

- **Copy all** includes each class name as a heading; each class also has its own **Copy** and **PDF** buttons.
- **Download PDF** with several classes makes one file where each class starts on a new page, with the class name printed small in the top margin above the first slot. A class's own **PDF** button makes the exact single-class layout.

## File structure

```
index.html            page markup
styles.css            styling (design tokens, light and dark themes)
script.js             interface logic (classes, students, results, copy, PDF)
generate.js           connects the UI to the comment engine
compose.js            comment-assembly engine (no DOM)
pdf.js                PDF export (no libraries), laid out like the Word report-card template
data/phrases.js       sentence styles, intros, closings and "Keep practising" wording
data/*.js             per-level skills: name, descriptions and next steps
fonts/                self-hosted DM Sans and DM Serif Display (OFL licence)
```

## Editing the phrase bank

Each skill looks like:

```js
{ label: "Float on back (5 sec.)",
  group: "Floats, glides and rolls",
  term: "the back float",                    // the skill's proper name, used inside sentences
  did: [                                     // 2 or 3: what it looked like, starting with an "-ing" word
    "lying calmly on {their} back with {their} ears in the water for 5 seconds", "..."
  ],
  tip: [                                     // 2: one thing to try, starting with a plain verb
    "rest {their} head back until {their} ears are in the water", "..."
  ] }
```

Tokens follow the Gender toggle (and become "you" for older swimmers): `{he}`, `{He}`, `{him}`, `{their}`, `{themself}`, `{name}`.
Verbs that change with "they" or "you" use `{is}`, `{was}`, `{has}`, `{s}`, `{es}` and `{ies}`, as in `{he} get{s}` or `{he} reach{es}`.
In Parent & Tot, `{he}` means the child, and "you" in a next step means the parent.

Writing rules:
- Use the real swimming term (treading water, back glide, whip kick) and add a few plain words where a parent may need them, such as "small hand circles (sculling)".
- Each description and next step must be concrete and match the test sheet's "must see" points.
- Do not repeat the skill's name inside its descriptions.
- Say "lifejacket" rather than PFD.

The skill `label`s follow the curriculum test-sheet wording (they still say "PFD") because they drive the dropdowns; `term` is the name that appears in the comment. Where a test sheet combines positions or strokes in one line (front and back floats, for example), each one is listed separately so it can be commented on by itself, and its `term` names that position or stroke. Rolls in both directions, moving forwards, backwards and sideways, and fitness sequences such as Swim to Survive and interval training stay as one skill.

## Design notes

- One accent (pool blue), cool neutrals, light and dark themes from the same tokens
  (`prefers-color-scheme`). Reduced-motion preferences are respected.
- Icons are inlined from [Phosphor Icons](https://phosphoricons.com) (MIT licence).
- Fonts are self-hosted: DM Sans and DM Serif Display (SIL Open Font Licence).
- Accessibility: labelled form controls, keyboard-operable level buttons, visible
  focus rings, inline error messages, live-region announcements, and undo when
  removing a student.

## Security, privacy and licence

- [SECURITY.md](SECURITY.md): how to report a problem, and what the application does and does not do.
- [PRIVACY.md](PRIVACY.md): where student names and notes go (nowhere: they stay in the browser) and how to verify it.
- [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md): the fonts and icons included, and their licences.
- [LICENSE](LICENSE): all rights reserved.

The page ships with a strict Content-Security-Policy: scripts, styles, fonts and images only from the site itself, and no outgoing connections.

## Run locally

Open `index.html` in a browser, or serve the folder (`python -m http.server`).
Works as-is on GitHub Pages.
