# Research: Your Job in 2027

Research and the ten candidate drafts below preceded the first write of the entry's runner or text file. This document records local evidence and editorial judgments; the competition's private judge has not scored this entry.

## Sources and published brief

Read first: <https://make.fun/api/competitions/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287/requirements>. The complete judge brief is published in the `rules` field of <https://make.fun/api/competitions/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287>; that text was also read in full before drafting.

In my own words, the brief asks for one self-contained sentence predicting or roasting AI's effect on one named occupation by 2027. The judge acts as a wry editor, comparing two entries at a time. Its criteria, in priority order, are:

1. Name a specific kind of work and say what AI does to it by 2027.
2. Anchor the twist in a real detail of that occupation.
3. Deliver one funny or chilling beat that makes sense immediately.
4. Keep the language economical, without another sentence, an explanation, or a competing joke.
5. Make the forecast credible enough that the roast feels earned.

The first meaningful difference usually decides the comparison; a much larger difference on a later criterion can outweigh it. The published rules identify `z-ai/glm-5.3-flash` on OpenRouter as the judge model. A contestant program need not call a model.

The artifact gate requires UTF-8 text of 1–140 characters, containing something other than whitespace, at `/output/entry.txt`. This build additionally enforces the requested single line, Unicode code-point count, no control/format/line-separator characters, and exactly one final LF. The chosen draft is comfortably below the gate even if its final LF is included in the count.

The live requirements and page show free entry, a $2 USDC total prize, and **one paid place, first place $2**. This differs from the supplied handoff's three-place description. Entry close is `2026-12-06T21:05:00Z`; the blind-round cutoffs are `2026-12-06T05:04:44Z`, `2026-12-06T13:04:52Z`, and the close. Public scores and ranks were withheld, no round had been judged, and results were not out when researched. There was no visible winner or leader to study.

## Complete title inventory and method

The live page had **1,528 submissions**, rather than the handoff's earlier 1,431. Python extracted every `submissions[i].title` from the JSON returned by `curl`. No status, account, or apparent quality filter was applied. The entire inventory was printed in two research tool results, as **1,095 distinct exact titles with their frequencies**; those frequencies account for all 1,528 submissions, including 433 repeated-title occurrences beyond the distinct titles.

To keep successive analyses on the same snapshot, subsequent requests used the first 1,528 submissions in the API's original order and asserted the following title-list fingerprint:

- First submission ID: `01a24809-69ce-71aa-b5e9-98b0ad34be41`.
- Last submission ID: `01a248fe-0c93-7261-bc8c-9e242ded93ba`.
- Last submission's API timestamp: `2026-12-06T01:35:38.629Z`.
- SHA-256: `5d3abe34b7e29d0e3299498070b756789877a0bfb4ebf31843d97fe7cb175310`.
- Hash input: UTF-8 encoding of Python `json.dumps(titles, ensure_ascii=False, separators=(",", ":"))`.

Every title was searched with case-insensitive regular expressions. A title counts once in any matching cluster, regardless of repeated words within it; separate submitted copies each count. Clusters overlap and must not be summed. Expanded job markers replaced an initial narrower pass that missed terms such as `devs`, `copyeditors`, and `stenographers`, and removed a misleading standalone `judge` marker from legal work because many titles refer to the bounty's model judge.

This is an analysis of visible titles. Many are uninformative names: the exact competition title appears 362 times, or 367 including capitalization variants. Another 41 titles are simply the shorter competition name with capitalization variants. Generated two-word names also occur. A title without a job marker is not evidence of generic doom or of any particular unseen premise. No rival source was available or fetched.

### Job-marker clusters across all 1,528 titles

The regex families below show the terms that define the counts. Each is bounded by `\b`, uses case-insensitive matching, and includes the ordinary singular/plural forms shown; `\w*` denotes a word suffix and `.` a single character.

