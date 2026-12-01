# Cursor prompt: homepage clarity pass (1 Dec 2026)

Approved copy source: Luke's Claude Doc "lil' bird homepage copy: clarity pass". This prompt is the complete build list. Every word in quotes below is final copy: use it exactly.

## Goal and rules

The goal is clarity for a first-time visitor: who lil' bird is for, what changes for them, and one obvious first step. It is not a redesign.

- File: `index.html` (plus `js/lilbird-home.js` only where a section's script needs updating). No other pages in this pass.
- Keep the existing design system, classes, animations (`reveal`), day/night theming, art, chat widget and newsletter embed. Reuse existing components; add the minimum new CSS needed for the "Where to start" rows, matching current type and spacing.
- No em dashes in new copy. Client quotes keep their own punctuation.
- Never show First Flight's $299 price or the IMREADY code on this page. Keep the existing booking link `/first-flight/book.html?code=IMREADY` so checkout stays at $149.
- Don't show session lengths for First Flight or focused coaching.
- Use "chemistry call" (never "discovery call") in visible text. The link stays `/book.html#discovery`.
- Keep the wording "Let's discover you" for the Inner Compass entry everywhere on this page. Don't rename it "Inner Compass" in links or buttons.

## Page order (new)

1. Nav
2. Hero
3. **Where to start** (new)
4. Quote ticker (moved up, new quotes)
5. Meet Luke (shorter)
6. Trust
7. Rocks (unchanged)
8. Ways in: the pathfinder section, reworked
9. The Nest showcase, reworked, now after Ways in
10. Letter (unchanged)
11. Final CTA
12. Footer (unchanged)

## 1. Nav

- `.nav-wordmark-tag`: "life change coaching" (was "life and transition coaching"). It's displayed in caps by CSS.
- Desktop dropdown "Explore": unchanged.
- Rename the "Offerings" dropdown button to "Ways in". Items in this order:
  - "First Flight" → `/first-flight/book.html?code=IMREADY`
  - "Solo" → `/solo/`
  - "Life Change Intensive" → `/intensive/`
  - "Focused coaching" → `/coaching/book.html`
  - "Chemistry call" → `/book.html#discovery`
- "The Nest" link: unchanged.
- `.nav-cta` (header button): "Book a chemistry call" (short form on small screens: "Chemistry call") → `/book.html#discovery`.
- Mobile menu panel (`#nav-menu-panel`): mirror the same. Rename the "Offerings" group to "Ways in" with the same five items. The "Start here" group lists "Book a chemistry call" (`/book.html#discovery`), "Let's discover you" (`/inner-compass/`) and "Your personal dashboard" (`/nest/`).

## 2. Hero

Day and night differ only in the headline.

- Small label above the headline (add a `.section-label`-style eyebrow in the hero): "Life change coaching"
- `#hero-headline`:
  - `data-day` (and the default HTML): "Who were you before life got heavy?" then on its own line, in the `<em>` style: "They're still in there."
  - `data-night`: **keep as it is today**: "Are you ready for Sunday night" / `<em>`"to feel good again?"
- `#hero-sub` (same text in `data-day` and `data-night`): "lil' bird helps you get back in touch with how you're wired and what lights you up, then take real steps toward what's next."
- Keep `#hero-areas`, reordered so career comes first: "Career · Relationships · Passion & purpose"
- `.hero-actions`:
  - Primary button (`.btn-primary`): "Book a free chemistry call →" → `/book.html#discovery`
  - `.hero-cta-note`: "30 minutes · no pitch · most people start here"
  - New secondary line: "Not ready to talk? Let's discover you →", linking "Let's discover you →" to `/inner-compass/`, followed by "free · about 15 minutes" in the note style.
  - Keep `.hero-text-link` "Your personal dashboard →" → `/nest/`, as it is today.

## 3. Where to start (new section, straight after the hero)

Three short rows, not a card grid: each row is one sentence plus one button.

- Label: "Where to start"
- Heading: "Pick the one that sounds like you."
- Rows:
  1. "I'm stuck and want a clear next step, with Luke beside me." Button: "First Flight →" (scrolls to the First Flight card in Ways in)
  2. "I'd rather go deep, at my own pace." Button: "Solo →" (scrolls to the Solo card)
  3. "I'm ready for a real reset, not a tweak." Button: "Life Change Intensive →" (scrolls to the Intensive card)
- Under the rows, quiet text: "Not sure which? That's what the free chemistry call is for." Link "the free chemistry call" to `/book.html#discovery`.
- Give each Ways in card an id (`#start-first-flight`, `#start-solo`, `#start-intensive`) for these buttons. If the pathfinder script controls which tier is active, make the scroll also activate that tier.
- On phones the rows stack: sentence above, button below, full width.

## 4. Quote ticker

Move `.quote-ticker` to sit directly after Where to start, before Meet Luke. Replace the six items, in this order (exact text, names as shown):

1. "I was dealing with a tough transition — moving across the country, figuring out my career path, and dealing with post-lock-in emotional fatigue." / Wanda L
2. "I've reached a greater work/life balance, more confidence, and a clear vision for my future." / Deb B
3. "An important breakthrough was realising the calling didn't have to be about duty." / Ed Barker
4. "His coaching gave me the clarity, tools, and confidence to lead with purpose." / Confidence Udegbue
5. "I uncovered blind spots, gained practical tools, and felt recognised for who I was becoming." / Nathan Dunn
6. "Judgement doesn't exist with him and he has no agenda." / Goodwyn D

Check the ticker script still loops and duplicates correctly. Wanda's quote is longer, so make sure it doesn't clip on phones.

## 5. Meet Luke (`#meet-luke`)

- Label stays "why lil' bird".
- Heading: "Hi, I'm Luke." then in `<em>`: "I've been stuck too."
- Replace the three `.luke-body` paragraphs with two:
  1. "Through many seasons of my life I've found myself lost, stuck, and at times I'd forgotten who I was. It took a coach coming alongside me to help me rediscover the curious little boy who once packed his Big Bird toy in a backpack and set off on an adventure. Your story will be different, but I'm willing to bet you have your own rocks."
  2. "I built lil' bird to help you see yourself again: how you're wired, your story, the weird kaleidoscope that made you *you*. We don't take ourselves too seriously, but we take coaching, and your highest good, very seriously."
- Keep the photos and "More about Luke →".

## 6. Trust (`#trust`)

- Label: "my bias is you" (was "what you can count on")
- Heading unchanged: "Safety first." / "Then the real work."
- Item 2: "Your data, your Nest." / "Your answers and reflections are yours."
- Item 4: "Coaching, not therapy." / "We'll say if you need a clinician." (replaces "Coaching ≠ therapy.")
- Items 1 and 3 unchanged.

## 7. Rocks (`#the-story`)

No change.

## 8. Ways in (rework `#pathfinder`; place it before the Nest showcase)

Change the section id to `ways-in`, or add an anchor, so the nav can link to it. Keep the pathfinder layout and tier images, with three tiers.

- Label: "ways in"
- Heading: "Three ways in." then in `<em>`: "One place to keep going."
- Intro paragraph: remove ("Step into a room with a coach…").
- Tier 1 (`#start-first-flight`). Keep the existing image.
  - `tier-act`: "Stuck or curious? Start here." · `tier-name`: "First Flight" · `tier-sub`: remove.
  - Row `pf-name`: "First Flight · $149 · for first-timers"
  - Row `pf-desc`: "A first session with Luke. Your story mapped, what's going on named, and one next move you'll actually take."
  - Button: "Book →" → `/first-flight/book.html?code=IMREADY`
- Tier 2 (`#start-solo`), **replacing the Coaching tier**. Keep the tier-2 image unless a better existing one fits.
  - `tier-act`: "Go deep at your own pace." · `tier-name`: "Solo"
  - Row `pf-name`: "Solo · $197 once · lifetime access"
  - Row `pf-desc`: "Eight guided sessions with an AI coaching guide shaped by Luke's method, tools built into each one, and a Full Flight Plan you keep."
  - Button: "See Solo →" → `/solo/`
- Tier 3 (`#start-intensive`):
  - `tier-act`: "Ready for a real reset." · `tier-name`: "Life Change Intensive"
  - Row `pf-name`: "Life Change Intensive · group $2,499 · one-to-one $4,999"
  - Row `pf-desc`: "Forty-eight hours in a small group, the full Life Change arc, and a clear next chapter. Prefer it one-to-one? That path is there too."
  - Button: "See the Intensive →" → `/intensive/`
- Under the tiers, replacing the stage captions' coaching references, one line: "Already working with Luke? Focused coaching is $349 a session, when something specific needs working through." with "Book focused coaching →" → `/coaching/book.html`.
- Update the visual captions in `js/lilbird-home.js` (e.g. "Stage one · First Flight") to: "First Flight", "Solo", "Life Change Intensive". Drop the "Stage one/two/three" wording.
- Keep the chat note ("Quick questions while you browse? Tap the bird…").

## 9. The Nest showcase (`#paths`, now after Ways in)

- Label: "the nest · your personal dashboard"
- Heading: "Where your next step lives." (one line; `<em>` on "next step lives" if the style needs a second span)
- Lede (fixes the typo): "Whatever you start with, your Nest holds what you discover and the next step you chose, so it doesn't fade after the session ends."
- Keep the Nest screenshots.
- **Two tiers. Remove the Nest Premium card.**
  - Free:
    - kicker: "Find your bearings" · name: "Nest" · price: "Free"
    - body: "A place to start, at your own pace."
    - list: "Your full Let's discover you read" · "My Journey and short exercises" · "The Glow Map and a getting-started workbook" · "Coaching notes in your inbox"
  - Nest Plus (`is-featured`):
    - kicker: "Keep moving between sessions" · name: "Nest Plus" · price: "$7.99/mo"
    - body: "Everything free, plus:"
    - list: "My Guide, an AI guide shaped by Luke's coaching" · "Life Canvas to track how life is going" · "Career Crossroads" · "Relationship Dynamic and the Roots & Wings workbook"
    - small line under the price: "Cancel anytime"
- CTA: "Open your free Nest →" → `/nest/`. Quiet link: "Or start with a free chemistry call" → `/book.html#discovery`.

## 10. Letter

No change.

## 11. Final CTA

- Heading unchanged: "Ready to stop" / "looping alone?"
- Body: "If something here hit, let's talk. Thirty minutes, no pitch, just a chance to see whether we're a good fit for getting you unstuck."
- Button: "Book a free chemistry call →" → `/book.html#discovery`

## 12. Footer

No change. The links stay: About Luke · Articles · Your personal dashboard · Let's discover you · Book · Privacy · Site feedback.

## Head tags

Remove Melbourne from the homepage for now.

- `<title>`: "Life Change Coaching · Bay Area | lil' bird"
- `meta description`, `og:description`, `twitter:description`: "Stuck in your career, your relationships, or the season you're in? Life change coaching with Luke Haythorpe, in the Bay Area and online. Start with a free chemistry call."
- `og:title` and `twitter:title`: "lil' bird | Life change coaching with Luke Haythorpe"
- JSON-LD: `areaServed` becomes `["San Francisco Bay Area", "Worldwide"]` (drop "Melbourne"). Change any "life and transition coaching" to "life change coaching".

## Ship together: Inner Compass full read is free

The Nest card says the full read is free, so deploy this in the same release:

- Remove the $2 unlock from the Inner Compass. Every section of the read shows for free, for signed-in and signed-out users, with no payment step.
- On `/inner-compass/`, replace "Your two types and a first look are free; the full read is $2." with "Free · about 15 minutes. Your full read is free."
- Nest Plus no longer lists "full Inner Compass" anywhere it's described (Nest sign-up tiers, Nest upgrade prompts). Keep any existing purchase records harmless (no refunds or errors for people who paid $2).
- Leave Nest Premium in the code but hidden everywhere public.

## Don't change in this pass

Booking page, formats page, Solo pages, Intensive pages, the Nest app itself (other than the Inner Compass and Premium items above), and Solo's internal session names. Those come in the next pass with their own approved copy. Claude stays off `index.html` while you build.

## Check before calling it done

- Desktop 1440 and phone 390, day and night: no clipped text, no horizontal scroll, the ticker loops, the pathfinder tiers switch, and the Where to start buttons scroll to and activate the right tier.
- No visible "discovery call", "transition coaching", "$299", "IMREADY", "90-minute", "45 min", "Nest Premium", "when open" or "Melbourne" anywhere on the homepage (including head tags and JSON-LD).
- Night mode shows "Are you ready for Sunday night to feel good again?"; day mode shows "Who were you before life got heavy?".
- Every button goes where listed above.
- Run the existing tests. Add a commit entry to `docs/LILBIRD-UPDATE-LOG.md`.
