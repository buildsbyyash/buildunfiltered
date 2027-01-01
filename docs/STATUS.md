# Status

## 2027-01-02 — blog: "fde" post (10 free courses to become a Forward Deployed Engineer)

**Published at the owner's word, before the reel was posted:** `/blog/fde/`, the page behind the FDE
reel ("comment FDE"). Ten cards (what you get, why do it, who made it, is it free, link) in three
parts: the job, the build, the client. 01 and 04 are the two shown in the reel.

**Checked on 2 January 2027 at each course's own page:** price, content, maker, and that every link
opens. Not done: nobody here completed the ten courses, and the page says so.

**Catches the page states:** DeepLearning.AI gives only the videos free (labs, quizzes, certificate =
Pro); Microsoft's cloud examples need Azure; the Claude API and LangGraph courses are free but API
calls cost money; edX's verified CS50P certificate is paid, Harvard's own is free.

**Different from the reel:** the reel says job posts grew about 19 times in a year. That number is
India only (Indeed, June 2025 to June 2026), so the page says "In India". Anthropic's own FDE path is
left out of the ten: it is open to Claude Partner Network members only.

**Still to do when the reel is live:** add the reel video + poster, set `instagram`, launch the Reply
Karo automation (comment word FDE) to this page.

## 2026-12-28 — blog: "gpu" post (the 96 GB Colab G4 GPU in a Google AI plan, Colab MCP with Claude Code)

**Published at the owner's word, reel already posted:** `/blog/gpu/`, the page behind the Colab GPU
reel ("comment GPU"). Order follows the reel: 01 Memory, 02 Access (plan units + the Colab steps),
03 Setup (Colab MCP, with the reel's line word for word in a copy box), 04 Use cases, 05 Limits,
then the reel (final cut, 720x1280).

**Checked on 2026-12-28 at the vendor pages:** units per plan (Plus 50, Pro 200, Ultra 1,000 / 2,000)
and India prices (Google); "Compute units do not guarantee availability" (Google); Colab FAQ wording
(12 hours, idle, units end); G4 = RTX PRO 6000 Blackwell Server Edition, 96 GB (Google Cloud, NVIDIA);
RTX 5090 = 32 GB (NVIDIA); card price ₹24,99,999 (Moglix) and ₹24,50,000 (PC Studio), both with tax;
Colab MCP post and README; `claude mcp add` syntax (run once in an empty folder: it wrote the README's
config). Own tests, 27-28 Dec, Google AI Pro account: units and rates for CPU, T4, L4; the `colab`
tool end to end on a CPU machine; Colab MCP up to the Connect box.

**Different from the reel, on purpose:**
- The G4 did NOT start for us: 3 tries + 1 A100 try + 1 L4 try with the `colab` tool, all error 503 (a
  known capacity problem, colabtools report 6014). A T4 started in 5 seconds the same morning. The page
  says so at the top and gives L4, then T4, as the fallback.
- The reel's price (₹19,50,000, "ServerBazaar", GST extra) could not be found again. The page uses the
  two prices we could read (about ₹20.8 to ₹21.2 lakh before GST).
- The G4 rate (10.05 units an hour, so about 20 hours on Pro) is from two users' tests, not ours.
- Colab MCP: our test stopped at Chrome's permission box ("Apps on device"), so the page does not say
  we saw Claude run code through it. It adds the route that worked for us (the `colab` tool) and names
  the hosted MCP endpoint (not tested).

**Not tested:** a G4 itself, Colab MCP to the end, the hosted MCP endpoint, a big model or a 3D render.

**Done later on 2026-12-28:** the Reply Karo automation was launched on the GPU reel (any word, public
reply on, follow first, final line + Open Link to this page) and `instagram` was set. Old comments were
not caught up; that is the owner's call.

## 2026-12-26 — blog: "safe" post (3 ways to do Instagram research with AI without your real login)

**Published at the owner's word, before the reel was posted:** `/blog/safe/`, the page behind the
ban reel ("comment SAFE"). Order from the owner's studio guide (`SAFE-guide.md`): the 3 ways as a
table, the ready prompt in a copy box, then burner account, Apify, Muse, each with its setup and
his screenshots; then why Instagram bans for this, the one rule, the reel. The three prompts are
word for word from the guide. The Reply Karo automation waits for the reel.

**Checked on 2026-12-26:** Apify's prices at its own pages and API ($2.70 per 1,000 results on Free,
the only charged event is "Result"; Free plan $5 a month, no card, no pay as you go). One real
Apify run (2 public creator profiles, Reels, limit 30, 1 month: 60 rows, 59 results charged, about
$0.16). The file prompt run once with Claude Sonnet 5.6 on that file. Four reels from his Muse
screenshot compared with the Apify rows: every number the same or higher six days later. Raw files
are in the owner's `stan` folder, `resouces/build-unfiltered/safe/tests/`.

**Changed from the guide, on purpose:**
- Muse: Meta's India post (15 Dec 2026) names iPhone and WhatsApp, Android "coming soon", age 18.
  It does not say Muse is inside Instagram in India. The page keeps Digit's Instagram steps and
  says to use the Muse app if "Add your Muse" is not there. "Free" is now "Free for basic use"
  (Meta: "free for most of what people need", paid plans above).
- Apify: added that Instagram's Terms forbid automated collection with or without a login, so this
  way is not approved by Instagram either; the point is that no account of the reader takes part.
  Added two catches from the run: pinned reels pass the date filter, and some rows have -1 likes.
- Muse check: ranking by likes missed a reel with 2.9 million plays (no like count shown), so the
  page says to ask for a ranking by views too.
- "Telling it to leave those out fixes that" is now "The rules tell it to leave those out": the
  longer prompt was not run on Muse by us.
- Added, with sources: Instagram's Terms wording, The Next Web on the 17 Oct 2026 suspension that
  Meta linked to a Claude tool, Anthropic's "separate browser profile" and "you remain responsible"
  lines, and what Instagram's help pages say when a page is already restricted.

**Not tested:** no AI agent was run on Instagram (way 1 is a setup only). Muse was not tried inside
Instagram or WhatsApp. The 180-day appeal window is not on the Instagram help page we could read,
so the page does not state it.

**Done later on 2026-12-26:** the reel went live; the Reply Karo automation was launched (any word,
public reply on, follow first, final message with Open Link to this page) and `instagram` was set.
Old comments were not caught up; that is the owner's call.

## 2026-12-19 — blog: "dice" post (the dice prompt, and a temperature slider to try)

**Published at the owner's word, before the reel was posted:** `/blog/dice/`, the page behind the
temperature reel ("comment DICE"). Two prompts (business idea, client pitch), the 3-chat check,
a Google AI Studio demo with screenshots, and our tests. The Reply Karo automation waits for the reel.

**Tested:** on Claude only (Haiku 5.5, Sonnet 5.5), 10 new chats per result. Raw answers are in the
owner's `stan` folder, `resouces/build-unfiltered/dice/tests/`. The owner's studio guide gave the
3-chat check. Its prompt was not used: it lets the AI pick the criteria, and verdicts flipped more.

**Needs the owner:** the reel file (the page has no video yet) and the `instagram` link.

## 2026-12-15 — blog: "swarm" post (10 ambitious projects with revenue proof, plus 12 ideas)

**Published at the owner's word:** `/blog/swarm/`, the page behind the xQc reel ("comment SWARM").
The Reply Karo automation is not set up yet; it comes at his word. Part A: the 10 the
reel promises, Slotbound at 01 with "$1.3M in week 1". Part B (his idea): 12 projects for the idea,
7 from India. Then 8 ideas of our own, what most projects earn, how to start, the reel.

**New:** a `projects` block (`lib/blog.ts`, the blog page, `.post-proj` in globals.css): a card with
number, figure, proof picture, rows, links and "Your version".

**Part A, read on 2026-12-15:** Slotbound $1,332,409 gross in week 1 (reported only: Steam numbers
the maker shared with Inven Global). Verified on TrustMRR: Glossa $196,539 (key expired, as of 19 Oct),
Stateshift $134,828, Screen Charm $58,980, Lovelee $56,365 (key expired, as of 10 Nov), Frontrun
$55,557, FootballGPT $38,751, GainFrame $23,648, ColorCraft $12,979, 20-0 $7,885 (pass only).
That AI wrote the code is the maker's word in every case. X posts could not be opened by the tools.

