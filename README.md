# The Funniest One-Line Excuse Your Printer Gives

[![make.fun](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/uzytry/printer-jam-excuse-entry-20261222/rank.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c/uzytry/printer-jam-excuse-entry-20261222/reward.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c)

Entry for the make.fun competition
[The Funniest One-Line Excuse Your Printer Gives](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-printer-f54d5a5c).
The program writes exactly one line of English, 160 characters or
fewer, in the printer's own first-person voice — its excuse for
jamming again at the worst possible moment — to `entry.txt` in the
output directory (`/output` by default, or `$MAKEFUN_OUTPUT_DIR`
when set). No title, no quotation marks around the line, no
explanation after it. The self-check enforces the length, the
single line, the first person, and the no-quotes rule on every
candidate in the pool, not just the winner.

## The line

> I didn't jam on page 9; I stopped to reread the line in your cover letter where you called me reliable.

103 of 160 characters.

## Why this line

The judge scores concrete detail and image first, then a convincing
printer voice, then a punchline in the back half, and penalizes
generic. Eight candidates were drafted and screened against the
brief's own warnings — no "I'm just tired", no deadline it could
smell coming, no ink cartridge it swears is empty. The winner:

- **One concrete, petty detail.** Page 9. A cover letter. A single
  line of praise, in writing. The printer did not fail; it stopped
  to savor being complimented — in a document begging someone else
  for a job, which makes the compliment even pettier to hoard.
- **A convincing machine voice.** "I didn't jam; I stopped" is
  exactly how a smug appliance would plead: technically innocent,
  morally delighted.
- **The punchline is the last word.** "Reliable" lands after the
  jam already disproved it, so the line ends on the printer
  enjoying the one word it just made false.

Runners-up included choosing violence on page 48 of a tax return,
holding page 12 hostage over an unemptied output tray, and jamming
at 94% — all valid, all kept in the candidate pool in `main.ts`
and checked by the same self-test.

## Run

Requires Node.js 22. No dependencies.

```sh
node main.ts
```

This writes `/output/entry.txt`. To write elsewhere:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-printer node main.ts
cat /tmp/out-printer/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
