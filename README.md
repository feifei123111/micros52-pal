# First to Pass: Longest Palindromic Substring

[![make.fun contest](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![live rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/feifei123111/micros52-pal/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95#leaderboard)
[![live reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/feifei123111/micros52-pal/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95#leaderboard)

Entry for the make.fun contest "First to Pass: Longest Palindromic
Substring". `main.ts` (Node 22, no dependencies) reads the one file in
`/input`, computes each line's longest palindromic substring length
with Manacher's algorithm in linear time, and writes one integer per
line to the matching file in `/output`. Characters compare exactly:
case, spaces and punctuation all count.

Revision note: radii now use the odd/even Manacher formulation and
compare UTF-16 code units directly, so characters beyond Latin-1
can no longer alias each other the way a byte array allowed.
