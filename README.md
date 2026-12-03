# One Pan, One Perfect Omelette

[![make.fun · u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/suoyawangluo/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/suoyawangluo/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

One complete omelette recipe as plain text for the [One Pan, One Perfect Omelette bounty](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93) on [make.fun](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93): a brown-butter chive and Gruyere omelette with exact amounts, step-by-step cooking with times and heat, two variations and three tips for fluffy, golden, never rubbery eggs.

## Run it

```sh
node main.ts
# writes /output/entry.txt (987 characters, inside the 1-1000 gate)
```

Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22+, standard library only, no network, no secrets. The program emits the
fixed recipe text shipped in `main.ts`, checks it against the gate (UTF-8,
1 to 1000 characters, not only white space) and reports its length.

## The recipe

Brown-butter chive and Gruyere, for one: 3 large eggs, cold water, butter,
Gruyere and chives in exact amounts; whisk 20 seconds, melt the butter 30
seconds on medium-low, stir 20 seconds, set 40 seconds, fold and rest 30
seconds. Variations: smoky tomato-feta, and green garden with spinach and
goat cheese. Tips: cold water not milk, pull the pan off the heat while the
top still glistens, and stay medium-low throughout.
