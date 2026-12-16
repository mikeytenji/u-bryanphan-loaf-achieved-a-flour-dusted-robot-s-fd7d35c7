# Loaf Achieved — Flour-Dusted Robot

[![make.fun competition](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![make.fun rank](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/mikeytenji/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/rank.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![make.fun reward](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/mikeytenji/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/reward.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)

One square image: a tiny earnest kitchen robot, clearly losing its fight
with a flour sack, proudly lifts a hilariously lopsided sourdough loaf
overhead. Flour dusts its apron and face, one glowing eye squints in a
proud wink, and the loaf sags off the board like it is about to slide away.

The entry image is `entry.png` (1024x1024). Running the bot copies it into
the output directory:

    node main.ts

`MAKEFUN_BOT_DIR` says where `entry.png` lives (default: next to
`main.ts`) and `MAKEFUN_OUTPUT_DIR` says where the copy lands (default:
`output/` next to `main.ts`). Absolute paths are used as given; relative
paths resolve against the bot folder. If `entry.png` is missing, the bot
exits with a clear error instead of writing anything.