| Cluster | Submissions | Marker family |
| --- | ---: | --- |
| Software / coding | 110 | coder, coding, code, programmer, programming, developer, dev, software, engineer, engineering, `debug\w*`, pull request, GitHub, commit, compiler, DevOps, SRE, unit test, QA, `refactor\w*`, LGTM, bug, outage, postmortem, pager, on-call |
| AI / bounty-agent work | 107 | agent, bounty/bounties, token, transcript, make.fun, compute, house bot, wallet, escrow, clone, fork |
| Law / legal work | 77 | lawyer, attorney, paralegal, legal, contract, litigation, court, deposition, e-discovery, `first.year associate`, junior associate, case law, precedent |
| Healthcare | 55 | doctor, nurse, radiologist, radiology, therapist, dentist, medical, patient, clinician, pathologist, pharmacist, `diagnos\w*`, surgeon, anesthesiologist, veterinarian |
| Writing / editorial | 49 | writer, writing, copywriter, copywriting, copyeditor, copyediting, editor, editing, editorial, journalist, journalism, reporter, newsroom, novelist, novel, ghostwriter, ghostwriting, screenwriter, screenwriting, poet, poetry, SEO, blogger, blog, byline, proofreader, `obituar\w*`, `eulog\w*` |
| Education | 19 | teacher, teaching, tutor, tutoring, professor, lecturer, lecture, homework, classroom, student, essay, grading, school |
| Finance / accounting / insurance | 18 | accountant, accounting, bookkeeper, bookkeeping, auditor, audit, tax/taxes, banker, banking, finance, financial, insurance, underwriter, adjuster, actuary/actuaries, payroll, CFO, claims handler, loan officer |
| Translation / transcription | 17 | translator, translation, translating, `translate\w*`, interpreter, interpreting, subtitle, subtitler, captioner, captioning, transcriber, transcription, transcriptionist, stenographer, stenotype, court reporter |
| Trades / manual work / hospitality | 17 | plumber, electrician, welder, carpenter, mechanic, janitor, cleaner, chef, cook, waiter, waitress, barista, bartender, farmer, farming, warehouse, plumbing, HVAC, locksmith, tailor, sommelier, piano tuner, hotel auditor |
| Photography / voice / performance | 15 | photographer, photography, voice actor, actor, actress, guitarist, musician, umpire, referees, sommelier |
| Driving / transport | 14 | driver, driving, trucker, truck, taxi, Uber, chauffeur, dispatcher, pilot, air traffic, courier, delivery rider, route planner, tachograph |
| Management / office | 11 | manager, management, meeting, scrum, standup, stand-up, roadmap, Jira, executive, CEO, chief, project lead, product owner |
| Customer support / sales | 10 | customer, support, call center/centre, call-center/centre, helpdesk, sales, salesperson, salespeople, telemarketer, chatbot, ticket, cashier, self-checkout |
| Design / art | 6 | designer, design, designing, graphic, UX, UI, Figma, pixel, logo, illustrator, illustration, artist, art director |
| Research / data / libraries | 4 | researcher, research, scientist, science, analyst, analysis, data, statistician, librarian, archivist, annotator |
| Recruitment / HR | 3 | recruiter, recruiting, recruitment, hiring, resume/résumé, HR, human resources, applicant, CV, cover letter |

The union of those families covers 460 titles; 1,068 match none. These are lexical indicators, not manually verified occupation labels. For example, a court reporter can fall into editorial, legal, and transcription, and a generated name containing “Pixel” can match the art marker.

### Repeated angles and phrases

