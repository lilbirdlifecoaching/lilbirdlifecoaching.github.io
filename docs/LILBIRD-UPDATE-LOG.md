# Lil Bird Update Log

Use this as the fast-moving record of what changed, what is only local, what is deployed, and what still needs verification.

Status labels:
- `built in repo`
- `deployed`
- `deployment unverified`
- `concept only`

If a change touches pricing, booking, worker logic, or public copy, log it here.

**Nest debugging:** read `nest/NEST-AI-PAUSE-CHECKLIST.md` before suggesting SQL or code.

**Solo deploy:** all HTML/tools from `solo/` only — see `solo/README.md`. Worker API from `solo/worker-solo.js` (Cloudflare, not GitHub).

**Deep Profile deploy:** `Deep-profile Cursor Project/deep-profile.html` → `/deep-profile.html` (GitHub Pages). Assessment API from `Deep-profile Cursor Project/lilbird-assessment.js` (Cloudflare Worker `lilbird-assessment`, not GitHub). See `DEPLOY-LCI-CHECKLIST.md` § Inner Compass.

**Site chat deploy:** `lilbird-chat-cloudflare-worker.js` → Cloudflare Worker `lilbird-chat` (not GitHub).

---

## 2026-12-31 (Cursor) · Direction C on the remaining public pages

- `decision (explicit, Luke)` Put the new look on the rest of the public pages and take it live.
- `built in repo` Booking, About Luke, Our process, the journal, the quiz, Intensive, Retreat, First Flight, coaching, enrolment, privacy, the 404 page, Relationship Dynamic, Glow Map and the workbook pages now use the Direction C look: white page, black ink, one blue, and the ink bird. Styles are in `css/lilbird-ink-site.css`, the boot is `js/lilbird-ink-site.js`. These pages stay in day mode, like the homepage. Copy, prices, booking links, payments and assessment logic are unchanged. The homepage, Nest, Solo, tools and Inner Compass keep their own look. Undo: `git revert -m 1 6b8232a`.
- `deployed` Live on `main` as merge commit `6b8232a`. Checked booking, About, process, an article, the quiz start, Intensive, Retreat, First Flight, coaching, Nest, Solo and Inner Compass. `/book.html#discovery` still opens the free call. The quiz questions are readable. Tests are unchanged at 145 pass and 10 known failures.
- `deployment unverified` A real iPhone, and a finished payment or enrolment.

## 2026-12-29 (Cursor) · Urgent fixes: quiz, internal files, wording

- `decision (explicit, Luke)` Put the urgent fixes live.
- `built in repo` Fixed the unescaped apostrophe that stopped the start button in `am-i-ready-for-coaching.html`. The `exclude` list in `_config.yml` keeps docs, previews, scripts, art masters, SQL, Worker source, tests, fixtures and the old root `chat.js` off the site. The files stay in the repo, and new internal files outside those folders need adding to the list. "Discovery call" is now "chemistry call" (`#discovery` stays in links and ids), Melbourne is removed, and the Intensive enrolment pages say "Life Change Coaching". `lb-chat-safe.js` shows `**text**` as bold. Undo: `git revert -m 1 09d79d4`.
- `deployed` Live on `main` as merge commit `09d79d4`. The six listed internal addresses show the 404 page. The homepage, Nest, Solo, Inner Compass, booking, desk, `robots.txt`, `llms.txt` and `security.txt` load, and the live quiz starts. All three quiz outcomes were checked locally with outgoing requests blocked.
- Not changed: the `lilbird-chat` Worker still says "Discovery Call". The iCloud `lilbird-chat-cloudflare-worker.js` is older than the deployed version, whose source is `~/Projects/lilbird-chat-deploy/worker.js`. The Cal.com event title also still says "Discovery Call".

## 2026-12-29 (Cursor) · Direction C Inner Compass

- `decision (explicit, Luke)` Turn the Direction C Inner Compass look on for everyone, after fixing the night sun icon and three small layout issues.
- `built in repo` `INK_FOR_EVERYONE` is `true` in the head of `inner-compass/index.html`, separate from the Nest and Solo switch. Styles are in `css/lilbird-ink-compass.css` (`v=2`), behaviour in `js/lilbird-ink-compass.js`. The script wraps `goTo`, `renderQuizStep`, `quizNext`, `renderResults` and `renderCanvasResults` and replaces `drawReadShareCard`, so update it if those are renamed. Reads opened from the Nest get the new look too. `?look=valley` shows the One valley look for that tab. Questions, scoring, Worker calls, sign-in, Stripe and prices are unchanged. Undo: set `INK_FOR_EVERYONE` back to `false`.
- `deployed` Added switched off in `e0de09d` and `f08c072`, on for everyone in `659b1c1`. One real test run produced, saved and emailed a read. Copy link, Share, Save as image, Update my Canvas, history, Retake and Try again worked, and Nest Plus reached Stripe without paying. Checked the first screen and the saved read in a private window at 1440 and 390.
- `deployment unverified` A real iPhone, real VoiceOver, a signed-in Nest account and a real Solo launch token. The signed-in top bar and the Solo link were checked with stand-in data.

## 2026-12-28 (Cursor) · Direction C homepage

- `decision (explicit, Luke)` Put the Direction C homepage live, and seat the bird on the progress line in the Nest and Solo.
- `built in repo` Root `index.html` is the Direction C homepage. The previous homepage is saved at `docs/backups/index-before-direction-c.html`. Styles are in `css/lilbird-ink-home.css`, movement in `js/lilbird-ink-home.js`, pictures in `images/ink/`. Link preview: `images/ink/share-1200x630.jpg`. There is no night version and no switch. Prices and booking links are unchanged. The bird fix is `images/ink/bird-perch.webp` with the Nest, Solo and tool look files at `v=3`. The private preview page is removed. Undo: put `docs/backups/index-before-direction-c.html` back as `index.html`.
- `deployed` Live at `https://lilbird.life/` as commit `45c237d` (bird fix `e794947`, preview `98d4e5e`). Checked at 1440 and 390: the page has `index, follow` and the new share image, nothing is missing, Tag Manager, the signup form and the letters load, and chat gives a real reply. On the preview, both booking links opened the right pages and booking clicks registered. `book.html`, `about-luke.html`, articles and Inner Compass keep their current look.
- `deployment unverified` A real newsletter signup: Beehiiv refused the automated test (403), so it needs a signup by hand. A real iPhone was not checked.
- Known and left as is: the chat button covers part of "Next drawing" at 1024 and 360 when the page opens, and the "Uncertainty" rock label touches the left edge on phones. Site chat shows raw `**` marks and says "Discovery Call" rather than "Chemistry call".

## 2026-12-27 (Cursor) · Direction C Nest and Solo, on for everyone

- `decision (explicit, Luke)` Take the Direction C Nest and Solo look live. Inner Compass and the site wait for the next brief.
- `built in repo` `INK_FOR_EVERYONE` is `true`. `?look=now` still turns the new look off for that tab. `?look=ink` turns it back on. Asset versions on `lilbird-look.js` and the four `lilbird-ink-*.css` files are `v=2`. Homepage and Inner Compass are unchanged. Undo: set `INK_FOR_EVERYONE` back to `false`.
- `deployed` Live on `main` as commit `8abb460`. Checked `https://lilbird.life/nest/`, `/solo/`, and Glow Map with no `look` in the address: the new look is on, including Nest at 390. The Nest link on the homepage opens the new look. Glow Map sliders still move. `?look=now` shows the previous Solo page. The homepage is still One valley. Inner Compass is still One valley, Begin opens Star 1 of 7, and a Nest URL keeps its own look. The signed-in Nest Home screen was not checked. The sitting bird on the Journey and Solo progress lines was left as it is.

## 2026-12-27 (Cursor) · Direction C Nest and Solo, switched off

- `decision (explicit, Luke)` Deploy the Direction C Nest, Tools for the Tangle, and Solo work. The new look stays off until Luke says "go live".
- `built in repo` Branch `direction-c-nest-solo` applied four patches: Nest Home fix, the new look behind a switch, night and way-back links, and the redrawn pairs. `INK_FOR_EVERYONE` is `false`. `?look=ink` turns the new look on for that tab. `?look=now` turns it off. Homepage and Inner Compass are unchanged.
- `deployed` Live on `main` as commit `d674ed3`. Checked `https://lilbird.life/nest/`, `/solo/`, and Glow Map: with no `look` in the address they still show today's look, including at 390. `?look=ink` shows the new look, and the choice follows from the Nest to Solo and the tool. The signed-in Nest Home screen was not checked. Turning the look on for everyone waits for "go live": set `INK_FOR_EVERYONE` to `true` and raise the version on `lilbird-look.js` and the four `lilbird-ink-*.css` files.

## 2026-12-26 (Cursor) · One valley Inner Compass

- `decision (explicit, Luke)` Put the One valley look live on Inner Compass. Stage 1 added the files with the switch off (`41301c9`). Stage 2 turned the switch on after Luke said "go live".
- `built in repo` `inner-compass/index.html` now defaults to the new look. `?look=now` still turns it off for that tab. Reads opened from the Nest (`?from=nest`) keep their painted look. Questions, scoring, email, and Workers are unchanged. Undo: set `var on = false` and change `!== 'now'` back to `=== 'valley'`.
- `deployed` Live at `https://lilbird.life/inner-compass/` as commit `abd8361`. Checked at 1440, 768, and 390: the new look is on with no `look` in the address, Begin opens Star 1 of 7, `?look=now` shows the previous page, a Nest URL keeps its own look, and a Solo `launchToken` still opens the assessment and is cached. A saved-read URL still shows the owner note when not logged in. A real completed read was not opened: that needs a signed-in owner, and a new assessment was not submitted. Undo by changing those two lines back.

## 2026-12-22 (Cursor) · One valley homepage

- `decision (explicit, Luke)` Put the One valley homepage live, and use the dawn painting as the link preview image. The night picture is still the stand-in. The day and night switch is gone from the homepage only. Other pages keep the switch.
- `built in repo` Root `index.html` is the One valley homepage. The previous homepage is saved at `docs/backups/index-before-one-valley.html`. Styles are in `css/lilbird-one-valley.css`, controls in `js/lilbird-one-valley.js`, pictures in `images/one-valley/`. Link preview: `images/one-valley/share-1200x630.jpg`. Prices and booking links are unchanged.
- `deployed` Live at `https://lilbird.life/` as commit `ff55bd4`. Checked the public page: noindex is gone, the dawn share image is in the link tags, rocks, letters, Beehiiv, chat, and Tag Manager load, and `book.html`, `about-luke.html`, and the career article still use the previous page design. The night picture is still the stand-in. Undo by putting `docs/backups/index-before-one-valley.html` back as `index.html`.

## 2026-12-10 (Cursor) · Intensive is one-to-one, Life Change Retreat is the group

- `decision (explicit, Luke)` Life Change Intensive means one-to-one only: eight live sessions, online or in the Bay Area, $4,999 or 3 × $1,799. Enrol flow unchanged. Life Change Retreat replaces Group Intensive and Immersion: 3 nights, Friday evening to Monday noon, up to 15, $2,499 including lodging, meals and sessions, guests arrange travel, places by application. No dates. First location still to be confirmed among Monterey/Pacific Grove, Yosemite area, Joshua Tree. Group coaching ($199 a month) is unchanged.
- `deployed` `/intensive/` is the one-to-one page. Group size, two-day timing, lodging, and date enquiries are gone. Download link: `intensive/life-change-intensive-one-pager.pdf`. "Prefer a group?" points to `/retreat/`.
- `deployed` New `/retreat/` with the one-pager `retreat/life-change-retreat-one-pager.pdf` and an application form posting to worker-solo `POST /retreat-application`. `/intensive/immersion/` redirects to `/retreat/` (`#enquire` to `#apply`). Sitemap, homepage Ways in, book, format, and llms.txt use the new names.
- `deployed` **worker-solo `v1.46-retreat-application`** (version `23f1b46e-57cb-4d2a-a473-afdeee12dd81`). `POST /retreat-application` and `POST /immersion-enquiry` share one handler. A Retreat application emails every field to Luke and sends the applicant a confirmation. The older enquiry fields still work on the old route. A live check with no story text returned the required-field error and did not send mail. Bindings were still present after deploy.
- `deployed` **lilbird-chat** version `ccb4a385-ae9d-4cc5-a18b-c670db0f602f`, from `~/Projects/lilbird-chat-deploy/worker.js`. Intensive is one-to-one. Life Change Retreat is the in-person group at `/retreat/`.

## 2026-12-10 (Cursor)

- `deployed` Relationship Dynamic share on `/relationship-dynamic.html` (the page the Nest opens). Email or text sends the whole read: title, summary, what each person brings, the watch-out, and the invitation. It ends with a link for them to take their own Inner Compass. No picture. The Nest link and anything typed about the other person stay off the message.

## 2026-12-09 (Cursor) · scripts pack, articles, share card, Younger You retired

- `deployed` Homepage Nest Plus card. The two tier cards were locked to the preview image height, so Nest Plus clipped its last line when the picture got shorter. Cards now grow with their copy. Nest Plus lines shortened by about a fifth: "My Guide, shaped by Luke's coaching", "Life Canvas, how life is going", "Relationship Dynamic and Roots & Wings", "Solo, all eight sessions". `lilbird-home.css?v=20261209nest`.
- `shipped` Four journal articles for the Bark themes that had none: stress, habits, relationships, faith. Linked from the homepage "Or maybe yours looks more like…" list, articles index, sitemap, llms.txt.
- `shipped` `docs/VIDEO-SCRIPTS.md`: one index of every video left to film, with founder script, Nest welcome + walkthrough script, and a graphic brief for the Nest welcome still. Group script already in `docs/group-coaching-onboarding.md`. Solo scripts stay in iCloud `SESSION-VIDEO-SCRIPTS.md` (Session 0 renamed Orientation; longer videos are fine).
- `shipped` Inner Compass "Save as image" share card (1200×630) on the results page. Headline and types only; private detail stays off the image.
- `shipped` Solo video poster no longer hard-codes 3–5 min; it reads the real length once the file loads. Copy says Luke walks you through each session.
- `decision (explicit, Luke)` Younger You hand-drawn portraits retired. Worker-solo `v1.45-no-illustrator`: `/notify-illustrator` no-ops, upload routes return 410. Nest no longer emails the illustrator. Members keep their own childhood photo; any existing illustration in a Full Flight Plan still shows.

