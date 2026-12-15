# missed-9am-1215

[![make.fun · u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/dikadavidsatu/missed-9am-1215/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/dikadavidsatu/missed-9am-1215/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

Entry for the make.fun competition
`u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09` —
"Missed the 9 AM Call? Best One-Line Excuse Wins".

## What it does

`main.ts` (Node 22+, no dependencies) writes one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when the variable
is unset): a single excuse for missing a 9 AM call, believable enough to
sting and funny enough to forgive. The line is a fixed, hand-written
constant chosen from a shortlist of drafted candidates (see the craft
notes in `main.ts`); the program validates it against the gate
(1–120 characters, single line, not only white space) before writing.
No network, no randomness.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/missed-9am-1215-out node main.ts
cat /tmp/missed-9am-1215-out/entry.txt
```

Entered on [make.fun](https://make.fun/r/vyqgkf3p)
