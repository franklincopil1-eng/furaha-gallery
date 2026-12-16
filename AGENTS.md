# Furaha Ministries website: handoff for any AI or developer

Read this file before changing anything. It explains what the site is, how it is built and deployed, where each thing lives, and the rules that come from the owner (Franklin) and from Furaha. Last updated: 16 Dec 2026.

---

## 1. What this is

- **Site:** https://meetfuraha.org, the website of **Furaha Ministries**, a Christian non-profit supporting children in Kenya (school fees, meals, uniforms and books, mentorship and discipleship).
- **Founder:** Maggie Mburu. Always call her **founder**, never CEO.
- **Where Furaha works:**
  - **Westhill Community School** in Nairobi (Kibera). Most photos come from here: classrooms, lunch, the washroom project, Teacher Salim's class.
  - **Amani Children's Home** in **Kisumu** (not Kiambu, which was AI-generated). The "Children's home" photos from Apr 2025 (poultry, cows, toddlers) are presumed to be Amani; this still needs confirming.
  - **Cry of a Young One** was **removed from the site on 16 Dec 2026** on Furaha's instruction. Don't add it back.
  - **Kibera Library.** Furaha donated books and uniforms that were handed out through the library. Consent was given, but keep this light: one story at most.
- **Owner/maintainer:** Franklin. He presents progress to Furaha's founder and two other stakeholders.

## 2. The whole picture

```
Local clone (C:\Users\DELL\FurahaWork-November\furaha-gallery)
   │  npm run dev  → review on localhost
   │  Franklin commits and pushes himself (from VS Code)
   ▼
GitHub: franklincopil1-eng/furaha-gallery  (branch main)
   │  .github/workflows/deploy.yml runs on every push to main
   ▼
GitHub Actions: npm ci → vite build → dist/ → FTP upload
   ▼
cPanel hosting: /home/himzwncs/public_html  → https://meetfuraha.org
```

- The site is **purely static**. There is no server code. Vite builds React + TypeScript into plain files, and cPanel only serves them.
- **A push to `main` is a deploy.** Never push or open a PR unless Franklin says "go" for that exact change.
- The FTP deploy never deletes old files on the server ("no clean slate"), so removed files stay on the server until someone deletes them by hand.

## 3. Tech stack

React 19 + TypeScript, Vite, **Tailwind CSS v4** (`@tailwindcss/vite`, configured in `src/index.css`), `motion` for animation, `lucide-react` icons, Leaflet (map on Our Impact). Node 20 in CI.

Commands:

| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | dev server. The script uses **port 3000**, but Franklin's Olitt project often holds 3000, so run `npx vite --port 3005` instead |
| `npm run build` | production build into `dist/` |
| `npm run build:cpanel` | manual fallback: builds `cpanel-deploy.zip` for File Manager upload |

## 4. How the app is put together

```
index.html → src/main.tsx → src/App.tsx (Navbar + current page + Footer + modals)
                               └─ hooks/useRouter.ts picks the page from the URL hash
src/pages/            one file per page; each stacks its section components
src/components/<page>/ the sections of each page
src/components/layout/ Navbar, Footer, FurahaLogo, NewsletterSubscribe
src/components/modals/ DonationModal, VolunteerModal, ScholarshipModal, TechStackInspector
src/components/common/ OptimizedImage (serves .webp), DataSaverToggle, SectionConnectorLine
src/data/media.ts      SINGLE SOURCE OF TRUTH for every photo outside Home/heroes
src/data/givingPillars.ts  the four giving pillars on the Donate page
src/lib/givebutter.ts  builds Givebutter checkout links (amount, cause, frequency)
```

**Routing uses URL hashes**, not real paths: `#home`, `#who-we-serve` (plus `/west-hill`, `/amani`), `#our-work`, `#our-impact`, `#gallery`, `#donate`. The pages switch on `hashchange`. Observed quirk: opening a URL that already ends in `#gallery` can show Home on first load. Click the nav link, or change the hash, to reach the page.

**To change a piece of text:** page file → section component → the text in the JSX. Photo captions are the exception: they live in `src/data/media.ts`.

