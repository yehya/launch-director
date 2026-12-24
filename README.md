# Launch Director

The skill for launch, promo and marketing videos that don't look AI-made. For AI coding agents, and for
people who direct them.

![The viewer, with a button to watch before and a button to watch after](pictures/cover.png)

**Hit on the beat, then hold still so it can be read.**

These are the rules we make our videos by at [Gladius](https://gladius.today). Our launch film was
polished with them, one idea at a time.

## What it does

- Takes a video from one sentence to a beat map, to stills, to a film that plays in the browser.
- Keeps every cut and hit on the music.
- Controls where people look, so the words get read.
- Polishes one change at a time: watch before, watch after, say keep or drop, next.
- Comes with the [viewer](viewer/README.md) we do that in: one page, no installs, no exports.

## Use it

- **With Claude Code:**

  ```sh
  git clone https://github.com/yehya/launch-director ~/.claude/skills/launch-director
  ```

  Then ask for "a launch video with launch-director", or "review this video with launch-director".
- **With another agent:** give it [SKILL.md](SKILL.md) as instructions.
- **As a person:** read [SKILL.md](SKILL.md). There is a checklist at the end.

## Why it is different

Many motion guides say nothing should ever be fully still. We found the opposite: the best moments came
from taking movement away. Eyes go where the movement is, so if everything moves, nobody knows where to
look.

## Picked from others, with thanks

We read other motion skills, kept what we liked and left the rest. What we kept is rewritten in our own
words.

| From | What we took |
|---|---|
| [Cinetic](https://github.com/Leonxlnx/cinetic) by Leonxlnx | One thing to read at a time, held until it is read. Fast entrances. No blank screen between scenes. A shape that breaks apart and lands as the next one. |
| [Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) by LottieFiles | One main movement at a time, with the next one starting after it. |
| [claude-motion-design](https://github.com/howseen-ai/claude-motion-design) by howseen-ai | One thing moves at a time. |

They are good, and they disagree with us in places. Read them too.

## How rules get in

This is one person's taste, curated on purpose, not science. A rule goes in after we have tried it on a
real video and liked it. If it came from someone else, they are credited here. If a rule fails you, open
an issue and say what you were making.

## Licence

Copyright (c) 2026 Gladius. All rights reserved. You may install it and use it for your own work and your
clients' work, and the videos you make are yours. You may not sell it, copy it, republish it or build another
skill from it. The full terms are in [LICENSE](LICENSE).