## 2026-12-09 (Cursor) · sweep for old offers across site, workers, emails and Stripe

- `deployed` **lilbird-chat** (version `8876c5eb`, from `~/Projects/lilbird-chat-deploy/worker.js`, which is the live source; the iCloud `lilbird-chat-cloudflare-worker.js` is older). The bot now knows First Flight $149 (no codes), group $199, one-to-one $499, single session $349, Intensive group $2,499 / one-to-one $4,999, and Nest Plus $19 with Solo and the workbook. Live test answered correctly. Backup: `/tmp/lilbird-chat-worker.before-20261208.js`.
- `deployed` **lilbird-assessment `v8.10.0-new-menu`**. Inner Compass results email: the "discount codes" box (IMREADY, SOLO50) is removed. Story sequence day 10, 13, 20 and 24, the First Flight and coaching follow-ups, the quiz and Glow Map follow-ups, the next-steps cards and the AI prompt now use $149, group and one-to-one coaching, and Solo with Nest Plus at $19. No codes remain. Backup in `/tmp/lb-backup-20261209/`.
- `deployed` **worker-solo `v1.44-orientation`**. The Nest Plus purchase email no longer says $7.99 and mentions Solo. The Live room (`desk-merge.js`) admits `coaching_member` and its message no longer mentions Nest Premium. Solo Session 0 is named "Orientation" in emails.
- **Stripe:** deactivated TESTNEST, TESTSOLO, TESTCOACH, TESTFLIGHT, TESTINTENSIVE, TESTIC and TESTWORKBOOK. TESTFREE stays on for Luke (25 uses). Nest Plus product description updated to $19/$190 with Solo and the workbook. Still active and 100% off with no usage limit: **FFTEST** (First Flight) and **LUKETESTFOREVER** (anything), waiting on Luke.
- **Site:** `?code=IMREADY` removed from every First Flight link. `first-flight-booking.js` adds no code. SOLO50 is gone from the Glow Map and Inner Compass. The Nest Live card points to group coaching. Solo Session 0 is "Orientation" in `solo/index.html` and `nest-client.js?v=86` (the Session 0 video still says First Flight).

## 2026-12-08 (Cursor) · Stripe: coaching plans, Nest Plus $19, Solo and workbook folded in

- `deployed` worker-solo **`v1.42-coaching-plans`** (version `467d7172-be73-4bd5-a1ad-e638b9a5b114`, confirmed by `/ping`). Backup of the previous source: `solo/worker-solo.v1.41-free-read.backup.js` in iCloud. To roll back: `wrangler rollback` from that folder.
- **Live Stripe prices (Luke approved 2026-12-08):** Group coaching `prod_Vm7NVRtYEPlJmH` / `price_1UkZ8mGAu36WZ7Dd8Mh6umKL` $199 a month. One-to-one coaching `prod_Vm7NgmrhQoRt5V` / `price_1UkZ8mGAu36WZ7Dd7P25kbJF` $499 a month. Nest Plus `price_1UkZ8nGAu36WZ7Dd5t6TZehu` $19 a month and `price_1UkZ8nGAu36WZ7Ddfp3EnbgR` $190 a year (the $7.99 price `price_1USlDbGAu36WZ7DdDr453uz8` is untouched, so existing subscribers keep it). First Flight `price_1UkZ8oGAu36WZ7DdOIsostQQ` $149. Member session reuses the existing $249 Coaching price `price_1TssDPGAu36WZ7DdGYCWUP5m`. Price IDs live in the `PRICES` constant in the worker and take priority over the older dashboard variables.
- **IMREADY promotion code deactivated** (`promo_1Tsr0AGAu36WZ7DdwID3fCXi`). It was $150 off First Flight and would have made the $149 price free. The worker also ignores it for First Flight, and `first-flight-book.js` no longer fills it in.
- **Worker:** new `POST /create-plan-checkout {plan: group|one_to_one}` (hosted Checkout, subscription, `metadata.product = coaching_plan`). On payment the webhook grants `coaching_member` and, unless they already have it, `nest_plus`, both `granted_by stripe_sub:<id>`. It also sends a welcome email from Luke and a "new member" email to Luke (which flags anyone who already pays for Nest Plus separately). When the subscription ends, both entitlements switch off. The single-session checkout charges $249 when the Cal.com booking email belongs to a `coaching_member`. Nest Plus checkouts accept `billing: 'year'`. `/create-checkout-session` (Solo) returns 410 `solo_retired`. The workbook upgrade returns 410 `workbook_retired`. Inner Compass checkout no longer sells the workbook. Solo access (`userHasSoloAccess`) now includes `nest_plus`, `coaching`, `coaching_member` and `life_change_intensive`.
- **Verified live:** plan checkouts open in subscription mode at $199 and $499 with the right metadata and return URL. Both test sessions were expired unpaid. Unknown plans are rejected, and Solo checkout returns 410. **Not verified end to end:** a real paid join (entitlement grant + emails), the $249 member price, and the $149 First Flight checkout (needs a Cal.com hold).
- **Site:** live Join buttons on `coaching/book.html` (`coaching-book.js?v=8` shows the member rate in the payment title). `coaching/welcome.html` handles `?joined=group|one_to_one`. Nest Plus is $19 a month on the homepage, Nest app (`nest-client.js?v=84`, `nest-tour.js?v=19`, `journey.js?v=21`, plus a "$190 a year" button), Inner Compass, Relationship Dynamic and the workbook viewer. The Solo page and the workbook page now sell Nest Plus (`workbook-buy.js?v=2`). `js/lilbird-solo-access.js` is v2 (`?v=2`). Tests updated for the new Solo rule.
- **Still open:** the lilbird-chat worker's prices (Cloudflare, not in this repo). A usage cap on My Guide and Solo chat now that Nest Plus includes Solo. A members-only Cal.com event for welcome calls. Group call day and time.

## 2026-12-08 (Cursor) · First Flight at $149, group onboarding drafts

- `built in repo`, **not deployed.** Luke: First Flight is simply **$149** (no "usually $299"). Copy updated in `format.html`, `book.html`, `first-flight/book.html`, `llms.txt`, `inner-compass/index.html`, `tools/glow-map.html`, and the `am-i-ready-for-coaching.html` result card (no strike-through or savings line). Stripe is unchanged: the base price is still $299, and IMREADY (pre-filled on every link and by default in `first-flight-book.js`) takes it to $149. Swapping the base price to $149 is part of the Stripe step.
- `built in repo`: `coaching/welcome.html` (noindex), the group coaching one-pager with a print-to-PDF button. `docs/group-coaching-onboarding.md` has the welcome email and a 3-minute video script. Six monthly themes from the Intensive stages. Open: call length (the page says an hour), call day and time, a members-only welcome-call link, and how to book the $249 session.

## 2026-12-08 (Cursor) · offer restructure

- `built in repo`, **not deployed.** New public menu (Luke, 2026-12-08): free discovery call / Inner Compass / Nest → **First Flight** ($149) → **Group coaching** $199 a month (two group calls a month, monthly Life Change theme, welcome call, Nest Plus, one-to-one sessions at a $249 member rate) · **One-to-one coaching** $499 a month (two private sessions, plus the group calls and Nest Plus) · **Life Change Intensive** (group weekend $2,499, one-to-one $4,999 or 3 × $1,799). A single session ($349, 45 min) stays bookable as a secondary line. Weekly, the Starter Pack, and the earlier $349 monthly are gone. Next Chapter is replaced by group and one-to-one coaching.
- `index.html`: Ways in rebuilt. First Flight is a start-here block (no visual), then three tiers: group (`#start-group`, tier 0), one-to-one (`#start-one-to-one`, tier 1), Intensive (`#start-intensive`, tier 2). Where to start rows match. Nav and mobile menu "Ways in" drop Solo and Focused coaching and add Group coaching and One-to-one coaching. `lilbird-home.js?v=20261208menu1` (tier captions), `lilbird-home.css?v=20261208menu1`.
- `coaching/book.html`: new `#group` and `#one-to-one` cards. CTAs go to the free 30-minute call because there's no checkout yet. `#single` sits above the existing $349 checkout, which is unchanged. `coaching.css?v=6`.
- `book.html`: session options are now Discovery, First Flight, Group coaching, One-to-one coaching and Intensive. New options link to coaching page anchors (`data-href`). Deep links: `?session=group`; `coaching`, `monthly` and `one-to-one` go to one-to-one.
- `format.html`: price cards (5, three columns), path paragraph, journey steps 02–04, intro line, FAQs and FAQ JSON-LD. `intensive/index.html`: the "after the Intensive" FAQ and JSON-LD now name group and one-to-one coaching. `llms.txt` Coaching section rewritten.
- **Not changed yet (Stripe step):** Nest Plus is still $7.99 in the homepage Nest section, Inner Compass, Relationship Dynamic and the Nest app. Solo ($197) and the workbook ($27) are still on sale and still linked from Glow Map, Inner Compass and the readiness quiz. No checkout exists for group, one-to-one, Nest Plus at $19 or the $249 member session. The site chat worker (Cloudflare `lilbird-chat`, not in this repo) may still quote old prices.

## 2026-12-08 (Cursor)

- `built in repo` **Bark customer-language pass** (Luke approved all eight changes). Source: anonymised themes from 88 Bark life-coach requests. No quotes used as testimonials.
- `index.html`: meta, OG and Twitter descriptions name online + Bay Area and the six themes. Hero topics line is now "Life transitions · Career · Stress & balance · Habits · Relationships · Faith & purpose", plus "Online, or in person in the Bay Area." Where to start has a fourth row, "I don't know what kind of help I need yet." → `/inner-compass/`. Meet Luke has a third paragraph with the faith line. New **Who it's for** section (`#who-its-for`) between Meet Luke and Trust: five cards plus a relationships note (a partner can join now and then). Under the rocks art, a seven-line "Or maybe yours looks more like one of these" list. The Ways in coaching line now shows monthly, weekly and single prices. `lilbird-home.css?v=20261208voice2`.
- **New coaching pricing (Luke, 2026-12-08):** monthly $349 for two sessions; weekly $299 a session; single 45-minute session $349. Standalone, with no program needed first. Shown on `format.html` (path paragraph, step 03, FAQ), `book.html` (coaching option + pricing line), `coaching/book.html` (new "Ongoing coaching" card, `coaching.css?v=5`) and `llms.txt`. **Monthly and weekly have no Stripe products yet.** The CTA is the free 30-minute call (`cal.com/luke-haythorpe/30min`) until checkout exists.
- `format.html`: six new FAQs (first time, online, how often, long-term, coaching vs therapy, relationship or marriage), plus FAQPage JSON-LD for those and two existing ones. Meta description says monthly or weekly coaching, online or Bay Area.
- `about-luke.html`: "who I work with" adds stress / not home enough and keeping good habits on track.
- Open: `/intensive/` "Next Chapter" (two sessions a month for graduates at a special rate) now sits beside public monthly at $349 for the same two sessions. Luke to decide the graduate rate.

## 2026-12-03 (Cursor)

- `built in repo` Confidence Udegbue's credit is now "Chief Product Officer, Brite" (was "VP of Product, Freeletics"). Forbes 30u30 and "Life coaching client" stay. Updated on `book.html`, `about-luke.html`, and `preview/index.html`. The homepage ticker only shows her name, so it is unchanged.

- `deployed` Intensive pre-launch copy, live on `/intensive/` and `/intensive/immersion/` only. Prices, layout, booking, and enrol pages are unchanged: group $2,499, one-to-one $4,999 or 3 × $1,799.
- Header tag on both pages is "Life Change Coaching" (CSS still shows it in caps).
- On `/intensive/`, the two FAQs that said "discovery call" now say "chemistry call", and the FAQPage JSON-LD matches. The "prefer alone" JSON-LD answer had been "Most people start with a free discovery call" and now matches the visible FAQ. Links stay `/book.html#discovery`.
- Timing is no longer "48 hours" or "forty-eight". Hero and the investment line say Friday evening to Sunday noon. The how-it-works heading and the immersion H1 say "Two days". The included tile says "2 days". The immersion include line and meta description say "two-day".
- New FAQ on `/intensive/`, just before "What if I'm not sure I'm ready?": "What happens after the Intensive?" Next Chapter is two sessions a month with Luke, month to month, for graduates at a special rate. No price and no session length, in the accordion and in the JSON-LD.
- Meet Luke on `/intensive/`: "Bay Area and online". Melbourne is gone from that page.
- The "Is this you?" card (after two taps) leads with "Book a chemistry call" → `/book.html#discovery`, and a small text link under it, "or enquire about group dates" → `/intensive/immersion/#enquire`. Heading and sentence unchanged. `intensive-landing.css?v=20261201a` only adds the `.lci-fit-alt` style. Other buttons ("Enquire about dates", "Talk it through first") are unchanged.

## 2026-12-01 (Cursor)

- `built in repo` **Homepage clarity pass** from `docs/CURSOR-HOMEPAGE-CLARITY-2026-12-01.md` (copy used word for word). `index.html`, `js/lilbird-home.js`, `css/lilbird-home.css`. New order: hero, Where to start (new), quote ticker (moved up, six new quotes), Meet Luke (two paragraphs), Trust, Rocks, Ways in (First Flight, Solo, Life Change Intensive; focused coaching line; `#ways-in`, with `#pathfinder` kept as an alias for old links), the Nest showcase (two tiers, Nest Premium card removed), Letter, final CTA. Nav: "Ways in" dropdown, header CTA "Book a chemistry call" (short: "Chemistry call"), tag "life change coaching". Head tags and JSON-LD updated, Melbourne removed. Hero day headline "Who were you before life got heavy?"; night headline unchanged. Where to start buttons scroll to and activate the matching tier. Phone nav tightened so "Chemistry call" fits on one row at 390px. Cache params: `lilbird-home.css?v=20261201clarity3`, `lilbird-home.js?v=20261201clarity`.
- `deployed` **Inner Compass full read is free.** Worker `lilbird-assessment` **`v8.9.0-free-read`**: `FULL_READ_FREE` returns every section and `paid:true` for every read; a new `purchased` flag still marks reads bought for $2 so old purchase records, paid retakes and emails keep working. Worker `worker-solo` **`v1.41-free-read`**: the Inner Compass checkout no longer adds the $2 line item, so the add-on card (Nest Plus, workbook) can never charge $2 by accident. Both deployed from the iCloud folders with `wrangler deploy` and confirmed via `/ping`.
- `built in repo` `inner-compass/index.html`: intro line "Free · about 15 minutes. Your full read is free."; $2 copy and the unlock card text removed (the card now only offers Nest Plus and the workbook); email gate kept for signed-out readers. Nest copy: "full Inner Compass" removed from Nest Plus descriptions (`nest/index.html`, `nest/nest-client.js?v=83`, `nest/nest-tour.js?v=18`, `relationship-dynamic.html`, `llms.txt`). Nest Premium kept in the code but hidden: sign-up plan card and the Live tab are `hidden` (remove the attribute to bring them back).
- Tests: `node --test nest/*.test.mjs js/*.test.mjs`: same four failures as before this change (stale pinned versions: `nest-client.js?v=71`, worker `v8.7.0-release-b3`, and two ownership-recovery page checks). No new failures.
- `deployed` Hero follow-up: removed "Your personal dashboard" and "30 minutes · no pitch · most people start here" from the hero. "Let's discover you" is now an outline button to `/inner-compass/`, with "A free read of how you're wired · about 15 minutes" underneath. `lilbird-home.css?v=20261201clarity5`.
- Intensive pre-launch copy was built this day and deployed 3 Dec. See the 2026-12-03 entry. Do not describe the group Intensive as 48 hours.

