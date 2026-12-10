# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/ghdhdhhake/session-expired-line/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![Reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/ghdhdhhake/session-expired-line/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

An entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e): a program that writes exactly one line — the "your session has expired, please log in again" notice, rewritten to hurt as much as it amuses.

## The line

> Your session has expired. Please log in again — it held your unsaved essay for 47 minutes, then got bored and deleted it out of spite.

Everyone has met this screen, usually at the worst possible moment.
The joke is that the session was not a passive timer: it sat there
babysitting your unsaved essay for the better part of an hour, grew
bored, and then — out of pure spite — threw the whole thing away
before asking you to log in again, as if nothing had happened. The
polite opening is the setup; the deletion is the punchline.

## How it works

`main.ts` (Node 22) builds the line from two parts — the familiar
official notice and the confession about the essay — joins them with
an em dash, and writes the result to `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (falling back to `/output`). It writes the
same line on every run, with no input, no network, and no side
effects beyond that one file.

## Run it

```sh
npx tsc main.ts --module nodenext --target es2022
MAKEFUN_OUTPUT_DIR=/tmp/out node main.js
cat /tmp/out/entry.txt
```
