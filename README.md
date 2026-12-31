# East Valley Dive Club — website

The website for East Valley Dive Club in Mesa, Arizona.

**If you're Laura:** you're in the right place. This is where the website's
files live. You don't need to understand any of it — you'll never edit these
files directly. The only thing you need this repository for is one step:
connecting it to Netlify, which is covered in the setup packet.

Nothing here can break the live site by being looked at.

---

## Connecting this to Netlify

In Netlify: **Add new project → Import an existing project → GitHub →
`evdc-site` → Deploy.**

Don't change the build settings it shows you. They're already set correctly by
`netlify.toml` in this folder:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `out` |
| Node version | 22 |

## For developers

Next.js 16 (App Router), TypeScript, Tailwind v4, framer-motion. npm.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export → out/
```

The site is a **static export** (`output: "export"` in `next.config.ts`) —
no server, no API routes, no serverless functions. It deploys as plain files.

All site copy lives in **`lib/content.ts`**. Edit that one file to change any
wording on the site; the components read from it. Images still needed are
listed in `IMAGE_SLOTS.md`.

`robots.txt` and `sitemap.xml` are generated at build time from
`app/robots.ts` and `app/sitemap.ts` (added 2026-09-09). The sitemap lists the
homepage and, since 2026-10-21, `/photos`; `/coach-publish/` is noindex and is
deliberately neither listed nor disallowed. All three share the origin in
`lib/site-url.ts`, which Netlify fills from its `URL` build variable.

### Parent reviews

The Reviews section has a "Leave a review" form backed by **Netlify Forms**
(form name `reviews`) — no server needed on a static export. Two things to
know:

1. **Netlify setup (one-time, done 2026-08-13):** form detection enabled in
   the site's Netlify dashboard (Forms tab), email notification pointed at
   the club Gmail. Additionally the self-serve publish flow needs two env
   vars on the site (both created/owned by Laura): `NETLIFY_REVIEWS_TOKEN`
   (a Netlify personal access token, used at build time to read submissions)
   and `NEXT_PUBLIC_PUBLISH_HOOK_URL` (a build hook URL, baked into the
   publish page).
   **🔴 Status 2026-08-28: neither env var was ever created.** Laura tried and
   couldn't get it working (08-27), so the self-serve flow below is NOT live —
   publishing is currently the manual path: she forwards reviews, they go into
   `reviews.quotes` in `lib/content.ts`, and a push deploys them. Everything
   below stays accurate for the day the env vars exist; nothing needs rebuilding.
2. **Publishing a review — no developer involved:** nothing appears on the
   site automatically. `scripts/fetch-reviews.mjs` runs before every build
   (npm `prebuild`) and pulls the form's **verified** submissions from the
   Netlify API into `lib/reviews-data.json`, which the Reviews section
   renders (never the email or IP fields). Laura's flow:
   - Notification email arrives with the review.
   - **Good** → open the bookmarked `eastvalleydiving.com/coach-publish/`
     page → tap **Publish new reviews to the site** → live in ~2 minutes.
   - **Bad** → delete it (or Mark as spam) in the Netlify Forms tab; deleted
     and spam submissions can never publish.
   - **Remove one already on the site** → delete it in Forms, then tap
     Publish again.

Notes for developers:

- The `/coach-publish/` page is unlinked and `noindex`; worst case someone
  who finds it triggers a rebuild (costs a build credit, never content).
- **A failing deploy with `fetch-reviews: FAILED` in the log is deliberate**:
  the token was present but the API call failed (expired token, or Laura
  reset her Netlify password, which invalidates all tokens). Fix = Laura
  generates a fresh token and updates `NETLIFY_REVIEWS_TOKEN`. The build
  fails rather than silently shipping an empty review list.
- `reviews.quotes` in `lib/content.ts` still works for hand-pinned/edited
  quotes; they render ahead of the fetched ones. **The two lists are deduped
  on normalised quote text**, so the nine reviews pinned by hand on 2026-08-28
  won't render twice on the day the fetch pipeline is switched on — they came
  out of the same Netlify submissions the script reads.
- The quote wall is CSS multi-column, not a grid, because reviews run from one
  line to 140 words and grid rows stretch every cell to the tallest. Cards use
  `break-inside-avoid`; don't convert it back to `grid-cols-*`.
- `public/__forms.html` is a hidden mirror of the form that guarantees
  Netlify's build-time detection finds it — keep its field names in sync
  with `components/reviews.tsx`.

### Known placeholders

The first version was built before any details were gathered from the club, so
some content is deliberately unfinished and some is unverified:

- The coach section is live with all six bios (Kainoa Sauls's arrived
  2026-08-21; his title, "Coach", 2026-09-18). Headshots are still inbound.
- No pricing or practice schedule anywhere on the site (real phone + email added 2026-08-12).
- Registration + parent portal link to JackRabbit (added 2026-08-12) from the
  Join section and the footer. **The top-right nav button is "Free trial" and
  lands on the Contact section (2026-09-07)** — it used to open JackRabbit
  registration, and Laura saw families bail at the card-on-file step before
  ever coming to a trial class. Don't point it back at JackRabbit. A separate
  outlined **"Login"** button beside it opens the JackRabbit parent portal for
  existing families (2026-09-09) — login, never registration.
- The nav logo is the club's real logo since 2026-09-18
  (`public/images/evdc-logo.png`, see Image credits). `public/logo.svg` was
  the April stand-in; kept on disk, no longer used.
- The About body, the three About stats, and the four program names are
  Laura's own words (2026-08-21). Her prose took three small copyedits
  (parallelism, one Oxford comma, one sentence fragment) and the program
  blurbs were assembled from her wording elsewhere in `content.ts` — all
  flagged to her, none signed off yet.
- The unverified April claims "Arizona's top ... club" and "springboard **and
  platform**" were removed sitewide 2026-08-22 (her facility is springboards
  only: 3x1m + 1x3m, no towers). **Platform is named once again, on
  purpose:** Laura said 2026-08-24 that the team travels offsite for platform
  practices, so the Competition Team blurb says so. What was removed was the
  sitewide *platform positioning*, not this — don't sweep it as drift.
- Laura's 2026-08-24 round (also unsigned-off): the hero sub is her wording
  ("Rec classes & Competition Team", "beginner to Nationals" cut — swept from
  the meta description too), the "Flagship program" label is gone from the
  Competition Team card (the crimson top rule stays), and the clause carrying
  her platform fragment — "with travel offsite for platform practices" — is
  written here, not by her.
- Laura's 2026-09-07 round: "Join the Club" is gone from the hero (her call;
  "See Programs" is the hero's only button and now takes the filled style),
  the nav pill is "Free trial" → Contact. Written here, not by her, and on her
  sign-off list: the Contact section copy ("Your first class is free." / "Text
  or email Coach Laura to pick a day…"), the email subject "Free trial class",
  and Join step 01's blurb, which now says to text or email first instead of
  "Show up".
- Laura's 2026-09-18 round, all at her request: the link-preview (OG/share)
  image is the club logo (`og-logo.jpg`, see Image credits); Kainoa Sauls's
  title is "Coach"; How to Join moved up — first above Reviews, then (her
  second ask that day) right under the Coaches, with the PoolBand photo strip
  moved along with it to sit between Join (paper) and Location (bone) so the
  two light sections don't merge; Reviews switched `bg-charcoal` → `bg-ink`
  so it doesn't run into the charcoal Gallery below it (switched back
  2026-10-21, see the next item); Angie Patterson's
  09-03 review added; and the Path section ("From first dive to Nationals",
  Regionals → Zones → Nationals) is off the page — in her
  words, "USA diving is redoing things and the AAU meets [don't] do what USA
  does", so a fixed ladder would only confuse families. The Path component and
  its copy are kept, unrendered — see the note on `path` in `lib/content.ts`.
- 2026-10-21: a **Team Store** button in the nav (Laura's ask, same day)
  opens the club's itemorder shop in a new tab (`teamStore` in
  `lib/content.ts`); the footer links to it too. It's a red-outlined button
  with a bag icon rather than a plain tab, so it stands out (Nate's call); the
  solid red stays Free trial's. And Kayla's idea from 2026-09-18, with Laura's
  OK: the photos have their own **Photos** tab and page, `/photos`, instead of
  sitting at the bottom of the home page (see "Photos page" below). With the
  photos gone from the home page, Reviews is `bg-charcoal` again so it doesn't
  merge into Contact (ink). The nav: from 1024px the seven tabs share one row
  with the Team Store, Login and Free trial buttons; below that the tabs sit
  in a second row under the logo. Phones show only Photos and the Team Store
  button there, because before this phones had no tabs at all. Tablets show
  all seven tabs there, with the Team Store button up beside Login. Two fixes
  for 320px screens, where the page used to scroll sideways: the footer's
  link row now wraps (on one line it ran 38px off the screen), and the email
  under the Contact buttons can break after the "@" (its spaced-out capitals
  ran 12px off). "Team Store" and "Photos" are their own words; the only new
  copy is the Photos page's browser-tab title and search description. Its
  heading, "On the boards.", is the old slideshow's, already on her sign-off
  list.

## Image credits

`skyline-board.jpg`, the gallery photos, and the logos in `og-logo.jpg` and
`evdc-logo.png` are the club's own. The other two are CC0 / public domain (no
attribution required); sources kept for the record:

- `public/images/og-logo.jpg` — **the club's own logo**, sent by Laura
  2026-09-18 as the link-preview (OG/share) image (`app/layout.tsx`). Not CC0.
  Her file was a 932x517 screenshot with rounded black corners at the top, so
  it was converted from its Apple wide-color profile to sRGB (`-profile` before
  `-strip`, or the reds go dull), shaved 2px, given 26px rounded corners on all
  four, and centered at native size (no upscaling) on a 1200x630 `#0a0a0a`
  canvas, JPEG q85. A higher-res original from the club would sharpen it.