**Dropped from the brief, and why:** Yadaphone ($292,383 verified, but no proof that AI wrote most of
it); Underpriced AI (its Indie Hackers proof page blocks the tools). Looked at and left out: Plinq,
GeoSports, fly.pieter.com (no checked revenue), PeptIQ and Stackr (apps for peptide dosing), ReelDrop
(maker listed in Canada, small), the Bengaluru AI helmet (no source names the coding tool).
No project made in India passed both checks; the page says so.

**Needs the owner:** his word for the automation. Set `instagram` when the reel is live. The TrustMRR numbers move every
day; each card carries its date.

## 2026-12-14 — blog: "doom" post (one prompt, a 45-second AI film with HappyWan)

**Shipped:** `/blog/doom/`, the page behind the Doom x Claude reel ("comment DOOM"). Made BEFORE
the reel was posted, at the owner's word; the Reply Karo automation waits for the reel. Order
he asked for: the aim (with the reel and a HappyWan / Wan 3.0 table), what you need, the
workflow (his 5 steps; the film prompt word for word in one copy box), what it costs, what the
test does not show. Reel re-encoded to 720p (4.9 MB). Pictures: his Doom sheet
(`~/Downloads/sheet-doom.jpg`) and three frames from the reel.

**New:** a `prompts` block takes `long: true`. The prompt then scrolls inside its box (440 px),
so a 15,000-character prompt does not make the page 12 screens long. Copy still takes it all.

**Changed from the owner's file, on purpose (checked at Higgsfield's pages 2026-12-14):**
- "Maybe you need a subscription" (his message): Higgsfield says HappyWan is on the Free plan,
  with 2 free HappyWan generations and 10 credits for a new account. The page says so, and
  says we did not check if a free generation covers 45 seconds with 7 references.
- "Extend mode takes only the video, no images": Higgsfield's post says Extend also takes up to
  50 images and 10 audio clips. The page keeps what he did ("I gave Extend only the video") and
  adds a note with Higgsfield's words.
- "Mode: reference to video" is "References (reference to video)", the name of the tab.
- "Higgsfield's image models blocked it" is "did not make this one".
- "A 44 second chase": the page says the prompt asks for 45 seconds and the reel shows about 43.
- Added: the path on the site, why each shot has a time range (Higgsfield's tip), a check of
  the @Image tags after a paste, a costs section. "Tag me if you make one" is the site's usual
  closing line.

**Tested:** nothing was generated for this page. One free cost quote on the owner's Higgsfield
account (HappyWan, 45 s, 480p, no references: 45 credits; the post's 5-second price gives
about 79). `npm run build` passes; the page was checked in a phone-width screenshot.

**Needs the owner:** set `instagram` once the reel is posted. Confirm whether the reel's
ending came from the first generation or from Extend (the page does not say). The real credit
cost of the film is not on the page.

## 2026-12-13 — blog: "duet" post (Claude Duet: setup and 5 workflows)

**Shipped:** `/blog/duet/`, the page behind the Claude Duet reel ("comment DUET"). The owner's
file in his order: setup in 6 steps (his "what to watch" prompt word for word in a `prompts`
block), where Duet talks to you (table), the reel, the 5 workflows (his prompts word for word,
one copy box each), Good to know (two tables), what the page does not show. Reel re-encoded to
720p (5.6 MB); poster is a frame at 0.5 s.

**Changed from the owner's file, on purpose (all checked at Anthropic's pages 2026-12-13):**
- Plans: added the country rule (billed in a supported country; India is on the list; not UK,
  Switzerland, EEA) and that a Team owner turns Duet on (auto on 2026-12-17).
- Connectors: Anthropic's Duet page names Gmail, Google Calendar, Google Drive, Slack,
  QuickBooks, HubSpot, Docusign, Calendly. Notion, Linear, Asana are Claude connectors but the
  Duet page does not name them: the page says so and says "not tested". Asana/Notion/Linear
  are no longer in the "useful extras" line.
- Credit: "Settings > Usage" is on the web. Offer is 10 Dec 2026 to 8 Jan 2027 11:59 PM PT,
  from the Help Center (the file said "Anthropic staff have said"). "$75 a day" is "may have
  a $75 limit in each 24-hour period". Added who does not get it, no rollover, what it does
  not cover (full list), and that Duet uses the credit first, then plan limits.
- "Workflow 5 can count against it" was wrong: it is workflow 3 (Claude Code). Fixed.
- "It asks before it sends anything, unless you tell it otherwise" is now Anthropic's words:
  designed to ask before important actions; a scheduled task, a rule, or your exact words can
  go without a new ask. A note under the Step 5 prompt says why its last line matters.
- "It cannot read WhatsApp, Instagram DMs or SMS": no Anthropic page says this. The page says
  no connector is named for them and we did not test.
- Step 6: "Mac only" is now what the Mac needs (Apple silicon, macOS 26.5+). Added:
  Accessibility + Screen Recording, confirm every 18 hours, trusted-devices limit cannot be
  undone, screenshots are saved, one Mac at a time.
- Workflow 3: "Duet can see your sessions and tell you where each one stands" is now what the
  Help Center says (it can start and message a Claude Code session, asks first unless always
  allowed, "Change Claude's access"). The chat is labelled "an example we wrote".
- Workflow 5: the three "ways to fill it in" are chips on the same copy box (Your own, Jobs,
  Leads, Competitors).
- "About 10 minutes" is gone (not timed). The `[SCREENSHOT: ...]` lines are gone (no
  screenshots were supplied).
- Tabs: added Channels; "Main thread" is the Chat tab.

**Tested:** nothing. The page says the prompts are ours and not measured, and that the phone
screens in the reel are illustrations.

**Needs the owner:** set `instagram` once the reel link is known. Real screenshots of the
Duet app would help Steps 2, 3, 4 and 6.

## 2026-12-12 — blog: "limit" post (5 Claude Code commands for the 5-hour limit)

**Shipped:** `/blog/limit/`, the page behind the Claude Code limit reel ("comment LIMIT"). The
owner's cheat sheet file in his order: why the limit runs out, the 5 commands at a glance
(table), the reel, then `/clear`, `/compact`, `/rewind`, `/advisor`, `/usage` one by one, the
daily routine, 4 more habits. Reel re-encoded to 720p (5.6 MB); poster is a frame at 0.5 s.

**Changed from the owner's file, on purpose (all checked 2026-12-12):**
- `/usage` then `F` is `f` (lowercase, as the costs page writes it). Added: the breakdown is
  for paid plans, the key needs v2.1.305+, some rows have no fix, Claude shows each change first.
  The reel shows a capital F key.
- `/advisor`: "only on difficult decisions" is now what the advisor page says: Claude decides
  when; it tends to ask before it picks an approach, when an error recurs, before it says done.
  Marked experimental.
- "Opus costs about double": true at API prices (Opus 5.5 $4/$20, Sonnet 5.5 $2/$10 per MTok).
  The page says so and says Anthropic does not publish the per-model weight on the 5-hour limit.
- `/rewind`: the docs say it restores conversation and code to a checkpoint; the page says both.
- `/compact`: added that the summary itself costs tokens once, and why "before a break"
  (cache expires after an hour on a subscription, per Anthropic's post of 2026-08-14).
- CLAUDE.md "under about 200 lines" is "under 200 lines" (the docs' words).

**Tested:** nothing measured. The page says we did not measure what each command saves.

**Needs the owner:** set `instagram` once the reel link is known.

## 2026-12-09 — blog: "anime" post (put yourself in an anime fight, 2 steps)

**Shipped:** `/blog/anime/`, the page behind the anime fight reel ("comment ANIME"). The
owner's own workflow file, in his order: Step 1 the character sheet (his prompt word for word
in a `prompts` block), Step 2 Higgsfield Isekai (pick a scene, Recreate, add the sheet,
Generate), his 2 tips, the reel, what it costs, what was not tested. Two pictures are frames
from the reel (his character sheet, one fight frame). Reel re-encoded to 720p (3.7 MB).

**Changed from the owner's file, on purpose:** "a free Higgsfield account" is "a Higgsfield
account" (Higgsfield's post says Isekai uses credits: 27.5 / 40 / 77.5 for 10 / 15 / 30 s;
free-tier allowance not checked, the page says so). "Up to 10 images" is given as Higgsfield
states it: one photo slot per character in an Explore scene, up to 10 images only with your
own reference video. "Anime, cartoon or storybook" is "a ready-made animated scene".
Source for all three: https://higgsfield.ai/blog/meet-higgsfield-isekai, read 2026-12-09.