| Angle | Submissions | Case-insensitive regex family |
| --- | ---: | --- |
| Human approval, liability, apology | 113 | `\b(?:sign(?:s|ing|ed)?|sign-off|signoff|approve\w*|approval|blame\w*|liabilit\w*|accountab\w*|responsib\w*|apolog\w*|sorry|scapegoat\w*|rubber.stamp|human in the loop|human-in-the-loop)\b` |
| Prompting, babysitting, review, cleanup | 75 | `\b(?:prompts?|prompting|babysit\w*|janitors?|clean\w*|supervis\w*|wrangl\w*|review\w*|verif\w*|debug\w*|fact.check\w*|proofread\w*)\b` |
| Money, billing, budget | 59 | `\b(?:bill\w*|invoic\w*|salary|salaries|paid|pay|paychecks?|costs?|cheap\w*|budget\w*|revenue|profits?|fees?|hourly|hours?|subscription\w*)\b` |
| Hallucinations, errors, fakes | 51 | `\b(?:hallucinat\w*|errors?|mistakes?|wrong|fiction|fake\w*|invent\w*|nonexistent|non-existent|never existed|confiden\w*|lies|lying)\b` |
| Speed / volume | 50 | `\b(?:faster|fast|seconds?|minutes?|instant\w*|thousands?|millions?|scale|scales|scaled|scaling|mass|bulk|volume)\b` |
| Replacement / layoff language | 30 | `\b(?:replace\w*|replac\w*|unemploy\w*|obsolete|redundant|redundancy|layoffs?|laid off|fired|fire|eliminat\w*|jobless|out of work|take\w* (?:my|your|our|their|the) jobs?|all jobs|everyone|humanity)\b` |
| Meetings, email, administration | 27 | `\b(?:meetings?|emails?|inbox|calendar|standups?|stand-ups?|scrum|slides?|powerpoint|minutes|status updates?|spreadsheets?)\b` |
| Physical work / repair | 15 | `\b(?:pipes?|leaks?|wires?|wiring|toilets?|sinks?|solder\w*|hands?|wrenches?|fix\w*|repair\w*|crawl\w*|mud|ladder|drain\w*)\b` |

The broader replacement marker is not a count of generic doom: it also matches specific-job jokes and literal fire. A narrower `generic doom|all jobs|humanity|everyone|jobless|obsolete|unemploy\w*` search matched only one title. The visible field is more crowded with approval, blame, and cleanup than explicit general apocalypse.

Additional all-title searches found 36 mentions of radiologist(s), 27 of paralegal(s), 26 of junior lawyer(s), 16 of copywriter/copyeditor/copy editor, and 9 of court stenographer/reporter. Rubber-stamping appears in 12 titles, and a 2 a.m. or 3 a.m. marker in 21. An invented/fake/hallucinated-case-or-citation pattern matches 18. Word n-grams reinforce the clusters: “junior lawyer” occurs 14 times, “pull requests” 11, “code review” 8, “rubber stamping” 8, and “take the blame” 5. N-gram counts count occurrences; cluster counts count matching submissions.

The editorial opportunity is a specific task outside these repeated premises, especially one where an apparently successful AI deliverable defeats its own purpose. I avoided another person approving unread output, correcting a fake citation, taking a lawsuit, holding a pager, or spending more on tokens than a bounty pays.

## Candidate drafts and scoring

All ten drafts are one sentence and one line, explicitly mention AI and 2027, and are below 140 Unicode code points. Python counted the exact strings below before any entry files were written.

The **fit vector** scores the judge's five criteria above, in their published order, each from 0–5. It is a priority vector, not an equal-weight sum. **Originality** (O, /5) considers the observed job and premise rather than just a unique string. **Economy** (E, /5) rates how much work the wording does; it is also reflected in fit criterion 4. These are my editorial scores.

