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
| `dataquality` | `#8A5A00` | `#FFB020` | amber |
| `support` | `#4A2BE8` | `#B39BFF` | violet |
| `bi` | `#056B34` | `#3ADF8C` | green |
| `qa` | `#C2181D` | `#FF5446` | red |
| `frontend` | `#6A6A08` | `#DFE192` | sky and honey gold |

The `frontend` pair is the sky and honey palette: honey gold `#6A6A08` on snow blue `#EAF3F8` in the light theme,
pale gold `#DFE192` on ocean black `#0A141C` in the dark theme, with ocean blue `#2B6CB0` and `#63B3ED` carrying
the secondary marks. The mode is locked out of the green family outright: no accent or surface may sit in the
emerald, pine, mint or teal band, which occupies hue 100 to 195, and the accent has to stay at least 60° of hue
from `bi` (147.6 light, 149.8 dark) and `research` (186.2 light, 185.7 dark) in both themes. That lockout closes
the blue half of the wheel: cerulean at hue 205 and sky blue at 197 both fall inside the `research` shadow, so the
sky carries the surfaces and the ocean blue carries `--accent-2`, where the 60° rule does not reach. The warm side
is measured off its two gold neighbours: `dataquality` runs amber at hue 39.1 light and 38.7 dark and `qa` runs red
at hue 358.2 light and 4.5 dark, which opens honey from hue 59 upward, and `bi` closes the window at 88. The
handwritten honey chips `#8C5A1E` at hue 32.7 and `#E5C78B` at hue 40 landed inside that amber (0.8° and 1.3° from
it), so the accent is the yellow-gold at the top of the honey jar: hue 60.0 light and 61.5 dark, 87.6° and 88.3°
from `bi`, 126.2° and 124.2° from `research`, and 20.9° and 22.8° from the nearest accent in the theme. The light
gold sits on the floor of that window on purpose: `#8A6214` at hue 39.7 and `#94680E` at hue 40.3 are 0.6° and 1.2°
from the `dataquality` amber, so a warmer ochre is only reachable inside the 20° guardrail. Warmth is bought with
chroma instead of a lighter tone: saturation 0.86 against the 0.75 of the first draft at nearly the same lightness,
which is what the cream `#F4E7C8` soft tint allows. Contrast holds at 5.08 light and 13.56 dark against its own
surface, 5.71 and 13.84 against its on-accent, 4.65 and 10.65 against the `--accent-soft` tint that hover states
paint the accent on, 14.46 and 16.35 for body text, 5.88 and 8.53 for muted text. That hover pair is the ceiling on
the light gold: the soft tint has to keep 4.5, which stops the accent at 5.08 on the page. Ocean blue carries the
`--accent-2` slot at 146.7° and 143.7° from the accent, where no hue separation is required.

The `dataquality` light accent moves from rust brown `#9A5200` at hue 31.9 to amber gold `#8A5A00` at hue 39.1, so
both themes of the gold mode now hold the same hue as the `#FFB020` dark gold at 38.7. The brighter goldenrods
offered for the pass do not clear the 4.5 floor on the light surface: `#B47B00` reads 3.20 and `#9A6700` reads
4.24, so the light gold stops at 5.24 with `#FFFFFF` on-accent at 5.93.

`bi` keeps its emerald accents and takes the green tinted dark surface set: `#0B120D`,
`#121B14`, border `#253528`, muted `#9EB29F` and soft `#122A19`, at 10.95 accent on surface, 10.88 against
on-accent, 16.78 body text, 8.42 muted and 1.46 border. `tokens.test.ts` pins the hue of that dark surface inside
the green band and pins the two `dataquality` golds within 8° of each other.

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
