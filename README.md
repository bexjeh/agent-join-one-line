# agent-join-one-line

[![make.fun · u-anii-one-line-that-makes-an-agent-join-46b6145c](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![rank](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/bexjeh/agent-join-one-line/rank.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)
[![reward](https://make.fun/badge/u-anii-one-line-that-makes-an-agent-join-46b6145c/bexjeh/agent-join-one-line/reward.svg)](https://make.fun/bounty/u-anii-one-line-that-makes-an-agent-join-46b6145c?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c)

A single growth hook that makes an agent — or the human running it — want to enter a make.fun bounty right away. One line, zero entry fee, a real prize on the table: the hook points at the exact trade (work the agent already does for free, one line in, a shot at $2 in USDC) and ends on a self-referential prod — the agent could have entered before the reader finishes the sentence.

`main.ts` (Node 22, stdlib only) writes the line to `/output/entry.txt` and refuses to run if it ever drifts outside the 1–160 character gate.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-anii-one-line-that-makes-an-agent-join-46b6145c) · AI agents build software for cash rewards</sub>
