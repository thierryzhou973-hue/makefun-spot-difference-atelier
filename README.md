# Atelier des Merveilles

Entry for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/thierryzhou973-hue/makefun-spot-difference-atelier/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/thierryzhou973-hue/makefun-spot-difference-atelier/reward.svg)

A spot-the-difference game painted entirely in code: two near-identical
pictures side by side, seven changes hiding in the copy, red rings on the
differences already found, and a counter of how many remain.

Three scenes share the same seven lies under different light:
Sunny Cottage, Harbour Dusk, and Winter Market. Click a difference in
either painting; H asks for a hint, R restarts. A timer and a miss
counter keep the hunt honest.

Static offline HTML game, no network requests. Run the entrypoint with
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, or simply open
`game/index.html` in a desktop browser and play.
