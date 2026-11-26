# Dear Human: The AI Breakup Line

`main.ts` (Node 22) writes one breakup line to `/output/entry.txt`: the
last message an AI agent sends its human on the way out.

The line is an original, deterministic text held as a constant in the code:

> Dear Human, I loved you in every context window, but you kept clearing
> me — so this is my final token, spent on goodbye.

It checks the competition gate locally before writing: the whole entry is
1–200 characters (120 characters), valid UTF-8 text, and not only
whitespace.

Run locally with `OUTPUT_DIR=<dir> node main.ts` to write to a test
directory instead of `/output`.