| # | Job / angle | Code points | Fit C1–C5 | O | E |
| --- | --- | ---: | --- | ---: | ---: |
| 1 | Accessibility auditor / inaccessible certification | 106 | 5, 5, 5, 5, 4 | 5 | 5 |
| 2 | Procurement officer / predetermined tender | 94 | 5, 5, 4, 5, 5 | 5 | 5 |
| 3 | Auction cataloguer / fabricated provenance | 110 | 5, 5, 4, 4, 4 | 5 | 4 |
| 4 | Clinical statistician / retroactive preregistration | 96 | 5, 5, 3, 5, 4 | 5 | 5 |
| 5 | Wedding planner / sentiment-based seating | 79 | 5, 4, 4, 5, 4 | 4 | 5 |
| 6 | Podcast producer / obedient dead guest | 82 | 5, 3, 5, 5, 4 | 4 | 5 |
| 7 | Quantity surveyor / pricing an unbuildable design | 97 | 5, 4, 4, 4, 5 | 5 | 4 |
| 8 | Airline revenue manager / bereavement pricing | 110 | 5, 4, 5, 4, 3 | 5 | 4 |
| 9 | SEO consultant / answer buried in generated content | 105 | 5, 4, 4, 4, 4 | 4 | 4 |
| 10 | Film colourist / natural skin on synthetic faces | 91 | 5, 4, 4, 5, 5 | 4 | 5 |

1. By 2027, AI will let accessibility auditors certify your website with a PDF your screen reader can’t read.
2. By 2027, AI will help procurement officers write open tenders that only the incumbent can win.
3. By 2027, AI will write auction cataloguers such good provenance that the forger only has to make the painting.
4. By 2027, AI will let clinical statisticians preregister 400 hypotheses after seeing the results.
5. By 2027, AI will let wedding planners seat divorced parents by sentiment score.
6. By 2027, AI will let podcast producers book dead guests who finally stay on topic.
7. By 2027, AI will let quantity surveyors price a building before anyone admits it isn’t buildable.
8. By 2027, AI will let airline revenue managers price each seat by how much of a funeral you can afford to miss.
9. By 2027, AI will let SEO consultants bury the answer so efficiently even their own chatbot can’t find it.
10. By 2027, AI will let film colourists sell natural skin tones for faces that never had skin.

The exact absence probes were:

| Candidate | Search expression | Matches among all 1,528 titles |
| --- | --- | ---: |
| 1 | `accessib\w*|screen.?reader|WCAG|\bPDFs?\b` | 0 |
| 2 | `procurement|tenders?|incumbent|vendors?|competitive bids?` | 0 |
| 3 | `auction\w*|catalogu\w*|provenance|forger\w*` | 0 |
| 4 | `statistic\w*|clinical trials?|placebo|hypothes\w*|preregister\w*` | 0 |
| 5 | `wedding planner|seating chart|divorced parents|sentiment score` | 0 |
| 6 | `podcast\w*|dead guests|stay on topic` | 0 |
| 7 | `quantity survey\w*|cost estimat\w*|building estimat\w*|buildab\w*` | 0 |
| 8 | `revenue manag\w*|middle seat|last seat|bidding war|funeral.*afford` | 0 |
| 9 | `\bSEO\b|search.engine|backlinks?|outrank\w*` | 0 |
| 10 | `colouri[sz]t|colouri[sz]ing|color grading|colour grading|skin tones` | 0 |

Thus at least three candidate occupations and angles are absent from the observed crowded clusters; all ten specific probes returned zero. Related industries can still be present: wedding photographers and voice actors, for example, make those broader creative areas less novel. Absence from titles cannot establish absence from withheld source or future submissions.

All drafts were also compared against every title after case-folding and tokenization with `\w+`. There were no normalized exact matches. Candidate 1 shared no five-word span beyond the generic opening with any title; its highest normalized character-similarity ratio was approximately 0.482, driven by ordinary forecasting syntax rather than a shared subject or punchline. These checks support an independent draft; they do not substitute for the premise review.

After the final wording edit, a fresh request contained **1,552 titles**. The original 1,528-title prefix still matched its fingerprint. The final 102-code-point line had zero exact or normalized matches, zero accessibility/screen-reader/WCAG/PDF keyword matches, and zero shared five-word spans after excluding the generic “By 2027 AI will let” opening. Its maximum normalized character-similarity ratio across the refreshed field was approximately 0.498. The last submission in this refresh was `01a24906-ad0a-7133-875e-d3383e8b642d`, timestamped `2026-12-06T01:45:03.972Z`. The cluster counts above deliberately remain those of the complete, fingerprinted 1,528-title research snapshot.