### Pages and their sections

- **Home** (`HomePage.tsx`): Hero, ElevatorPitchVideo, OurStory, FounderSpotlight, Causes, TestimonialSection, ContactSection, ImpactBanner. **Off-limits unless Franklin asks.**
- **Who We Serve:** WhoWeServeHero, WhoWeServeIntro, CommunityPillars, WhereWeServeCommunities, ProjectHarmonizationTabs, VisualProofGallery, WorkInMotionImpact, WhoWeServeFinalCTA.
- **Our Work:** OurWorkHero, OurWorkIntro, OurWorkCoreIdea, FourWorkAreas, JourneyOfSupport, OnTheGroundGallery, StoriesFromWork, ConnectCommunities, OurImpactTransition, OurWorkFinalCTA.
- **Our Impact:** OurImpactHero, ImpactAtAGlance, ImpactByArea, ImpactStories, StoryModal, FollowOneGift, RealPlaces (Leaflet map), VisualFieldJournal, FieldJournalVideoExperience, PhotoVideoGallery, MediaLightboxModal, TransparencySection, AccountabilitySection, OurImpactFinalCTA.
- **Gallery** (`GalleryPage.tsx`): GalleryHero, **CuratedFeaturedSection** (the five featured photo cards), FeaturedVideoSection, MediaGrid, GalleryLightboxModal, GalleryClosingCTA. Items are built from `media.ts` through `components/gallery/galleryData.ts`.
- **Donate:** DonationHero, HumanReality, ChildStory, FurahaRole, GiftJourney, ImpactBreakdown, ImpactProof, GivingOptions, PillarGiveModal, FounderSection, TrustSection, FinalDonationCTA, StickyMobileCTA.

## 5. Media (photos and videos)

- **Master library on Franklin's PC:** `D:\furahawork\furaha work\organized-gallery` (with `manifest.csv`). **Originals never go into git.**
- **Web copies:** `public/media/<id>.jpg` + `.webp` (1600px wide). Each one has an entry in `src/data/media.ts` (title, caption, alt, place, date, category).
- **To add a photo:** export a 1600px JPG and WebP into `public/media/`, add an entry to `MEDIA` in `media.ts`, then list its key in `GALLERY_ORDER` in `galleryData.ts`.
- `GALLERY_WORKFLOW.md` and `README.md` are **out of date**. They describe the older `public/images/` + `galleryData.ts` flow and a Google AI Studio setup. Follow this file instead.
- **Washroom film:** `public/videos/washroom-film.mp4` (`WASHROOM_FILM` in `media.ts`, with chapters). The washroom project was at **Westhill**, not Amani.
- **Long videos go on Furaha's YouTube channel** (channel `UC0eJfm3OymcDqV8bj1xcClg`; the homepage video is `cwaWlg9q4BA`), not into the repo.
- `public/videos/_private/` is git-ignored. `PRIVATE_REVIEW_VIDEOS` only loads in dev.

### Facts confirmed from the media

- Westhill Community School is in Kibera. Teacher Salim is the man in the lilac shirt.
- Purity and Gladys are Westhill pupils (collages show them going from primary to secondary). Purity is **not** a teacher.
- Real Westhill lunch photos exist (June 2023). The kitchen "before" photos are DSCF0024/0025.
- Future plans (Oct 2023): renders and drawings of a two-storey Westhill building for Grades 1–9.
- The old site used stock photos. Two AI-generated images exist locally, including the root-folder `Education.jpg`, filed under `99_do-not-use/ai-generated`. **Never use them.**

## 6. Content rules (from Franklin and Furaha)

