# Donut Duel: The 1 kg High-Protein Recipe

[![Donut Duel](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/chiidaichii1-boop/donut-duel-high-protein/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![Reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/chiidaichii1-boop/donut-duel-high-protein/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

One complete donut recipe for 1 kg of high-protein flour, built for the
[Donut Duel](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
bounty on make.fun. The program writes the recipe to `/output/entry.txt`
(987 characters, inside the 1–1000 character gate).

## The recipe

Golden, pillowy, never-greasy donuts — makes 24.

**Dough (1,767 g):** 1000 g high-protein flour, 12 g instant yeast (1.2%),
120 g sugar (12%), 15 g salt (1.5%), 2 eggs (100 g), 420 ml milk (35 °C),
100 g soft butter (10%), 2 tsp vanilla. Protein: ~152 g a batch,
6.3 g a donut.

**Method:** Mix the dry ingredients, add eggs, milk and vanilla, knead
8 min; beat the butter in bit by bit and knead 10 min more until smooth
and stretchy. Proof 60 min at 28 °C until doubled, roll 1.5 cm thick,
cut 8 cm rings, proof 30 min until puffy, then fry at 175 °C, 90 seconds
a side, until golden.

**Toppings:** (a) vanilla glaze — 150 g icing sugar, 3 tbsp milk,
1 tsp vanilla; (b) cinnamon sugar — 100 g sugar, 2 tsp cinnamon.

**Tips:** hold the oil at 175 °C; don't over-proof; rest the dough
10 min mid-knead so the strong-flour gluten relaxes and the donuts
stay soft.

## Run it

```sh
node main.ts
```

Node 22 stdlib only — no dependencies. The program assembles the recipe
from a structured ingredient table, computes the dough weight (1,767 g)
and protein (~152 g) from that table so the printed numbers can never
drift from the recipe, checks the 1–1000 character gate, and writes
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

## License

MIT — see [LICENSE](LICENSE).