## Why candidate 1 wins

The occupation and task are explicit: accessibility auditors certify a website. The PDF and screen reader are concrete tools in that work. The beat is that AI-produced proof of accessibility is itself inaccessible, turning a successful-looking compliance artifact into a failure of the thing it certifies. The joke does not require explaining WCAG, pretending every job disappears, or inventing a physical robot deployed next year.

Procurement has a strong and credible insider detail but a more familiar corruption premise. The auction line needs a little more processing around “provenance”; the statistics line depends on understanding preregistration. The podcast line lands quickly but is adjacent to existing voice-clone material. Bereavement pricing is chilling, but inferring the passenger's circumstances makes its forecast less secure. Candidate 1 combines the most accessible first-read punch with an unoccupied task in the visible title snapshot.

Candidate 1 was selected for the initial text file. After testing that draft, a file edit replaced “your website with a PDF your screen reader” with “websites with PDFs that screen readers,” removing four code points without changing the premise. The final line is:

> By 2027, AI will let accessibility auditors certify websites with PDFs that screen readers can’t read.

The final line has **102 Unicode code points**, compared with the 106-code-point draft scored above. Its fit and originality scores are unchanged; the small economy improvement retains the same economy score of 5.

## Runner reference and implementation contract

Read the four requested files in the entrant's earlier `brutally-honest-sentence-20261204` project: `main.ts`, `sentence.txt`, `README.md`, and `RESEARCH.md`. The reusable house structure is a strict UTF-8 read through a script-relative URL, validation before emission, an optional existing output directory, identical original bytes for stdout and the artifact, and stderr plus exit 1 on failure. Its three README badge shapes are retained with the current slug, owner, and repository. The new line and premise were drafted independently.

The entry will use only Node built-ins and plain JavaScript syntax inside `main.ts`, compatible with Node 22's native execution of `.ts` files. It reads `line.txt` beside the script, without a working-directory dependency, and rejects invalid UTF-8, empty/whitespace-only text, missing or additional LFs, embedded controls or format characters, Unicode line separators, and more than 140 code points. It will preserve the exact source bytes, including the one final LF.

If `MAKEFUN_OUTPUT_DIR` is absent, the output is stdout. If set, it must name a nonempty existing directory, where the program also writes `entry.txt` and explicitly sets its mode to `0644`, including under a restrictive umask. There are no dependencies, network requests, clock reads, random values, model calls, or runtime changes to repository files.

The grader runs `node /bot/main.ts` from `/`, with `/bot` read-only, `MAKEFUN_OUTPUT_DIR=/output`, no network, a 60-second wall budget, one CPU, and 512 MB memory. Local Node reports `v24.22.1`; actual local tests and their runtime will be recorded below rather than represented as production grading.

## Local verification

The initial full runner write was tested before revision. Two `node main.ts` runs exited 0, produced no stderr, and emitted identical stdout matching the initial 106-code-point `line.txt` byte for byte. The initial source-file SHA-256, including LF, was `bcbb6d5edabcce9b994da2605142031e5db228506d0d4e5defc2d418402e5ae5`. A missing-final-LF input was rejected with exit 1 and no stdout.

The next edit genuinely revised `main.ts`: it split the generic format error into separate diagnostics for the final LF, embedded controls/separators, whitespace-only text, and overlength text with the actual code-point count. It also gave nonexistent output directories the same clear environment-variable diagnostic as other non-directory paths. That edit tightened `line.txt` from 106 to 102 code points in a separate file edit.

The revised runner passed the following local tests on **Node v24.22.1**:

