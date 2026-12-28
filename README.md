<p align="center">
  <a href="https://arcana-orcin-nine.vercel.app/">
    <img src="docs/banner.jpg" alt="Arcana. A sun with a face shines over mountains, hills and a small castle, drawn in the style of a 1909 tarot card." width="100%">
  </a>
</p>

<h3 align="center">A tarot birth card calculator in the style of the Rider-Waite-Smith deck</h3>

<p align="center">
  <a href="https://arcana-orcin-nine.vercel.app/"><img src="https://img.shields.io/badge/DRAW_YOUR_CARD-a82413?style=for-the-badge" alt="Draw your card"></a>
  <img src="https://img.shields.io/badge/Next.js_16-17120f?style=for-the-badge&logo=nextdotjs&logoColor=f1e8dc" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-8fcde0?style=for-the-badge&logo=typescript&logoColor=17120f" alt="TypeScript">
</p>

Enter your birth date and a card turns over. Arcana finds the Major Arcana card that stays with you
for life and the one that rules your current year, shows the sum behind each, and tells you the exact
day your yearly reading begins. The site is in Brazilian Portuguese and designed for phones first.

<p align="center">
  <img src="docs/pages.jpg" alt="Three phone screens framed as tarot cards: the home page, the personal arcanum form and an annual reading showing The Lovers." width="100%">
</p>

## I · The two arcana

|  | Personal arcanum | Annual arcanum |
| :-- | :-- | :-- |
| **Page** | [`/arcano-pessoal`](https://arcana-orcin-nine.vercel.app/arcano-pessoal) | [`/arcano-anual`](https://arcana-orcin-nine.vercel.app/arcano-anual) |
| **Adds up** | Day, month and year of birth | Day and month of birth, year of your last birthday |
| **Lasts** | A lifetime | From one birthday to the eve of the next |

## II · The reckoning

Add every digit of the date. If the total is above 22, add its digits again.

```text
Personal · born 15/08/1990             1+5+0+8+1+9+9+0 = 33  →  3+3 = 6   VI · The Lovers
Annual   · born 28/12, last in 2025    2+8+1+2+2+0+2+5 = 22               0  · The Fool
```

- **22 is The Fool**, the card numbered zero.
- **The year turns on your birthday**, not on January 1.
- **Born on February 29?** In common years, your reading begins on March 1.
- **Strength is VIII and Justice is XI**, as in the Rider-Waite-Smith deck.

Tarot schools disagree on some of these rules. This is one common method, and it all lives in
[`src/lib/calc.ts`](src/lib/calc.ts).

<p align="center">
  <img src="public/cards/00.jpg" alt="The Fool" width="15%">
  <img src="public/cards/06.jpg" alt="The Lovers" width="15%">
  <img src="public/cards/10.jpg" alt="Wheel of Fortune" width="15%">
  <img src="public/cards/17.jpg" alt="The Star" width="15%">
  <img src="public/cards/18.jpg" alt="The Moon" width="15%">
  <img src="public/cards/19.jpg" alt="The Sun" width="15%">
</p>

## III · Lay out the cards

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| :-- | :-- |
| `npm test` | Tests the calculation and the reading dates |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the site for production |
| `npm run scenes` | Redraws the background scenes (takes about a minute) |

## IV · What the deck holds

| Path | Contents |
| :-- | :-- |
| [`src/app`](src/app) | The three pages |
| [`src/lib/calc.ts`](src/lib/calc.ts) | Digit sums and birthday-to-birthday cycles |
| [`src/lib/arcana.ts`](src/lib/arcana.ts) | Names and readings for the 22 arcana |
| [`scripts/scenes.mjs`](scripts/scenes.mjs) | The program that draws the backgrounds |
| [`src/scenes`](src/scenes) | The drawn scenes |
| [`public/cards`](public/cards) | The card illustrations |

## V · The scenes

The backgrounds are original. A script draws them with wavering ink outlines, hatching, flat color
and paper grain, borrowing the visual language of the deck without copying any card.

| <img src="src/scenes/road.jpg" alt="A road winding from a sun with a face toward a castle and mountains"> | <img src="src/scenes/garden.jpg" alt="A fruit tree between a dark and a light pillar joined by a rose garland"> | <img src="src/scenes/wheel.jpg" alt="A wheel of twelve moon phases among clouds above the sea"> |
| :-: | :-: | :-: |
| **THE ROAD.** | **THE GARDEN.** | **THE WHEEL.** |

## Credits

The card illustrations are by **Pamela Colman Smith**, first published in 1909. The scans come from
[Wikimedia Commons](https://commons.wikimedia.org/), where they are marked as public domain. Titles
are set in Federo and text in Goudy Bookletter 1911.

The code is available under the terms in [LICENSE](LICENSE).
