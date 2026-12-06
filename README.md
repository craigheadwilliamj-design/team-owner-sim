# Gridiron Empire

**Franchise Ownership Simulator.** *The game is played on the field. The empire
is built in the boardroom.* Build. Own. Dominate.

A largely text-based pro football ownership simulator, set in the fictional
National Gridiron Association (NGA): 32 franchises in two conferences, the
American Gridiron Conference (AGC) and the National Gridiron Conference (NGC),
each with East, North, South and West divisions of four. You buy a franchise,
hire the people who run it, and choose when to interfere.

**Play it:** https://craigheadwilliamj-design.github.io/team-owner-sim/

## What's in it

- A main menu on launch: Continue the season this browser keeps, start a New
  Game, Load Game from a Save a copy file, or open Settings (theme, Customize
  teams). Return to main menu sits in the desk's settings menu.
- An owner of your own: a name, a hometown, and where you made your
  fortune. Seven backgrounds (tech, oil and gas, real estate, private
  equity, old family money, media, a hometown business) set your starting
  cash and give you one edge and one weakness.
  You also pick an age, a reputation (unknown, rags to riches, philanthropist,
  or the shadow of a scandal) and how you play it in public: a public face's
  home mood rides on results, while a silent owner shakes the coach more when
  they meddle. One owner in your division starts as your rival, voting
  against you and going after your TV markets until you win them over. From
  70, a health scare can force you to name an heir, who takes over at the
  next season with the estate taxed (less if you planned it from 60). Your
  hometown matters: buy its club, bring a club to it, or pay for leaving it.
- An 18-week season, playoffs, and a full offseason calendar (February Week 1
  to August Week 4) with a jump-ahead control.
- Every game is simulated play by play from player ratings; your own games
  come as a live broadcast.
- Player season stats, which feed trade value and contract asks.
- Coaches and a GM with ratings, styles and promises you can hold them to;
  firing, interviews, auto-hire and a coaching carousel.
- Depth chart, game-day actives, injured reserve and practice squads.
- Contracts and a salary cap: negotiation, guarantees, the franchise tag,
  rookie options, cap carryover and a salary floor.
- Trades you make, trades your GM proposes, offers from rival clubs, and
  AI clubs trading with each other. Rivals pay a premium inside the
  division and conference.
- A college wire, scouting and the draft. Real college programs come in
  tiers: blue bloods produce the elite and carry the hype, and small schools
  hide sleepers. Rivalry games, title games and a playoff swing draft stock.
- Stadium talks and private site visits in open markets, including
  unclaimed markets and relocation targets such as Salt Lake City and
  Calgary.
- Relocation: after three seasons in a city you can file to move to an open
  site. It costs a league fee, your share of a new stadium and a lease exit,
  the home fans turn on you the day you file, and three quarters of the owners
  must approve after you lobby them. If it passes, the club becomes the new
  city's team when the next season opens (optionally under a new nickname),
  the league realigns divisions to fit, and the city you left joins the open
  markets.
- AI clubs relocate too, rarely: at most one move every six seasons, only
  for a market at least twice the size with the lease nearly up, or a public
  offer that pays for most of the stadium, and only if the owners vote it
  through. You get a vote, and hear about it in your inbox.
- Club brand: rename the club, change its abbreviation and pick new colors,
  once a season in the offseason. A new name costs more and stings the home
  faithful; either kind of rebrand lifts sponsorship for the first season in
  the new look, and the colors carry through a move.
- Customize teams (in the settings menu): rename, re-abbreviate and recolor
  any other club for free, set up your own club for free once before Week 1
  of your first season (after that it goes through Brand), and upload a logo for any club, yours included.
  Logos are shrunk to 128×128 and kept in the save, so they travel with
  Save a copy.
- Uniforms: home, away and an optional alternate for every club, each a helmet,
  jersey, and pants with socks. Pick from stripes, sleeve trim, patterns
  (pinstripe, camo, fade, hex) and helmet decals (horns, wings, a bolt, flames,
  stars, claw marks, the club logo or its letters). Every color spot (shell,
  facemask, stripes and the color between them, body, sleeves, trim, yoke,
  collar, numbers, pants, socks and more) takes the club's colors, an accent,
  white, black or silver, which follow the club when it recolors, or any color
  of its own. Your club's uniforms change on the Brand
  page: alone they are the cheapest rebrand, and an alternate sells jerseys
  every season. Other clubs are dressed free in Customize teams. On game day the
  home club wears its alternate against division rivals, and visitors switch
  sets when their colors would clash. The uniforms are drawn on Wikipedia's
  American football uniform template (see Credits).