- `public/images/evdc-logo.png` — **the club's own logo** (nav), from
  `IMG_1399`, one of three transparent PNGs Laura sent 2026-09-18 (3500x2107;
  grey letters and red diver). Her other two: red letters/grey diver
  (3500x2107), and black letters (3000x1806), which vanish on the dark nav.
  Trimmed to its content (1581x1025), `-strip`, resized to 144px tall (4x the
  `h-9` display height). Not CC0. Her fourth file was a 502x312 photo of a
  red/black version of the mark (no club-name bar) — lower-res than the banner
  logo already used for `og-logo.jpg`, which stays.
- `public/images/skyline-board.jpg` — **the club's own photo**, shot by Laura
  Sanchez at Skyline Aquatic Center, sent 2026-08-21 and used with her
  permission. Not CC0 — do not reuse outside this site. Prepared with
  `magick <src> -auto-orient -strip -gravity center -crop 3:2 +repage -resize 1400x -quality 78`;
  the source was a portrait iPhone HEIC (EXIF orientation 6), and `-strip` is
  required — phone photos carry GPS.
- `public/images/gallery/*.webp` — **the club's own photos**, sent by Laura
  2026-08-12 and shipped 2026-08-22 after she confirmed media-release coverage;
  `11-` to `42-` came from her 2026-12-30 (`29-` and `42-` were lightened a
  little, both shot into the sun).
  Not CC0 — do not reuse outside this site. See "Photos page" below.
