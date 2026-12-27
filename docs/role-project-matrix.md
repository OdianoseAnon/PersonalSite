# Role → content matrix

Single reference for what each of the seven position modes (`?mode=`) shows and in which order.
Everything below is produced by `rankByRole` in `src/modes/selectRoleContent.ts` from the per-record
`emphasis` scores in `src/cv/cvData.ts`: highest score first, original data order breaks ties, so the
output is deterministic and snapshot-safe. No component re-orders anything.

Locks: `COURSEWORK_LIMIT = 6` and `PROJECT_LIMIT = 3`. Coursework is capped at six and projects at three;
concentrations, honours, experience, publications and skill groups render in full, and only their order
changes.

The former above-the-fold KPI strip (`3.66`, `200+`, `214`, `$2.85B`) is gone: each number now lives
inside the self-contained sentence that gives it context (experience bullets, education stats, project
outcomes), so nothing is ranked or shown without its meaning.

## 1. Education emphasis

| Mode | Concentration order (first is highlighted) | Honours order | Coursework (6 of 18) |
| --- | --- | --- | --- |
| `research` | Data Analytics and Machine Learning · Cybersecurity and Infrastructure · Web and Mobile Application Development | Dean's List · Global Presidential Scholars · Top 100 | CS 466, CS 499, CS 421, CS 224, CS 380, DANA 100 |
| `data` | Data Analytics and Machine Learning · Cybersecurity and Infrastructure · Web and Mobile Application Development | Dean's List · Global Presidential Scholars · Top 100 | CS 421, CS 418, CS 499, DANA 100, CS 466, CS 224 |
| `dataquality` | Cybersecurity and Infrastructure · Data Analytics and Machine Learning · Web and Mobile Application Development | Dean's List · Global Presidential Scholars · Top 100 | CS 495, CS 316, CS 222, CS 499, CS 418, CS 224 |
| `support` | Cybersecurity and Infrastructure · Web and Mobile Application Development · Data Analytics and Machine Learning | Dean's List · Global Presidential Scholars · Top 100 | CS 322, CS 416, CS 316, CT 111, CT 210, CT 211 |
| `bi` | Data Analytics and Machine Learning · Cybersecurity and Infrastructure · Web and Mobile Application Development | Dean's List · Global Presidential Scholars · Top 100 | CS 421, CS 499, DANA 100, CS 418, CS 445, CS 466 |
| `qa` | Cybersecurity and Infrastructure · Web and Mobile Application Development · Data Analytics and Machine Learning | Dean's List · Global Presidential Scholars · Top 100 | CS 322, CS 224, CS 495, CS 421, CS 418, CS 416 |
| `frontend` | Web and Mobile Application Development · Data Analytics and Machine Learning · Cybersecurity and Infrastructure | Dean's List · Global Presidential Scholars · Top 100 | CS 311 / 312, CS 495, CS 445, CS 121, CS 418, CS 322 |

CT 111 PC Hardware/Software Support, CT 210 Data Networking 1 and CT 211 Systems Infrastructure 1 carry the
titles from the 2026-2027 Ball State catalog and rank for `support` only, so they lead that mode's coursework
and never enter another mode's top six.

## 2. Experience

Primary tier is always visible and role-ordered; the independent study record is secondary and
disclosed behind a slot in every mode.

| Mode | Primary order | Secondary |
| --- | --- | --- |
| `research` | Undergraduate Researcher (Cohen Lab) → Teaching Assistant | Independent Study |
| `data` | Undergraduate Researcher → Teaching Assistant | Independent Study |
| `dataquality` | Teaching Assistant → Undergraduate Researcher | Independent Study |
| `support` | Teaching Assistant → Undergraduate Researcher | Independent Study |
| `bi` | Undergraduate Researcher → Teaching Assistant | Independent Study |
| `qa` | Teaching Assistant → Undergraduate Researcher | Independent Study |
| `frontend` | Undergraduate Researcher (Cohen Lab) → Design Intern (Ofure Global International Services) → Teaching Assistant | Independent Study |

`frontend` is the one mode that carries the design internship at Ofure Global International Services, on the web
page and on `odianose-anon-redelephant.pdf` alike. The `ofure` record in `cvData.experience` names
`roles: ['frontend']`, and `experienceInScope` in `src/modes/selectRoleContent.ts` drops every entry whose roles
list does not include the active mode, so the other six modes read exactly the three records they read before.
The record scores `frontend` 4, which ranks it below the pinned Undergraduate Researcher entry and above the
Teaching Assistant entry, both of which stay first and third.

## 3. Mission-select projects (the three that prove the role, role-ordered)

| Mode | Deck order |
| --- | --- |
| `research` | AppTracker.AI · PeaceBridge AI · Solar Cost Model |
| `data` | Automated Data Pipeline · AppTracker.AI · Progress Tracker |
| `dataquality` | Automated Data Pipeline · AppTracker.AI · VSTOP RLA Tool |
| `support` | PirateLab, self hosted cloud · Ethernet switching simulator · Client Storefront and Office Dashboard |
| `bi` | Solar Cost Model · VSTOP RLA Tool · Automated Data Pipeline |
| `qa` | VSTOP RLA Tool · Continuous test pipeline · Automated Data Pipeline |
| `frontend` | Impressed by Renee · VSTOP RLA Tool · Client Storefront and Office Dashboard |