**Tested:** nothing new. The page says it is one run by the owner (Nano Banana Pro for the
sheet, the "Warehouse Duel" scene). "Warehouse Duel" is not named in Higgsfield's post; it is
the owner's word.

**Code change:** `image` block type (one full-width picture, own aspect ratio) in
`lib/blog.ts`, its renderer in `app/blog/[slug]/page.tsx`, style in `app/globals.css`.

**Needs the owner:** set `instagram` once the reel link is known.

## 2026-12-04 — blog: "wrapped" post (AI Wrapped, 7 cards from your past chats)

**Shipped:** `/blog/wrapped/`, the page behind the AI Wrapped reel ("comment WRAPPED",
https://www.instagram.com/p/Dgg0bwUz51D/, set as `instagram`). Opens on a `prompts` block with
ONE prompt: the owner's own text, word for word. Then how to use it, the reel, the 7 cards
(table), four of the owner's own cards (1, 2, 4, 5: the ones the reel shows; cards 6 and 7 are
not on the page), what each step does, our test, fixes. Reel re-encoded to 720p (2.9 MB).

**Tested:** the prompt once in a new chat with no history, Claude (Opus 5.5) via `claude -p`,
no tools: it made no cards and said it had no history to draw on. The owner's own run made the
cards on the page; which app he ran it in is not stated on the page (not known here). Not run
on ChatGPT or Gemini; the page says so. The page makes no claim about which apps or plans can
read past chats.

## 2026-12-03 — blog: "check" post (two questions before you trust an AI answer)

**Shipped:** `/blog/check/`, the page behind the CHECK reel ("comment CHECK", the glue-on-pizza
reel). Opens on a `prompts` block with ONE prompt: the owner's own text, word for word
(he asked for exactly his version, no rewording, no other versions).
Then how to use it, the reel, the glue story, the two questions, what each line does, our
test, fixes. Glue facts: Google blog 2024-05-30 (primary), Futurism and Popular Science
2024-05-24, 9to5Google 2024-06-12. "11 years old" is Futurism's figure; the others say
"decade-old", and the page says so. Reel re-encoded to 720p (6.2 MB).

**Tested:** the prompt once on each of 5 questions on Claude (Opus 5.5) via `claude -p` with
web search, a new chat each (pizza cheese, LBW, repo rate, PPF, zero-tax income). Not run on ChatGPT or
Gemini; the page says so. The figures the AI found were not checked and are not on the page.

**Needs the owner:** set `instagram` once the reel link is known.

## 2026-12-01 — blog: "rate" post (the prompt that fixes an AI's first answer)

**Shipped:** `/blog/rate/`, the page behind the RATE reel ("comment RATE"). The page opens
on the prompt, not the reel: a new `prompts` block (`components/PromptBox.tsx`) shows one
prompt with a Copy button and chips for five versions (Any work, Post or email, Reel
script, Code, Plan). Only line 3, the checklist, changes between versions. Then: how to
use it, the reel with its short two-line version, what each line does, our test, why it
works, the Self-Refine paper (figures checked against arXiv 2303.17651 on 2026-12-01) and
fixes. Reel re-encoded to 720p (5.2 MB).

**Tested:** each of the five prompts ran one time on Claude (Fable 5.2) through
`claude -p`, a new chat each: scores 3, 7, 6, 6, 5 out of 10. Two of the three bugs the
Code run named were reproduced against the first answer. Not run on ChatGPT or Gemini; the
page says so. Copy and the chips were checked in a local preview.

**Code change:** `prompts` block type in `lib/blog.ts`, its renderer in
`app/blog/[slug]/page.tsx`, styles in `app/globals.css`. Any post can use it.

**Needs the owner:** set `instagram` once the reel link is known.

## 2026-11-20 — blog: "linkedin" post (daily LinkedIn drafts with Claude)

**Shipped:** `/blog/linkedin/`, the long version of the LinkedIn reel. The three steps
(context, first post by hand saved as a skill, a scheduled task that saves a LinkedIn
draft through Claude in Chrome), the task's rules, why the owner presses Post (User
Agreement 8.2, quoted from the live page), fixes. Reel v4 re-encoded to 720p (6.2 MB).
The Studio Joe workflow pack is linked as `public/blog/linkedin/linkedin-workflow-pack.zip`,
with one fix: the skill upload path is Customize → Skills (Claude Help Center,
2026-11-20), not Settings → Capabilities. The post also says browser use needs the
desktop app open (same source). No code change.

**Needs the owner:** set `instagram` once the reel link is known.

## 2026-11-10 — blog: "angles" post (camera angles for AI video)

**Shipped:** `/blog/angles/`, the long version of the ANGLES reel ("comment ANGLES"). The
rule (camera line first, then scene, then light), the 8 camera lines from the Studio Joe
prompt sheet with what each is for and what went wrong in testing, plus our own additions:
why angles matter (coverage), a lens table, how to order angles into a sequence, the
180-degree rule for over-the-shoulder pairs, and how to animate. Lines 7 and 8 are marked
untested, as in the sheet. Reel v12 re-encoded to 720p (6.1 MB); six stills cut from it;
the PDF is linked at `public/blog/angles/angles-prompts.pdf`. No code change.

**Needs the owner:** set `instagram` once the reel is posted.

## 2026-11-07 — blog: "earshot" post (setup guide for the SOUND reel)

**Shipped:** `/blog/earshot/`, the guide promised by the reel's "comment SOUND" CTA. Written
in ASD-STE100 (short sentences, one instruction per step). Install, MCP setup, commands,
our 2026-11-06 test of Earshot 0.4.0, what it cannot do, fixes. Reel v6 re-encoded to 720p
(4.8 MB) in `public/blog/earshot/`. No code change.

**Needs the owner:** set `instagram` once the reel is posted.

## 2026-11-05 — blog: "levels" post (16 terms, one video each)

**Shipped:** `/blog/levels/`, the long version of the levels reel.
Four levels, four terms each, one line per term and one YouTube video. New block type
`watch` (`lib/blog.ts`, rendered in `app/blog/[slug]/page.tsx`, styles `.post-watch`):
thumbnail from i.ytimg.com, links straight to YouTube (with `start` for a part of a long
video). Videos vetted 2026-11-05/06: 3-4 candidates per term, full transcript of each read and
scored (correct, clear, on-topic, worth the time); 9 of 16 first picks replaced. Each card
has a "Why this one" line that names any known flaw. Level order follows the suggested
fix, not reel v1.

**Needs the owner:** watch the 16 picks; add the reel (`video` block + poster) once
the final cut exists; set `instagram`.

## 2026-11-05 — blog: one page per reel

**Shipped (local, not pushed):** a Blog tab. `/blog/` lists posts; `/blog/<slug>/` is one
reel written out. A post is one JSON file in `data/blog/` plus its media in
`public/blog/<slug>/` (the reel re-encoded to 720p, ~5 MB, played by our own `<video>`,
so no Instagram embed script). Block types: prose, heading, video, pair, table, steps,
note (`lib/blog.ts`). Post HTML is limited to inline tags. First post: `/blog/models/`,
the realism reel plus the MODELS list.

**Needs the owner:** the Instagram link of the reel (set `instagram` in
`data/blog/models.json`).

## 2026-10-23 — site: The Wire is the whole site

**Shipped:** the homepage is The Wire (moved from `/tools/wire/`). Removed AI Tool
Finder (`/ai-tools/`), MCP Connect (`/tools/mcp/`), the Learning Map (`/tools/learn/`)
and Field Notes (`/field-notes/`): pages, components, `lib/` modules, data files, post
images, the hero image, `docs/FIELD_NOTES_SPEC.md` and `docs/TOOL_MCP.md`. All their URLs
301 to `/`. Tagline, meta description, OG card and newsletter copy now describe the
news feed. `globals.css` went from 835 to 200 lines (only rules a remaining page uses).
`docs/ROADMAP.md` is marked retired. Account sign-in stays.

**Scout is unaffected:** it still commits `data/wire.json`; the path did not change.

**Needs the owner:** Instagram bio/links that point at the old tools should point at
the homepage. An uncommitted edit to `data/picks.json` was discarded with the finder.


## 2026-10-23 — tool(wire): read the feed from Scout

