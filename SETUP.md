# Questionnaire setup

A page where each child answers three questions (choose, "How do you know?", "Why is that?"). Answers go to a Google Sheet in your school Drive. No names: class and a number only.

## 1. Make the Sheet and the receiver (about 5 minutes)

1. In your school Google Drive, make a new Google Sheet.
2. Extensions, then Apps Script. Delete what is there and paste in `apps-script.gs`. Save.
3. Deploy, then New deployment, type **Web app**. Execute as: **Me**. Who has access: **Anyone**.
4. Copy the web app URL it gives you.

**If "Anyone" is not offered**, your school has blocked it. Tell me; the fallback is to save answers as a file on each MacBook (the page already does this when no address is set).

## 2. Point the page at it

Open `index.html` in a text editor and paste the URL between the quotes in `const SEND_TO = ''`.

## 3. Test before using with children

1. Open `index.html` in Safari on one school MacBook and answer as a test class.
2. Check a row per question appears in the Sheet.
3. Check the "Press and talk" button works (Safari asks for microphone permission the first time; allow it). If it is blocked, children type.
4. Check Safari lets the audio clips play.

## 4. Media

Put pictures and clips in a folder called `media` next to `index.html`, with the names used in the question list at the top of `index.html`:

| File | What it is |
| --- | --- |
| example-rain.svg, example-beach.svg | practice pictures |
| q1-A.wav, q1-B.wav | same tune, A slow, B fast, nothing else different |
| q2-picture.svg, q2-A.wav, q2-B.wav | one picture; A slow and quiet, B fast and loud |
| q3-picture.svg, q3-fits.wav, q3-clash.wav | a calm night sky over still water (the "fits" clip is slow, soft and smooth; the "clashes" clip is fast, loud and jarring) |

For the end of the unit keep the wording and change the pictures and clips (new files, new names in the list). Use `index.html?phase=end` so the Sheet records which time it was.

## 5. Scoring

Four steps, on the two written answers together: 1 no reason; 2 a fact or a feeling; 3 evidence from the music; 4 evidence plus an explanation or a link. The choice and spelling are not scored.
