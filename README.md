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

Enter a birth date, watch its digits add up, and a card turns over. Arcana finds the Major Arcana card
that stays with you for life, the one that rules your current year, and the one born when two people
meet. There is also a card for each day and a three-card draw. The site is in Brazilian Portuguese and
designed for phones first.

<p align="center">
  <img src="docs/pages.jpg" alt="Four phone screens framed as tarot cards: the home page at night under a smiling crescent moon, a personal reading showing The Lovers, the three-card draw with a fan of face-down cards, and the relationship arcanum form." width="100%">
</p>

## I · The three arcana

|  | Personal | Annual | Relationship |
| :-- | :-- | :-- | :-- |
| **Page** | [`/arcano-pessoal`](https://arcana-orcin-nine.vercel.app/arcano-pessoal) | [`/arcano-anual`](https://arcana-orcin-nine.vercel.app/arcano-anual) | [`/arcano-do-relacionamento`](https://arcana-orcin-nine.vercel.app/arcano-do-relacionamento) |
| **Adds up** | Day, month and year of birth | Day and month of birth, year of your last birthday | The personal arcana of two people |
| **Lasts** | A lifetime | From one birthday to the eve of the next | As long as the bond does |

Every reading covers relationships, work, money and well-being or conflict, with one practical
suggestion. The annual one also gives the exact day it begins, reads your two cards together and lays
out a timeline of your years.

## II · Beyond the three arcana

- **[New Year's color](https://arcana-orcin-nine.vercel.app/cor-da-virada)**: what to wear on New Year's
  Eve, a Brazilian tradition, from your personal year in numerology. The colors follow
  [Personare's table](https://www.personare.com.br/conteudo/cor-do-ano-pessoal-m191069).
- **[Card of the day](https://arcana-orcin-nine.vercel.app/carta-do-dia)**: the same card for everyone,
  face down until you turn it. The whole deck goes by every 22 days.
- **[Three-card draw](https://arcana-orcin-nine.vercel.app/tiragem)**: pick three cards from a face-down
  fan. The draw is kept in the URL, so a reload or a shared link shows the same cards.
- **[The 22 cards](https://arcana-orcin-nine.vercel.app/arcanos)**: a page for each one, with its three
  readings and four symbols to tap in the drawing.
- **Sharing**: an image of the card or of your New Year's color, with an excerpt you choose and preview first.
- **Installable**: add it to a phone's home screen, with shortcuts to the main pages. It needs a
  connection to open.

**Your birth date stays with you.** The sums run in the browser. The date is never sent to a server or
put in a link, and it is only saved on the device if you ask.

## III · The reckoning

Add every digit of the date. If the total is above 22, add its digits again. For a relationship, add
the two personal arcana instead.

```text
Personal     · born 15/08/1990            1+5+0+8+1+9+9+0 = 33  →  3+3 = 6    VI · The Lovers
Annual       · born 28/12, last in 2025   2+8+1+2+2+0+2+5 = 22                0  · The Fool
Relationship · The Lovers and The Fool    6+22 = 28             →  2+8 = 10   X  · Wheel of Fortune
```

- **22 is The Fool**, the card numbered zero. In a relationship sum it still counts as 22.
- **The year turns on your birthday**, not on January 1.
- **Born on February 29?** In common years, your reading begins on March 1.
- **The New Year's color is a separate sum**: day, month and the coming year, down to a digit from 1 to 9.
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

## IV · Lay out the cards

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| :-- | :-- |
| `npm test` | Tests the sums, the reading dates, the draw links and that no card lacks a text |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds the site for production |
| `npm run banners` | Rebuilds the share banners |
| `npm run icons` | Rebuilds the app icons |
| `npm run scenes` | Redraws the background scenes (takes a few minutes; pass scene names to redraw only those, or `--night` for the moon and stars) |

## V · What the deck holds

| Path | Contents |
| :-- | :-- |
| [`src/app`](src/app) | The pages: home, three calculators, New Year's color, card of the day, three-card draw and the 22 cards |
| [`src/components`](src/components) | The interface: cards, fan, readings, scenes and share dialog |
| [`src/lib/calc.ts`](src/lib/calc.ts) | Digit sums and birthday-to-birthday cycles |
| [`src/lib/arcana.ts`](src/lib/arcana.ts) | Names, keywords and opening texts for the 22 arcana |
| [`src/lib/readings`](src/lib/readings) | Longer readings, one file for each kind |
| [`src/lib/yearColors.ts`](src/lib/yearColors.ts) | Colors and texts for each personal year |
| [`src/lib/robe.ts`](src/lib/robe.ts) | The drawing on the New Year's color card |
| [`src/lib/daily.ts`](src/lib/daily.ts) | The order of the daily cards |
| [`src/lib/draw.ts`](src/lib/draw.ts) | The shuffle and the link of a three-card draw |
| [`scripts/banners.mjs`](scripts/banners.mjs) | The program that builds the share banners |
| [`scripts/icons.mjs`](scripts/icons.mjs) | The program that builds the app icons |
| [`scripts/scenes.mjs`](scripts/scenes.mjs) | The program that draws the backgrounds |
| [`src/scenes`](src/scenes) | The drawn scenes |
| [`public/cards`](public/cards) | The card illustrations |

## VI · The scenes

The backgrounds are original, and each page has its own. A script draws them with wavering ink outlines, hatching, flat color
and paper grain, borrowing the visual language of the deck without copying any card.

The script also splits each scene into a still base and loose layers, so the sun turns, clouds drift,
petals fall and the river runs, all at a few frames per second like hand-drawn animation. A button in
the footer pauses the scenes, and everything stays still for visitors who ask their device for reduced
motion.

The road also follows the visitor's clock: dawn, day, dusk and night. After dark a crescent moon takes
the place of the sun, the castle lights its windows, fireflies wander and a star falls about once a
minute. Mountains, land and roses are separate planes that rise at different speeds on scroll, like a
paper theater. The sun and the moon answer when touched.

| <img src="src/scenes/road.jpg" alt="A road winding from a sun with a face toward a castle and mountains"> | <img src="src/scenes/garden.jpg" alt="A fruit tree between a dark and a light pillar joined by a rose garland"> |
| :-: | :-: |
| **THE ROAD.** | **THE GARDEN.** |
| <img src="src/scenes/wheel.jpg" alt="A wheel of twelve moon phases among clouds above the sea"> | <img src="src/scenes/union.jpg" alt="Two streams joining into one river between two trees, under the sun and the moon"> |
| **THE WHEEL.** | **THE UNION.** |
| <img src="src/scenes/eve.jpg" alt="Fireworks over a night beach with palm trees and small boats carrying flowers and candles"> | <img src="src/scenes/dawn.jpg" alt="A sun with a face rising behind a green hill, above a field of sunflowers"> |
| **THE EVE.** | **THE DAWN.** |
| <img src="src/scenes/gates.jpg" alt="Three stone gates showing night, day and dusk, with three paths that join into one"> | <img src="src/scenes/hall.jpg" alt="A hall with black and white pillars, red drapes, a checkered floor and the sun in a window"> |
| **THE GATES.** | **THE HALL.** |
| <img src="src/scenes/peak.jpg" alt="A lantern with a star inside shining on top of a snowy peak"> | <img src="src/scenes/lost.jpg" alt="A crescent moon in profile over a path between two towers and a pool"> |
| **THE PEAK.** | **THE LOST PATH.** |

## Credits

The card illustrations are by **Pamela Colman Smith**, first published in 1909. The scans come from
[Wikimedia Commons](https://commons.wikimedia.org/), where they are marked as public domain. Titles
are set in Federo and text in Goudy Bookletter 1911.

The code is available under the terms in [LICENSE](LICENSE).