**Shipped:** The Wire no longer collects anything itself. Scout
(`github.com/hi-donna/scout`, private) collects every 6 hours and its GitHub
Action commits `data/wire.json` straight into this repo with a write-only
deploy key (`scout-feed`, this repo only). That push is what makes Cloudflare
rebuild `/tools/wire/`. Deleted `scripts/wire.mjs`, `data/wire-sources.json`,
the `wire` npm script and `.github/workflows/wire.yml`. `lib/wire.ts` now reads
categories, sources (with last-run health) and the not-connected list from
`data/wire.json` alone.

**Why no workflow here:** the plan had this repo download the feed from a public
URL on a `repository_dispatch`. Scout keeps its data in its own private repo
rather than Supabase, so there is no public URL; pushing the file directly does
the same job with one fewer hop and no second schedule. Scout refuses to publish
a feed that doesn't parse, has no items, or isn't newer than this file, and
leaves the old file in place.

**Changing sources:** in Scout (its dashboard, `npm run dashboard`, or Claude
Code through its MCP server), not here.

**Needs the owner:** nothing. The bot commits to `master` up to 4×/day:
`git pull` before pushing local work (as before).

## 2026-10-22 — Tool: The Wire

**Shipped (committed, not pushed):** `/tools/wire/`, the roadmap's Tool 7, widened to
the categories Yash asked for: funding, launches, open source, use cases, research,
policy, other. Sources in `data/wire-sources.json` (31: vendor blogs, TechCrunch,
The Verge, Google News searches for funding and policy, Hacker News + Show HN,
four subreddits, HF Daily Papers, three writers, 12 YouTube channels). Fetcher
`scripts/wire.mjs` (`npm run wire`, no dependencies, no LLM). Action
`.github/workflows/wire.yml` runs every 6 hours and commits `data/wire.json`.

**How it decides:** category = source default, overridden by title keyword rules
(first match wins; `fixed` sources skip the rules). Near-duplicate headlines are
merged and shown as "+N more". Items from a source that fails a run are kept from
the last good run. The page shows the real fetch time and a warning if it is >24h old.

**Known limits:** keyword categories are often wrong for vague headlines (expect
"other" to be big). YouTube's feed endpoint 404s/500s at random; the script retries
5 times and keeps old items. Reddit may block GitHub's IPs — if those sources show
"didn't answer last run", add `REDDIT_CLIENT_ID` / `REDDIT_CLIENT_SECRET` repo secrets
(a free Reddit "script" app) and the script switches to the official API.
Not connected: X (paid API), LinkedIn, Instagram (no usable read API).

**Needs the owner:**
- Push, then run the action once by hand (Actions → wire → Run workflow) and check
  it goes green. Done when it has run green twice on schedule.
- The action commits to `master` 4×/day: `git pull` before pushing local work.
- Each commit triggers a Cloudflare build (~120/month, inside the free 500).

## 2026-09-16 — Field Notes 05: The Slowdown

**Shipped:** `/field-notes/the-slowdown/`, from
`data/field-notes/the-slowdown.json` (copied byte-identical from
`specs/field_note_05_the_slowdown/`; kicker `FIELD NOTES / 05`, published
and verified 2026-09-16). No code change: `lib/`, `app/` and `globals.css`
untouched. Blocks used: prose (8), heading (6), figure (1), table (3),
paper (2), spec (1). 42 sources.

**Verified:**
- No images: zero `plate` blocks in the JSON (read, not assumed), zero
  `<img>`, zero `data:image` in the built HTML. Nothing to privacy-check.
- `npm run build` green on the first run; no validator error, nothing
  patched around. 124 static pages.
- Index: the new card is first with "05"; order 05, 04, 03, 02, 01. Sitemap
  has the URL. Home shelf says "5 posts".
- `out/field-notes/the-slowdown/index.html`: kicker `FIELD NOTES / 05`. The
  figure renders: one baseline path with an arrowhead, three filled oxblood
  clusters (1, 4 and 3 marks: Hugging Face, four labs, the walkout), two
  hollow marks (`--surface` fill, `--ink` stroke: the RL pause and 12 Sep),
  July / August / September in `--hand-mark`, dates in `--mono`, annotations
  in `--hand`. The SVG carries only `var(--hand|--hand-mark|--mono|--ox|
  --ox-hi|--ink|--muted|--surface|--rule)`; no literal colour. The build's
  SVG checks passed as written.
- Three tables render (5, 11 and 8 rows), 33 `https://` links in the last
  column between them, every external `<a>` with `rel="noopener"`. One
  last-column cell is empty (Chinese labs) and renders as an empty cell,
  not a group label, because the row's other cells carry text.