## 2026-11-30 (Claude)

- `deployed` (Cursor, 16:08 PT) follow-up worker fixes. Rerun confirmed: no assumed country (tailored to California from the time zone), no banned words, possibilities in 30 seconds. One contrast line still slipped through ("That is not just a soft skill"), so the page now drops "not just / that is not / this is not" sentences before showing them (`journey.js?v=20`, no worker change). Article CTA now describes the explorer and Nest Plus, about 15 minutes.

- `deployed` (Cursor, 16:02 PT) `/career/explore` live on lilbird-chat. First live run on Luke's account (fictional answers, not saved): five grounded possibilities, good spread, real reality checks; next steps in about 22 seconds with a dated experiment. `needs worker redeploy` for three fixes in `nest/career-explore.js`: no assumed country (page sends time zone + language), no contrast lines or banned words, shorter output for speed. Page side live (`journey.js?v=19`).

- `built in repo` + `needs worker deploy` **Career Crossroads becomes a Nest Plus career explorer** (v2). Questions: what you work around, tasks that give you energy, what people come to you for, what has to be true about your next work, if money were not the issue (optional), never again (optional). Then five possibilities (same field new role, neighbouring field, bigger leap, reshape or bridge, wildcard), each quoting the person's words, with what it takes, a reality check, and a test for this week. React Leaning in / Curious / Not for me; "none of these fit" gets a fresh five (3 rounds); one coaching question. Then strategies per chosen path and one dated experiment, saved to My Journey (next step = experiment + date; saved view shows Leaning in, Curious about, what pulled you in). Draws on Inner Compass read, Life Canvas, Solo tool outputs, recent Journey reflections, and the Guide chat when handed off; the intro says which. Free Nests see an upgrade panel (and Transition Map as a free alternative). Guardrails: possibilities not verdicts, no pay figures, no CVs/applications, no legal/financial advice, types as a lens, no default "L&D" or "become a coach" answers, urgent money pressure → 1:1 coaching card, safety flag. Guide: never lists careers; offers Career Crossroads (first reply allowed) and hands over the recent chat. New worker module `nest/career-explore.js` (+ tests). Deploy: `docs/CURSOR-DEPLOY-2026-11-30-career-explorer.md`.
- Verified 30 Nov: the 6 Nov Guide redeploy is live (opens with a step when asked); it was copying the worked example verbatim, so the example is removed and it is told to use its own words.

## 2026-11-30 (Cursor)

- `deployed` Intensive copy pass: removed Nest / materials / follow-on extras from the group Intensive pages; plainer voice; kept Luke’s line “a life you never want to leave.” `intensive/index.html`, `intensive/immersion/index.html` (cache `?v=20261130a`).

## 2026-11-25 (Cursor)

- `deployed` **Intensive repositioned:** in-person **group Intensive** is the main offer ($2,499 · 6–8 people · 48h California immersion, lodging + meals); one-to-one eight-session Intensive ($4,999 / 3×$1,799) is the sideline. Copy speaks to restlessness about the status quo, big jumps, meaning/purpose/clarity/confidence; AI/role fear held with optimism toward a life you never want to leave.
- `deployed` Pages: `intensive/index.html`, `intensive/immersion/*`, `intensive-landing.css`, `index.html`, `book.html`, `format.html`, `llms.txt`.
- `deployed` worker-solo **`v1.40-group-intensive`**: immersion enquiry seats 1–2 at $2,499 each (was 1–4 at $12k +$2k/guest).

## 2026-11-16 (site check)

- `deployed` Coaching price raised from $249 to $349 (commit 9b15116, 11 Nov). Live on index.html, book.html, format.html, coaching/book.html, chat.js and the Nest.
- `deployed` First Flight $149 (with IMREADY) is now described as for first-time customers (commit 02b2b10).
- `deployed` Life Change Intensive: pay in full $4,999, or a payment plan of 3 × $1,799 monthly, with Nest unlocked after the first charge (intensive/enrol.html, intensive-enrol.js).
- `deployed` The Intensive page says $4,999 holds until 31 Dec 2026, then $7,500.
- `deployed` Intensive landing rebuilt as an editorial / discovery-call page, framed as eight sessions (commits 8bca4c0 to 7c896a7, 11–12 Nov).
- `deployed` Life Change Immersion: $12,000 for one person, +$1,500 per additional guest, max 4. This replaces the older "+$2k/guest" note from 2026-09-25.
- `deployed` Live worker versions confirmed 16 Nov: worker-solo `v1.38-health-nov14`, lilbird-assessment `v8.8.5-health`, lilbird-chat `v2.2-health-ping`. All three `/health` routes return `ok:true`. Models reported: `claude-sonnet-4-6` (all three) and `claude-haiku-4-5-20251001` (assessment and chat).
- Older `built in repo` labels from May–Oct are believed deployed (live worker versions are newer). Re-label them when next verified.
- `deployed` R2 public dev URL for workbooks: off in Cloudflare (R2 › solo-course-videos › Settings; confirmed 14 Nov).

## 2026-11-14 (Cursor)

- `deployed` Cal.com event `coaching-session` (id 6304327) length set from 60 → **45 minutes** (API v2 `cal-api-version: 2026-06-12`). Availability, confirmation, and location left unchanged.
- `deployed` R2 bucket `solo-course-videos`: public development URL (`r2.dev`) confirmed **off**. Repo grep found no `r2.dev` links. Workbook viewer still calls `/workbook-content`. Closes the open item from 2026-10-01.
- `deployed` Stripe read-only confirm (worker-solo secrets → Stripe Prices API): coaching checkout `price_1UaeyJGAu36WZ7DdFKwPcMpk` = **$349**; Intensive 3-payment `price_1UaeyKGAu36WZ7Ddnc7P88D8` = **3 × $1,799**/mo; pay-in-full `price_1UJGf9GAu36WZ7DdSRYbGqkT` = **$4,999**. No Stripe products/prices edited.
- `deployed` `lilbird-chat` **`v2.2-health-ping`**: GET `/ping` + `/health` (no Origin, no AI); CORS Allow-Headers includes `Authorization`; nest-guide.js + journey modules synced (6 Nov career-path section 3 present). `/ping` → `v2.2-health-ping`; `/health` → `claude-haiku-4-5-20251001`, `claude-sonnet-4-6`.
- `deployed` `worker-solo` **`v1.38-health-nov14`**: GET `/health` → `claude-sonnet-4-6` (ping still reports version).
- `deployed` `lilbird-assessment` **`v8.8.5-health`**: GET `/health` → `claude-haiku-4-5-20251001`, `claude-sonnet-4-6`.
- `built in repo` `llms.txt`: coaching $349; Intensive “or 3 payments of $1,799”; Journal link to how-to-get-unstuck article.

## 2026-11-11 (Cursor)

- `deployed` Coaching price raised to $349 (all pages, chat.js, Nest).
- `deployed` Intensive 3-payment plan: 3 × $1,799 ($5,397 total), Nest unlocked after first charge. Pay in full stays $4,999.
- `deployed` Intensive $4,999 rate holds until 31 Dec 2026, then $7,500.
- `deployed` Immersion: +$1,500 per extra guest (replaces the +$2k in the 2026-09-25 entry).
- `deployed` worker-solo live at `v1.37-pricing-plans`; lilbird-assessment live at `v8.8.4-nest-plus-gate` (both confirmed via `/ping` on 14 Nov).
- Intensive landing rebuilt (editorial layout, eight sessions framing, year-end countdown).

## 2026-11-06 (Claude)

- `deployed` Cursor deployed lilbird-chat and worker-solo (14:51 PT). Live check: urgent redundancy message → coaching card shown (good). "Give me one practical thing" → still asked a question first, twice, and used an em dash. Tightened `nest/nest-guide.js`: step rule outranks "stay underneath", reply opens with the move, may use their own words as job-listing search terms, worked example, Career Crossroads offerable after one career message, em dashes stripped server-side. **Follow-up redeploy done 14 Nov** (`lilbird-chat` `v2.2-health-ping` with section 3 nest-guide.js).

- `built in repo` **Career-change path** (from the six-persona review; ~50% of visitors expected to have career concerns). Search now finds tools for career, job, redundancy, laid off, return to work, purpose, and results rank best match first. New Journey tool **Career Crossroads** (`career-crossroads`, Work & Purpose): constraints → energising tasks → two things to look into → what you don't know yet (optional) → one information-finding step with a day. Entry points: strip under the Nest Home quick paths, featured card atop Journey "Find a tool", homepage **fifth rock** ("I want to change careers, but I don't know where to start.") → new article `/articles/how-to-get-unstuck-in-your-career.html` (in articles index + sitemap). Guide: AI labelled under the portrait and composer; prompt gives one small find-out step when asked, never suggests careers, and offers 1:1 coaching (card → `/book.html#coaching`) once when work/money pressure is urgent. Transition Map last prompt now "What small thing will you do this week?". Life Canvas "Today" → "Latest check-in". `needs worker deploy`: see `docs/CURSOR-DEPLOY-2026-11-06-career-path.md` (lilbird-chat + worker-solo).

- `built in repo` **Peak & Plunge click-to-add fix.** The merge of Cursor's restore code with the birth-year code referenced `toolData` outside its block → ReferenceError in `init()` on the database path → timeline never drawn, so clicks did nothing (the preload path worked, which hid it in testing). Restore rewritten (`saved` from preload or DB; birth year from either). Timeline now draws immediately and refills when data arrives; init failure still draws; click guards a missing layout. Added **Start over** (confirm; clears moments, keeps birth year) since the summary panel with Redo is skipped for this tool.

- `built in repo` Deep Roots: opens straight into the tool (no summary panel). Reopening a finished reflection shows every question in full with the whole answer and an Edit button each; editing returns to the full list. Finishing now saves `currentIndex = 5` (older saves that reached the last question count as finished). Previous answers while working show the question text too. Chat/sidebar snapshot no longer quotes two answers without context; it says "N of 5 reflections saved · open to read or edit".

- `built in repo` Peak & Plunge opens straight into the timeline (saved moments loaded, click/tap to add) instead of the read-only "Saved result" summary, which had hidden the timeline since Cursor's 12:37 change. Other tools keep the summary-first view. (`EDIT_FIRST` in `openToolEmbed`.)