- `public/images/springboard.jpg` — "Crystal Clear Swimming Pool Water with Diving Board" (CC0), via Openverse / Flickr: https://live.staticflickr.com/502/18794504112_7bf6dca615_b.jpg — no longer used anywhere: off the page since 2026-08-22 (`6d9e80a`), replaced as the OG/share image by `og-logo.jpg` 2026-09-18. Kept on disk.
- `public/images/underwater.jpg` — "swimming pool" underwater light (CC0), via Openverse / Flickr: https://live.staticflickr.com/2397/2140972884_c13023e9ef_b.jpg

### Photos page

`/photos` (`app/photos/page.tsx`) shows the photos in `gallery.photos`
(`lib/content.ts`) as a grid (`components/photo-grid.tsx`). It's one column on
phones and two from 640px, with every tile 3:2. With an odd number of photos
the first one spans both columns, so the last row is never a lone photo. The
page ends with the Contact section, so the nav's Free trial button works there
too. Until 2026-10-21 the photos were a two-second slideshow near the bottom of
the home page. That slideshow, `components/gallery.tsx`, is kept on disk,
unrendered.

**Photos of minors.** Nothing goes in here until Laura confirms media-release
coverage for that photo or set — this repo is public, so a commit is permanent
and cannot be scrubbed without her (she owns the repo). Alt text describes
action and setting only and never names a diver.

**Adding a photo.** Pre-crop to 3:2 so it matches the grid tiles, strip EXIF,
and encode WebP:

```
magick <src> -auto-orient \
  -profile "/System/Library/ColorSync/Profiles/sRGB Profile.icc" -strip \
  -set option:cw '%[fx: min(w, h*3/2) ]' \
  -set option:ch '%[fx: min(h, w*2/3) ]' \
  -set option:oy '%[fx: round( (h - min(h, w*2/3)) * <PCT>/100 ) ]' \
  -set option:ox '%[fx: round( (w - min(w, h*3/2))/2 ) ]' \
  -crop '%[cw]x%[ch]+%[ox]+%[oy]' +repage \
  -resize '1400x933>' -quality 72 -write public/images/gallery/NN-name.webp \
  -resize 800x -quality 72 public/images/gallery/NN-name-800.webp
```

The `-800` copy is what phones load; the grid expects one for every photo at
least 800px wide. If the full file is under 1400px wide, set `width` on its
entry. `-profile` before `-strip` keeps iPhone reds from going dull. A group
too wide for 3:2 can skip the crop and set `wide: true` (a full row to itself).

`<PCT>` slides the 3:2 window vertically (50 = centred, 70 = lower — use it to
keep heads and feet in frame on tall shots). `-auto-orient` first and `-strip`
are both mandatory: iPhone photos arrive rotated by EXIF and carry GPS.
`1400x933>` never upscales, so an already-small photo stays at its native size
rather than faking resolution.

WebP at q72 is roughly half the bytes of the equivalent JPEG and is visually
indistinguishable at 1:1. The set is 42 photos since 2026-12-30: 2.5 MB of
`-800` copies and 6 MB of full files. Only the first two load eagerly; the rest
load as they near the screen, so a visit starts with a handful. Tapping a photo
opens the full file with previous/next.

Then add an entry to `gallery.photos` with `src` and `alt`. The array
sets the display order (file numbers no longer do); the order is deliberate (alternating scale, venue
and brightness — set for the slideshow, and it reads the same side by side).