1. **No photos of the older man in the brown patterned shirt** anywhere on the site. Crop him out where possible; otherwise drop the photo.
2. **Children are never named in full.** First names only, and only where the family story is already shared (Purity, Gladys).
3. **Captions interpret the photo** and link it to Furaha's work and the children's needs (for example, cows → milk for the children). Don't write titles that just name what is visible. The caption must still match what is actually in the photo, and `place` must be where it was really taken.
4. Name **Maggie Mburu once per caption** at most, and always as **founder**.
5. **All text must read as written by a person, not AI.** Much of the original copy was made with Google AI Studio and is being rewritten. Avoid hype, stacked adjectives and slogans.
6. **The Teacher Salim interview video stays local-only** (it may show people who must not appear online) until Franklin approves it.
7. Keep Kibera Library content light: one story at most.
8. **The Home page and the hero text/images on every page are off-limits** unless Franklin asks. Alt text corrections are fine.
9. **No made-up numbers or places.** The old copy had AI-generated stats ("120+ Students", "45+ Residents", "100% attendance") and places ("Central Kenya", "Kiambu", "Huruma"). They were removed on 16 Dec 2026. Only add a number or a place that Furaha has confirmed.

## 7. How to work with Franklin

- Make changes **directly in the local clone**, not as zip files. He reviews with `npm run dev` and pushes himself from VS Code.
- **Never commit, push, open a PR, or post anything without his explicit "go" for that exact item.** He is the only commit author: no AI co-author or "generated by" lines.
- He likes to see the whole picture first (how the pieces connect), then the detail, with the reasoning behind each change.
- Stakeholder progress is kept on a page in a **separate Furaha Notion workspace** ("Furaha Ministries's Space"). Its format is locked: a single-column "What's changed" record with **You asked / Before / After** and links to see it on the site, real content only, no placeholders. **That page never mentions AI or Claude.**
- Task notes also live in that Furaha Notion workspace. Franklin's main Notion workspace has an older "Furaha Ministries Website" project page (Problem Statement, Implementation & Runbook, Pitch Document, last edited Oct 2026).

## 8. Known gaps (priority order)

1. **The volunteer, scholarship and newsletter forms are mocks.** They save to the visitor's own browser (localStorage) and show "success", but **nothing reaches Furaha.** Wire them to a real service (email, Formspree, Web3Forms or similar) once Furaha decides which. Note: `.env.example` uses `NEXT_PUBLIC_*` names, but Vite only exposes `VITE_*`.
2. **Givebutter funds:** in `src/data/givingPillars.ts`, each pillar's `givebutterFundId` is empty until the four funds are created in the Givebutter dashboard. Checkout works, but the chosen pillar is not recorded.
3. Unused dependencies and leftovers: `express`, `@google/genai`, `dotenv`, the Sanity/Supabase stubs (only used by the TechStackInspector demo), duplicate `classimage*.jpeg` in the repo root, and the package name `react-example`.
4. Add an `og:image` meta tag so shared links show a picture.
5. The `Claude outputs/` folder in the repo root is **not git-ignored**. Keep it out of commits.

## 9. Work in progress (16 Dec 2026)

- **The full problems checklist**, with Judith's giving test (16 Dec) and the code issues, is the Claude doc "Furaha website problems checklist": https://claude.ai/artifact/W25driTT31ghgEKH7FR26g

- **Gallery featured cards** (`src/components/gallery/CuratedFeaturedSection.tsx`): **decided 16 Dec 2026.** Furaha chose the "below" style: photo on top, caption on a white surface underneath, never text over the photo. The five cards share one `FeatureCard` component. Use the same pattern for any new photo cards.
- The local clone has a large amount of uncommitted work (around +4,600 / −3,200 lines as of 5 Dec, including the `media.ts` gallery rebuild). **The live site is older than the local code.** Run `git status` before assuming anything is deployed.

## 10. Other files

- `.github/workflows/deploy.yml`: the CI deploy (secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_DIR`).
- `public/.htaccess`: SPA fallback, gzip, one-year asset caching, security headers.
- `.cpanel.yml`, `CPANEL_DEPLOYMENT.md`, `CPANEL_GIT_AUTOMATION.md`: an alternative cPanel-Git deploy path, probably unused.
- `scripts/`: dev-only media tools (`npm run gallery:sync`, classification/audit JSON, video joining). Never deployed.
- Older backups: `D:\furahawork\furaha work\furaha-predeploylatest` and `furaha-postdeploy` (Sept 2026). GitHub is newer than both; treat them as archives only.
