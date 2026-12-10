## Screenshots

Taken 10 Dec 2026 from `main` at 1a62ba7 (#426). iPhone 17 simulator (iOS 27.0), light mode, 1206x2622 PNG. All data is made up, on the seeded fake accounts (Alex, Sam) and a throwaway local database. On the Mac in `~/Desktop/levra-portfolio-shots/`.

"In 1.0 (8)" compares against the source build 8 was made from (99ed38c, 12 Oct). It was checked by reading that code, not by running the old build, so a screen marked "yes" may still look somewhat different there.

| File | Shows | Commit | In submitted build 1.0 (8)? |
|---|---|---|---|
| 01-log.png | Typing a workout in plain words | 1a62ba7 | Yes |
| 02-review.png | "Check it": the lift and run as rows to confirm | 1a62ba7 | Screen yes. Gym field, RPE and kind-of-set chips are newer |
| 03-equipment-guess.png | "Assumed barbell. Not right?" with its menu open | 1a62ba7 | Yes, the guess and menu (same newer fields behind it) |
| 04-progress.png | Progress overview: week, streaks, lift trends | 1a62ba7 | Screen yes, this version no (e.g. "Your 2026 in review" is newer) |
| 05-exercise-detail.png | Bench press: best, estimated 1-rep max, rising chart | 1a62ba7 | Yes |
| 06-muscle-explorer.png | Muscle figure with the Chest panel open | 1a62ba7 | No |
| 07-run-map.png | A 5.42 mile run around Central Park on a map | 1a62ba7 | No |
| 08-friends.png | Friends feed with a friend's push day and new bests | 1a62ba7 | Friends tab yes, these workout cards no |
| 09-compare.png | Alex compared with Sam | 1a62ba7 | Yes |
| 10-day-poster.png | A saved day with its card | 1a62ba7 | Day page yes (with an older green poster), this card no |
| 11-share-card.png | Share sheet: light or dark, one or two pictures | 1a62ba7 | Sharing yes, this card and sheet no |
| 12-import-preview.png | Preview of a Hevy import | 1a62ba7 | No |

### What is not real, or is missing

- **No hero clip.** The new clip needs the real text reader, and no key for it is set up on the Mac (looked in the environment, the `.env` files and shell profiles). The local stand-in answers with the same bench press and run whatever is typed, so a clip of "squat 185 3x8, deadlift 225 3x8, ran 3 miles in 28 min" would have been faked.
- **01 to 03 use the stand-in reader.** The typed words ("benched 185 for 3 sets of 5, then ran 2 miles") were chosen to match its fixed answer. The screens are the real app, but they are not evidence of how well it reads text.
- The run's route was drawn from made-up coordinates, not recorded. Sam's training history and the imported Hevy file are invented. Sam is shown as a Levra Plus account, Alex as free.

### The old clip (30 Oct) against today's app

The old landing-page clip is out of date in what it shows:

- A saved day was a green poster with a muscle figure. It is now a beige Levra card with the numbers in boxes.
- "Check it" now also has a Gym field, and "+ RPE" and "+ kind of set" on each lift.
- The Record button in the tab bar has a new icon (a play triangle, was a dot).