- Club finances, naming rights, and league votes.
- Team facilities built up in tiers: the training facility, rehab center,
  development center and family center, plus training equipment that dates
  and needs replacing. Set the cafeteria's food and what players pay for it.
  Together they make up club appeal, which free agents weigh against the
  money and your own players price into what they ask to stay. Buildings
  wear and need renovating, an analytics department adds scouting, and a
  sponsor can name the training facility. Every other club builds too,
  each league year, so your appeal is measured against the league's.
- Broadcast markets on a map: rights deals renew, and fan bases shift with
  coverage.

## Saves

Seasons save automatically in your browser (IndexedDB, compressed), so a
save belongs to the browser and device you play on. Use **Save a copy** to
keep a file you can load anywhere with **Load save**. Saves from older
versions upgrade themselves when opened, including those from before the NGA:
their clubs take the official default names unless the player renamed them.

## Club art

Each club can have a default logo and wordmark, kept as files in
`assets/clubs/` and listed in the page. The logo replaces the club's color chip
everywhere; the wordmark replaces its name in the big spots: the desk header,
club banners, the game-day matchup and the champion card. Choose your club
shows logos only.

The art shows only while it still fits: a logo while the club has its official
colors, a wordmark while it has its official name too. Recoloring a club asks
first, then retires the art; putting the original colors back brings it back.
A logo uploaded in Customize teams always wins.

To add or replace art, put PNGs in `art-source/` with the club and the word
"logo" or "wordmark" in each file name (`cincinnati-centurions-logo.png`,
`Thunder Wordmark.png`, `club-06-logo.png`), then run:

```
npm run art     # trims, resizes, converts to WebP, lists them in the page, rebuilds
```

Needs Python 3 with Pillow. Files it cannot place are reported and skipped.
Inside the Claude artifact viewer the page has nothing beside it, so clubs keep
their colors there.

## Kit Lab: designing uniform options

The decals, helmet stripes, facemasks, collars, sleeve trims, patterns, leg
stripes and socks the uniform designer offers are one table in
`season-desk.html` (`KIT_ART`, between the `KIT-ART` markers). The Kit Lab,
`kit-lab.html` (on GitHub Pages beside the game), edits that table with the
game's own drawing code: pick an option or start a new one, pull its points on
the uniform sheet (front, side and back, the way the designer shows it: facemasks
in profile and from the front, sleeve trim flat and on the cuff, leg stripes
from the side), add shapes, trace over a picture, and see it on any club's set.
Export gives the whole table as JSON; hand it to Claude, or splice it in
yourself:

```
npm run kit-art -- kit-art.json   # checks the export, then rewrites the table
npm run build && npm test
```

A shipped option keeps its key (saves hold it): change its name and art
freely, but it cannot be deleted. The lab's source is `tools/kit-lab.html`;
`npm run build` fills in the game's uniform code and clubs.

## Development

The whole game is one file, `season-desk.html`. `index.html` is generated
from it for GitHub Pages, and `kit-lab.html` from it and `tools/kit-lab.html`.

```
npm test        # headless test suite (Node 20+)
npm run build   # regenerate index.html and kit-lab.html after editing
npm run check   # confirm both are up to date (CI runs this)
npm run calibrate  # engine stats vs NFL averages and the old win curve
npm run pbp        # print one simulated game, play by play
```

Every change to the save shape bumps `SCHEMA_VERSION` and adds a migration.
`test/fixtures/` holds real saves from each earlier format, made by the
`test/make-v*-fixture.js` scripts, so every old save is tested as it
upgrades.

## Credits

Uniform art is adapted from Wikipedia's American football uniform template:
the helmet, arms, body and trousers by Rolando (CC BY-SA 3.0), the socks by
Louis Alberto Guel (public domain), from Wikimedia Commons. The uniform is
redrawn as curves on the template's outlines, measured from the PNGs kept in
`scripts/kit-template/`; the drawing and those files are shared under
CC BY-SA 3.0.
