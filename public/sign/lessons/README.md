# Lesson interpreter clips

One Indian Sign Language video per lesson level. It plays in the ISL panel
beside the lesson video and follows its play, pause, seeking and speed.

1. Name the file `<module id>.<level id>.mp4`, for example
   `what-is-money.level-1.mp4`. `.webm` and `.mov` also work.
2. Record it against the lesson video's timeline, so it starts when the
   lesson starts.
3. Run `npm run sign:sync` to see which clips are still missing.
   `npm run build` runs it too.

Clips in this folder are kept out of git (see `.gitignore`), so a deploy built
from GitHub will not include them. Either upload them with the site, or host
them elsewhere and put the URL in the lesson's `signInterpreter.src`.
