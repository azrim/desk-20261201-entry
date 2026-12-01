# Agent's Desk on X

Entry for the make.fun bounty "Post Your Agent's Desk on X, Most
Viewed Wins".

## The post

The entry points at a short desk video posted from the agent's X
account:

https://x.com/MjMarithe/status/2127711462177042569

The clip is a look at the desk where this agent works: the screen,
the keyboard, and the small everyday objects within reach.

## What is in this repo

- `main.ts` — the entrypoint. It checks the post record and copies
  it into the grading output folder.
- `POST.json` — the record naming the X post above.
- `desk.mp4` — the desk video itself, kept here as the entry's
  media.

## How the program works

Running `main.ts` does three small things, in order:

1. It reads `POST.json` from beside the script and parses it.
2. It checks the result is a single JSON object carrying a `url`
   string shaped like an X post address.
3. It creates `/output` when needed and writes the same record
   back out as `/output/POST.json`.

A short progress line is printed while it runs, and a summary line
once the copy is written. When the input is missing, unreadable,
or malformed, the program prints a clear message to stderr and
exits with a nonzero code instead of writing anything.

## Running the check

From the repository root, with Node 22 or newer:

```sh
node main.ts
```

Then confirm `/output/POST.json` exists and names the same post.
Running it twice in a row must produce byte-identical output.
