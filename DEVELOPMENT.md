# Development and verification

The app is a single static HTML document with inline CSS and JavaScript. No build step or external runtime dependencies are required.

| Component | Responsibility |
| --- | --- |
| seed | Builds fictional records and default settings |
| render and go | Render the selected role, tab and student |
| publish, answer and review | Store class assignments and individual responses |
| attendance and mark | Track presence and absence explanations |
| posts and progress | Display notices, topic checklists and reports |
| extra | Render settings, the class planner or the family panel |

## Data and rules

Student array positions link names, answers and records. Post positions link revision and acknowledgement entries. Keep these positions stable when editing the sample data. The storage key is eduguard-demo-3. Storage is shared by pages on the same origin, and simultaneous tabs can overwrite changes.

- Attendance uses 19 prior days plus today, divided by 20. A student is flagged below the configured threshold, with an unreviewed absence or with at least two unfinished tasks.
- Assignments move from To do to Submitted, then Verified or Revise. A revision can be submitted again.
- The class planner sums estimated minutes by due date and flags totals above 60. The study plan suggests the lowest-scoring subject.
- The activity list keeps up to 30 recent recorded events. It is not an audit log.

## Tests

Run `node tests/smoke.cjs` from the project root with Node.js 18 or newer. The tests use built-in modules and a simulated document. They check rendering and state transitions. Use the walkthrough for browser interaction checks, mobile layout, reload persistence and print preview.

## Independent hosting

For GitHub Pages, select the repository’s default branch and root directory in Settings → Pages if branch publishing is available. Verify the resulting URL before replacing the portfolio link in the README. Only public fictional data belongs in this repository.

## Before any real deployment

Implement authenticated accounts, server-side role and institution checks, secure storage, retention and deletion controls, and a reviewed consent process. Validate accessibility, translations and workflows with school staff and families. Keep family records separate from academic records. Do not use this demo to collect personal data.
