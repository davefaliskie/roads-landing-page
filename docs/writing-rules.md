# Roads Writing Rules

Rules for any user-facing copy about Roads Audio: the landing page, emails,
App Store text, social captions, release notes, paywall and in-app prose.

This file exists in both `roads` and `roads-landing-page` at
`docs/writing-rules.md`. Keep the two copies identical; when you change one,
change the other in the same session.

Adapted from the Stress Less blog rules, which hold Dave's general voice
preferences. Most rules here started as a correction from Dave.

## Voice

- Warm and founder-voiced. It should read like Dave talking, not like
  marketing copy or AI output. Use Dave's first person for his perspective
  ("I built...") and second person for the reader ("you").
- Vary sentence length. Avoid runs of short, clipped sentences and fragments.
  Dave's test for this is whether it reads "choppy and AI generated." Join
  related thoughts with conjunctions instead.
  - Choppy: "One purchase, no subscription. Ends Dec 1."
  - Better: "Pay $49.99 once for every Plus feature."
- Plain words. Lead with what the reader gets, then the detail.
- Few emojis, and none in titles or subject lines.

## Confidence

- Present Roads as a confident, growing product and frame offers as a good
  deal for the user.
- Don't ask for sympathy. Avoid "small one-person app", "help keep the
  servers running", "covers a month of costs", or "for as long as Roads is
  around". Dave cut these from the Black Friday 2026 email because they made
  Roads read as unprofitable and close to shutting down.
- Business math (server costs, sales goals) belongs in private planning
  docs, never in public copy.

## Hard bans

Check every draft for these before showing it to Dave.

- **No em dashes or en dashes.** Use commas, colons, periods, or parentheses.
  Use "to" for ranges ("3 to 5 minutes").
- **No stacked negation.** If two or more clauses in a row open with the same
  negating word (no, not, never, nothing, none, isn't), rewrite them as
  connected prose.
  - Banned: "No ads, no algorithm, no pressure to reply."
  - Allowed: "There are no ads, and nobody expects a reply right away."
- **No stacked affirmation either.** The clipped, repeating parallel is the
  problem, whatever its polarity.
  - Banned: "Say it out loud. Say it your way. Say it when you're ready."
  - Banned: "a friend, a parent, a grandparent" as a standalone list
  - Allowed: "whether it's an old friend, a parent or a grandparent"
  - A two-part contrast that turns rather than repeats is fine.
- **No colon-led triple lists** used as a flourish ("the place for X: A, B,
  C"). A plain feature list is fine when it's information.
- **Banned words:** genuinely, delve, leverage, foster, underscore, elevate,
  showcase, pivotal, comprehensive, intricate, nuanced, vibrant,
  breathtaking, tapestry, realm, interplay, journey.
- **Never invent** testimonials, quotes, user stories, user counts, ratings,
  or results. If copy needs a real example and there isn't one, leave a
  `TODO(Dave)` and ask him in chat.

## Talking about Roads

- **Positioning:** asynchronous voice conversations for the things that don't
  fit in a text. Lead with friends and family having deeper conversations
  about real life: plans, dreams, creative projects, stories worth keeping.
- **Avoid as the lead use case:** trip planning or logistics that are easily
  texted ("let's meet up"), complaining or depressing topics.
- **Name:** "Roads Audio" for the brand and stores (search "Roads Audio" on
  the App Store or Google Play). "Roads" is fine in running prose after that.
  The paid tier is "Roads Audio Plus" or "Plus".
- **Plus features:** transcripts, playback speed, Auto Play, downloads, and
  audio uploads. Don't list a feature that hasn't shipped.
- **Platforms:** free on iPhone and Android.
- **Prices:** don't hardcode prices in evergreen copy, because they change.
  Time-boxed promo copy may state the price, and must use the exact store
  price with cents ($99.99, never $99).
- **Recording and listening are the core loop:** people record when they have
  something to say, and everyone listens and replies on their own time.

## Product UI copy

In-app strings follow the same voice, with two differences: buttons and
labels can be short fragments, and every string goes through the ARB
localization files (see `AGENTS.md` in the app repo).

## Before calling copy done

1. Scan for dashes: `perl -ne 'print "$.: $_" if /\xe2\x80[\x93\x94]/' <file>`
2. Scan for banned words:
   `grep -niwE "genuinely|delve|leverage[sd]?|foster(s|ed|ing)?|underscores?|elevate[sd]?|showcase[sd]?|pivotal|comprehensive|intricate|nuanced|vibrant|breathtaking|tapestry|realm|interplay|journeys?" <file>`
3. Read it out loud once. Fix anything that sounds clipped or like a slogan.
4. Check prices, dates, and feature names against the current product.

## Keeping these rules current

When Dave corrects a style call or a product fact, add it here with the
reason, if it would apply beyond the current piece and a future agent would
plausibly get it wrong. Update both copies, and tell Dave what changed.