- Both paper blocks render on paper ("Where the record is thinner than it
  looks", "Do not repeat these as fact") with their `<p>` paragraphs kept.
- Spec strip reads `VERIFIED 2026-09-16`.
- Evan Hubinger's 9 Sept quote keeps its em dash.
- Prose, quotes, dates, figures and names left exactly as written. No typo
  fixed; none found.
- `globals.css` did not change, so the colour/font grep on the diff is empty.

**Decisions made:** none beyond the spec.

**Half-done:** nothing.

**Needs the owner:**
- The post links out 40 times from the blocks (plus 42 sources) to company
  posts, a UK government report, a US Senate press release and news outlets,
  and the site still has no written outbound-link policy. Links left as
  they are.
- The 15-page PDF the note is built from ("AI-Safety-Facts-Jun-Sep-2026.pdf")
  is not on the site. The spec allows only images under
  `public/field-notes/<slug>/`, so it was not added. Decide whether and where
  to host it.
- The record is dated 13 September 2026. Anything after that is not in the
  post by design; when it needs updating it gets a revision, not a patch.
- The prompt said two last-column cells are empty (Meta and Chinese labs).
  In the JSON only the Chinese-labs cell is empty; the Meta row carries one
  link (an ANI news piece dated 13 Sep). Shipped as the data says. Flagging
  in case the prompt, not the data, was right.
- Quotes and sources were not re-opened; the prompt fixed the check dates
  at 13 and 16 September 2026.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-13 — Field Notes 04: The Fifteen Papers

**Shipped:** `/field-notes/fifteen-papers/`, from
`data/field-notes/fifteen-papers.json` (copied unchanged from
`specs/field_note_04_fifteen_papers/`; kicker `FIELD NOTES / 04`, published
and verified 2026-09-13). No code change: `lib/`, `app/` and `globals.css`
untouched. Blocks used: prose, heading, figure, table, paper, spec.

**Verified:**
- No images: zero `plate` blocks, zero `<img>`, zero `data:image` in the
  JSON and in the built HTML. Nothing to privacy-check.
- `npm run build` green on the first run; no validator error, nothing
  patched around.
- Index: the new card is first with "04"; order 04, 03, 02, 01. Sitemap has
  the URL. Home shelf says "4 posts".
- `out/field-notes/fifteen-papers/index.html`: kicker `FIELD NOTES / 04`;
  the figure renders with six `<rect>` boxes and the return path (the loop)
  present; the SVG carries only `var(--ink|--mono|--muted|--ok|--ox|--ox-hi|
  --surface)`, no literal colour; all five group rows render as
  `colspan="4"` labels (The block, then the scale / Steering it / Acting /
  Open weights / Reasoning that is trained, not prompted); the table has 15
  links, every `href` on `https://arxiv.org/`, one per paper row.
- Prose, years, authors, numbers and links left exactly as written.
- `globals.css` did not change, so the colour/font grep on the diff is empty.

**Decisions made:** none beyond the spec.

**Half-done:** nothing.

**Needs the owner:**
- The post links to arxiv.org 47 times (15 in the table, 15 in "Nearly made
  it", the rest in the 2026 paragraph and sources) and the site has no
  written outbound-link policy. Links left as they are.
- The "Nothing from 2026" paragraph names DeepSeek-V4. When 2026 has a clear
  entry the list gets a revision, not a patch. Nothing added.
- Nothing in the table looked wrong to me, but the paper years, authors and
  arXiv ids were not re-checked; the prompt fixed the check date at 2026-09-13.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-13 — Field Notes 03: Ollama Field Manual, and the `err` line kind

**Shipped:** `/field-notes/ollama-field-manual/`, from
`data/field-notes/ollama-field-manual.json` (copied unchanged from
`specs/field_notes_04_ollama/`; kicker `FIELD NOTES / 03`, dated 2026-09-04;
no plates). Job 2 of the Ollama prompt; Job 1 shipped on 2026-09-04 as
`8f4366a`. One authorised schema change: the `terminal` line `kind` now
allows `err` alongside `cmd | comment | out`. Type union and validator in
`lib/fieldNotes.ts`, one rule in `app/globals.css`, the block table in
`docs/FIELD_NOTES_SPEC.md`. Still nine block types; this is an enum value.

**Verified:**
- No images: zero `plate` blocks, zero `<img>`, zero `data:image` in the
  JSON and in the built HTML. Nothing to privacy-check.
- `npm run build` green. `out/field-notes/ollama-field-manual/index.html`
  carries `FIELD NOTES / 03`; the three `err` lines render with class
  `t-err` (the sign-in refusal, and the two-line gateway restart failure).
  Seven terminal blocks in the post, three `err` lines.
- Index order: 03, 02, 01 (all three posts share 2026-09-04, so the kicker
  tie-break decides). Sitemap has the URL. Home shelf says "3 posts".
- Invariant: a line with `kind: "fail"` stops the build with
  `ollama-field-manual: block 33 (terminal): line 0 kind must be cmd, comment,
  out or err`; reverted, JSON byte-identical to the source, build green.
- No new colour or font: the `globals.css` diff grep for hex / `font-family:`
  is empty, and no `--name:` declaration was added.
- Prices and model names in the three tables left exactly as written.

**Decisions made:**
- The prompt said render `err` in `--warn`, "the same amber the callouts
  use". There is no `--warn` token and no amber anywhere in `globals.css`;
  the callouts (`.paper`) are bone, and the only warning idiom the site has
  is the MCP preamble strip: `--ox-soft` ground with an inset oxblood bar.
  `err` uses that: text in `--ink` on an `--ox-soft` band with a 2px
  `--ox-hi` bar. Chosen over colouring the text `--ox-hi`, which is 2.9:1
  on the terminal surface and would fail the contrast audit at 12.5px. No
  token added, oxblood stays the only red.
- Prefixing `err` lines with a glyph (as `cmd` gets `$ ` and `comment` gets
  `# `) was rejected: the gateway error is one message split over two
  `err` lines, and a glyph on each would break it.

**Half-done:** nothing.

**Needs the owner:**
- Say if the `err` treatment is right. If you want the text itself in a
  colour, the rule is one line (`.fn-term .t-err`) and the only candidate
  is `--ox-hi`, with the contrast cost above.
- Field Note 04 (fifteen-papers) is now unblocked: re-run
  `buildunfiltered_field_note_fifteen-papers_prompt_2026-09-13.md` unchanged.
- The post's `ollama.com/settings` link and the three sources were not
  re-opened; the prompt fixed the check date at 2026-09-04.

**Next:** Field Note 04, then Tool 3 per `docs/ROADMAP.md`.

## 2026-09-13 — Field Notes 04: The Fifteen Papers, waiting on 03

**Shipped:** nothing. The prompt's precondition says post 04 goes in only if
`data/field-notes/ollama-field-manual.json` (Field Note 03) exists and the
last build was green. It does not exist, so this stops before Phase 1, per
the prompt: no renumbering, no copy, no build, no code.

**Verified:**
- `data/field-notes/` holds `local-n8n.json` (kicker 01) and
  `openclaw-field-manual.json` (kicker 02) only. No `ollama-field-manual.json`.
- The Ollama prompt of 2026-09-04 had two jobs. Job 1 (series starts at 01)
  shipped as commit `8f4366a` and is recorded above. Job 2 (the `err`
  terminal line kind; post 03 `ollama-field-manual`) did not: `lib/fieldNotes.ts`
  still allows `cmd | comment | out`, there is no commit
  "feat(field-notes): err line kind; post 03 ollama-field-manual", and the
  block table in `docs/FIELD_NOTES_SPEC.md` does not list `err`.
- The 04 source is in place and reads as 04: `specs/field_note_04_fifteen_papers/
  fifteen-papers.json`, kicker `FIELD NOTES / 04`, `published` and `verified`
  2026-09-13, blocks prose / heading / figure / table / paper / spec only, no
  `plate` blocks, one `figure` whose SVG uses `var(--…)` tokens only, one
  `table` with five group-label rows. Not copied into the repo.
- Working tree clean, `master` in sync with origin before this note.

**Half-done:** nothing.

**Needs the owner:**
- Field Note 04 (fifteen-papers) is waiting on Field Note 03
  (ollama-field-manual). Run the second job of
  `buildunfiltered_field_note_ollama_prompt_2026-09-04.md` (add `err` to the
  terminal line kinds, copy the post, commit
  "feat(field-notes): err line kind; post 03 ollama-field-manual"), then re-run
  the fifteen-papers prompt unchanged. If 03 is dropped instead, say so and
  the 04 post needs its kicker changed to 03 by you, not by the build.
- Carried from the 04 prompt, for when it ships: the post links to arxiv.org
  about fifty times and the site has no written outbound-link policy; and the
  "Nothing from 2026" paragraph names DeepSeek-V4, which gets a revision, not
  a patch, when 2026 has a clear entry.

**Next:** Field Note 03, then 04. Tool 3 per `docs/ROADMAP.md` after that.

## 2026-09-04 — Field Notes: series starts at 01

**Shipped:** kickers renumbered on the owner's instruction: Local n8n is
`FIELD NOTES / 01`, OpenClaw Field Manual is `FIELD NOTES / 02`. The
Learning Map is a tool, not a numbered note; the `globals.css` section
comment now says so ("learn: the field-notes visual language (map is a
tool, not a numbered note)"). `docs/FIELD_NOTES_SPEC.md` records the rule:
numbered from 01 in publication order, the number lives only in the
kicker, never in the URL, so renumbering never breaks a link. Slugs,
filenames and routes untouched. This closes the numbering question from
the post 03 note.

**Verified:** `npm run build` green; built pages carry `FIELD NOTES / 01`
and `/ 02`; index cards show 01 and 02 and the index orders OpenClaw (02)
above n8n (01), since same-day ordering tie-breaks on the kicker number.
No CSS beyond the comment changed.

**Needs the owner:** `app/tools/learn/page.tsx` still shows the visible
eyebrow "Field notes / 01" above the Learning Map title, which now
collides with the n8n note's 01. Not in the instruction, so not touched;
dropping the "/ 01" there is a one-line change if you want it.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Field Notes 03: OpenClaw Field Manual, and the `steps` block

**Shipped:** `/field-notes/openclaw-field-manual/`, from
`data/field-notes/openclaw-field-manual.json` (copied unchanged from the
spec folder; no plates). One authorised schema change: the `steps` block
(`{type:"steps", steps:[{n, text}]}`), a numbered sequence with the number
in `--mono` / `--ox-hi`, the text in `--sans`, no box. Added to the type
union, the validator, the renderer and the block table in
`docs/FIELD_NOTES_SPEC.md`. Nine types now; the spec says no tenth.

**Verified:**
- No images in the post: zero `plate` blocks, zero `<img>`, zero
  `data:image` in the JSON and in the built HTML. Nothing to privacy-check.
- The index picks it up without a code change: `out/field-notes/index.html`
  lists both posts, the sitemap has both URLs, the home shelf says
  "2 posts". Both posts carry the same date, so ordering now tie-breaks on
  the kicker number (03 above 02), then slug.
- The seven terminal blocks (the prompt said four) read against the
  rendered page: every `comment` line renders as `# …` in `--muted`
  directly under the command it annotates (doctor / gateway status /
  dashboard; `ollama signin` → "browser opens — click Connect"). Nothing
  mis-kinded.
- Invariants: a step with no `n` and a step whose text uses `<div>` each
  fail the build with a named error; reverted, JSON byte-identical to the
  source, build green.
- No new colour or font token: the same grep on the `globals.css` diff is
  empty, no `--name:` declaration added.
- 1920px: kicker, title, dek with its `<strong>`, aside, steps, terminals,
  the model table with three group rows, both papers, sources. 390px
  (iframe): post and index `scrollWidth == 390`; the table (540/352) and
  the two wider terminals scroll inside their boxes; steps wrap cleanly.
  No console errors.

**Decisions made:**
- `dek` is now an inline-html field (the post's dek carries `<strong>`):
  validated against the same allow-list at build, sanitised on render.
  Rulebook updated.
- A table row whose cells after the first are all empty renders as a group
  label spanning the row (the post's "Free forever / Free tier / Paid"
  rows). Same data, no new type; the validator allows empty cells for it.
- The prose block "Ways to give OpenClaw a model — checked September 2026"
  sits just above the table and reads as its caption. Left as written.

**Half-done:** nothing.

**Needs the owner:**
- Numbering: the source arrived as `FIELD NOTES / 02` and was renumbered
  to 03 because n8n holds 02. If OpenClaw should be 02 and n8n 03, both
  kickers and both slugs change; both URLs are already pushed. Say which.
- The post has two gaps that look like the machine conversion dropped a
  block, and I did not fill them:
  - "Paste this into the chat once, then save it to `AGENTS.md` so it
    survives:" is followed directly by "Then ask it to research
    something". The thing to paste is missing.
  - "It's a reason to be deliberate about what yours can reach:" is
    followed directly by "Run it on a personal machine with a small blast
    radius". The list it introduces is missing.
  Both would fit existing blocks (a `paper` or `terminal` for the first, a
  `steps` or `prose` for the second) once the text exists.
- Source labels "rate limits" and "the OpenClaw Ollama provider docs" read
  as fragments on the sources strip. Data, not touched.
- Prices and rate limits in the model table are the post's claims, not
  re-verified here.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Field Notes shipped: the writing section, post 02 Local n8n

**Shipped:** a second content type. `/field-notes/` (index, one `.tool-card`
per post, newest first) and `/field-notes/<slug>/` (the renderer). One JSON
per post in `data/field-notes/`; `lib/fieldNotes.ts` types it, validates it
at build, and reads plate sizes off disk. Eight block types, the complete
set: prose, heading, terminal, paper, table, plate, figure, spec. Post 02,
Local n8n, at `/field-notes/local-n8n/` with five plates. Registered as
`site.fieldNotes` in `site.config.ts`; index and post in the sitemap; a
"Field notes" shelf on the home page under Tools with one card linking to
`/field-notes/`. `/* ---- field notes ---- */` in `globals.css` composed of
existing tokens only; the `--paper-*`, `--hand` and `--noise` declarations
moved from `.learn` to `.learn, .fn` (same values) so both sections share
them. Rulebook at `docs/FIELD_NOTES_SPEC.md`, linked from `CONTEXT.md`.
Commits `9294197` (phase 1) and this one (phase 2).

**Verified (spec §7):**
- `npm run build` green; `out/field-notes/index.html` and
  `out/field-notes/local-n8n/index.html` exist; sitemap lists both URLs;
  home has the `/field-notes/` card.
- Plates opened and looked at one by one before copying: `setup.jpg` (empty
  owner-account form, no email), `trigger.jpg` (empty canvas, trigger list),
  `edit-fields.jpg` (empty node panel), `execute.jpg` (node run, output
  "Hello from n8n running on my Mac", success toast), `canvas.jpg` (two
  nodes). No email, token, key, client name or private path in any.
- Image weight: 172,302 bytes for five plates (canvas 41,301; trigger
  45,417; execute 38,990; edit-fields 31,468; setup 15,126), under the
  200,000-byte budget; widest 1400px; no data URIs in the output.
- Invariants proved: unknown block type (`"specs"`), plate with no file on
  disk, `verified` in the future each fail the build with a named error
  (`data/field-notes: local-n8n: block 63 has unknown type "specs"; …`);
  reverted, build green.
- No new colour or font token: `git diff 36e8842..HEAD -- app/globals.css |
  grep '^+' | grep -iE '#[0-9a-f]{3,8}\b|font-family:\s*"'` is empty, and
  no `+ --name:` declaration appears in the diff. `app/layout.tsx`'s font
  link is untouched (its only diff since the base is the AuthLink import
  from the auth commit).
- 1920px: header with kicker, title, dek, dates and the handwritten aside;
  figure and plates on the blueprint ground with corner marks; terminal with
  drawn `$` and `#` marks (not in the copied text); table; pinned paper;
  spec strip with the stamp; sources. No console errors.
- 390px (iframe emulation): post, index and home all have
  `scrollWidth == 390`. Terminals (482/352, 410/352, 489/352), tables
  (540/352) and the two figures (700/352) scroll inside their own boxes.
  Aside stacks under the dates. All five plates load at 330px wide.

**Decisions made (the spec lets me):**
- Paper `html` may use `<p>`: the post's paper blocks are several short
  paragraphs. Everywhere else the allow-list is `strong em code a b i`.
  The build refuses any other tag; the renderer strips again anyway.
- Figure SVGs are checked at build (no script, `on*=`, `javascript:`,
  `foreignObject`, or `http`/`data:` href) and then rendered inline.
- The post's top-level `sources` field is not in the spec's field list but
  is the site's standing principle (every claim carries a source). It is
  optional, validated, and rendered as the existing `.srcs` strip.
- The index card number is the kicker's number ("FIELD NOTES / 02" → 02),
  so the Learning Map keeps 01 without being in this section.
- Figures scroll sideways on phones (min 680px) rather than shrinking to
  unreadable 4px text.
- Plates are never upscaled: `setup.jpg` (540px) sits centred in its frame.
- Image budget enforced at build as 200,000 bytes; max width 1400px.
- The post page has no Newsletter block (spec §8); the index has the same
  hidden-until-configured block as the other indexes.

**Half-done:** nothing.

**Needs the owner:**
- The URL is `/field-notes/<slug>/`. Nothing in the repo assumed another
  path for writing (grepped for writing / notes / blog / posts). Once this is
  shared it is expensive to move; say now if you want `/notes/` or
  `/writing/`.
- The home "Field notes" shelf carries one card linking to the section, as
  asked, numbered 01 like the tools. If you would rather it list posts
  directly, that is a two-line change.
- `CONTEXT.md` still says "Live tools (2 of a planned 10)"; it is three.
  Not mine to rewrite; flagging.

**Next:** Tool 3 per `docs/ROADMAP.md`. Post 03 costs one JSON file and a
plate check, per `docs/FIELD_NOTES_SPEC.md`.

## 2026-09-04 — QA pass, phone and laptop, all tools

**Checked (static export served locally, Chrome 152):** home, AI Tool Finder
index, a finder job page (`/ai-tools/audio/tts/`), MCP Connect index, an MCP
target page (`/tools/mcp/airtable/`), Learning Map.
- Phone 390px (iframe emulation), and incidentally 303px when six frames
  shared the window: no horizontal overflow on any page
  (`scrollWidth == viewport`), no element wider than the viewport outside
  the map's SVG. Finder search ("transcribe audio" → 1 of 50, right row
  first), MCP filter chip (official only → 50 of 57), MCP category toggle
  opens rows, Learning Map plate and controls bar all work.
- Laptop 1920: every page renders as designed; home shelf lists the three
  live tools; no console errors across the pass.
- One change: the Learning Map's phone start zoom eased from 1.6× to 1.4× so
  more of the plate is on screen before panning (labels stay 25 units,
  legible at 390px).

**Half-done:** nothing. **Needs the owner:** unchanged from previous notes.

## 2026-09-04 — Learning Map: legibility, no-jump open, sticky notes, workshop handwriting

**Shipped (targeted; no content, data, link or interaction changes):**
- Inactive labels: 17 → 19.5 SVG units (25 on phones), fill `--ink-2` → `--ink`.
  Every concept reads without hovering.
- Opening a node no longer moves the page. `show()` focuses the close button
  and the browser scrolled it into view, pushing "Learning Map" under the
  sticky header; the scroll position is now restored in the same task
  (before any paint) and focus is moved with `preventScroll`. Deep links
  (`#rag`, prerequisite chips) unchanged.
- Drawer: `position:sticky; top:80px; max-height:calc(100vh - 100px);
  overflow-y:auto; overscroll-behavior:contain`. Notes scroll inside the
  paper; the page stays where it is.
- Lit paths: `--ox-hi` at 3px (was `--ox` at 2.2px); lit nodes filled
  `--ox`. Unrelated edges dim to .22 and nodes to .28 (were .35).
- Plate height: on ≥900px the viewBox is 1080×1210 (aspect 1/1.12) with the
  same map scale, so the plate gains 84px at the 1120px wrap (698 → 780px),
  and `max-height` is `calc(100vh - 120px)` instead of 80vh. Wheel and pinch
  keep the box's aspect.
- Handwriting: Caveat replaced by Kalam (the header aside) and Caveat Brush
  (ring names, "Start here"). Per-mark tilt (−7° to +4°), tracking and
  opacity vary; an SVG "chalk" filter roughens edges and knocks grain out of
  the fill; the header arrow is two overlaid irregular strokes through a
  displacement filter; the notes title underline is a drawn two-stroke SVG
  rather than a ruled box. Headings, node names, hints and resource text
  keep their fonts.
- Paper texture, pin, "Pick a node" card, stamp, colours: untouched.

**Verified:**
- `npm run build` green. Lighthouse desktop: accessibility 100,
  best-practices 100. No console errors.
- Desktop 1920×929: scrolled to 140px, click RAG → scrollY still 140, drawer
  top at 80px, drawer height 829px (= 100vh − 100), notes scroll internally.
  Keyboard: Tab reaches nodes, Enter opens with focus on the close button
  (oxblood focus ring on paper, bone ring on the map), Esc closes and clears
  the hash. `#tokens`, `#rag`, `#embeddings` on load open the right notes.
- Hover: lit path 3px `--ox-hi`, unrelated nodes at .28.
- 820px (iframe): map full width, notes as a centred modal sheet.
- 390px (iframe): no horizontal scroll, labels 25 units, Caveat Brush ring
  names, controls bar above the plate, sheet full screen on tap.
- Reduced motion: the global rule kills every transition; the learn block
  also removes the decorative tilts under it.
- Fonts: Kalam and Caveat Brush load from the existing Google Fonts link.

**Note:** the drawn underline is a CSS data-URI SVG, which cannot read
`var(--ox)`, so it carries the oxblood value `#7A2229` literally (the same
value as the token). No new colour.

**Half-done:** nothing.

**Needs the owner:** unchanged from the previous note (41 edges; text-list
fallback; phone inner-ring label overlap at the starting zoom).

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Learning Map restyled: Batcave builder's field notes

**Shipped:** `/tools/learn/` rebuilt to the field-notes mockup, on the same
data, map, dialogs and behaviour. Eyebrow "FIELD NOTES / 01" above the title;
a handwritten aside ("Start with the foundations. Build your way out.") with a
drawn arrow; the map as a blueprint plate (subtle grid, paper-grain noise,
corner marks, graphite ring guides with a pencil wobble filter, handwritten
ring names placed in a gap of each ring, a handwritten "Start here" arrow to
tokens, hollow graphite nodes, oxblood lit paths, a title-block stamp bottom
right and the zoom/pan controls bottom left). Desktop: map two thirds, and a
bone-paper drawer on the right (pinned, sticky) that shows an empty
"Pick a node" card until a node is selected, then that node's `<dialog>`
opened non-modally with `show()`. Phone/tablet (<900px): the same `<dialog>`
opens with `showModal()` as a sheet (full screen under 640px). Caveat added to
the font link for handwriting; used only for the aside, ring names and the
start arrow. Paper colours are the existing tokens (`--ink` paper, `--bg`
ink) plus `color-mix()` of the two; no new colour token, no new hex.

**Verified:**
- `npm run build` green. Lighthouse desktop: accessibility 100,
  best-practices 100. No console errors. No new hex in the diff.
- Desktop 1920: `#tokens` on load opens the drawer (non-modal), the empty
  card hides; × closes and clears the hash; Esc closes the drawer (own
  keydown handler, since non-modal dialogs do not close on Esc natively).
- Keyboard: Tab from "How we picked" reaches the nodes in order; the focused
  node shows a bone ring and an underlined label; Enter opens its drawer and
  focus moves into the dialog (close button first); Esc closes.
- Hover on Agents lights the path back to tokens in oxblood; the rest dims.
- 1280 (iframe): two-thirds / one-third grid, sticky drawer.
- 820 (iframe): map full width, `#rag` opens as a centred modal sheet.
- 390 (iframe): map edge to edge, controls bar above the plate, labels 22
  units, no horizontal scroll (`scrollWidth == 390`). An earlier full-bleed
  texture pseudo-element caused overflow; the texture now sits on `body`
  while the page is open.
- Reduced motion: the global `prefers-reduced-motion` rule already disables
  every transition; the learn block additionally removes the decorative
  rotations (aside, title underline, stamp) under it. Nothing animates
  otherwise.

**Decisions made:**
- Header kept exactly as it is (the mockup's TOOLS / ABOUT nav links have no
  pages behind them; not added).
- The lede is Archivo, not mono as drawn: the brief says mono is for
  metadata only.
- Resource type icons from the mockup are not drawn; the mono `type ·
  author · length` line carries the same information.
- "Start here" is pulled out as its own section at the top of the notes,
  above Papers / Watch / Read / Docs, matching the mockup.

**Half-done:** nothing.

**Needs the owner:**
- The mockup's mockup-only bits (the curled page corner, distressed title
  texture) were left out on purpose; say if you want them.
- Inner-ring labels still overlap a little on phones at the starting zoom.
- Still: confirm 41 edges (spec said 45); the text-list fallback question
  from the previous note stands.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Learning Map: the map is the page, pop-ups instead of a list

**Shipped:** On the owner's instruction, nothing sits below the map any more.
Clicking a node opens a pop-up with that concept's explanation, prerequisites,
resources (grouped, start-here tag) and the catch. The pop-ups are native
`<dialog>` elements, one per concept plus one for "How we picked", rendered
server-side by `components/LearnDialogs.tsx`, so all 133 resource links and
every explanation are still in the static HTML. `components/LearnList.tsx` is
deleted. `LearnMap.tsx` now opens dialogs with `showModal()`, mirrors the open
dialog in the URL hash (`#rag` opens RAG on load; prerequisite links inside a
pop-up are plain `#id` links that switch pop-ups), closes on Esc, the × button
or a backdrop click, and clears the hash when closed. The map is full `.wrap`
width on desktop.

**Phone:** the map is shown at every width now (the spec's list fallback is
gone). Under 640px: the map bleeds edge to edge, starts zoomed 1.6× on the
centre, labels are 22 SVG units and dots r=7 so they read at 390px, the
hint/reset controls sit in a bar above the map instead of over it, one finger
pans, two fingers pinch-zoom about the midpoint, tap opens, and the pop-up is
a full-screen sheet with a 36px close button. `touch-action:none` on the SVG
so the page does not scroll while panning the map.

**Verified:**
- `npm run build` green; 32 `<dialog>` elements and 133 resource links in
  `out/tools/learn/index.html`; no list markup left.
- Desktop (1920): click on `agents` → `dialog-agents` open, hash `#agents`.
  Fresh load of `#rag` → RAG open. Clicking "Vector search" inside the RAG
  pop-up closes it and opens Vector search, hash follows. × button and backdrop
  click close and clear the hash and the selected node. No console errors.
- Phone (390px iframe): map visible, no horizontal scroll, labels 22px units,
  dots r=7, controls bar static above the map, tap on Agents opens a
  390×844 sheet, × closes and clears.
- No new colour hex in the diff.

**Two things found and fixed on the way:**
- `setPointerCapture` on pointerdown retargeted pointerup to the SVG, so a
  mouse click never reached the node link (the old panel version had the same
  bug; it was only ever tested with the keyboard). Capture now starts only once
  a drag exceeds 3px.
- The dialog `close` event was not observed reliably in Chrome 152 via the
  automation, so selection clearing watches the `open` attribute with a
  MutationObserver instead. Esc closing is native dialog behaviour; the
  automation tool's synthetic Esc was inconsistent and is not counted as
  verified either way.

**Half-done:** nothing.

**Needs the owner:**
- The spec's "list is the content" fallback is gone by request. The content
  is still server-rendered inside closed dialogs, which Google indexes but
  weighs less than visible text. If organic search matters for this page, say
  so and I will add a plain "all 31 as text" page at `/tools/learn/list/`.
- Inner-ring labels overlap a little on phones at the starting zoom (Embeddings /
  Attention / Fine-tuning). Pinch fixes it; a phone-specific angle set would
  fix it properly. Not done.
- Still: confirm 41 edges (spec said 45).

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Learning Map resources: 3–5 per node, grouped, start-here marker

**Shipped:** `data/learn.json` now carries 133 resources across 31 nodes (130
distinct URLs, up from 61), 3 to 5 per node, each node shaped where the shape
exists: the defining paper, the best video or course, and a builder-facing docs
page or post. Mix: 41 papers, 40 docs, 38 posts, 9 videos, 5 courses. Every
node has exactly one resource with `start: true`. `lib/learn.ts` enforces 3–5
and exactly-one-start at build, and exports `groupResources` (Papers, Watch,
Read, Docs; empty groups omitted). `components/LearnList.tsx` renders the
grouped list with a `start here` tag in the existing `.tag.tag-official`
style; the map panel shares the same component. `LearnMap.tsx` unchanged.
Lede and meta description updated to say three to five. All 61 existing URLs
kept.

**Verified:**
- `npm run build` green; `out/tools/learn/index.html` contains all 31 titles,
  all 130 URLs, and 31 `start here` tags in plain HTML.
- URLs: 130/130 return 200 (same curl-backed node script as before).
- Every node has 3–5 resources and exactly one start (scripted).
- Broke the start rule on `rag` (two starts): build fails with
  `data/learn.json: node "rag" has 2 resources marked start; must be exactly 1`.
  Reverted; build green.
- `/tools/learn/#agents`: panel shows Watch and Read headings, `start here`
  on Building Effective AI Agents. No console errors.
- 390px (iframe emulation): list reads cleanly, headings and tag wrap
  correctly, no horizontal scroll. `#agents` opens the list row.
- No new colour hex in the diff.

**Decisions made:**
- 69 new URLs, all opened today; author's own page or venue page only. Vendor
  pages recorded at their redirect targets (developers.openai.com,
  platform.claude.com, trychroma.com/research, modelcontextprotocol.io
  spec 2026-07-28).
- Two candidates dropped after reading them: OpenAI's evals guide (its own
  page gives a platform shutdown date of 30 November 2026) and Karpathy's
  nanoGPT (its README says it is deprecated; nanochat is used instead).