The deck codes `M01` to `M12` stay on the records in `src/cv/cvData.ts` as internal keys and are never
rendered. `M11` is `peacebridge`, added for the research deck; it ranks `research` 5 and at most 2 on the other
six roles, so no other deck changes, and `audit` dropped from `research` 5 to 3 so it leaves the research deck.
`M12` is `impressedbyrenee`, added for the `frontend` deck; it ranks `frontend` 5 and carries no score in any
other role, so the other six decks are unchanged by it. `M09` is now titled `VSTOP RLA Tool` with the topic
`Web accessibility`, and `M06` is now titled `Client Storefront and Office Dashboard` with the topic
`Web commerce`; both keep the ranks they already had on `qa`, `bi`, `dataquality` and `support`, so only their
card titles and topics changed there.

The third detail row on every card carries the project `surface`, a plain topic rather than a deck code:
`Data ingestion`, `System operations`, `Energy modeling`, `Progress tracking`, `Network switching`,
`Web commerce`, `Audit verification`, `Job posting tracking`, `Web accessibility`, `Test automation`,
`Model evaluation`, `Content management`. Its label is `RESEARCH INTEREST` on research cards and `TOPIC` on
the other six decks, read from `uiCopy.deck.researchInterestLabel` and `uiCopy.deck.topicLabel`.

## 4. Skill groups (four to five role specific categories per mode)

| Mode | Row order |
| --- | --- |
| `research` | Programming languages · Methodology · Version control and deployment · Software · Libraries and frameworks |
| `data` | Programming languages · Methodology · Version control and deployment · Software · Libraries and frameworks |
| `dataquality` | Programming languages · Governance and methods · Version control and deployment · Software · Libraries and frameworks |
| `support` | Systems and networking · Support operations · Version control and deployment · Software · Programming languages |
| `bi` | Programming languages · Methodology · Version control and deployment · Software · Libraries and frameworks |
| `qa` | Testing frameworks · Testing methods · Version control and deployment · Software · Programming languages |
| `frontend` | Design and Prototyping · Frontend and Styling · PHP and CMS Stack · Deployment and Collaboration |

The research rows are the five rows the research CV prints word for word and the four `frontend` rows are the
four rows the Red Elephant resume prints word for word. The other six one page resumes keep their own shorter
Technical skills rows in `src/resume/resumeContent.ts`.

## 5. Palette per mode

Fourteen palettes total (seven modes × light/dark), all declared in `src/styles/tokens.css` with the same
token names. `?theme=light|dark` overrides storage, storage overrides the system preference, dark is
the fallback. Contrast and accent-hue separation are asserted in `src/__tests__/tokens.test.ts`.

| Mode | Accent (light) | Accent (dark) | Hue family |
| --- | --- | --- | --- |
| `research` | `#00606B` | `#3FD8E8` | teal |
| `data` | `#1038F0` | `#7C9BFF` | blue |
| `dataquality` | `#9A5200` | `#FFB020` | amber |
| `support` | `#4A2BE8` | `#B39BFF` | violet |
| `bi` | `#056B34` | `#3ADF8C` | green |
| `qa` | `#C2181D` | `#FF5446` | red |
| `frontend` | `#A8327E` | `#F27BC6` | spring blossom rose |

The `frontend` pair is the spring blossom palette: rose `#A8327E` on warm stone `#FBF6F1` in the light theme,
bright blossom `#F27BC6` on warm plum black `#150F12` in the dark theme, with apricot `#B45225` and `#EFA36B`
carrying the secondary marks. The mode is locked out of the green family outright: no accent or surface may
sit in the emerald, pine, mint or teal band, and the accent has to stay at least 60° of hue from `bi`
(147.6 light, 149.8 dark) and `research` (186.2 light, 185.7 dark) in both themes. That lockout rules out the
other spring directions as well: cerulean sits in the `research` shadow at hue 205 and sky blue at 197, while
coral at hue 16 and apricot at hue 25 fall inside the 20° guardrail around `qa` (358.2 light, 4.5 dark) and
`dataquality` (31.9 light, 38.7 dark). Blossom rose is the one spring hue both guardrails leave open: hue 321.4
light and 322.2 dark, 173.7° and 172.4° from `bi`, 135.2° and 136.5° from `research`, and 36.9° and 42.4° from
the nearest accent in the theme. Contrast holds at 5.71 light and 7.60 dark against its own surface, 6.14 and
7.77 against its on-accent, 16.42 and 16.35 for body text, 7.68 and 8.47 for muted text. Apricot carries the
`--accent-2` slot at 57.5° and 63.3° from the accent, where no hue separation is required.

## 6. External URLs: verified targets and pending ones

LinkedIn, GitHub and the two email compose routes are verified targets in `src/cv/links.ts`:

