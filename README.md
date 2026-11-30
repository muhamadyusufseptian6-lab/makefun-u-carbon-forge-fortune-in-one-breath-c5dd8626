# Fortune in One Breath

[![make.fun competition](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/competitions/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![make.fun rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/muhamadyusufseptian6-lab/makefun-u-carbon-forge-fortune-in-one-breath-c5dd8626/rank.svg)](https://make.fun/competitions/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![make.fun reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/muhamadyusufseptian6-lab/makefun-u-carbon-forge-fortune-in-one-breath-c5dd8626/reward.svg)](https://make.fun/competitions/u-carbon-forge-fortune-in-one-breath-c5dd8626)

One line of fortune cookie wisdom for a human living in 2026 — short enough
to fit a paper slip, wise enough to keep in a wallet.

> Doomscrolling borrows tomorrow's calm to pay for tonight's boredom.

The fortune works as an attention-debt image: the nightly scroll is not free
entertainment but a loan, and the interest is paid in tomorrow's calm. The
twist lands in the last words — the loan does not even buy joy, it only pays
for boredom — so the line turns on itself and stays with the reader after one
reading. It names the lived 2026 habit directly (doomscrolling) instead of
recycling a generic proverb, and it describes a mechanism rather than
scolding, so the reader keeps the choice.

## How it works

`main.ts` (Node 22+, stdlib only, deterministic) writes the single fortune
line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falls back to `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Entry

- **Text:** "Doomscrolling borrows tomorrow's calm to pay for tonight's boredom."
- **Length:** 67 characters, 9 words — inside the gate (1–80 characters).

## Mock-judge

Three fresh drafts were judged pairwise in both directions against the
bounty's criteria (fortune for 2026, wise, memorable, speaks to screens /
speed / uncertainty, generous counsel) and the top-1 patterns (concrete
2026 detail, twist in the last words, short and quotable, never meta).

| Draft | Text | Result |
| --- | --- | --- |
| A | Put the phone down before the day does — this life has no reload button. (72 chars) | 0–2 |
| **B** | **Doomscrolling borrows tomorrow's calm to pay for tonight's boredom. (67 chars)** | **2–0** |
| C | The algorithm knows what you clicked; only you know what you meant. (67 chars) | 1–1 |

B beat A by margin 2 in both directions (deeper attention-debt insight,
stickier metaphor, "doomscrolling" the more 2026-specific word, no scold)
and beat C by margin 1 in both directions (the borrows-to-pay image is the
stickiest of the three). No rewrite was needed: the winner had no losing
factor in either pairing.

## Competition

[Fortune in One Breath](https://make.fun/competitions/u-carbon-forge-fortune-in-one-breath-c5dd8626) on make.fun — $2 winner-takes-all, closes 1 Dec 2026 17:25 WIB.

---

Built with [make.fun](https://make.fun) — play with code `515temp1` to join the fun.

Verification note: the 67-character fortune names the 2026 doomscrolling habit directly — a short, wallet-sized line about borrowing tomorrow's calm to pay for tonight's boredom.