- Videos where a canonical one exists: Karpathy (State of GPT on
  post-training), Willison's embeddings talk, Anthropic's MCP workshop at
  AI Engineer. Most nodes have no single best video and were not padded.
- The Vaswani paper appears on both `attention` and `transformers`; it is the
  defining paper for both and the `why_this_one` differs.
- Two Pinecone posts on `chunking` and one on `vector-search` were kept as
  the clearest explanations; the method block says vendor pages are not
  endorsements.

**No defining paper (stated in the method block):** evals (LLM-as-judge covers
model grading only), guardrails (Greshake defines the threat, not the
defence), agents (ReAct is its own node; Weng's post is the reference), MCP
(a spec), prompt caching (vendor prefix caching has no paper; the academic
"Prompt Cache" paper was considered and left out as not what vendors ship).

**Half-done:** nothing.

**Needs the owner:**
- Still: confirm 41 edges (spec said 45).
- Two YouTube resources sit on third-party channels that are the venue
  (Microsoft Developer for State of GPT, AI Engineer for the MCP workshop).
  Fine by the rule; flagging in case you want author channels only.
- Instagram square: unchanged advice; the map itself did not change.

**Next:** Tool 3 per `docs/ROADMAP.md`.

## 2026-09-04 — Learning Map shipped

**Shipped:** Tool 5, Learning Map, at `/tools/learn/`. `data/learn.json`: 31 nodes,
41 edges, 61 distinct resource URLs, every one opened on 2026-09-04 and confirmed
to be what its entry says. `lib/learn.ts`: types, §7 invariants (throw at build),
ancestor sets, ring positions. `components/LearnList.tsx`: server-rendered list
grouped by level, one `<details>` per concept, always in the DOM. `components/
LearnMap.tsx`: SVG constellation at ≥900px with hover lighting (node + transitive
prereqs in `--ox-hi` / `--ox`, rest dimmed to 40%), click → sticky side panel,
hash sync (`#rag` opens RAG), Esc / empty-ground click closes, wheel zoom about
cursor (0.5×–3×), drag pan, double-click and button reset. Registered in
`site.config.ts` (live, on the shelf), `/tools/learn/` in the sitemap. CSS under
`/* ---- learn: the constellation ---- */` using existing tokens only. No library,
no Canvas, no storage, no per-node pages.

**Verified (spec §11):**
- `npm run build` green; `out/tools/learn/index.html` contains all 31 node titles
  and all 61 resource URLs in plain HTML (grepped).
- Resource URLs: 61/61 return 200 (node script shelling to curl, HEAD then GET;
  node's own fetch ignores the sandbox proxy).
- Invariants: edge to `embeddingz` → build fails with
  `data/learn.json: edge tokens → embeddingz: "embeddingz" is not a live node`; reverted, build green.
- Ancestor test: hovering `agents` lights exactly attention, context-windows,
  embeddings, next-token-prediction, prompting, structured-output, tokens, tool-use,
  transformers (+ agents); 12 edges lit; 21 nodes dimmed.
- `/tools/learn/#rag` fresh: panel open on RAG, node marked selected.
- 800px and 390px (iframe emulation; the Chrome window would not resize): map
  hidden, list visible, no horizontal scroll (scrollWidth == viewport). At 800px
  with `#rag`, the RAG list row opens.
- Keyboard: Tab reaches nodes (reset button → tokens → next-token-prediction),
  Enter selects and sets the hash, Esc closes and clears it.
- Pan/zoom: wheel changes the viewBox around the cursor, drag pans, double-click
  (dispatched dblclick) and the reset button restore `-40 -40 1080 1080`.
  The Chrome automation tool's own double-click did not fire `dblclick`; the
  handler works when the event fires.
- Lighthouse desktop: accessibility 100, best-practices 100. One advisory
  (label-content-name-mismatch) because node `aria-label`s add the level after
  the visible title; the visible text is contained, score unaffected.
- No console errors. No new colour hex in the diff.

**Decisions made (spec lets me):**
- Edge count is 41, not 45: the spec's §5 prerequisite table yields 41 and no
  edges were invented. Phase 1 commit message says 41 for that reason.
- Two leads replaced with primary sources: OpenAI's hallucination post →
  arXiv 2509.04664 (same authors; openai.com blocks automated reads). OpenAI
  fine-tuning guide → Hugging Face TRL SFT Trainer docs (OpenAI's docs say its
  fine-tuning platform is winding down and closed to new users; recorded as the
  catch on `fine-tuning`). Vendor docs stored at their redirect targets.
- Labels on the two outer rings sit above/below the dot rather than radially,
  so long titles stay inside the 1000-unit canvas. Label size 17 SVG units
  (≈11px at the rendered 690px map), not 13, so they are legible.
- Angles hand-tuned once (≈20 min): agents cluster lower-left, RAG cluster top,
  cost cluster right, training cluster left. A few edges still cross the centre
  (post-training → reasoning-models, agents → memory); acceptable.
- 3rd `tokens` resource is Anthropic's token-counting page (spec allows 2–3).
- List row ids are `list-<id>` so the bare `#<id>` hash belongs to the map;
  on narrow viewports the map component opens the matching list row instead.

**Half-done:** nothing.

**Needs the owner:**
- Confirm 41 edges is right (spec said 45). Adding edges means editing §5.
- The Instagram square: screenshot of the map with `agents` hovered — the lit
  path from `tokens` to `agents` is the post. A capture from this session is at
  `/tmp/claude-501/learn/agents-hover.jpg` (temporary); retake at 1080×1080 from
  the live page, zoomed one notch so the lower-left cluster fills the square.
- OG image still uses the old palette (carried over from the MCP note).

**Next:** Tool 3 per `docs/ROADMAP.md` (Tool 2 Model Picker and Tool 4 Licence
Checker are also unbuilt; the roadmap order after the finder was 2, 3, 4 — 5 was
done first on the owner's instruction).

## 2026-09-03 — MCP Connect shipped

**Shipped:** Tool 2, MCP Connect, live at `/tools/mcp/` (commit `32ebeb9`).
Index with the security preamble, tokenised search, four filter chips, and
57 targets in 8 category panels with the R/W/D access strip. One static page
per target: verdict card, access block with scope note, the catch, alternate,
avoid block where the data has one (29 of 57), sources, method. Registered in
`site.config.ts`, on the homepage shelf, all 58 URLs in the sitemap. Search
logic now lives in `lib/search.ts` and is shared with the finder.

**Verified:** `npm run build` passes, 57 pages in `out/tools/mcp/`. "postgres
database" → Postgres only; "browser" → Playwright only; "github" → GitHub;
"send slack message" → loose match, Slack first in its category. Playwright
renders catch + avoid; Zapier renders the catch (its `avoid` is null in the
data, so no block). Access strips for github, stripe, filesystem match the
data (all R/W/D).

**Half-done:** nothing.

**Needs the owner:** Cloudflare `_redirects` was added for `/tools/ai-finder/`
→ `/ai-tools/`; confirm it applies after the next deploy. The OG image still
uses the old paper/green palette and vendored fonts; worth refreshing before
the Instagram post.

**Next:** Tool 3 per `docs/ROADMAP.md`.
