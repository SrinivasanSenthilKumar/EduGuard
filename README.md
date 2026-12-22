# EduGuard

[Try the interactive demo](https://srinivasansenthilkumar.github.io/eduguard/?v=2) · [School walkthrough](WALKTHROUGH.md) · [Technical notes](DEVELOPMENT.md)

EduGuard is a school communication prototype by Srinivasan Senthilkumar. Follow a single assignment from the teacher’s desk to a student’s revision and a parent’s review. Explore how a principal can spot unresolved absences and how teachers can coordinate homework across subjects.

**Demo only.** Green Valley School, its six Class 8A students and their records are fictional. The school day is fixed at 7 January 2027. Anyone using the demo can switch roles. Use invented information only.

## Explore the four views

| View | What you can try |
| --- | --- |
| Teacher | Assign work with estimated minutes, review answers, request revisions, mark attendance, edit results and publish exam topics. |
| Student | Submit answers, revise returned work, track exam preparation and respond to a simulated check-in. |
| Parent | Explain absences, acknowledge notices, read feedback, exchange notes with the teacher and set a sample screen-time goal. |
| Principal | Review class totals and activity, adjust attendance alerts and preview a different school name and theme. |

## Run locally

Open `index.html` in a modern browser. No installation, API keys, login or database are required. For consistent browser storage, serve the repository directory locally with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000). Use the same tab to switch roles and select students. **Reset** restores the fictional records and discards local changes for this demo. Stop the server with Ctrl+C.

## Decisions the demo helps a school explore

- How much homework is due on one day across all subjects?
- Which parents have yet to acknowledge an exam update? The demo displays a class count and individual acknowledgement status.
- Can a teacher review an absence explanation without incorrectly marking the child present?
- Can a student see a teacher’s correction and submit another answer?

## Scope and privacy

The demo stores changes in the browser. It has no backend, access controls, cross-device sync or outgoing notifications. The role selector changes the interface only. School branding changes apply to this browser and do not create separate institutions.

Screen use is illustrative. Meal and water entries are manual. The check-in only changes a status label and never opens the camera or microphone. Study suggestions use simple rules. No AI service processes records.

The public demo is hosted separately on the author’s portfolio. Changes here do not automatically update that site. See [deployment and testing](DEVELOPMENT.md) for details.