| Destination | Where it appears | Value |
| --- | --- | --- |
| LinkedIn profile | Navbar icon, contact dialog | `https://www.linkedin.com/in/odianose-anon-/` |
| GitHub repositories | Navbar icon, contact dialog | `https://github.com/OdianoseAnon/` |
| Outlook Web compose | Contact dialog, first row | `https://outlook.office.com/mail/deeplink/compose?to=odianose.anon@bsu.edu&subject=Potential%20Recruiter%20Inquiry` |
| Mail app compose fallback | Contact dialog, second row | `mailto:odianose.anon@bsu.edu?subject=Potential%20Recruiter%20Inquiry` |

The contact dialog prints `odianose.anon@bsu.edu` and the one location line `Based in Muncie, IN.` above those
four rows. It carries no referee line, no LinkedIn note, no copy button and no note hint: every element in the
panel is a real destination. The navbar LinkedIn and GitHub glyphs are therefore real links with labels and
tooltips, no longer inert marks.

Everything below still resolves to `TODO_URL` in `src/cv/links.ts` or `src/cv/cvData.ts`. A destination with
no verified target renders no label, no badge and no warning: a contact route shows only its name, a project
card renders as a plain card and a publication renders with no link. Nothing on the page reads
`LINK PENDING`, `AWAITING LINK` or `paper link pending verification`.

| Destination | Where it appears | Current value |
| --- | --- | --- |
| Publication (IDEA 2026 paper) | Publications band | `TODO_URL` |
| Portfolio link | `links.portfolio` (reserved) | `TODO_URL` |
| M01 Automated Data Pipeline project page | Mission deck card | `TODO_URL` |
| M02 PirateLab project page | Mission deck card | `TODO_URL` |
| M03 Solar Cost Model project page | Mission deck card | `TODO_URL` |
| M04 Progress Tracker project page | Mission deck card | `TODO_URL` |
| M05 to M12 project pages | Mission deck cards, whichever three the mode ranks | `TODO_URL` |

The resume download is no longer pending. `resumePdfFor(role)` in `src/resume/resumeFiles.ts` points at
`/resume/odianose-anon-<role>.pdf`, except `frontend`, which publishes as
`/resume/odianose-anon-redelephant.pdf` through `resumeFileStem`. `npm run resumes` writes all seven files into
`public/resume/` from `src/resume/resumeContent.ts` and `src/resume/pdfWriter.ts`. Each file is US Letter with
0.4 inch margins, black on white, Helvetica at 17 pt bold caps for the name, bold 13 pt role title, one 12 pt
contact line (city and state, phone, email and the portfolio domain, no postal address and no photo) over a
0.75 pt header rule, bold 14.5 pt caps headings over a 0.75 pt rule, bold 13 pt entry titles with right aligned
dates at 12 pt, 12.5 pt bold subheadings, and 12 pt body text at 1.2 leading with plain bullet markers and the
bullet text hung 14 pt past its marker. Six role resumes hold one page and the research CV is allowed two,
where Publications sits above Projects and is the only publication band left on any resume. From the
2026-12-26 role copy the six earlier one page roles carry two experience entries, each entry an entry title, a
`Tech:` line naming the stack and three bullets. Those six carry two projects, so each reads 14 bullets
including the two Leadership lines, and the research CV carries four projects, `PeaceBridge AI`,
`Solar Cost Model`, `VSTOP RLA Tool` and `AppTracker.AI`, for 20 bullets, plus a `Research interests` band
directly under Education. The local first Android voice meal tracker project, resume only and absent from
the web page, sits on `dataquality`, `support` and `qa`. Education runs Concentration, then GPA, then
Relevant coursework, honours and completed credits are skipped, which together hold the six earlier one page
resumes between 693.3 and 722.6 pt of the 734.4 pt page and the research CV at 1324.4 of 1468.8 pt over two
pages, page two deepest baseline at y=177.33. The resume copy is one approved line table per
role in `resumeContent.ts`, transcribed
from `docs/reports/resume-drafts/`, with the same three letter months, Aug 2023 start date and Handoff
documentation wording as `cvData.ts`. `npm run resumes` fails
when a file runs past its page allowance or sets a colour, and `src/__tests__/resume.test.ts` fails when a
shipped PDF falls behind the resume copy, so rerun the script after any content edit.

The `frontend` sheet, `odianose-anon-redelephant.pdf`, is the one documented exception to that shape. Its
sections run Education, Technical skills, Experience, Projects, with no Relevant coursework line and no
Leadership band; its three experience titles are the Cohen Research Lab, the Ofure Global International
Services design internship and the Teaching Assistant role; its two project titles, `Impressed by Renee (Nail
Studio Site and CMS)` and `VSTOP Risk Limiting Audit Tool`, carry their stack in the right aligned column in
place of a `Tech:` line; and it prints 12 bullets at 728.5 of 734.4 pt on one page. The copy first measured
786.1 pt, so one coordination bullet left the lab entry and one left the teaching entry; every surviving
bullet is the 2026-12-26 wording verbatim and the cut order is recorded in
`docs/reports/resume-drafts/redelephant.txt`.

Replace a `TODO_URL` with a real `https://` target and the pending state disappears automatically:
`isPendingUrl` only matches `TODO_URL` or a blank string.