- `built in repo` Solo "Saved result" panel (Cursor's new tool view) was unreadable on the parchment theme (pale dark-theme text on cream). Restyled in ink; snapshot text in chat cards and the session list too. Added **Open & keep adding** (opens the tool with saved data, `forceEdit`) beside Redo, so editing no longer requires wiping. `lilbird-solo-journal.css?v=20261106s6`.

- `built in repo` Peak & Plunge: clicking/tapping a dot opens the full moment (date + whole note) with Edit and Remove, instead of deleting it instantly. Edit reopens the dialog prefilled ("Save changes"). Clicking a note in the lists below also edits; ✕ in the lists and Remove both ask to confirm.

- `built in repo` Peak & Plunge life chapters: with a birth year, the timeline splits into Childhood (0–12), Teen years (13–19), Young adult (20–29), Building years (30–44), Midlife (45–59), Later life (60+), each given equal width; ages on the axis with years beneath. Chips (and chapter titles) zoom into one chapter, where labels show the note. Phones (≤560px) run top to bottom: high to the right, low to the left, ages in a left margin; a swipe no longer adds a moment by accident. Add dialog takes year, age, or "pick a chapter" (stored with `approx: true`, shown as "~"). Without a birth year it falls back to plain years. Notes now escaped in the list.

- `deployed` (fixed by Cursor, verified 12:15 PT: guide replies again) **Guide chat was not answering live.** Browser console: `lilbird-chat.../guide` preflight rejects the `Authorization` header ("Request header field authorization is not allowed by Access-Control-Allow-Headers"). Every guide message shows "I couldn't reach the guide just now." Fix is in the Cloudflare `lilbird-chat` worker (iCloud source, not this repo): add `Authorization` to `Access-Control-Allow-Headers` on the OPTIONS response and on normal responses.
- `built in repo` Guide chat reply scroll uses on-screen position (robust to positioned containers). `nest-client.js?v=75`.

- `built in repo` Nest scroll-back: switching tabs starts the new screen at its top; each Journey step (intro → stages → done → saved, Back, Close) brings the top of the exercise into view; a new coaching note scrolls into view; stage inputs no longer yank the page on focus. Guide chat: your message shows the end of the thread, a reply opens at its first line (not its last), and the chat box is brought on screen if it was scrolled away. `nest-client.js?v=74`, `journey.js?v=13`, parchment `v=20261106p5`.

- `built in repo` Solo session card: cream fill now reaches under the torn frame (no floating inner panel). Parchment CSS cache → `v=20261106p4` on all pages.
- `built in repo` Peak & Plunge: optional birth-year field (timeline starts at birth, ticks show year + age, "Born" marker); darker peak/plunge colours, bolder story line with area wash, larger dots and "YYYY · age N" labels. Birth year saved in `output_data.birthYear`; old saves (plain points) still load.

### Solo session left card
- **Status:** `deployed`. `lilbird-parchment.css?v=20261106p3`.
- `.session-info` scrolls inside itself, so its `::before` paper scrolled away and left session details + tools on bare scene. Paper is now on the element (border-image frame + padding-box fill). Video framed 9:16 at 240px wide (all session files are 1280x720 with a centred portrait recording, so the black side bars are cropped). Meta row + tools on cream slips. Phone sheet header bar no longer white.
- GitHub Pages: three deploys failed with "Deployment failed, try again later" while GitHub re-ran the lilbird.life DNS check; a fresh deploy after "DNS check successful" worked. Design screenshots/reference art excluded from the published site (~70 MB).

### Parchment peeking + Nest Home spacing
- **Status:** `deployed` (Pages only). `lilbird-parchment.css?v=20261106p2`.
- Sheet backings pulled further inside the torn edge; sidebar cards (Intensive "ember" card, hint card, checklist) lose their own tinted box so nothing shows around the paper.
- Nest Home desktop on one 24px rhythm: menu and greeting share a top line, 24px menu→content, chapter→card row and between cards (checked at 1280/1440/1920). Menu's leftover 64px offset removed; header logo hidden on desktop (it lives in the menu). Kids sit beside the chapter card.

## 2026-11-05 (Claude)

### Aged parchment (ChatGPT parchment set) + Solo text margins
- **Status:** `deployed` (Pages only)
- New `css/lilbird-parchment.css?v=20261105p1`, loaded last on Nest, Inner Compass-in-Nest, Solo and all Solo tools. Replaces the code-drawn tear with real paper from `nest/assets/lilbird-kit/paper/`:
  - whole sheets stretched once for fixed-shape panels: chapter card, sign-in card, Solo sales hero, Inner Compass header (`sheet-hero`), Nest rail (`sheet-rail`), Home cards (`sheet-card`), each with a solid #fcecd6 backing;
  - the edge frame as a 9-slice (`border-image` 15%, rendered 24–34px) with a soft cream fill for every other panel, so corners hold at any height.
- Padding raised on every panel so text clears the torn edge (Solo's tight text was the trigger). Tool top row now sits on the paper. Phone session bar fits one row (Nest link hidden there).
- Masters, manifest and notes in `art-masters/parchment-v1/` (not published). `sheet-page.webp` made but not used yet.

### Solo part 3: public sales page in the painted world
- **Status:** `deployed` (Pages only)
- `#view-landing` now uses the scene: hero copy on a torn sheet with the kids beside it (new `.solo-landing-hero-copy` / `.solo-landing-kids` markup in `solo/index.html`), each section on its own sheet, buy form as a soft slip. Phone top bar on one row. `lilbird-solo-journal.css?v=20261105s5`.
- Tools inside a session hide their own top row (`lilbird-solo-tools-journal.css?v=20261105t2`).

### Solo part 2: phone header + all 15 tools
- **Status:** `deployed` (Pages only)
- Solo phone header (`lilbird-solo-journal.css?v=20261105s3`): one row; lilbird.life link, email and the "Day/Night" word hidden under 600px.
- New `css/lilbird-solo-tools-journal.css?v=20261105t1` linked from every `solo/tools/tool-*.html` (+ deckle script + `solo-journal` class). Standalone: painted scene behind a torn-paper sheet (`.page`). Inside a session iframe (`html.tool-embedded`): transparent so the tool sits on the session paper. Tool session colours kept for accents.
- Known small leftovers: SVG chart labels still in the mono face; Glow Map clips the "Energy & Wellbeing" label (pre-existing).

### Nest kids pinned to the scene; Solo field-journal pass (part 1)
- **Status:** `deployed` (Pages only)
- Nest Home desktop: kids are `position: fixed` with the painted scene (`lilbird-nest-concept.css?v=20261105c3`), so panels scroll over them.
- Solo signed-in course (dashboard, sessions list, session view, sign-in, post-purchase): `css/lilbird-solo-journal.css?v=20261105s1` + `html.solo-journal`. Painted scene, torn-paper panels, teal pills, day ink on paper in both themes, `--font-mono` remapped to DM Sans. The public sales view (`#view-landing`) is excluded via `:has()` and keeps its look. Not yet: tool pages in `solo/tools/` and the embedded tool frames.

### Inner Compass in the Nest, phone checklist, sign-in page
- **Status:** `deployed` (Pages only)
- **Inner Compass from the Nest:** saved reads opened with `?from=nest&nest=…` get `html.ic-nest` and `css/lilbird-ic-nest.css?v=20261105n1`: painted scene, torn-paper panels, one type voice, teal "Back to your Nest" pill (the lilbird.life link is hidden there). The public assessment keeps its own look.
- **Phone:** the "For your Nest" checklist now sits after each screen's content instead of on top of every screen.
- **Sign-in / create your Nest:** scene + meadow behind it (it had lost its background when Home moved the scene to the dashboard layer), torn-paper card, teal pill buttons, plans as soft slips, back link + theme switch separated on phones. Plan copy says "My Guide" to match the Nest menu.
- `css/lilbird-nest-inner.css?v=20261105i2`.

### Nest inner screens in the torn-paper style
- **Status:** `deployed` (Pages only)
- New `css/lilbird-nest-inner.css?v=20261105i1`: Learn & grow, My Journey, Life Canvas, My Guide, settings, letters, sidebar and the first-run tour on torn paper; kickers in DM Sans (no typewriter mono); teal pill primary / outlined pill secondary buttons; soft watercolor washes for Journey area tiles; chat on paper, not a grey box.
- Fixes: header day/night switch + avatar now top-right on desktop (were stuck top-left on the real page); CMYK stripe and theme wipe hidden inside the Nest.
- Checked on the signed-in test account (Intensive) in the desktop app browser before release.

### Nest Home — new layered artwork (v3) live
- **Status:** `deployed` (Pages only)
- ChatGPT layered set dropped in: `nest/assets/lilbird-kit/v3/` (scene day/night, companions day/night with lantern at night, meadow strip day/night, four card spots: mountains, book, lantern, nest). WebP derivatives; day/night pairs share one crop so they line up.
- Full-size PNG masters + manifest + prompts kept in `art-masters/nest-v3/` and excluded from the published site via `_config.yml`.
- `css/lilbird-nest-concept.css?v=20261105c2`, `nest/nest-client.js?v=73` (card spot paths). Fixture updated to match.

### Nest Home — code-drawn torn paper + one painted scene layer
- **Status:** `built in repo` (Pages only, no worker or data changes)
- New `js/lilbird-deckle.js`: injects SVG filters (`#lb-deckle-a/b/c/soft`) that tear panel edges from noise, so edges stay crisp at any card height. Replaces stretched `panels/*.webp` masks.
- New `css/lilbird-nest-concept.css?v=20261105c1`, loaded after `lilbird-nest-world.css`: paper drawn on a `::before` layer (text never distorted); painted scene on the fixed `.nest-world-decor` layer (works on iPhone); greeting on the scene with a soft glow, no box; desktop header floats over the scene; honey brush behind the active rail item; leftover panel boxes from older theme rules cleared.
- Companions switched to the crisp cutouts `nest-companions-day.webp` / `nest-companions-night.webp` (lantern). Removed the shadow filter on them (large filtered images failed to paint in Chromium).
- Art slots ready for ChatGPT layered art: swap `--scene-day/--scene-night`, the companion `src`, and fill `.nest-companions-stage::after` with the transparent meadow strip.
- `nest/index.html` + `nest/phase1b-world-fixture.html` updated together. Pre-existing test failures (4, closure copy + solo access) unchanged.

## 2026-10-01

### Security pass, 5 Voices retired, email sequence + unsubscribe
- **Status:** `deployed (superseded, confirmed by live /ping 2026-11-14)` — worker-solo past `v1.17-auth-gates` (live `v1.38-health-nov14`); assessment past `v7.5.0-sequence-security` (live `v8.8.5-health`).
- **Supabase:** run `nest/security-hardening-2026-10.sql`. Browsers can no longer write `user_entitlements`, `lci_sessions`, `intensive_enrolments`, or paid columns on `course_users`; `get_user_id_by_email` / `initialise_sessions` locked to service role; `initialise_lci_sessions` requires the caller's own paid Intensive.
- **worker-solo `v1.17-auth-gates`:** `/chat`, `/summarise`, `/session-email`, `/notify-illustrator` need a logged-in Solo buyer; `/nest-welcome-email` and intensive contract need login; email comes from the login, not the request body. Solo videos served via 6-hour signed links from private R2 (`/solo-video-url`, `/solo-video`). Stripe webhook rejects unknown products and unpaid sessions. Intensive enrol can't overwrite an already-paid account.
- **Assessment worker `v7.5.0-sequence-security`:** pay-what-you-want / promo / `/create-payment-intent` removed; `paid` can no longer be set from the browser; CORS limited to lilbird.life + orangery.solutions; per-IP rate limits on AI and email routes (only active when deployed with wrangler); 5 Voices removed from prompts and stored profiles.
- **Email:** 10-email story sequence (days 1–24) for Inner Compass emails, Saturday pulse now rotates through all subscribers, daily cap `DAILY_EMAIL_CAP` (default 80), one-click unsubscribe (`/unsubscribe`, List-Unsubscribe headers). Sequence will not send until `MAILING_ADDRESS` is set.
- **deep-profile.html `v7.6.0`:** pay screen, client-side promo codes (LUKE100 etc.), `?paywall=1`, `?testunlock=1` / `?testpay=1` and 5 Voices tags/glossary removed.
- **lci-booking-webhook:** Intensive bookings without a paid Intensive are rejected and logged.
- **5 Voices:** removed from chat worker, Roots & Wings workbook, Relationship Dynamic pages. Kept on `about-luke.html` certification/training lines.
- **Archived** (moved to `../lilbird-site-archive-2026-10/`): `worker-v3.js`, `assessment.legacy-backup.html`, `index-legacy-pre-daynight.html`. Delete them from the GitHub repo too.
- See `DEPLOY-SECURITY-2026-10.md` for the step-by-step.

### Later Oct 1 — repo + CLI setup, Saturday pulse retired
- **Status:** `deployed`
- Site repo now cloned at `~/Projects/lilbird-site` (GitHub `lilbirdlifecoaching/lilbirdlifecoaching.github.io`); pages are pushed from there. Workers stay in this iCloud folder and deploy with `wrangler` (assessment worker uses `Deep-profile Cursor Project/wrangler.toml`, `keep_vars = true`).
- Pushed the Sep 17 `chat.js` (Cal.com + coaching booking links). Removed `lilbird-chat-cloudflare-worker.js` and `nest/admin-grant.js` from the public site.
- Saturday pulse removed (overlaps with Beehiiv): opt-in box gone from `deep-profile.html`, weekly send + confirm email gone from the worker (`v7.5.1-no-saturday-pulse`), privacy policy wording updated.
- $27 online workbook access decided: $27 buyers + Intensive only.

### Paid tiers: free read · $2 full read + Nest · Nest Plus · $27 workbook
- **Status:** `deployed (superseded, confirmed by live /ping 2026-11-14)` — worker-solo past `v1.18-nest-tiers` (live `v1.38-health-nov14`); assessment past `v8.0.0-paid-tiers` (live `v8.8.5-health`). R2 public `r2.dev` URL turned off 14 Nov.
- **Assessment worker `v8.0.0-paid-tiers`:** the full read stays on the server. Unpaid reads return the two types, a short teaser and the list of locked sections. `/analyze` refuses to overwrite an existing read. Email is frozen once a read is paid. Paid owners get 3 retakes per purchase. Relationship Dynamic needs Nest Plus. Slider answers have their own prompt section. Emails 3, 6, 9, 10 updated.
- **worker-solo `v1.18-nest-tiers`:** `/inner-compass-checkout` ($2 plus optional +$5 Nest Plus / +$27 workbook, hosted Stripe Checkout), `/nest-upgrade-checkout` (logged in), `/workbook-content` (protected workbooks from private R2). The webhook grants `inner_compass` / `nest_plus` / `lcs_workbook`, links the read, flags it paid and sends an unlock email. Coaching purchases now grant `coaching`, which includes Nest Plus. Now deployed with `solo/wrangler.toml` (R2 + KV bindings, `keep_vars = true`). Needs `STRIPE_IC_PRICE_ID`, `STRIPE_NEST_PLUS_PRICE_ID`, `STRIPE_WORKBOOK_PRICE_ID`.
- **Supabase:** `nest/security-hardening-2026-10-part3.sql`. Linking a read no longer grants anything, and a read linked to another account can't be taken over.
- **deep-profile.html `v8.0.0`:** 31 sliders plus 3 short text boxes plus the Life Canvas replace the chat. Email shows the free read, which carries the $2 offer with tick-boxes. After checkout the page polls until unlocked. The in-page Relationship Dynamic is Nest Plus only.
- **Nest:** plan badge (Nest / Nest Plus / Intensive), Nest Plus and workbook cards with "Included with…" or locked price labels, upgrade buttons, the tour adapts to access, plus a one-time "New:" step after an unlock. Fixed a missing `catch` in the dashboard loader.
- **Workbooks:** uploaded to R2 `solo-course-videos/workbooks/`; public copies removed; links go to `/workbooks/view.html?w=first-flight|life-change`. R2 public `r2.dev` URL was on at the time; **turned off 14 Nov**.
- **Homepage:** one main CTA (Inner Compass, free, about 15 min), quiz as a text link, "Two ways forward" replaces the pricing strip, coaching removed from the homepage.
- **Removed from site:** `relationship-dynamic-orangery.html`, unused root `nest-client.js`.

## 2026-09-25

### Life Change Immersion landing + enquiry
- New `/intensive/immersion/` — 3 days / 2 nights, $12,000 (+$2k/guest at the time; **now +$1,500/guest as of 2026-11-11**), Forest/Beach/Desert, enquiry-only (no Stripe).
- Intensive page: “Two ways to take the Intensive” (session arc $4,999 vs Immersion).
- Homepage Intensive card: quiet “Also: 3-day Immersion from $12,000 →”.
- Worker: `POST /immersion-enquiry` → email Luke + confirm enquirer. Version `v1.16-immersion-enquiry`.
- **Status:** `deployed (superseded, confirmed by live /ping 2026-11-14)` for the worker enquiry path (live worker-solo past `v1.16`); Pages immersion copy later updated for +$1,500/guest.
- **Deploy Pages:** `intensive/immersion/*`, `intensive/index.html`, `intensive/intensive-landing.css?v=20260925a`, `index.html`, `css/lilbird-home.css?v=20260925a`, `sitemap.xml`
- **Redeploy Cloudflare:** paste `solo/worker-solo.js` to `worker-solo` (enquiry form fails until this ships)

### Homepage pricing strip — coaching + limited-time First Flight
- Removed Discovery call tile (still available elsewhere on the page).
- Order: First Flight → Intensive → Coaching ($249 · 45 min) → Solo.
- First Flight: IMREADY $149 called out as **limited time / half-price for a short time only** (usually $299).
- Pathfinder coaching line + coaching book lead updated to 45 min.
- **Deploy:** `index.html`, `coaching/book.html`

### Nest picture upload + clearer booking from Nest
- **Photo:** Nest My profile owns upload/replace (Storage `childhood-photos` → `course_users.childhood_photo_url` + `tool_outputs` mirror). Any logged-in Nest user — no Solo gate. Solo Session 1 Younger You tool points to `/nest/?tab=profile` only.
- **Booking clarity:** Non-Intensive Next steps list First Flight / à la carte coaching / Intensive enrol. Sidebar: Intensive first when unlocked; else Book with Luke (FF + coaching + Intensive); Solo cards still offer live-session links. Tour adds “Book with Luke from here” when Intensive isn’t unlocked.
- **Status:** `built in repo`
- **Deploy (GitHub Pages):** `nest/index.html`, `nest/nest-client.js?v=32`, `nest/nest-styles.css?v=27`, `nest/nest-tour.js?v=2`, `nest/nest-tour.css?v=2`, `solo/tools/tool-childhood-photo.html`, `solo/index.html`
- **No worker redeploy**

### Format discoverability + Nest lil’ bird tour
- **Format wiring:** Homepage Explore + mobile → **Our process** → `/format.html`. Intensive landing arc CTA → `» See how the process works`. Format hero/title → “Our process / How the work actually goes.” Book footer label aligned.
- **Nest tour:** First-login (or **Take a tour**) spotlight walkthrough — Next steps → Products → Intensive/Solo card (if unlocked) → Profile / Inner Compass → Younger You → Ask lil’ bird. Skip/Next/Escape; remembers `localStorage` key `lilbird-nest-tour-v1`. Force replay: `/nest/?tour=1`.
- **Status:** `built in repo`
- **Deploy (GitHub Pages):** `index.html`, `format.html`, `book.html`, `intensive/index.html`, `intensive/intensive-landing.css?v=20260924c`, `nest/index.html`, `nest/nest-client.js?v=31`, `nest/nest-tour.js?v=1`, `nest/nest-tour.css?v=1`, `nest/nest-styles.css?v=26`
- **No worker redeploy** for this pass.

### Intensive landing tighten + pay-then-Nest enrol
- **Landing:** Cut copy ~50%; dropped Solo-heavy compare; clearer CTAs with » arrows.
- **Enrol:** Agreement → pay (no Nest password first). Worker `POST /intensive-prepare-enrol` creates/finds Auth user + saves contract, then Stripe. Nest password after pay.
- **Onboard:** White-glove welcome email + `enrol-success.html` checklist (» Nest password → Nest → book session 1 → workbook).
- **Worker:** `v1.15-intensive-pay-then-nest` — **redeploy Cloudflare `worker-solo`**.
- **Deploy Pages:** `intensive/index.html`, `intensive-landing.css`, `enrol.html`, `intensive-enrol.js?v=5`, `intensive-enrol.css?v=5`, `enrol-success.html`, `book.html`.

### Life Change Intensive public landing + published price
- **Change:** New `/intensive/` product landing (Solo-style): what’s included, arc, First Flight / Solo / Intensive compare, **$4,999** CTA → enrol. No youth rate, no essay scholarship, no group waitlist in this pass.
- **Wired:** Homepage pricing + pathfinder, `book.html`, `format.html`, enrol back-link, `sitemap.xml`.
- **Status:** `built in repo`
- **Deploy:** `intensive/index.html`, `intensive/intensive-landing.css`, `intensive/enrol.html`, `index.html`, `book.html`, `format.html`, `sitemap.xml`
- **Luke — Stripe:** Intensive Price ID for **$4,999** is `price_1UJGf9GAu36WZ7DdSRYbGqkT`. Set Cloudflare Worker `worker-solo` env `STRIPE_INTENSIVE_PRICE_ID` to that value (docs updated). Checkout charges whatever that env points to.

---

## 2026-09-22

### Solo guest checkout — purchase before account
- **Change:** Logged-out visitors pay from the Solo landing (name + email → Stripe) before creating a password. Webhook creates/finds Auth user via `ensureAuthUserByEmail`, upserts `course_users`, initialises sessions, grants `solo_course`. Post-pay view emails a set-password link (Nest redirect). Logged-in purchase gate unchanged.
- **Files:** `solo/index.html` (`v1.14-guest-checkout-20260922`), `solo/worker-solo.js` (`v1.14-guest-solo-checkout`), `css/lilbird-solo-theme.css`
- **New worker route:** `POST /checkout-session-status` — returns paid/email/name for success page
- **Status:** `built in repo`
- **Deploy (required):**
  1. Paste/redeploy `solo/worker-solo.js` to Cloudflare Worker `worker-solo` — guest checkout will fail until this ships
  2. Deploy `solo/index.html` + `css/lilbird-solo-theme.css` via GitHub Pages
  3. Smoke: logged out → Buy Solo → pay → set-password email → Nest → sign in Solo → sessions unlocked
  4. Smoke: logged in unpaid → purchase gate still works

### Solo public product landing
- **Problem:** `/solo/` sent logged-out visitors straight to Sign in / Create account — no product story before buying.
- **Fix:** New `view-landing` for logged-out users — what's included, eight-session arc, $197 CTA. Shell included guest buy panel in follow-up above. Homepage Solo CTAs → “Get Solo →” (still `/solo/`).
- **Status:** `built in repo`
- **Deploy:** `solo/index.html`, `css/lilbird-solo-theme.css`, `index.html` (GitHub Pages).

---

## 2026-09-17

### Solo chat broken — retired Anthropic model
- **Symptom:** Session chat replies with “Something got in the way there…”
- **Cause:** `worker-solo.js` still called `claude-sonnet-4-20250514` (retired 2026-06-15). Anthropic returns error → worker 502 `AI unavailable`. Same class of bug previously fixed on Deep Profile assessment.
- **Fix:** All Solo worker Anthropic calls → `claude-sonnet-4-6`. Version `v1.13-sonnet-4-6`.
- **Status:** `built in repo`
- **Deploy:** paste/redeploy `solo/worker-solo.js` to Cloudflare Worker `worker-solo` (not GitHub Pages). Confirm with a Solo session send after deploy.

### Nest + Deep Profile day-theme readability
- **Status:** `built in repo`
- Nest: fixed Inner Compass snapshot blurb (was hardcoded cream text on light bg); stronger day muted/ink colors; locked cards no longer faded.
- Deep Profile: day theme uses darker gold/ink for labels and body; light hero/partner cards; less washed-out muted text.
- Follow-up (`?v=20260917n`): relational “Read the dynamic” button dark ink on pink→blue gradient; Natural wiring / Right now lanes use light sage/peach washes (no charcoal bottoms); chips stay readable on white.
- **Deploy:** `nest/index.html`, `nest/nest-styles.css`, `css/lilbird-nest-theme.css`, `Deep-profile Cursor Project/deep-profile.html` → `/deep-profile.html`, `css/lilbird-deep-profile-theme.css`.

### Nest younger-you photo · drop illustrator loop
- **Status:** `built in repo`
- Solo Younger You no longer calls `/notify-illustrator` or promises a hand-drawn conversion. Photo still saves to `course_users.childhood_photo_url` + Storage.
- Full Flight Plan prefers childhood photo (legacy `illustration_url` only if no photo).
- Nest nav avatar + My profile “Younger you” card show `childhood_photo_url`; change photo via Solo Session 1.
- **Deploy (GitHub Pages):** `solo/tools/tool-childhood-photo.html`, `solo/tools/tool-full-flight-plan.html`, `solo/index.html`, `nest/index.html`, `nest/nest-client.js`, `nest/nest-styles.css`. No worker redeploy required.

### Luke voice pass across public copy (`v1.4.0`)
- **Status:** `built in repo`
- Applied approved voice examples + pattern site-wide: cut soft AI fillers (*quiet / honest / hear yourself think / container*), fewer em dashes, more stuck / wired / see yourself again / highest good language from Luke’s own words.
- Touched: `index.html`, `about-luke.html`, `am-i-ready-for-coaching.html`, `book.html`, `format.html`, `articles/index.html`, `articles/on-paper-my-life-looks-fine.html`, Deep Profile intro, Solo purchase gate, Nest login/chat placeholder, chat worker system prompt.
- Left client testimonials as-is. Cache-bust homepage `?v=20260917k`.
- **Deploy note:** chat worker needs Cloudflare redeploy separately from GitHub Pages.

### Homepage resonate links + day cell 4 (`v1.3.9`)
- **Status:** `built in repo`
- Resonate: “I know something…” → how-do-you-know; “I'm not in crisis…” → feeling-stuck (quotes stay in place).
- Day theme only (trust + resonate): cell 4 no longer solid black — ember accent + soft peach hover. Cache-bust `?v=20260917j`.

### Homepage CMYK day hover + Luke break (`v1.3.8`)
- **Status:** `built in repo`
- Day resonate/trust: restored CMYK accents + tinted hovers (cyan / magenta / yellow / ink). Night patterns unchanged.
- Meet Luke: split second paragraph after the backpack memory. Cache-bust `?v=20260917i`.

### Homepage soft night patterns (`v1.3.7`)
- **Status:** `built in repo`
- Night resonate/trust pattern overlays dialed back so quote text stays clear. Cache-bust `?v=20260917h`.

### Homepage day hover + Read cue (`v1.3.6`)
- **Status:** `built in repo`
- Day resonate/trust: soft yellow hover only (no stripe/mesh/hatch). Patterns stay night-only.
- Resonate “Read” always visible (was near-invisible until hover). Cache-bust `?v=20260917g`.

### Homepage hero / resonate / letter polish (`v1.3.5`)
- **Status:** `built in repo`
- Tighter hero → Meet Luke gap; kids hero art fades out at the bottom into the next section.
- Resonate: swapped cells 1 ↔ 4; tasteful mono “Read” cue on hover.
- Newsletter preview: three latest Beehiiv letter posts (hardcoded; RSS/API blocked client-side) in the same card format; “More from the letter →”.
- Cache-bust `?v=20260917f`. Redeploy `index.html` + `css/lilbird-home.css`.

### Homepage ticker + night hover fix (`v1.3.4`)
- **Status:** `built in repo`
- Quote ticker: forced horizontal flex, full-bleed marquee, JS clones items for seamless loop (no static doubled list).
- Recognition/trust night hover: much stronger gold solid / stripes / mesh / hatch patterns.

### Homepage three-acts pathfinder (`v1.3.3`)
- **Status:** `built in repo`
- Dropped Act 4. Pathfinder is three acts: (1) Am I Ready + Discovery, (2) Deep Profile + Solo, (3) one-on-one. Label copy updated from “four acts” → “three acts”.

### Homepage scroll polish (`v1.3.2`)
- **Status:** `built in repo`
- Removed pathfinder “how sessions work” blurb; split Act 3 (dive in) and Act 4 (Your move).
- Recognition + trust share vivid gold hover patterns (solid / stripes / mesh / hatch); dropped recognition under-copy.
- Luke float quotes → full-width photo quote ticker (6 voices).
- Hero primary CTA → Am I Ready?; nav keeps Deep Profile.
- Cache-bust `?v=20260917c`. Redeploy `index.html`, `css/lilbird-home.css`, `js/lilbird-home.js`.

### Solo complete dashboard — tabs + ghost chat fix (`v1.12-complete-dash-css-fix`)
- **Status:** `built in repo` (upload `solo/index.html` + optionally `css/lilbird-solo-theme.css`)
- **Symptom:** From Nest → Solo with course complete: Your Plan / Takeaways / Sessions tabs appear to do nothing; empty chat stuck under the journey UI.
- **Cause:** (1) Session “mark complete” CSS `.complete-panel { display:none }` also hid the completed-course tab body which reused that class. (2) `#view-session { display:flex }` overrode `.view { display:none }`, so the session chat shell stayed visible with no `activeSession`.
- **Fix:** Scope mark-complete styles to `#complete-panel`; rename dashboard wrapper to `.complete-dash-panel`; only show session view as `#view-session.view.active`.
- **Note:** “8 of 8 / Course complete” is real Supabase `session_progress` — not a display bug.

### Homepage trust-first scroll — live fix pass (`v1.3.1`)
- **Status:** `built in repo` (redeploy needed)
- **Issue:** Live showed both day + night hero headlines together; trust grid looked like one divided panel; clip/hide CSS fought `.reveal` opacity.
- **Fix:** Single `#hero-headline` / `#hero-sub` with `data-day` / `data-night`; `lilbird-theme.js` swaps copy on theme change. Trust cells reuse recognition-grid box language + stronger accents. Contained Luke float quotes. Cache-bust `?v=20260917b` on CSS/JS.
- **Redeploy:** `index.html`, `css/lilbird-home.css`, `js/lilbird-theme.js` (hard refresh after upload).

### Homepage trust-first scroll (`v1.3.0-20260917-trust-first-scroll`)
- **Status:** `deployment unverified` → superseded by v1.3.1 for hero/trust fixes
- **Locked choices:** day default; day hero “Explore the things that make you, you.” + subline about know yourself / relationships / career; night hero “Are you ready for Sunday night to feel good again?”; nav CTA **Deep Profile**; Nest label **My nest dashboard**; Acts merge **option A** with 4-acts wording + shallow→deep pathfinder; recognition → journal article map as proposed.
- **Files:** `index.html`, `css/lilbird-home.css`, `js/lilbird-home.js`, `js/lilbird-theme.js` (day default), `js/lilbird-chat.js` (lecture language removed earlier).
- **Scroll:** Hero → Meet Luke + float quotes → trust 4-box → recognition links → pricing links → pathfinder (acts + how-sessions blurb) → testimonials → journal + letter → final CTA.
- **Deploy:** upload `index.html`, `css/lilbird-home.css`, `js/lilbird-home.js` (and theme/chat JS if not already live).

## 2026-09-02

### Operating health check — deploy verified
- **Status:** `deployed` (Luke confirmed uploads/pastes; live re-check same day)
- **Workers live:** assessment **`v7.4.0-flow-trim`**, solo **`v1.12-cors-exact-origin`**, chat responds 200
- **Pages live:** deep-profile **`v7.5.1`**, Solo **`v1.11`** (+ XSS escape + noindex), Nest noindex, assessment → deep-profile redirect, updated sitemap/robots
- **Still missing:** `tools/glow-map-thumbnail-1200x630.png` still **404** on live (optional OG asset)
- **Note:** empty `POST /analyze {}` still 500 on peakPlunge — expected bad input; not a user-path bug

### Operating health check (live vs repo)
- **Status:** `deployment unverified` for Aug hardening; site otherwise up
- **Verdict:** Public hubs, Nest/Solo shells, booking JS, chat, theme CSS, Relationship Dynamic, Glow Map all respond 200. **Not seamless:** assessment worker still **`v7.3.0-phase-bc`** (repo **`v7.4.0-flow-trim`** model fix); Solo worker still **`v1.11`** (repo **`v1.12`**); Pages still on deep-profile **`v7.5.0`** / Solo **`v1.10`** (repo hardening **`v7.5.1` / `v1.11`** undeployed). Legacy `assessment.html` + old sitemap/robots still live.
- **Also:** `tools/glow-map-thumbnail-1200x630.png` **404** live (file exists in repo). `/workbooks/` **404**. Discovery still Calendly; paid bookings Cal.com — both URLs 200.
- **Canvas:** `operating-status-2026-09-02.canvas.tsx`
- **Next for Luke:** paste assessment + solo workers; upload Aug maintenance Pages set; optional glow thumbnail + chat worker.

## 2026-08-12

## 2026-08-12

### Site maintenance audit — security / wiring / SEO
- **Status:** `built in repo`
- **Audit:** [site-maintenance-audit canvas](canvases note in Cursor) — critical open items are unauthenticated assessment profile IDOR + free unlock; live assessment worker still on **v7.3.0** while repo is **v7.4.0** (model fix).
- **Fixed in repo (deploy):**
  - Solo chat + tool-snapshot XSS escaping; `SOLO_SHELL_BUILD` → `v1.11-maintenance-hardening-20260812`
  - Solo worker CORS exact-origin (`v1.12-cors-exact-origin`) — paste `solo/worker-solo.js`
  - Deep Profile `setSection` HTML escape + stronger `generateNestId` (`v7.5.1`)
  - `sitemap.xml` — add deep-profile, booking, privacy, relationship-dynamic; remove assessment.html
  - `robots.txt` — Disallow Nest/Solo/booked/enrol shells
  - Nest + Solo `noindex, nofollow`
  - `assessment.html` → redirect stub to `/deep-profile.html` (legacy full file kept as `assessment.legacy-backup.html` — **do not upload**)
  - Chat worker prompt URL → deep-profile.html (paste if updating chat)
- **You must still paste:** `lilbird-assessment.js` (live ping still v7.3.0) + `worker-solo.js` v1.12
- **Open (needs design):** JWT on `/get-profile` / Solo email routes; rate limits; Apps Script shared secret; OG 1200×630 image

### Day/night theme — Wave 5b: Relationship Dynamic
- **Status:** `built in repo`
- **Change:** Standalone Relationship Dynamic page uses shared `lilbird-theme` + nav Day/Night toggle. New `css/lilbird-relationship-dynamic-theme.css`. `lilbird-theme-nav.js` also recognizes `.site-nav-actions`.
- **Files:** `css/lilbird-relationship-dynamic-theme.css`, `Deep-profile Cursor Project/relationship-dynamic.html`, `js/lilbird-theme-nav.js`
- **Deploy:** upload those three → `relationship-dynamic.html` live as `/relationship-dynamic.html`.

### Day/night theme — Wave 5: Deep Profile / Inner Compass
- **Status:** `built in repo`
- **Change:** Inner Compass (`deep-profile.html` `v7.5.0`) uses shared `lilbird-theme` persistence + Day/Night toggle in nav. New `css/lilbird-deep-profile-theme.css` remaps tokens and key chrome (chat, results, loading overlay) for light mode. `--dark` kept for gold button text.
- **Files:** `css/lilbird-deep-profile-theme.css`, `Deep-profile Cursor Project/deep-profile.html`
- **Deploy:** upload `css/lilbird-deep-profile-theme.css` + deploy `Deep-profile Cursor Project/deep-profile.html` → `/deep-profile.html` (plus shared `css/lilbird-tokens.css`, `css/lilbird-theme-chrome.css`, `js/lilbird-theme.js`, `js/lilbird-theme-nav.js` if not already live from earlier waves).

### Day/night theme — Wave 4: Solo + tools
- **Status:** `built in repo`
- **Change:** Solo shell (`v1.10`) uses shared theme + toggles on auth/dashboard. Public Glow Map themed. All 15 `solo/tools/tool-*.html` read `lilbird-theme` from localStorage (iframe-friendly) via shared token remap CSS.
- **Files:** `css/lilbird-solo-theme.css`, `css/lilbird-solo-tools-theme.css`, `css/lilbird-tools-theme.css`, `solo/index.html`, `tools/glow-map.html`, `solo/tools/*`, `js/lilbird-theme-nav.js`
- **Deploy:** upload those CSS/JS + Solo shell + tools folders.
- **Note:** Individual Solo tools get a light pass via CSS variables; a few heavily custom tools may need polish later.
- **Next:** Deep Profile / Inner Compass.

### Day/night theme — Wave 3: Nest
- **Status:** `built in repo`
- **Change:** Nest login + dashboard use shared `lilbird-theme` persistence. Day/Night toggles on auth (top-right) and dashboard nav. New `css/lilbird-nest-theme.css`. `lilbird-theme.js` now wires/updates all `.theme-toggle` buttons.
- **Files:** `nest/index.html`, `css/lilbird-nest-theme.css`, `js/lilbird-theme.js`, `js/lilbird-theme-nav.js`
- **Deploy:** upload those files (+ keep prior wave CSS/JS if not already live).
- **Next:** Solo + tools → Deep Profile.

### Day/night theme — Wave 2: booking flows
- **Status:** `built in repo`
- **Change:** First Flight, Coaching, and Intensive enrol/success pages share `lilbird-theme` persistence + Day/Night toggle in the top bar. New `css/lilbird-booking-theme.css`. Toggle styles moved into `css/lilbird-theme-chrome.css` (so articles/booking get styled toggles). `js/lilbird-theme-nav.js` now injects into `.top-bar` when no `<nav>`.
- **Files:** `css/lilbird-booking-theme.css`, `css/lilbird-theme-chrome.css`, `js/lilbird-theme-nav.js`, `first-flight/*`, `coaching/*`, `intensive/enrol.html`, `intensive/enrol-success.html`
- **Deploy:** upload those CSS/JS files + the three booking folders’ HTML.
- **Next waves:** Nest → Solo/tools → Deep Profile.

### Day/night theme — Wave 1: articles
- **Status:** `built in repo`
- **Change:** Journal hub + all 8 articles now use shared `lilbird-theme` persistence (early head boot, Day/Night toggle via `lilbird-theme-nav.js`, light overrides in `css/lilbird-articles-theme.css`).
- **Files:** `css/lilbird-articles-theme.css`, `articles/index.html`, `articles/*.html`
- **Deploy:** upload `css/lilbird-articles-theme.css` + entire `articles/` folder.
- **Next waves:** booking flows → Nest → Solo/tools → Deep Profile.

---

## 2026-07-23

### Site chat — leaner voice (less probe / less flowery)
- **Status:** `built in repo`
- **Change:** `lilbird-chat-cloudflare-worker.js` (v2.1) — widget prompt dials down excavation (“exactly what’s going on”), signature deep questions, and AI-coach flourish; prefer concise statement + next step; same turn soft-caps (4 tight / 6 closure) kept.
- **Deploy:** paste full file into Cloudflare Worker **`lilbird-chat`** (not GitHub). Test a few turns on lilbird.life.

---

## 2026-07-21

### Nest — book ad hoc Coaching from dashboard
- **Status:** `built in repo`
- **Change:** Products tab shows **Coaching session** card → `/coaching/book.html` ($249 pay then Cal). Prefills Nest email/name when present. No entitlement (per-session).
- **Files:** `nest/nest-client.js` (`?v=29`), `nest/index.html`, `coaching/coaching-book.js`
- **Deploy:** upload those three files.

### Nest magic-link session handoff
- **Status:** `built in repo`
- **Issue:** After Site URL → `/nest/`, magic links opened Nest on the **sign-in** screen (tokens in `#access_token=…` were ignored; Nest only handled `?code=` and had `detectSessionInUrl: false`).
- **Fix:** `nest/nest-client.js` (`?v=28`) — consume hash tokens via `setSession`, keep PKCE `?code=` exchange, surface `#error=` / expired-link messages on the login form.
- **Deploy:** upload `nest/nest-client.js` + `nest/index.html` (cache bust).
- **Needs verification:** Supabase dashboard “Send magic link” and Nest “Email me a sign-in link” both land on Nest **dashboard**.

---

## 2026-07-20

### Nest signup → internal notify (hello@lilbird.life)
- **Status:** `built in repo`
- **Worker:** `solo/worker-solo.js` → `v1.11-nest-signup-notify` · after successful `/nest-welcome-email` to the user, sends Luke an internal “New Nest account” email (same recipient as Solo sales: `SOLO_SALES_EMAIL` or `hello@lilbird.life`). Opt out with env `NEST_SIGNUP_NOTIFY=false`.
- **`nest/nest-client.js`:** passes `user_id` on welcome POST (optional for notify body).
- **Deploy:** paste worker to Cloudflare; optional GitHub upload for `nest-client.js`.
- **Needs verification:** test signup at `/nest/` — user gets “Your Nest is ready”; inbox gets internal heads-up.

### Solo course complete dashboard (A hero + C tabs)
- **Status:** `built in repo`
- **`solo/index.html`** (`v1.9-solo-complete-dashboard`): when 8/8 sessions complete — closure hero, tabs **Your plan** | **Takeaways** | **Sessions**; flight plan from `full_flight_plan` tool output; take-homes from `ai_memory` / tools; URL `?view=plan|takeaways|sessions`
- **`nest/nest-client.js`:** Solo product card + sidebar when 100% — links to plan / revisit sessions
- **Deploy:** upload `solo/index.html` + `nest/nest-client.js` (GitHub Pages)

---

## 2026-07-14

### Coaching (ad hoc) — Stripe $249 → Cal.com
- **Change:** Same pattern as First Flight: pay on `/coaching/book.html`, then book on Cal.com. **$249**/session. No Nest entitlement (per-session purchase). Webhook sends welcome + Luke notify emails only.
- **Worker:** `solo/worker-solo.js` → `v1.10-coaching-checkout` · `POST /create-coaching-checkout-session` · env **`STRIPE_COACHING_PRICE_ID=price_1TssDPGAu36WZ7DdGYCWUP5m`**
- **Cal.com:** `https://cal.com/luke-haythorpe/coaching-session` (no payment on Cal)
- **Static:** `coaching/book.html`, `booked.html`, `coaching.css`, `coaching-book.js`
- **Status:** Luke confirmed working (2026-07-14) — Stripe `$249` + Cal.com book flow live
- **Upload:** `coaching/` folder + updated `book.html`, `index.html`, `format.html`, `lb-chat-safe.js`; paste worker if not already on v1.10

### Coaching rename + Cal.com (superseded by pay flow above)
- Renamed “Monthly Coaching” → **Coaching**; links now go to pay page.

### First Flight — Stripe pay on-site, then Cal.com booking
- **Change:** Mirror Intensive enrol for First Flight: pay with Stripe embedded checkout on lilbird.life, then book the 2-hour session on Cal.com (no payment on Cal). Nest auth user created/matched by email on webhook (Path A — no password before pay). Promo **IMREADY** = $150 off → $149.
- **Worker:** `solo/worker-solo.js` → `v1.9-first-flight-checkout`
  - `POST /create-first-flight-checkout-session`
  - Webhook branch `metadata.product === 'first_flight'` → grant entitlement + welcome + Luke notify emails
- **Static:** `first-flight/book.html`, `booked.html`, `first-flight.css`, `first-flight-book.js`
- **Cal.com:** `https://cal.com/luke-haythorpe/first-flight-intro-session`
- **Stripe env:** `STRIPE_FIRST_FLIGHT_PRICE_ID=price_1TsqwuGAu36WZ7DdhQCViEPa`
- **Links:** site marketing + Nest + Deep Profile + quiz + chat point to `/first-flight/book.html?code=IMREADY`. `first-flight-booking.js` redirects instead of Calendly modal.
- **Status:** built in repo
- **Needs verification:** paste worker-solo + set env var; upload `first-flight/` + updated HTML/JS; test IMREADY → $149 → booked page → Cal.com → Nest `first_flight` entitlement + emails.

---

## 2026-06-22

### Deep Profile — retired model ID caused silent fallback results
- **Bug:** `lilbird-assessment.js` called the retired
  `claude-sonnet-4-20250514` model (retired by Anthropic 2026-06-15).
  Every /analyze call failed; deep-profile.html silently caught the
  error and rendered the static getFallbackProfile() placeholder
  ("The Bright Mirror" / "The Tuned-In Companion" / ENFJ / Enneagram 3w4)
  as if it were a real read, with no visible error to the user.
  Confirmed via results sheet: every session from 6/17 onward returned
  this identical result; last distinct real result was 6/13.
- **Fix:** Updated all `claude-sonnet-4-20250514` references to
  `claude-sonnet-4-6` in lilbird-assessment.js. Updated runAnalysis()
  catch block in deep-profile.html to surface failures visibly instead
  of silently substituting the fallback profile.
- **Files updated:** `Deep-profile Cursor Project/lilbird-assessment.js`,
  `Deep-profile Cursor Project/deep-profile.html`
- **Status:** built in repo
- **Needs verification:** redeploy `lilbird-assessment` Worker on
  Cloudflare; confirm `/analyze` returns a real, varied profile via a
  fresh end-to-end run (not ?testunlock=1); check Cloudflare Worker logs
  for "Anthropic error:" entries between 6/13 and 6/17 to pin down the
  exact cutover point and confirm no users affected before 6/17.

---

## 2026-05-28 — Phase 1 + 2 conversion pass + day/night theme

**Luke confirmed:** deployed and working on live (May 2026).

### Strategic decisions (locked)
- Primary CTA: **free discovery call**
- Faith/ministry: **texture on homepage**, fuller on `about-luke.html`
- Intensive price: **on discovery call only** (not homepage)
- Inner Compass: **email gate, no Stripe** (v7.0.9+); `?paywall=1` for PWYW tests

### Day/night theme (`v1.1.0-20260617-site-wide-theme`)
- **Change:** Shared theme bundle; live `index.html` replaced with day/night homepage; Phase 1 marketing pages cross-page persistence via `lilbird-theme` in `localStorage`.
- **Files:** `css/lilbird-tokens.css`, `lilbird-theme-chrome.css`, `lilbird-theme-pages.css`, `lilbird-home.css`, `lilbird-chat.css`, `js/lilbird-theme.js`, `lilbird-theme-nav.js`, `lilbird-home.js`, `lilbird-chat.js`, `images/hero/*`, updated Phase 1 HTML.
- **Fixes:** `lilbird-theme-pages.css` loads after inline `<style>` on marketing pages (light backgrounds); chat dot pinned to bird button only.
- **Backup:** `index-legacy-pre-daynight.html`
- **Not themed:** deep-profile, nest, solo, intensive, tools
- **Checklist:** `DEPLOY-DAYNIGHT.md`
- **Status:** **deployed** (Luke verified)

### Homepage / book / format (Phase 1 conversion)
- **Change:** Discovery call primary CTA; pricing + trust strips; testimonials reordered for ICP; pathfinder demoted; ministry as texture; jargon trimmed on home + format session blocks.
- **Build:** `index.html` → `v1.2.0-20260528-conversion-pass`
- **Files:** `index.html`, `book.html`, `format.html`, `css/lilbird-home.css`, `css/lilbird-theme-pages.css`
- **Status:** **deployed** (Luke verified)

### Inner Compass (Phase 2 conversion)
- **Change:** Richer pre-email gate (plain lead, 2 paras, locked preview list, trust row); softer preview check copy; next-steps card fixed (was hardcoded Solo only) + discovery-first CTAs; plain-language strain/gap labels; copy-summary button; “Life Canvas” → “conditions check-in” in user-facing copy.
- **Build:** `v7.1.0-20260528-phase2-conversion`
- **Worker:** `lilbird-assessment.js` → ping `v7.1.0-nest-next-discovery`
- **Deploy:** `Deep-profile Cursor Project/deep-profile.html` → `/deep-profile.html`; paste worker to Cloudflare `lilbird-assessment`
- **Status:** **deployed** (Luke verified)

### Phase 3 backlog (not started)
- Founder video embed; SEO articles; shareable result image card; theme to Nest/Solo/deep-profile

---

## 2026-05-28 — SEO journal: 8 articles + hub

- **Change:** Eight long-form ICP articles (~1,600–1,900 words each) + `articles/index.html` hub (“The lil' bird journal”). Schema.org Article markup, discovery CTA primary, quiz secondary, internal cross-links. Refreshed `how-do-you-know-youre-ready-for-life-coaching.html`.
- **Site wiring (repo):** `sitemap.xml` updated (hub + all 8 URLs); Journal link in `index.html` nav + footer; cross-links from home (on-paper article, identity article), quiz (readiness article), `book.html` / `format.html` footers.
- **Files:** `articles/*.html` (9 files), `sitemap.xml`, `index.html`, `am-i-ready-for-coaching.html`, `book.html`, `format.html`
- **Deploy:** Upload entire `articles/` folder + updated files to GitHub Pages. Articles use dark inline CSS — not day/night theme yet.
- **Status:** built in repo — deployment unverified (Luke: read anchor piece for voice before bulk publish)

---

- **Change:** Shared `lilbird-gtm-id.js` + `lilbird-gtm.js`; GTM snippets on main marketing/conversion pages. Removed direct `gtag.js` on pages that had it (GA4 now via GTM only — configure in tagmanager.google.com). See **`ANALYTICS-GTM.md`**.
- **Container:** `GTM-NG8ZFNX2` in `lilbird-gtm-id.js` + noscript iframes. **Luke:** upload JS + HTML to GitHub Pages; publish GTM with GA4 tag `G-P9C0PBTHXB`.
- **Status:** built in repo — deployment unverified

---

## 2026-05-28 — Homepage: StoryBrand order, copy pass, light SEO

### Homepage structure + voice
- **Change:** Testimonials + Meet Luke moved **above** pathfinder and Acts (proof + guide before process). Testimonial carousel leads with plain-speech clients (Goodwyn, Wanda, Ed, Todd). Copy tightened: fewer em-dash stacks, dropped repeated “brave step” / “deep runway” / coaching-slop phrases; Act 2 journey compressed to 3 steps; Act 4 offering grid replaced with pointer back to pathfinder + book CTAs.
- **SEO:** Meta description + Open Graph/Twitter + JSON-LD updated with natural “life/leadership coaching,” transition intent, Bay Area & Melbourne (matches `about-luke.html`). One human recognition-line with “life coach” (not keyword stuffing).
- **Files:** `index.html`, `format.html`, `book.html`, `about-luke.html`, `am-i-ready-for-coaching.html`, `Deep-profile Cursor Project/deep-profile.html` → deploy as `/deep-profile.html`
- **Status:** built in repo — **deploy:** upload those HTML files to GitHub Pages (deep-profile from `Deep-profile Cursor Project/`, not `solo/tools/tool-deep-profile.html`)
- **Verify:** Scroll order on home; meta/OG on format, book, about-luke, quiz, deep-profile intro

---

## 2026-05-28 — Inner Compass: single email gate (lead gen / Google Ads)

### Frictionless unlock (no double preview / no Nest signup)
- **Change:** One screen after analysis: taste (types + one paragraph) → email + optional newsletter checkbox → **Get my full read** opens full results + emails saved link. Removed blurred teaser + second unlock click. Beehiiv only if opted in. Copy: “saved read” / “your link” (not “sign up for Nest”). Optional `/nest/` account called out on results sidebar only.
- **Lead unlock:** Worker `POST /lead-unlock`; `?paywall=1` restores Stripe flow.
- **Files:** `Deep-profile Cursor Project/deep-profile.html` (`DEEP_PROFILE_BUILD` **v7.0.9-20260528-single-email-gate**), `lilbird-assessment.js` (ping **v7.0.8-lead-unlock** — deploy worker if `/lead-unlock` not live yet)
- **Status:** built in repo — deploy `deep-profile.html` (+ worker if needed)
- **Verify:** `?testunlock=1`; full path = email once → results. Mid-flow preview-read unchanged.

---

## 2026-05-30 — Solo: Glow Map compare, scroll, post-tool coach replies

### Glow Map Sessions 4 & 7 — before/after + UX
- **Change:** Session 7 (and 4) Glow Map compares to **Session 2** (`glow_map_s2`): dual radar in tool, delta bars on chat card + left panel. Post-tool coach uses structured `tool_return` (not generic “How did that land?”). Chat scroll stays on tool card when embed closes (no jump to top/bottom).
- **Files:** `solo/index.html` (`SOLO_SHELL_BUILD` `v1.7-glow-compare-20260530`), `solo/tools/tool-glow-map.html`, `solo/worker-solo.js` (`WORKER_VERSION` **`v1.7-tool-return-ack`**)
- **Status:** built in repo; **deployed** on live check (2026-05-30): solo HTML + glow tool + worker ping `v1.7-tool-return-ack`
- **Verify in browser:** Console → `lil' bird Solo shell v1.7-glow-compare-20260530`. Hard refresh if stale (GitHub Pages `max-age=600`). Before/after requires **Session 2 Glow Map saved once** (`glow_map_s2` in `tool_outputs`).
- **Docs:** `solo/README.md`, `solo/SOLO-COURSE-ARCHITECTURE.md` §7, `DEPLOY-LCI-CHECKLIST.md`

### Solo session UI (prior)
- **Change:** Session view scroll/grid fixes; session email take-home from `[ACTION:…]`; Deep Profile dashboard card unwraps `/get-profile` (`profile` key). See earlier log entries under Solo consolidation.

---

## 2026-05-30 — Deep Profile: Life Canvas history, Saturday pulse, site chat offer

### Life Canvas history modal (Nest read)
- **Change:** “See your history →” on paid read; modal tabs **The arc / Patterns / Then & now**; seeds first canvas as baseline entry; persists via worker `store-profile`.
- **Files:** `Deep-profile Cursor Project/deep-profile.html` (build `v7.0.4-20260530`)
- **Status:** built in repo; **deployed** on live `deep-profile.html` (history modal CSS/JS present on live fetch)
- **Deploy:** Re-upload `deep-profile.html` after each change; confirm HTML comment + `DEEP_PROFILE_BUILD` in console.

### Saturday pulse opt-in
- **Change:** Checkbox on read saves `saturdayReminder` + email via `/nest-preferences`; **instant confirmation email** on opt-in; weekly batch via Worker cron (`0 15 * * 6` in `wrangler.toml`).
- **Files:** `Deep-profile Cursor Project/lilbird-assessment.js` (**v7.0.7**), `deep-profile.html`, `Deep-profile Cursor Project/wrangler.toml`
- **Status:** built in repo — **worker + cron need deploy** for emails to send; frontend on live once HTML uploaded
- **Verify worker:** `GET …/lilbird-assessment…/ping` → `v7.0.7`

### Site chat — First Flight copy (IMREADY / $149)
- **Change:** Chat worker prompt uses **IMREADY** fixed **$149** (list $299); no FIRSTFLIGHT / 20% language.
- **Files:** `lilbird-chat-cloudflare-worker.js`
- **Status:** built in repo — redeploy `lilbird-chat` Worker after pull

---

## 2026-06-01 — Solo folder consolidation

- **Removed:** entire `lilbird-solo/` tree (legacy `Final index/`, duplicate tools, old worker path).
- **Moved:** `worker-solo.js` → `solo/worker-solo.js`; `SOLO-COURSE-ARCHITECTURE.md` → `solo/SOLO-COURSE-ARCHITECTURE.md`.
- **Added:** `solo/README.md` (deploy map).
- **Docs updated:** `LILBIRD-MASTER.md`, `nest/NEST-SETUP-GUIDE.md`, `DEPLOY-LCI-CHECKLIST.md`, `Deep-profile Cursor Project/PROJECT-CONTEXT.md`.
- **Needs verification:** paste `solo/worker-solo.js` to Cloudflare if not done since move; GitHub upload `solo/` only.

---

## 2026-05-28 — Intensive checkout promo codes

### Promo / coupon on Life Change Intensive enrolment
- **Problem:** Intensive Stripe sessions were created without `allow_promotion_codes`, so embedded checkout had no “Add promotion code” — unlike Solo.
- **Change:** Enrol page promo field (apply before pay); worker pre-applies valid Stripe promotion codes or enables `allow_promotion_codes`; checkout modal reminds users where to enter a code. URL `?code=` / `?promo=` prefill.
- **Files:** `intensive/enrol.html`, `intensive-enrol.js?v=4`, `intensive-enrol.css?v=3`, `book.html`, `solo/worker-solo.js` (promo logic in same worker; live version now **`v1.7-tool-return-ack`** includes Intensive promo + Solo tool-return)
- **Status:** built in repo — verify enrol page + worker on live before assuming promo UI is up
- **Deploy:** Paste latest `solo/worker-solo.js` to Cloudflare; upload intensive files to GitHub Pages. Ping should return **`v1.7-tool-return-ack`** (or newer). Stripe Dashboard: promotion codes must be **active** and valid for Intensive price `price_1TcVcLGAu36WZ7DdO4r3840Q`.

---

## 2026-05-28 — Life Change Intensive session booking (Cal.com)

### LCI session booking system
- **Change:** Cal.com-integrated session booking in Nest for LCI clients. 8 sessions tracked in `lci_sessions`. Cloudflare webhook marks sessions booked on `BOOKING_CREATED`. Nest Intensive card shows counter, progress bar, session list, and booking button.
- **Files created:** `workers/lci-booking-webhook.js`, `nest/lci-sessions.sql`, `workers/LCI-WEBHOOK-SETUP.md`
- **Files updated:** `nest/nest-client.js?v=19`, `nest/nest-styles.css`, `nest/admin-grant.js`, `worker-solo.js` (v1.5 — init sessions on Stripe purchase)
- **Cal.com URL:** https://cal.com/luke-haythorpe/life-change-session
- **Status:** built in repo
- **Needs verification:** Deploy nest v19 to GitHub Pages; Cal.com webhook → **workers.dev** URL (domain not on Cloudflare); end-to-end test. See `DEPLOY-LCI-CHECKLIST.md`.
- **Not yet built:** cancellation/reschedule sync, session completion marking, booking confirmation emails

---

## 2026-05-28 — Life Change Intensive enrolment flow

### Intensive: contract → Stripe → email → Nest
- **Change:** New enrol path at `/intensive/enrol.html` (Option B agreement page, sign, Nest account, embedded Stripe). Webhook branches on `metadata.product` for `life_change_intensive`. Welcome email + Nest checklist mirror each other (Nest, booking link, workbook).
- **Files:** `intensive/*`, `nest/intensive-enrolments.sql`, `nest/nest-client.js?v=18`, `book.html`, `solo/worker-solo.js` (v1.4-intensive-enrol)
- **Status:** built in repo
- **Luke before go-live:** Run SQL; set `STRIPE_INTENSIVE_PRICE_ID` + `INTENSIVE_BOOKING_URL` on worker; replace contract placeholder in `enrol.html`; paste Calendly 7-session link in worker env + `nest-client.js` + `INTENSIVE-SETUP.md`. See `intensive/INTENSIVE-SETUP.md`.

---

## 2026-05-28 (open items batch — Cursor)

### 1. Nest welcome email
- **Change:** Added `POST /nest-welcome-email` to `worker-solo.js` (Resend). Wired `NEST_WELCOME_EMAIL_ENDPOINT` in `nest/nest-client.js`.
- **Files:** `solo/worker-solo.js`, `nest/nest-client.js`, `nest/index.html` (`?v=11`)
- **Status:** built in repo
- **Needs verification:** Deploy **worker-solo** to Cloudflare (paste updated `worker-solo.js`). Test signup at `/nest/` — inbox receives “Your Nest is ready”. Requires `RESEND_API_KEY` already on worker.

### 2. Workbook buttons + Nest return path
- **Change:** Nest cards/sidebar link to workbooks with `?from=nest`. Workbooks show **← Nest** when opened from Nest; load auth bridge.
- **Files:** `nest/nest-client.js`, `workbooks/first-flight-standalone.html`, `workbooks/roots-and-wings-workbook.html`
- **Status:** built in repo
- **Needs verification:** Deploy `workbooks/` folder to `lilbird.life/workbooks/` if not live yet.

### 3. First Flight pricing alignment (IMREADY = $149)
- **Change:** Fixed remaining “25% off” / `$299` quiz CTA copy.
- **Files:** `am-i-ready-for-coaching.html`, `tools/glow-map.html`, `worker-v3.js` (Deep Profile + assessment worker email paths were already $149 in repo)
- **Status:** built in repo
- **Needs verification:** deploy static files; optional: redeploy assessment worker if `worker-v3.js` is still used anywhere live

### 4. Solo auth bridge
- **Change:** `<script src="/lilbird-auth-bridge.js">` before Supabase in Solo shell.
- **Files:** `solo/index.html` (was briefly edited in legacy `lilbird-solo/…/Final index/` — removed)
- **Status:** built in repo
- **Needs verification:** upload to live `/solo/` on GitHub

### 5. Stripe auto-grant `solo_course` entitlement
- **Change:** On `checkout.session.completed`, worker upserts `user_entitlements` (`solo_course`, `granted_by: stripe`) using service role.
- **Files:** `solo/worker-solo.js` (same deploy as #1)
- **Status:** built in repo
- **Needs verification:** test purchase; confirm row in Supabase; Nest shows Solo unlocked without manual grant

---

## 2026-05-28

### Documentation — Nest ops + lessons learned
- **Change:** Added `nest/NEST-AI-PAUSE-CHECKLIST.md` (verification + anti-loop prompts). Rewrote `nest/NEST-SETUP-GUIDE.md` for v10. Updated `LILBIRD-MASTER.md`, `CONTEXT-SITE-CHANGES.md`, `nest/INVESTIGATION-SESSION-MISMATCH.md` (resolved), Deep Profile `PROJECT-CONTEXT.md` Nest notes.
- **Status:** built in repo
- **Purpose:** Luke + AI pause on correct Supabase project, live version, session UID vs entitlements before repeating fixes.

### Nest Dashboard — v10 UX, shared auth, deploy fixes
- **Change:**
  - Inner Compass card distinguishes **unlocked** (`inner_compass` entitlement) vs **complete** (profile via `deep_profile_links` + worker `/get-profile`)
  - Deep Profile: **← back to your Nest** when `?from=nest`; loads `lilbird-auth-bridge.js`
  - Nest uses `lilbird-solo-auth` (same as Solo); root `lilbird-auth-bridge.js` migrates legacy `lilbird-nest-auth`
  - Login button: `finally` reset, `loginInFlight` guard (fixes stuck “Logging in…”)
- **Files:** `nest/nest-client.js`, `nest/nest-styles.css`, `nest/index.html` (`?v=10`), `lilbird-auth-bridge.js`, `Deep-profile Cursor Project/deep-profile.html`
- **Status:** deployed (Luke confirmed GitHub upload 2026-05-28)
- **Needs verification:** live View Source shows `nest-client.js?v=10`; cross-page session; IC badges after GitHub Pages refresh

### Nest — setup mistakes documented (not code)
- Wrong Supabase project (separate “Nest” DB) — table had to live in Solo `mebqqzbuwkogdxvnihrq`
- Session UID `b987...` vs real user `4ac...` — entitlements on correct id but browser on stale session
- Nest `index.html` uploaded to **site root** — homepage briefly showed Nest login; restored root marketing `index.html`
- Live site lagged local (`v7` vs `v10`) — always check production `?v=` not iCloud folder alone
- **Reference:** `nest/INVESTIGATION-SESSION-MISMATCH.md`, `nest/NEST-AI-PAUSE-CHECKLIST.md`

## 2026-05-27

### Nest Dashboard - initial build
- **Change:** Built /nest/ dashboard with Supabase auth,
  user_entitlements table integration, product cards (locked/unlocked),
  next steps banner, three-tab nav, sidebar cards, chat widget
  hint, and welcome-email hook point for Resend.
- **Files created:** `nest/index.html`, `nest/nest-client.js`,
  `nest/nest-styles.css`, `nest/admin-grant.js`,
  `nest/user_entitlements.sql`
- **Supabase:** SQL for `user_entitlements` + RLS added at
  `nest/user_entitlements.sql` (ready to run)
- **Status:** built in repo
- **Needs verification:** visual check all three product states,
  test admin-grant.js, test welcome email, confirm Solo Course
  unaffected
- **Not yet built:** coach portal, Stripe automation,
  auth unification

## 2026-05-27

### Nest Dashboard - architecture decisions locked
- **Decisions made:**
  - Universal login: every product purchase triggers a Nest
    account (Inner Compass, Solo Course, First Flight,
    Life Change Intensive)
  - Entitlement model confirmed: user_entitlements table
    in existing Supabase project
  - Manual entitlement grant via admin script for now
  - Automated Stripe grant deferred
  - Solo Course auth and tables remain untouched
  - Coach portal deferred — likely coachesandguides.com
    not lilbird.life
  - Next steps banner on all dashboard states
  - Three tabs: My products, My profile, Ask lil' bird
  - Life Change Intensive booking is self-serve via
    Calendly (lilbird.life/book), no approval gate needed
  - lil' bird chat widget available inside dashboard
    via Ask lil' bird tab
  - Relationship Dynamic confirmed live at
    lilbird.life/relationship-dynamic.html
  - Workbooks confirmed at workbooks/ folder, not deployed
- **Status:** concept only → ready to build
- **Next step:** build /nest/ per Claude brief dated 2026-05-27

## 2026-05-27

### First Flight pricing language - consistency fix
- **Change:** Updated IMREADY promo language in Deep Profile
  surfaces from "25% off" to fixed "$149" to match
  first-flight-booking.js and am-i-ready-for-coaching.html
- **Files updated:** `Deep-profile Cursor Project/deep-profile.html`,
  `Deep-profile Cursor Project/lilbird-assessment.js`
- **Status:** built in repo
- **Needs verification:** visual check on Deep Profile result
  page after next deploy

## 2026-05-26

### Solo Course - pricing confirmed and docs updated
- **Change:** Base price updated from $97 to $197.
  SOLO50 promo code applies 50% off, bringing price to $98.50.
- **Confirmed via:** live Stripe payment received + `solo/index.html`
  reviewed (BASE_PRICE = 197, SOLO50 discount = 0.5)
- **Files updated:** `SOLO-COURSE-ARCHITECTURE.md`
- **Files already correct:** `solo/index.html`
- **Status:** deployed

### Solo Course - purchase notification email
- **Change:** Stripe webhook now sends an internal email to `hello@lilbird.life` when a Solo Course purchase completes.
- **Files updated:** `solo/worker-solo.js`
- **Delivery method:** Resend from the confirmed `checkout.session.completed` webhook path
- **Included in email:** buyer name/email when available, amount paid, discount amount when present, purchase time, Stripe session id, Stripe customer id, and user id
- **Status:** deployed
- **Needs verification:** complete one real or test purchase to confirm the email arrives at `hello@lilbird.life`

## 2026-05-25

### Cross-project

- **Decision:** Lil Bird should simplify toward one central dashboard or "nest" experience instead of growing as disconnected products.
- **Status:** concept only
- **Notes:** eventual dashboard should contain Inner Compass, Solo course, and buyer-only materials such as the Life Change Intensive workbook layer.

### Documentation

- **Change:** added `LILBIRD-MASTER.md` and `LILBIRD-UPDATE-LOG.md` as shared docs for GPT + Claude + human tracking.
- **Status:** built in repo
- **Needs verification:** both assistants should use these files consistently going forward.

### Dashboard architecture

- **Change:** added a new dashboard architecture section to `LILBIRD-MASTER.md` defining the Nest as the proposed central home for Lil Bird users.
- **Includes:** user types, entitlement logic, product access map, data ownership model, workbook access flow, coach lead sheet concept, scaling model, and first build priorities.
- **Status:** concept only
- **Needs verification:** Luke + Claude should confirm the auth model, entitlement flow, and what remains local-only versus stored in Supabase.

### Workbooks - Life Change Intensive + First Flight standalone

- **Change:** Claude proposed two workbook surfaces:
  - `workbooks/roots-and-wings-workbook.html`
  - `workbooks/first-flight-standalone.html`
- **Status:** concept only
- **Current repo reality:** both files now exist locally in the repo under `workbooks/`, but are not considered ready for deployment.
- **Next step:** keep them local until the Nest/dashboard access model is clearer and they are wired into the right entitlement flow.

### Main site / First Flight booking flow

- **Change:** shared modal gate exists in `first-flight-booking.js` to intercept First Flight Calendly links and show the code before checkout.
- **Files:** `first-flight-booking.js`, `index.html`, `about-luke.html`, `book.html`, `format.html`, `assessment.html`, `am-i-ready-for-coaching.html`
- **Current repo pricing:** list `$299`, offer `$149`, code `IMREADY`
- **Status:** built in repo
- **Needs verification:** live site behavior should be checked in production after deploy on every page that links to First Flight.

### Main site / Meet Luke

- **Change:** homepage Meet Luke section currently keeps `lil-luke.png` on the left and adds `luke-head-edit.png` above the text on the right. `about-luke.html` also includes `luke-head-edit.png`, left-aligned above the body copy.
- **Files:** `index.html`, `about-luke.html`
- **Status:** built in repo
- **Needs verification:** visual check on desktop and mobile after deploy.

### Main site / Am I Ready quiz

- **Change:** quiz pricing logic now references a fixed First Flight quiz offer of `$149` with code `IMREADY`, plus lower-commitment options at the bottom of the result CTA area.
- **Files:** `am-i-ready-for-coaching.html`
- **Status:** built in repo
- **Known ambiguity:** chat history suggested the extra discount highlight card might be removed, but current repo state still contains `quiz-offer-highlight`.
- **Needs verification:** confirm intended final UX before next deploy if this page is edited again.

### Pricing / Calendly

- **Change:** founder confirmed `IMREADY` coupon has been updated in Calendly to support the `$149` offer.
- **Status:** deployment unverified
- **Needs verification:** none from repo alone, but a real checkout pass is still the best safety check after any related edits.

---

## 2026-05-22

### Glow Map pilot

- **Change:** public Glow Map pilot built as a standalone lead-gen experience with intro, tool, insight read, CTA paths, and per-axis question/action guidance for the lowest score.
- **Files:** `tools/glow-map.html`, `tools/DEPLOY-GLOW-MAP.md`, `sitemap.xml`, `CONTEXT-SITE-CHANGES.md`
- **Status:** built in repo
- **Deployment status:** unknown from local files alone
- **Notes:** image asset also exists for sharing: `tools/glow-map-thumbnail-1200x630.png`

---

## 2026-05-12

### Deep Profile vocabulary pass

- **Change:** Deep Profile context doc records v7.0.1 archetype family vocabulary shift to Trailblazer / Dreamer / Anchor / Spark / Haven.
- **Files:** `Deep-profile Cursor Project/PROJECT-CONTEXT.md`
- **Status:** built in repo
- **Deployment status:** see Deep Profile verification flow in the project context doc

---

## 2026-05-11

### Main site hardening

- **Change:** security, abuse resistance, and performance pass on chat + main site.
- **Files:** `lb-chat-safe.js`, `index.html`, `chat.js`, `lilbird-chat-cloudflare-worker.js`, `_headers`, `sitemap.xml`, testimonial image assets
- **Status:** built in repo
- **Deployment notes:** worker and static deploy both required; see `CONTEXT-SITE-CHANGES.md`

---

## 2026-05-10

### Main site narrative / pathfinder / naming

- **Change:** homepage and offer architecture clarified around First Flight, Solo, Intensive, discovery, and About Luke.
- **Files:** `index.html`, `about-luke.html`, `book.html`, `format.html`, `CONTEXT-SITE-CHANGES.md`
- **Status:** built in repo

### Calendly slug cleanup

- **Change:** booking URLs normalized to `https://calendly.com/lilbirdlifecoaching/...`
- **Files:** `index.html`, `book.html`, `format.html`, `about-luke.html`, `assessment.html`, `am-i-ready-for-coaching.html`, `chat.js`
- **Status:** built in repo

---

## Undated But Important

### Relationship Dynamic embed

- **Change:** standalone embeddable `relationship-dynamic.html` exists for use outside the Nest flow.
- **Files:** `Deep-profile Cursor Project/relationship-dynamic.html`
- **Status:** built in repo
- **Deployment status:** unverified

### Bridge app + backend

- **Change:** The Bridge has a product doc, Expo scaffold, and `/bridge/*` worker routes in the main Deep Profile worker.
- **Files:** `BRIDGE-ARCHITECTURE.md`, `bridge-app/`, `Deep-profile Cursor Project/lilbird-assessment.js`, `Deep-profile Cursor Project/bridge-handlers.js`
- **Status:** built in repo for v0.1 foundation
- **Deployment status:** app distribution unverified; worker deployment status unverified

### Solo course

- **Change:** Solo course architecture is strongly documented and many tool files exist, but the unified dashboard/product shell remains a bigger future build.
- **Files:** `solo/SOLO-COURSE-ARCHITECTURE.md`, `solo/tools/`
- **Status:** mixed; architecture well defined, implementation still partial

---

## Open Tracking Items

- Deploy **worker-solo v1.3** to Cloudflare (welcome email + Stripe entitlement grant).
- Deploy Nest **v11**, workbooks, Solo shell, pricing files to GitHub Pages.
- Verify Nest v11 on live after deploy (`NEST-AI-PAUSE-CHECKLIST.md`).

- Align First Flight pricing language across:
  - `first-flight-booking.js`
  - `am-i-ready-for-coaching.html`
  - `Deep-profile Cursor Project/deep-profile.html`
  - `Deep-profile Cursor Project/lilbird-assessment.js`

- Decide whether `quiz-offer-highlight` stays in `am-i-ready-for-coaching.html`.

- Refine the dashboard architecture now that the first version is documented in `LILBIRD-MASTER.md`.

- Decide whether workbook experiences should live:
  - inside the Nest
  - as standalone HTML surfaces
  - or both, with entitlements controlling access

- Keep `CONTEXT-SITE-CHANGES.md` synced with newer main-site work that currently lives mostly in chat history.

---

Last updated: 2026-05-28