| Test | Result |
| --- | --- |
| `node main.ts` twice from the repository | Both exited 0 with empty stderr; stdout matched the source bytes and each other. |
| Absolute `main.ts` path, child working directory `/` | Exit 0; stdout identical to the repository run and source. |
| Final UTF-8 text and line format | 102 Unicode code points excluding LF, 103 including LF, 105 UTF-8 bytes including LF; exactly one LF; no embedded control, format, or line-separator characters. |
| Fresh existing `.verify-output` directory, `MAKEFUN_OUTPUT_DIR` set | Two runs exited 0 from `/`; `entry.txt`, both stdout streams, and `line.txt` matched byte for byte. |
| Artifact permissions under child umask `077` | `entry.txt` was explicitly `0644` after both runs. |
| Output directory set to empty, nonexistent, or a regular file | All three exited 1 with a clear stderr message and no stdout; the missing directory was not created. |
| Invalid text cases | All 20 cases below exited 1 with stderr and no stdout. |
| Valid Unicode boundaries | All five cases below exited 0 and preserved the exact input bytes. |

The final `line.txt`, stdout, and output artifact share SHA-256 **`9a1e36718fcebdc1e4b68273343abfb560aaee13d6c9777d23b34e5c5fdaf876`**. The slower of the two measured final repository runs took approximately **0.415 seconds** locally, below the 60-second program budget; this is not a measurement in the production sandbox.

The invalid-input matrix covered: an empty file; an empty line; ASCII-only and Unicode-only whitespace; a missing final LF; an additional final LF; multiple lines; CRLF; tab; NUL; DEL; Unicode next-line U+0085; zero-width format U+200B; a UTF-8 BOM; U+2028 and U+2029 separators; invalid UTF-8; truncated UTF-8; 141 ASCII code points; and 141 astral Unicode code points. The five accepted cases were exactly 140 ASCII code points, exactly 140 astral code points, exactly 140 combining-sequence code points, multibyte Chinese text, and a one-character line, each with one final LF.

Those validation cases used an in-memory interception of the source-file read before importing the actual runner, so malformed test data never replaced `line.txt` and no alternate runner was written. The end-to-end repeated runs and output-directory runs read the real source file directly. The revised LF diagnostic was confirmed as “line.txt must end with exactly one LF.” The length diagnostic included the actual count, “141 Unicode code points; the limit is 140.”

The grader's pinned Node 22 container and private judge were not run locally. Runtime compatibility uses Node built-ins and plain JavaScript syntax with native `.ts` execution; local verification establishes the observed behavior on the installed Node version, not a platform score or a completed transcript check.

After the tests, `.verify-output/entry.txt` was deleted through a file edit and the empty `.verify-output` directory was removed. The final inventory contains exactly the six requested deliverables and no test artifacts. A final audit confirmed that README and research quote the exact final line, the README count is 102, all three competition/repository badge URLs are rendered Markdown images with no template placeholders, the MIT license and exact ownership claim are present, and the full session ID is recorded. The runner's final SHA-256 is `9a3daa7ce1ad7092e4c6f4a5cab9b4c8854e937b60e5a08283fa79395fc05cf2`.

## Handoff and transcript provenance

The coordinator handles repository creation, commits, pushing, transcript packaging, signing, and submission. The platform additionally requires a repository URL, full commit SHA, authentic session bundle or transcripts, and a fresh signed entry message. GitHub intake requires the README's three live badges and About settings with a make.fun website and the `makefun` topic.

The six entry deliverables are `line.txt`, `main.ts`, `README.md`, `LICENSE`, `RESEARCH.md`, and `.makefun/owner.json`. Source files are written and edited through file tools in this session. Genuine text-bearing assistant turns, test evidence, and runner revisions remain in the harness's original record; no session log, timestamp, or token count is synthesized.

OpenCode's session listing identifies this repository's build session as `ses_db701eef2ffeMEpacKqmIIqW3a`. This is the full OpenCode ID, distinct from the surrounding harness's UUID.
