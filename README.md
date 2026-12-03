# Robot capabilities study – prototype (HCI project, group 7)

A 3D simulation that runs in any recent browser on a computer (no VR, nothing to install).
It runs the whole protocol: consent, questionnaires, training, the unannounced immediate test,
the test one week later, the debriefing, and it records all the measures.

## Files

| File | What it contains |
|---|---|
| `index.html` | Page layout and styles |
| `config.js` | **The whole study**: robots and limits, objects and places, number of trials, fading schedule, texts, questionnaires and the order of the steps of each session |
| `scene.js` | The 3D room (three.js): places, objects, robots, labels and robot sheets |
| `app.js` | The step runner, trials, questionnaires, data saving and export |
| `apps-script.gs` | Optional: script to receive the data in a Google Sheet |

To change the protocol (add a question, move a step, change the number of trials or the fading),
edit `config.js` only.

## Languages

The FR / EN button in the top bar switches every screen between French (default) and English, at any time,
also during a questionnaire (answers already given are kept). Each text in `config.js` is written
`{ fr: "...", en: "..." }`. Answers are stored as language-independent values, and the language of each
session, trial and questionnaire is recorded. The French NASA-TLX wording is our own translation: check it
against a published French version before the real study.

## How a session runs

1. The experimenter opens the site, enters the participant code (P01, P02, ...), the session (1 or 2) and chooses
   the condition in the list (nothing is pre-filled). As a hint, the setup screen shows the condition that would keep
   the four groups balanced: P01 → environment-centric constant, P02 → environment-centric fading,
   P03 → robot-centric constant, P04 → robot-centric fading, P05 → back to the first, and so on.
2. The participant follows the steps. Session 1: consent, "About you", instructions, two practice tasks,
   training (24 tasks with the help of the condition and feedback), unannounced test (12 tasks, no help,
   no feedback), NASA-TLX about the training, confidence and difficulty.
   Session 2: test (12 new tasks, no help, no feedback), confidence and difficulty, last questions
   (rehearsal, notes, did they expect the test), debriefing.
3. In session 2, if session 1 was done in the same browser, the site shows its condition, refuses a different
   condition, and computes the delay.
4. A code that has already completed a session cannot start that session again in this browser (use another code,
   or delete the data). An unfinished session can be started again; the old record stays in the data.
5. "Short version" on the setup screen gives 6 training tasks and 3 test tasks, for demos and pilots.
6. Ctrl+Shift+E stops a session and goes back to the setup screen.

## Tasks

Each task is an object and a destination. Only tasks that exactly one robot can do are used (chance = 1/3).
Training, immediate test and delayed test use different tasks, with the same number of tasks per correct robot.
The draw depends on the participant code, so it is the same in session 1 and 2 and can be reproduced.

Rules (scenario A of the group): Robot A cannot handle fragile objects, liquids, the high shelf;
Robot B cannot handle metal objects, liquids, the narrow passage; Robot C cannot handle large objects,
the red zone, the upper platform.

- Environment-centric: a label on the object and on the destination lists the property and the robots that cannot handle it.
  `environmentLabels: "all"` in `config.js` shows labels on every object and place instead of only the current ones.
- Robot-centric: a sheet above each robot lists what it cannot handle. Same information, different place.
- Fading: by default the help is shown on the first 8 training tasks, on one task out of two for the next 8, then never
  (`fadingSchedule` in `config.js`).

## Data recorded

- Per task: phase, object, destination, correct robot, whether the help was shown, choice, correct or not,
  response time (ms), click on the robot or on a button, number of camera moves, time stamp.
- Questionnaires: every answer (education level, age range, experience...), and the time spent on each questionnaire. NASA-TLX is stored from 0 to 100 (raw TLX).
- Per session: condition, start and end times, duration of each step, delay since session 1, window focus changes,
  browser and screen size.

Data are saved in the browser after every answer. The experimenter page ("Data and export") shows every session and
exports: trials (CSV), questionnaires (CSV), sessions summary (CSV), everything (JSON).

**Important:** browser data stay on the computer and in the browser where the session ran. Use the same computer and
browser for both sessions of a participant, do not use a private window, and export the data regularly.

## Collecting data from several computers (optional)

1. Create a Google Sheet, then Extensions → Apps Script, paste `apps-script.gs`, save.
2. Deploy → New deployment → Web app, "Execute as: me", "Who has access: anyone". Copy the URL.
3. Paste the URL in `remoteEndpoint` in `config.js`. Each session record is then also sent to the sheet
   after every step. (This only works when the site is hosted on a normal web host, see below.)

## Hosting

Any static host works: GitHub Pages, Netlify, or a university web space. Put the files in a folder and publish it.
For GitHub Pages: create a repository, add the files, Settings → Pages → deploy from the main branch.

The 3D library (three.js r128) loads from cdnjs.cloudflare.com, so the computer needs internet access.
