# Create your game

This manual explains how to turn a one-page **roll & write** game (dice or cards, a pencil, a sheet) into a game for
**One Page Tabletop**. Every rule has an example to copy, and every page can also be read on its own.

The simplest way to create a game is to have an AI do it: the page **An AI that creates the game on its own** is all you
need. The rest of the manual is the technical part, for those who want to write the rules themselves, get help from an AI in
a chat (page **Writing the rules with an AI**) or understand how a game is made.

## What you need


- **The game sheet**, already made: an image (PNG, JPG or WebP) or a PDF. It can be drawn on a computer, scanned or
  photographed. Of a PDF the program uses the first page: if the
  sheet is on another one, save that page as an image.
- **The game's rules**: you write them in a text file, the `game.json`, following this manual.
- **If you like**: the rulebook to read during the game, a help page for the players, music, an icon and the guided
  game **Learn to play**.

You write the rules by combining the ones the app knows: dice, cards, boxes, numbers to write, shapes, paths, pieces and
many more. If your game has a rule that is not in the manual, use the one that is closest to it.

## Creating the game yourself


To create the game yourself you use the **creator program**, One Page Tabletop Creator, which is separate from the app you play
with. You open it from the website, on the page **Create it yourself, step by step**: **Open in the browser**, with
nothing to install, or **Download for Windows**.

The first screen has **Create it yourself**, with the **New game** button, and the list **Your games**. When you open a game, five tabs appear at the
top: **Boxes**, **Rules**, **Check**, **Try** and **Share**. Each step below, from 2 to 6, is done in the tab with the
same name.

1. **New game** (on the first screen): choose the image or PDF of the sheet and give the game a name.
2. **Boxes**: mark the sheet's boxes and divide them into groups.
   - **Find** looks for the boxes and divides them into groups. Check the result.
   - **Select** lets you select boxes: tap them, or drag to circle them. The buttons **Delete**, **Group…** and **Repeat**
     work on the selected boxes.
   - **Delete** removes the selected boxes, for example the ones found by mistake.
   - **Wand** adds a missing box: tap inside the box, and the program finds its border.
   - **Rectangle** is for a box without a border: drag on the sheet to draw it.
   - **Group…** names the selected boxes, for example a row, a column or a track. In the rules the name is written in
     lowercase, with underscores instead of spaces: the group **Red column** becomes **red_column**.
     Choose names without accents.
   - **Repeat** copies the boxes you selected in a row: tap where the first copy goes, then where the last one goes.
3. **Rules**: write the rules, that is the `rules` section of the `game.json`. There are two ways.
   - **With an AI**: follow the steps on the page **Writing the rules with an AI**.
   - **On your own**: in the **Rules** tab tap **Open the game.json**, which opens in your text editor, and follow this
     manual. Save the file and go back to the program: the new rules are already there. If you use the program in the browser, write the rules in a text editor and then paste
     them with **Paste the rules…**.
4. **Check**: read the errors to fix and the rules rewritten as sentences. If the sentences say something different from
   the rulebook, correct the rules.
5. **Try**: play a real game, solo or taking turns. **Let the computer play** checks that the game reaches its end.
6. **Share**: check the name and the version, add a rulebook, a player aid, music and an icon if you like, then tap
   **Create the .optgame file**. Send the file to whoever you like, or publish it on a Discord server, on itch.io or on
   your own site. Whoever receives it adds it to the app with **Import**; afterwards the downloaded file can be deleted.

Before sending the file, see that the **Check** tab shows no errors: the app does not import a game with errors in its
rules.

## Words used in this manual

- **box** (`zone` in the file): a spot on the sheet that you tap to mark it. It has a unique `id` (e.g.
  `grid_c1_r1`).
- **group** (`group`): the boxes sharing the same name (e.g. a column `grid_c1`). The rules almost always talk about
  groups.
- **mark**: what appears on a marked box (cross, circle, fill, line, or a written number or symbol).
- **round**: the dice are rolled (or cards turned), everyone makes their moves and confirms with **Confirm**.
- **the roller**: the player who rolls the dice (or turns the cards) of the round. It changes every round, in turn.
- **move**: marking a box by hand. A round gives a number of moves.
- **effect**: something that happens by itself when an event occurs (e.g. a full column marks a star).
- **power**: a mark to spend later for a special move.
- **default**: what counts when you don't write an entry. For example **2 by default** means: without that entry, it is 2.

## What to read


It depends on who writes the rules:

- **An AI that opens files and runs programs does everything**: the page **An AI that creates the game on its own** is enough.
- **An AI in a chat writes them**: read this page and **Writing the rules with an AI**. The AI gets the rest of the manual; you only
  need it if you want to understand what the AI wrote.
- **You write them**: read this page and the next five: **The game file and the sheet**, **The round**, **When a box can
  be marked**, **Effects, actions and powers** and **Points**. They are enough for a game with dice or cards and boxes to
  mark.

Other parts are only for certain games: the page **Pieces** for those with pieces on a board, the course of the game
(`flow`, on the page **The round**) for those whose turns have several phases. The page **Learn to play** explains how to
prepare the guided game: it is not required, but it helps first-time players a lot.

## Reading JSON

The `game.json` is written in JSON, a simple way of writing data. Four things are enough:

- `{ }` holds **entries**: each is a name in quotes, a colon and the value, e.g. `"dice": 2`. Entries are
  separated by commas.
- `[ ]` holds a **list** of values, separated by commas, e.g. `["grid_c1", "grid_c2"]`.
- Texts go in double quotes (`"penalty"`); numbers and `true`/`false` (yes/no) without.
- There is no comma after the last entry or the last value.

```json
{
  "round": {"dice": 2, "moves": 1, "end_when_complete": ["penalty"]},
  "players": {"min": 1, "max": 4}
}
```

Here there are two entries, `round` and `players`, whose value is other entries; inside `round`,
`end_when_complete` has a list as its value. If the file has a writing mistake, **Check** says where.

## The first example

The manual's examples use an invented test sheet: a grid of six columns (groups `grid_c1` to `grid_c6`, three boxes
each), a round track (`round`) and a row of penalties (`penalty`). These rules are enough to play it: each round two dice are rolled, with
one die you mark the first free box of the column with that number, whoever marks nothing takes a penalty, and the
game ends after 16 rounds or with five penalties.

This is the `rules` section of the `game.json`: the page **The game file and the sheet** shows the whole file.

```json
{
  "round": {"dice": 2, "sides": 6, "moves": 1, "max_rounds": 16, "end_when_complete": ["penalty"]},
  "playable": {
    "groups": {
      "round": [{"type": "never"}],
      "penalty": [{"type": "never"}],
      "grid_c1": [{"type": "in_order"}, {"type": "dice", "value": 1}],
      "grid_c2": [{"type": "in_order"}, {"type": "dice", "value": 2}],
      "grid_c3": [{"type": "in_order"}, {"type": "dice", "value": 3}],
      "grid_c4": [{"type": "in_order"}, {"type": "dice", "value": 4}],
      "grid_c5": [{"type": "in_order"}, {"type": "dice", "value": 5}],
      "grid_c6": [{"type": "in_order"}, {"type": "dice", "value": 6}]
    }
  },
  "effects": [
    {"when": "round_ended", "do": [{"action": "mark_next", "group": "round"}]},
    {"when": "passed", "do": [{"action": "mark_next", "group": "penalty"}]}
  ],
  "scoring": [
    {"label": "B", "type": "per_complete_group", "groups": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"], "points": 3},
    {"label": "E", "type": "per_marked", "group": "penalty", "points": -3}
  ]
}
```

It reads like this:

- `round`: two six-sided dice, one move per round, at most 16 rounds; the game also ends when someone completes the
  `penalty` group.
- `playable`: when a box can be marked. The track and the penalties are never marked by hand (`never`): the effects
  mark them. In the columns you mark the first free box (`in_order`) and you need a die showing the column's number
  (`dice`).
- `effects`: at the end of the round the next box of the track is marked; whoever confirms without moves (`passed`)
  marks the next penalty.
- `scoring`: 3 points for each full column, −3 for each penalty. `label` is the name of the entry in the score.

The next pages explain every part: **The game file and the sheet**, **The round**, **When a box can be marked**,
**Effects, actions and powers**, **Points**, **Pieces** and **Learn to play**.


# The game file and the sheet

A game is a folder holding the sheet image and the `game.json`. When shared it becomes an `.optgame` file (the same
folder in an archive): it contains only images, texts, music and data, never programs.

You don't have to write all of it by hand: the creator program prepares the folder and the `game.json` for you. The
boxes you mark in the **Boxes** tab go into the `sheet` entry; the name and the files you choose in the **Share** tab go
into the other entries. All that is left for you (or an AI) to write is the `rules` entry, that is the rules. Read this
page if you want to understand how the file is made or change it by hand.

## The folder

```text
game.json
sheet.png
sheet_2.png
icon.png
rulebook/page_001.png
aid/page_001.png
music/01_theme.ogg
```

- `game.json`: the whole game, written in JSON.
- `sheet.png`: the sheet image (at most 4096 pixels per side). With more sheets, the others are `sheet_2.png`,
  `sheet_3.png`… (at most 10 sheets).
- `icon.png` (optional): the game's icon in the library, square.
- `rulebook/` (optional): the rulebook pages to leaf through during the game.
- `aid/` (optional): the player aid pages, always at hand next to the sheet.
- `music/` (optional): the game's music tracks (`ogg`, `mp3` or `wav`). Without it, the app's menu music keeps playing during the game.

## The game.json

```json
{
  "format_version": 1,
  "id": "test_sheet",
  "name": "Test sheet",
  "version": "0.1.0",
  "sheet": {"image": "sheet.png", "groups": {}, "zones": []},
  "rules": {},
  "rulebook": {"pages": ["rulebook/page_001.png"]},
  "aid": {"pages": ["aid/page_001.png"]},
  "music": {"tracks": ["music/01_theme.ogg"]},
  "tutorial": {"steps": []}
}
```

- `format_version`: the format version, today always `1`.
- `id`: the game's identity. The program chooses it when you create the game and it **never changes**, not even when the game is renamed: the best
  scores and the saved game belong to it, and an `.optgame` with the same `id` replaces the game already there. Only
  lowercase letters, digits and underscores, with a random part so that it is unique (e.g. `my_game_4821`).
- `name`: the game's name in the library.
- `version`: the game's version (e.g. `"1.0.0"`), to raise when you change it. Online, the host sends the game to
  whoever does not have it or has it with different rules.
- `sheet`: the sheet and its boxes (below). With more sheets, the others go in `more_sheets`.
- `rules`: the rules (pages **The round**, **When a box can be marked**, **Effects, actions and powers**,
  **Points**, **Pieces**).
- `rulebook`, `aid`, `music`: the pages and the tracks, with their path inside the folder.
- `tutorial`: the guided game (page **Learn to play**).
- `about`: an entry from earlier versions, which the app ignores: if it is there, it can be removed.
- `themes` (optional): what the game is about, at most three words from this list, e.g. `["sea", "adventure"]`. The
  **Theme** filter of the library uses it. The words: `abstract` (abstract), `adventure` (adventure),
  `animals` (animals), `art` (art), `bluffing` (bluffing), `holidays` (holidays), `cinema` (cinema), `city` (city),
  `cooking` (cooking), `espionage` (espionage), `fan_game` (fan game), `fantasy` (fantasy), `halloween` (halloween),
  `history` (history), `horror` (horror), `medicine` (medicine), `mythology` (mythology), `nature` (nature),
  `party` (party), `politics` (politics), `puzzle` (puzzle), `sci_fi` (science fiction), `sea` (sea), `sport` (sport),
  `survival` (survival), `trade` (trade), `trains` (trains), `war` (war), `western` (western).
- `updates` (optional): the address of the list of your published games, for new versions (below, **New versions of
  the game**).

The kind of game (**Dice**, **Cards**, **Tiles**…), which players use to filter the library, is not written: the app
works it out from the rules.

The entries `name`, `version`, `rulebook`, `aid`, `music`, `tutorial`, `themes` and `updates` do not change how the game is
played: after changing them, whoever has the game can still play online with whoever has the new version.

## New versions of the game

If you publish the game on a site of yours, the app can tell whoever has it that a new version is out. It is optional:
without the `updates` entry the app checks nothing.

In the `game.json` write the address of a list of your games, starting with `https://`:

```json
{"updates": "https://example.com/my_games/list.json"}
```

The list is a JSON file on your site, with one entry per game: the game's `id`, the published `version` and the
`.optgame` `file` to download (the full address, or the path starting from the list's folder). Other entries are
ignored, and a list can also have a single game.

```json
[
  {"id": "my_game_4821", "version": "1.2.0", "file": "files/my_game_4821.optgame"},
  {"id": "other_game_1937", "version": "0.3.1", "file": "https://example.com/other_game_1937.optgame"}
]
```

When a player opens the game's page, the app reads the list. If the version there is newer than theirs (the numbers are
compared one by one: `1.0.10` comes after `1.0.9`), **There is a new version of the game** appears with **Update**, which
downloads the file, checks it like an import and puts it in place of the old one. Best scores stay; the saved game stays
too, unless the rules change: in that case the app asks first. To publish a new version raise `version` in the
`game.json`, create the `.optgame` and put it on the site together with the updated list. For the version of the app
that runs in the browser, your site must allow reading from other sites (the header `Access-Control-Allow-Origin: *`
for the list and the files).

## Boxes

Positions are **proportions of the image**, from 0 to 1: `[0, 0]` is the top left corner, `[1, 1]` the bottom right
one. This way the boxes stay in place whatever the size of the image.

```json
{
  "image": "sheet.png",
  "groups": {
    "grid_c1": {"mark": "cross", "label": "Column 1"},
    "star": {"mark": "circle"}
  },
  "zones": [
    {"id": "grid_c1_r1", "group": "grid_c1", "tags": [], "shape": "rect", "rect": [0.0455, 0.1176, 0.0455, 0.0588]},
    {"id": "star_c1", "group": "star", "tags": ["star"], "shape": "ellipse", "rect": [0.05, 0.31, 0.04, 0.04]},
    {"id": "fence_1", "group": "fence", "tags": [], "shape": "polygon", "points": [[0.1, 0.5], [0.12, 0.48], [0.14, 0.5], [0.12, 0.52]], "mark": "line"}
  ]
}
```

Each box:

- `id`: unique in the sheet. The rules use it for single boxes.
- `group`: its group. Boxes with the same `group` form the group.
- `shape`: the shape of the area you tap: `rect` (rectangle), `ellipse` (circle or oval inside the rectangle) or
  `polygon`.
- `rect`: `[x, y, width, height]`, for `rect` and `ellipse`. For `polygon` use `points` instead: at least three
  points `[x, y]`.
- `mark` (optional): this box's mark, if different from its group's.
- `mark_rect` (optional): `[x, y, width, height]` where the mark is drawn, if different from the area you tap (e.g.
  you tap a large drawing, but the cross goes in the small square next to it); with `fill` the round inside it is
  filled instead of the whole box.
- `tags` (optional): free labels to count boxes of different groups (the `count_reached` event with `tag`).
- `label` (optional): the name players see for this one box, when the group's isn't enough (e.g. a character's name
  on their card): the history and the texts with `{zone:…}` use it (page **The round**).
- `data` (optional): fixed properties of the box, names with a whole number, e.g. `{"cost": 3, "points": 2}`: how much
  it costs, what it's worth, what kind it is (a number per kind). They never change; values read them (page **When a
  box can be marked**, section **Values and counters**). The places and cards of cards on the table can have them too.

The marks (`mark`): `cross` (the default), `circle`, `fill` (filled box), `check` (a tick), `line` (a stroke, for
fences between two dots).

In `groups` each group can have:

- `mark`: the mark of its boxes;
- `label`: the name players see, used in sentences (the one that says what to do, **What happened**) instead of the `id`, which players
  don't know: give one to every group (**Check** warns when it is missing). The history also says which box: in a row
  (**Row, box 3**) or, if the group is a large grid, the row and column (**Map, row 2, column 5**);
- `printed`: `true` if its boxes are already filled on the printed sheet (a drawn shape, boxes already blacked out):
  they count as marked from the start, but nothing is drawn on them (their mark, `printed`, can't be seen);
- `hidden`: `true` if the other players must not see which boxes are marked (page **The round**, **Secrets**).

**The order of a group's boxes** matters (the first free one, the next one, left to right): in a straight row the
boxes follow their order on the sheet, in the direction given by the first boxes of the file (usually left to right or
top to bottom); in a path that turns, the order of the file counts.

**Neighbouring boxes**: for the rules about adjacent boxes (shapes, paths, areas) the app works them out from the
drawing: two boxes are neighbours if they touch side by side or one above the other, not diagonally.

```json
{"id": "shop_3", "group": "shop", "shape": "rect", "rect": [0.6, 0.1, 0.05, 0.05], "data": {"cost": 4, "points": 2}}
```

In the example the box `shop_3` costs 4 and is worth 2: a value `{"data": "cost", "zone": "shop_3"}` makes 4.

## Links

For pieces and for games with a map, boxes are linked in pairs, in `links` inside `sheet`:

```json
{"links": [["field_1", "field_2"], ["field_2", "field_3"]]}
```

The **walls** of the map, which block the view (action `measure`, page **Effects, actions and powers**, **Measures on the
map**), go in `walls` inside `sheet`: each wall is a straight segment between two points, in the same units as the boxes
(from 0 to 1). A wall doesn't remove links: between two boxes split by a wall that can't be crossed, leave the link out.

```json
{"walls": [[[0.4, 0.1], [0.4, 0.5]], [[0.4, 0.5], [0.7, 0.5]]]}
```

The **arrows** printed on the sheet, which pieces follow by themselves (`move_tokens`, page **Pieces**), go in `arrows`
inside `sheet`: for each box, a value (usually a die face) and the box it points to.

```json
{"arrows": {"field_1": {"1": "field_2", "4": "field_5"}}}
```

## More sheets

A game can have more sheets (e.g. side A and side B): players choose one at the start for the whole table. The first
is `sheet`, the others go in `more_sheets`, each with a `name` and its own image. The rules are the same for all the
sheets and talk about groups: every sheet must have the groups the rules name. Best scores are kept per sheet.

```json
{
  "sheet": {"name": "A", "image": "sheet.png", "groups": {}, "zones": []},
  "more_sheets": [{"name": "B", "image": "sheet_2.png", "groups": {}, "zones": []}]
}
```

## How many players

In `rules`, `players` says how many can play (by default from 1 to 10):

```json
{"players": {"min": 2, "max": 4}}
```

## Game options

In `rules`, `options` lists the choices that hold for the whole game, like the difficulty or a variant: players choose
them in the setup, next to the sheet (online the host chooses), and **Play again** remembers them. Each option has:

- `id`: the name the rules read it with, with the value `{"option": "<id>"}` (page **When a box can be marked**, section
  **Values and counters**), wherever a number is needed.
- `label`: the name for players (by default the `id`).
- `choices`: from 2 to 12 choices, each with `label` (the name on the button) and `value` (the number the rules read; by
  default its place in the list, from 1). At most 8 options.
- `default` (optional): the `value` of the starting choice (by default the first).
- `records` (optional): with `true` the best scores are split by this option, so easy games don't mix with hard ones.

```json
{"options": [{"id": "level", "label": "Difficoltà", "choices": [{"label": "Facile", "value": 3}, {"label": "Normale", "value": 5}], "default": 5, "records": true}]}
```

In the example players choose **Facile** or **Normale**; the rules read 3 or 5 with `{"option": "level"}` (for example in
a `set` of the `flow` setup, or in a `case`), and the best scores have a ranking for each. Options work outside the `flow`
too. The automatic player of **Try** picks them at random; **Learn to play** uses its own (`options` of the tutorial,
page **Learn to play**).

## Resources in sight

In `rules`, `resources` lists what the player has and must be able to check at any time: coins, lives, keys, cards left in the
deck. The game panel shows them all when **Info** is tapped. Those
needed at every move also stay always in sight, at the top of the panel. Each resource has:

- `label`: the name, with the same word printed on the sheet or on the cards.
- `value`: how much of it they have, a value (page **When a box can be marked**, section **Values and counters**), for example
  `{"counter": "coins"}` or `{"stack": "deck", "read": "count"}`. When it is tapped in the panel, the sheet shows where it is: this
  works if the counter has `show`, or if it is a place for cards.
- `max` (optional): how many they can have, a number or a value. It reads **3/10**.
- `always` (optional): with `true` it always stays in sight in the panel. At most 3 in the whole game, with short names and the most important
  first: if there are more, only the first 3 are seen. With fewer than 3, the points take the free place.

```json
{"counters": {"coins": {"label": "Coins", "max": 10}, "lives": {"label": "Lives", "start": 3}}, "resources": [{"label": "Coins", "value": {"counter": "coins"}, "max": 10, "always": true}, {"label": "Lives", "value": {"counter": "lives"}}]}
```

Rule: if players need to know how much of something they have to decide a move, that thing goes in the resources. Each one also
has its place on the sheet, written with the `show` of its counter: the sheet is where players look first. Only what is spent or may run
out almost every turn gets `always`; the rest is read on the sheet and in **Info**. Everyone can look at the others' resources: a `hidden` counter can't be listed, nor can what
face-down cards must keep secret. A bubble of **Learn to play** points at them with `"at": "resources"`.

## Goals in view

In `rules`, `goals` lists what players can aim for: how to win, the rewards, the optional achievements. They sit
in a drawer next to the sheet, like the player aid: its tab always says how far along the followed one is; opened, it
lists all of them and players choose which one to follow. They can also minimize it: then the followed goal stays in one line above the sheet, which can be moved anywhere. They appear again at the end of the game, so a player who loses understands what was missing. Each goal has:

- `label`: the name.
- `steps`: from 1 to 6 things you need, all together. Each has `label` (the name), `value` (how much you have now, a value) and
  `at_least` (you need at least that many at the end) or `at_most` (at most that many).
- `reach` in a step (optional): the best that value can still get to by the end. If it isn't enough, the goal is
  dimmed. Without `reach` it stays lit until the end.
- `halves` in a step (optional): with `true` the value counts halves, and 25 reads 12.5.
- `main` (optional): with `true` it always stays at the top and is the one in sight at the start. It is for the goal that wins the game.
- `note` (optional): a short sentence, for example the reward.
- `if` (optional): conditions without a space. The goal shows only when they hold, for example at a certain difficulty.
- `earned` (optional): conditions that say it was already earned in an earlier game.

```json
{"counters": {"coins": {"label": "Coins"}, "broken": {"label": "Broken vases"}, "days": {"label": "Days left", "start": 7}}, "goals": [{"label": "Full market", "main": true, "note": "This wins the game.", "steps": [{"label": "Coins", "value": {"counter": "coins"}, "at_least": 20, "reach": {"counter": "days", "times": 5, "plus": {"counter": "coins"}}}]}, {"label": "Light hands", "steps": [{"label": "Broken vases", "value": {"counter": "broken"}, "at_most": 1, "reach": {"counter": "broken"}}]}]}
```

In the example you earn at most 5 coins a day, so `reach` adds the coins and 5 for each day left. Broken vases can't be repaired, so the
best you can get to is the current number.

Rule: `reach` must never be too pessimistic. If the exact count is hard, use a number more generous than the truth: it is worse to say a
goal is lost when it isn't. Goals don't change the rules: rewards and the end of the game are written where they usually are. As with
resources, a `hidden` counter can't be listed. A bubble of **Learn to play** points at the tab with `"at": "goals"`.


# The round: dice, cards and the end of the game

> This page explains the `round` entry and the course of the game (`flow`). A game's rules go in the `rules` section of the
> `game.json`, the file the creator program prepares for you (page **The game file and the sheet**).
>
> **Is an AI writing the rules?** This page is already in the text you copy with **Copy for the AI**, except
> the part on the course of the game. If the AI asks for that too, copy it with **Copy a part of the manual…** (**Rules** tab of
> the creator program).
> All the steps are on the page **Writing the rules with an AI**.

The `round` entry of the rules says how each round goes: how many dice, how many moves, who marks, when the game ends.
Every entry is optional: missing ones take their default value. Where no default is written, the entry is off (`false`, `0`
or an empty list).

The entries explained from here to **Paths** all go inside `round`, even when the example shows only them. The course of the
game (`flow`), at the bottom of the page, is another way of describing the game: it goes in `rules` instead of `round`, when
turns have several phases.

```json
{
  "round": {
    "dice": 2,
    "sides": 6,
    "moves": 1,
    "max_rounds": 16,
    "end_when_complete": ["penalty"]
  }
}
```

## Dice and moves

- `dice`: how many dice are rolled (default 2). `0` = no dice and no cards: the round starts right away (e.g. games
  with pieces).
- `sides`: the dice's faces: 4, 6, 8, 10, 12 or 20 (default 6).
- `moves`: each player's moves in a round (default 1).
- `roller_moves`: extra moves for whoever rolls.
- `dice_once`: `true` = each die is good for one move only (once a die is used, the other moves use the others).
- `must_move`: `true` = you can confirm only after making all your moves, if there is a possible box.
- `face_labels`: what is printed on each face, one label per face (symbols too), e.g.
  `["1", "2", "3", "4", "5", "Star"]`.
- `face_legend`: `true` = the `face_labels` are only a legend (on the sheet): the dice show the numbers.

## Who marks

- `turns`: `"all"` (default: everyone marks with the same dice) or `"roller"` (only whoever rolls marks: players take
  turns; then `max_rounds` are each player's rounds).
- `rerolls`: how many times per round whoever rolls can reroll the dice they don't keep.
- `leftover`: `true` = whoever rolls marks first, then the others use only the dice the roller did not use.
- `lower_to_others`: `true` = after using a die, whoever rolls sets aside the lower ones: they no longer use or reroll
  them (with `leftover` they stay for the others).
- `draft`: `true` = the dice are a shared pool: starting from whoever rolls, in turn, each player takes theirs and the
  dice taken are no longer good for the others.
- `choose_dice`: `true` = whoever rolls chooses which dice to roll (the others stay still, without a value).
- `roller_colored`: `true` = the roller's basic moves don't use the `roller_only` dice (below), the extra ones
  (`roller_moves`) must use at least one.
- `on_double`: what changes with a double: `less` = that many fewer moves; with actions (page **Effects, actions and powers**) `free` =
  actions that ignore the dice on a double, `skip` = actions that are not done on a double.

```json
{"on_double": {"less": 0, "free": ["collect"], "skip": []}}
```

## Dice that differ

With `dice_set` each die has its own look and rules; the number of dice is the number of entries.

```json
{
  "dice_set": [
    {"label": "White", "color": "#f2ede3", "faces": [], "wild": [], "roller_only": false},
    {"label": "Red", "color": "#c0392b", "faces": ["1", "2", "3", "4", "5", "X"], "wild": [6], "roller_only": true}
  ]
}
```

- `label`: the die's name in sentences; `color`: its colour (`""` = the one chosen by the player).
- `faces`: the faces' labels, one per face (`[]` = the round's ones).
- `wild`: the numbers of the wild faces, which are worth any value (`[6]` = the 6 is wild).
- `roller_only`: `true` = only whoever rolls uses it.
- `pieces`: the path pieces of its faces (below, **Paths**).

## Setup

- `setup`: how many setup rounds there are at the start (before the real game: no round effects and no round points;
  `max_rounds` does not count them).
- `setup_skips`: during the whole setup you may pass that many times.
- `setup_dice`: during the setup only the first dice are rolled (`0` = all).

## End of the game

The game ends at the end of the round in which one of these things happens:

- `max_rounds`: the last round has been played (`0` = no limit);
- `end_when_complete`: a player has completed one of these groups;
- `end_when_count`: a player has `count` of these groups complete or closed;
- the deck has run out with `when_empty` `"end"`;
- with `end_on_roll`, from round `from`, as soon as the dice are rolled, if their sum is at least that round's value
  (`values`: the first for round `from`, then one per round; after the last one it no longer applies).

```json
{
  "end_when_count": {"groups": ["row_1", "row_2", "row_3", "row_4"], "count": 2},
  "end_on_roll": {"from": 5, "values": [11, 10, 9]}
}
```

In the example the game ends when a player has two of the four rows complete, or if the dice make at least 11 in
round 5, at least 10 in round 6 or at least 9 in round 7.

## Cards instead of dice

With `deck`, cards are turned instead of rolling dice: each turned card counts as a die (with its number and its
symbol). There are no different dice, rerolls or dice to choose.

```json
{
  "deck": {
    "cards": [
      {"value": 1, "symbol": "Forest", "count": 3},
      {"value": 0, "symbol": "Farm/Lake", "count": 2, "shapes": [[[0, 0], [1, 0], [0, 1]]]}
    ],
    "draw": 2,
    "when_empty": "reshuffle",
    "turn": true,
    "mirror": true,
    "colors": {"Forest": "#4c9a4f", "Farm": "#e2b93b", "Lake": "#3f7fc4"}
  }
}
```

- `cards`: the cards: `value` (the number, `0` = none), `symbol` (the label, `""` = none; with **/** the alternatives
  the player chooses from), `count` (how many copies); optional `shapes` (shapes to draw) and `piece` (a path piece).
- `draw`: how many cards are turned per round.
- `when_empty`: `"reshuffle"` (the whole deck is shuffled again) or `"end"` (the game ends when there are not enough
  cards).
- `turn` and `mirror`: the cards' shapes can be rotated and flipped (`mirror` `false` = rotated only).
- `colors`: the colour of each symbol drawn on the sheet (`""` = in pencil, without colour).

## Shapes

A shape is a list of cells `[column, row]` (a polyomino: squares joined by their sides). Shapes are drawn on the grid
of the groups with the `shape` condition (page **When a box can be marked**). They come from the cards (`shapes`) or
from the dice faces:

```json
{"shapes": {"faces": [[[[0, 0]]], [[[0, 0], [1, 0]]], [], [], [], []], "turn": true, "mirror": false}}
```

`faces` has one entry per face: the list of that face's shapes (`[]` = none).

## Paths

A path piece has lines from the centre of the box towards the sides `n`, `e`, `s`, `w` (north, east, south, west),
each of a type; or passages from one side to another (`ns`, `ew`, `ne`, `es`, `sw`, `nw`), which do not pass through the
centre.

```json
{
  "paths": {
    "lines": ["Trail", "Canal"],
    "faces": [{"n": "Trail", "s": "Trail"}, {"e": "Canal", "w": "Canal"}, {"n": "Trail", "e": "Trail"}, {"ns": "Canal", "ew": "Trail"}, {"n": "Trail", "e": "Trail", "s": "Trail"}, {"n": "Canal", "s": "Trail"}],
    "turn": true
  }
}
```

- `lines`: the line types, in order (they set how the lines look).
- `faces`: the piece of each face of the dice (`[]` if there are none). A `dice_set` die (`pieces`) or a card
  (`piece`) can also have their own pieces.
- `turn`: `true` = pieces can be flipped, besides being rotated.

## The course of the game (`flow`)


With `flow` the game doesn't use the normal round: each turn does, one after the other, the actions written here.
`playable`, `effects`, `counters` and `scoring` work as always. Actions run by themselves, except dice rolls (below,
**Dice**), choices (**Choices**) and taps (**Boxes to tap**), which wait for the player; the turn ends with **Confirm**
when the actions are over. Before confirming, **↶ Undo** takes back the last move. Only picking something
(a card, a die or an entry tapped, with nothing changing on the table) is not a move: the player changes the pick by tapping another card,
die or box, and drops it by tapping the same one again. The engine works this out by itself; a counter that only remembers what is picked
(to draw a border) must be marked with `choice` (page **Effects, actions and powers**, **Counters**). Anything that shows
something decided by chance (a roll, a table, a drawn card) can't be undone, and neither can what came before it.
Shuffling a face-down deck shows nothing, so it can be undone. The
examples use counters, numbers each player has (like the coins, `coins`): they are explained on the page **Effects,
actions and powers**, section **Counters**.

```json
{
  "flow": {
    "players": "turns",
    "rounds": 8,
    "setup": [{"action": "set", "counter": "coins", "amount": 2}],
    "turn": [
      {"action": "repeat", "times": 2, "do": [{"action": "mark_next", "group": "sequence"}]},
      {"action": "add", "counter": "coins", "amount": {"marked": "sequence", "divide": 2}},
      {"action": "if", "if": [{"type": "counter", "counter": "coins", "min": 5}], "then": [{"action": "run", "part": "shop"}], "else": [{"action": "mark_next", "group": "round"}]}
    ],
    "parts": {"shop": [{"action": "add", "counter": "coins", "amount": -5}, {"action": "mark_next", "group": "star", "log": "Compra una stella"}]},
    "end": [{"if": [{"type": "group_complete", "group": "star"}], "result": "won", "text": "Tutte le stelle", "now": true}]
  }
}
```

- `players`: `"turns"` (default: taking turns; alone, just one) or `"together"` (everyone together, each on their own
  sheet); with `"table"` the round belongs to the whole table (below, **Asking the others**).
- `rounds`: after that many rounds the game ends (optional: without it, it ends only with an ending). Taking turns, a
  round is one turn of each player: the `round` value counts rounds this way, and so do the panel and the history.
- `setup`: each player's actions at the start of the game, once.
- `turn`: the actions of a turn, in order.
- `parts` (optional): named lists of actions, to use in several places with `run`.
- `end`: the endings. Each has `if` (the conditions), `result` (`"won"` whoever gets there wins, `"lost"` whoever gets
  there loses, `"over"` the game ends and the ranking counts, `"draw"` the game ends in a draw and nobody wins, for
  example a solo game with a half victory) and `text` (the reason, at the end of the game). They are
  checked at the end of the turn; with `now`: `true` after every action (the turn stops at once). With `who`: `"all"`
  the ending counts for everybody (`"won"` everybody wins together, `"lost"` everybody loses); with `score`: `false`
  whoever loses scores 0 points (with `"won"`, all the others). Whoever wins is first in the ranking. With `winners` a
  team wins (below, **All together: waiting, names and teams**). Playing alone the ending tells the points without a
  winner: an outcome the rulebook counts as a defeat (a low title, for example) goes with `"lost"`, and the ending says
  **you lost** with the points, unless `score` takes them away. With `ratings` (in `end` or in the `end` action) the
  ending gives a rating: a list, from the best, of entries with `min` (a number or a value), `text` (the sentence at the
  end of the game) and `result` (as above, by default the ending's); the first entry whose `min` is not above `value` (by
  default the points of whoever gets there) counts, and an entry without `min` always counts.

```json
{"if": [{"type": "rounds", "min": 10}], "result": "over", "ratings": [{"min": 60, "text": "Capolavoro", "result": "won"}, {"min": 30, "text": "Discreto", "result": "won"}, {"text": "Da rifare", "result": "lost"}]}
```

In the example, an ending after the tenth round: with at least 60 points the ending says **Capolavoro** and you win, with
at least 30 **Discreto**, with fewer **Da rifare** and you lose.

The actions: the effect ones (page **Effects, actions and powers**), except `extra_move` and `bonus` which only work in the
normal round, and these:

- `if`: if the conditions `if` hold, does the actions `then`, otherwise those of `else` (optional).
- `repeat`: does the actions `do` `times` times (a number or a value), or while the conditions `while` hold, or,
  without either, until a `stop` ends it. Every round must change something: a round of a `repeat` with `while` (or
  without limits) that does not wait for a player and leaves the game as it was would repeat itself forever, so the
  engine stops it at the end of that round and goes on with the actions after the `repeat`. **Check** warns when `do` has no
  actions to repeat, and the computer's game (the `check` and `play` commands) says which `repeat` stopped.
- `stop`: leaves the `repeat` (or the round of `each`) it is in; outside a `repeat` it ends the turn.
- `run`: does the actions of the part `part`; with `card` those of a card (**Cards that turn over**). With `at` (a place:
  a box, `"touched"`, `"here"` or `{"token": …}`) inside the part the place `"here"` is that one: the same part works for
  several boxes, characters or cards without copying it (in the conditions of a box `"here"` stays the box being
  checked).
- `end`: the game ends, with `result` and `text` as in the endings.
- `case`: picks one of several cases. It works out the value `value` and does the actions of the case with that number in
  `cases` (the keys are whole numbers in quotes, also below zero, e.g. `"-1"`); if no case matches, those of `else`
  (optional). It takes the place of many `if` one inside the other.
- `each`: does the actions `do` once for each box of the choice `zones` (a choice of boxes as in `set` and `add`, page
  **Effects, actions and powers**, **Spots and selections of boxes**, decided at the start, at most 1000 boxes), in order; inside the round `"here"` is the box of
  that round, also in `{zone:here}`. The actions can wait for the player (a `choose`, a `touch`), and `stop` leaves the
  round. With `players` instead of `zones` it does the actions on other players'
  sheets (below, **Another player**).

Every action can have `log`: the history line (**What happened**) when it happens; with `"log": ""` the action writes
nothing (useful for bookkeeping rolls and choices). The `log` of an `if` tells its `then`: it is written only when the conditions hold. A button of `choose` or `anytime` can have its own `log` too, in
place of the action's: `"log": ""` for a button that only explains, like **What does it do…**, and the same on the taps and choices it opens (also those the cards bring): if one is missing, **Check** says so. Without `log` the history
says by itself what was done and where, with the groups' names for the players (`label`, page **The game file and the sheet**):
**marks Row, box 3** for a tap, **uses the 4 on Row, box 3** for a die, **places Path in Table, row 2, column 3** for a
tile; tapping a face-up card place, the name of the top card. In the conditions of `if`, `while`
and `end` only those that don't look at a box work: `dice_double`, `group_complete`, `group_open`, `min_marked`,
`rounds` and the value ones.

```json
[
  {"action": "repeat", "while": [{"type": "counter", "counter": "coins", "max": 3}], "do": [{"action": "add", "counter": "coins", "amount": 1}]},
  {"action": "repeat", "do": [{"action": "mark_next", "group": "sequence"}, {"action": "if", "if": [{"type": "marked", "group": "sequence", "min": 4}], "then": [{"action": "stop"}]}]},
  {"action": "end", "result": "lost", "text": "Troppo tardi"}
]
```

In the example, one line per action: a coin is added while there are at most 3; the sequence is marked until it has 4
marked boxes; the game ends and whoever gets there loses.

```json
{"action": "repeat", "while": [{"type": "counter", "counter": "coins", "max": 3}], "do": [{"action": "if", "if": [{"type": "counter", "counter": "bag", "min": 1}], "then": [{"action": "add", "counter": "coins", "amount": 1}, {"action": "add", "counter": "bag", "amount": -1}], "else": [{"action": "stop"}]}]}
```

In the example, a coin is taken from the bag (`bag`) while there are at most 3; with the bag empty, the `stop` of
`else` leaves the `repeat`. Without `else`, with the bag empty a round would change nothing and the engine would stop
it.

```json
{"action": "case", "value": {"counter": "phase"}, "cases": {"1": [{"action": "add", "counter": "coins", "amount": 1}], "2": [{"action": "mark_next", "group": "star"}]}, "else": [{"action": "set", "counter": "phase", "amount": 1}]}
```

In the example, with the counter `phase` at 1 a coin is taken, at 2 a star is marked, with any other number `phase` goes
back to 1.

```json
{
  "parts": {"heat_up": [{"action": "add", "counter": "heat", "zone": "here", "amount": 1, "log": "{zone:here} si scalda"}]},
  "turn": [{"action": "run", "part": "heat_up", "at": "a1"}, {"action": "run", "part": "heat_up", "at": "touched"}]
}
```

In the example (inside `flow`, with `heat` a counter per box) the part `heat_up` warms the box `a1`, then the one just
tapped.

```json
[
  {"action": "each", "zones": {"groups": ["oven"], "if": [{"type": "counter", "counter": "heat", "min": 1}]}, "do": [{"action": "add", "counter": "heat", "zone": "here", "amount": -1}]},
  {"action": "each", "players": "all", "do": [{"action": "if", "if": [{"type": "counter", "counter": "coins", "min": 5}], "then": [{"action": "mark_next", "group": "star"}]}]}
]
```

In the example each warm box of the group `oven` cools down by 1; then each player with at least 5 coins marks a star on
their sheet.

### Dice

The game's dice go in `dice`, inside `flow`, in groups with a name: each group has `count` dice, `label` (the name players
see, by default the group's name), `color` (optional, the dice color; or `colors`, one color per die, e.g.
`["#f4efe3", "#f4efe3", "#2b2b2b"]` for two light dice and a dark one) and `sides` (optional, the faces: 4, 6, 8, 10,
12 or 20; 6 by default). Dice with different jobs (one gives the column, the other the row) or with different faces go
in different groups: groups thrown in the same move roll together, even a d4 with a d8 (e.g.
`"hero": {"count": 1, "sides": 8}` and `"beast": {"count": 1, "sides": 4, "color": "#3f7d3a"}`, thrown one after
the other with `auto` on the second).

Dice with symbols instead of numbers have `faces`: the six words printed on the faces, from face 1 to face 6, e.g.
`["Sun", "Sun", "Moon", "Moon", "Star", "Star"]` (two faces for each symbol). If the dice of one group differ from each
other, `faces` is a list of six words for each die, in the order of the dice. The words show on the dice, in the panel
and in the history (with `\n` a word breaks onto a second line on the die, e.g. `"Star\n3"`; in sentences it stays on one line, **Star 3**); conditions and values read the face numbers, so faces with the same symbol are best kept next to
each other: here `{"dice": "fruit", "read": "count", "at_most": 2}` counts the apples.

```json
{
  "flow": {
    "dice": {"white": {"count": 3, "label": "Bianchi"}, "red": {"count": 1, "label": "Rosso", "color": "#c0392b"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {"action": "reroll", "dice": "white", "times": 2, "lock": [1], "do": [{"action": "add", "counter": "coins", "amount": -1}]},
      {"action": "add", "counter": "coins", "amount": {"dice": "white", "read": "count", "at_least": 5}},
      {"action": "roll", "dice": "red", "auto": true},
      {"action": "if", "if": [{"type": "compare", "value": {"die": "red"}, "min": 5}], "then": [{"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

- `roll`: the player taps **Roll the dice** and the dice of group `dice` are rolled (with several groups the button
  says which). With `count` (a number or a value) that many dice are rolled instead of the group's; with `auto`: `true`
  they roll by themselves. If everyone plays together (`players` `"together"`) the dice are the same for all: they are
  rolled when everyone has reached the roll, and anyone can tap **Roll the dice**. With `button` the button has that text (e.g. **Roll for the seed**).
  With `place` (a number or a value, from `1`) only that die of the group, already rolled, is rolled again; the others
  stay.
- `reroll`: the player taps the dice to keep and with **Reroll (N)** rerolls the others, up to `times` times (default
  1); **That's enough** stops earlier. `lock` is the list of faces that stay put: a die showing one of them is
  never rerolled. The actions in
  `do` run on every reroll (for example to pay for it). With `max` the reroll is only allowed when the dice to reroll
  are at most that many (e.g. `1`: a single die), with `min` only when they are at least that many; with `must`: `true`
  the rerolls are compulsory (no **That's enough**; if fewer free dice than `min` are left, the reroll is skipped). E.g.
  `"min": 2, "max": 2, "must": true`: the others are kept and exactly two are always rerolled. Only with `players`
  `"min": 2, "max": 2, "must": true`: the others are kept and exactly two are always rerolled; with `keep` the kept dice stay put and, once the rerolls are over, play goes on by itself. Only with `players`
  `"turns"`. With `lock_places` (places from 1)
  only the dice in those places stay put; with `lock_first`: `true` only the `lock` faces rolled before the first
  reroll. `unlock` lets the player tap, once per action, a locked die showing one of the faces in `faces`, to reroll it
  with the others (with `if`, optional, only when those conditions hold).
  With `keep`: `true` the kept dice stay put (as with `set_die` and `fix`) and on each reroll more are kept; with
  **That's enough** the dice not kept are set aside, at 0. With `hold` (a number or a value) rerolling or stopping needs
  at least that many new dice kept (or all those left). Another roll of the same group halfway through (for example from
  an `anytime` button) lets go of the dice tapped and not yet put.
- `set_die`: the die of the `dice` group in place `place` (from 1, a number or a value) takes the value `value`; with
  `fix`: `true` it stays put, it is neither rolled nor rerolled until `free_die` (with `place`, or without it for all
  the dice of the group) lets it go again. A die at 0 is set aside: it does not count, and in the panel it stays faded, without a number. E.g.
  `{"action": "set_die", "dice": "white", "place": 1, "value": 6, "fix": true}`: the first white die is worth 6 until
  `{"action": "free_die", "dice": "white", "place": 1}`.

Every turn the dice are rolled again. Each roll writes the dice in the history. The dice values (`die` and `dice`, on
the page **When a box can be marked**) tell what they show, for the turn's actions and conditions.

In the example, one line per action: the three white dice are rolled; they can be rerolled twice, paying a coin each
time, and the 1s stay; a coin for each white die showing 5 or more; the red die rolls by itself; with 5 or 6 a star is
marked.

### Choices

`choose` shows some buttons and waits for the player to tap one.

```json
{
  "action": "choose",
  "text": "Monete {counter:coins}: cosa compri?",
  "again": true,
  "options": [
    {"label": "Una stella", "note": "Paghi 3 monete", "id": "star", "if": [{"type": "counter", "counter": "coins", "min": 3}], "do": [{"action": "add", "counter": "coins", "amount": -3}, {"action": "mark_next", "group": "star"}]},
    {"label": "Un passo", "note": "Paghi 1 moneta", "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [{"action": "add", "counter": "coins", "amount": -1}, {"action": "mark_next", "group": "sequence"}]},
    {"label": "Esci", "id": "out", "done": true}
  ]
}
```

- `options`: the buttons. `label` is the text, `if` (optional) the conditions: if they don't hold the button is off.
  `note` (optional) is the explanation, shown smaller under the text: what it costs, what it gives.
  `do` are the button's actions (`stop` too, to leave a repeat). `id` (optional) is the choice's name for **Learn to
  play** (a `choose` step with `choice`); by default it's the button's number, from `1`.
- `again`: `true` = after a choice the buttons come back, until a button with `done`: `true` is chosen (a market: buy
  several times, then **Leave**). Without it, one choice and the game goes on.
- `back`: `true` in a button that only goes back (a card was picked and the player wants another one). Picking isn't a move (above,
  **The course of the game**), and a card, a die or a box is changed by tapping another one: the button shows only if the pick was
  itself a button, or when it's the only one that is on. If it's needed and you haven't written it, the app adds **Go back**. E.g.
  `{"label": "Pick another card", "id": "back", "back": true}`.
- `chosen` in a button: the conditions that turn it green, because that entry is already chosen. Use it when several things
  are chosen together and players may change their mind. E.g. with a counter that is 1 when the entry is chosen:
  `"chosen": [{"type": "counter", "counter": "cloak", "min": 1}]`. In `do` an `if` with the same condition sets the counter
  back to 0 if it is there, otherwise to 1. You also need `again` and a `done` button to go on.
  The app writes the summary: before your `text` it says which entries are chosen, so the `text` only needs to say what to do.
- `hide`: `true` = buttons that are off aren't shown (a long menu where only a few entries matter). Without it, they stay
  in view, off.
- If no button is on, the choice is skipped. The history keeps the chosen button.

**Short texts.** A button's text is 2–4 words (at most 32 letters): **A star**, with the price in the `note`. The `text`
first says what to do (**Tap a box.**), then the state if needed (**You have 3 coins.**), in less than 120 letters: a phone
has no room for more. **Check** warns about the ones that are too long.

In texts (`text`, `log`, `label`, `note`) `{counter:coins}` becomes the value of the counter `coins` and `{dice:white}` the
dice of group `white` rolled in the turn; `{zone:touched}` the players' name of the space just tapped (**Row,
box 3**, with the group's `label`; without it, the id), also in the `log` of a `touch` and in its actions, 
`{zone:a1}` that of the space `a1` and `{zone:here}` that of the place `"here"` (with `run` and `at`, or in `each`). A market, a trade or a recipe are choices: `if` says whether you can pay,
`do` pays and gives.

### Boxes to tap

`touch` waits for the player to tap a box: the boxes that can be tapped breathe in yellow.

```json
[
  {"action": "touch", "groups": ["star"], "conditions": [{"type": "in_order"}], "text": "Tocca una stella", "do": [{"action": "add", "counter": "coins", "amount": 2}]},
  {"action": "touch", "zones": ["bonus_star_1", "bonus_star_2"], "mark": false, "skip": "Nessuno", "do": [{"action": "add", "counter": "coins", "amount": -1}]}
]
```

- `groups` and/or `zones`: the boxes to choose from.
- `conditions` (optional): the conditions the box must meet, as in `playable` (for example `in_order`); they work with
  the dice rolled in the turn. With `"own": true` the conditions of each box in `playable` (page **When a box can be marked**) apply too:
  so different boxes can have different conditions, for example a different cost for each box of a shop (and with
  the `zone_touched` event different actions).
- The tapped box is marked, with its effects; with `mark`: `false` it isn't (and marked boxes can be tapped too).
- `do`: the actions after the tap (piece actions see the tapped box as `"touched"`). `skip` (optional): the text of a
  button to tap nothing, with the actions `skip_do`.
- If no box can be tapped, the game goes on. With `"auto": true`, if only one box can be tapped, it is tapped by itself
  (e.g. a reward with only one free spot). With `"until_skip": true` the game waits for the `skip` button anyway, even
  when there is nothing to tap (e.g. in a repeated row of actions that lasts until the player says enough, while an
  `anytime` button can make other boxes tappable).

In the example, one line per action: the player taps the next star in order, which is marked and gives 2 coins; then
they can tap one of the two `bonus_star` boxes without marking it, paying a coin, or **Nessuno**.

### Whole shapes

`place` waits for the player to put a whole shape on a grid of boxes: they tap the grid and the shape appears veiled in
the place most centred on the tap; tapping it again moves it to the next place; the button draws it. The shape is moved
(rotated and flipped only with `turn` and `mirror`) and goes only on free boxes. The grid's rows and columns come from
the sheet's drawing.

```json
{
  "shapes": {
    "sprout": {"copy": ["seed_1", "seed_2"], "grid": ["plot", "seed"]},
    "leaf": {"by": {"die": "green"}, "list": [[[0, 0]], [[0, 0], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0]]]}
  },
  "turn": [
    {"action": "roll", "dice": "green"},
    {"action": "place", "grid": "yard", "shape": "sprout", "touching": "marked"},
    {"action": "place", "grid": ["plot", "seed"], "shape": "leaf", "touching": "sprout", "button": "Fai crescere qui"}
  ]
}
```

- `grid`: the group (or list of groups) of the grid where the shape goes.
- `shape`: the shape. A list of `[column, row]` cells; or `copy`: the given boxes plus the marked ones joined to them on
  a side, in the grid of `grid` (a patch on the sheet that grows), copied as it is; or `by` and `list`: the shape of the
  list matching the value (1 = the first), for example the die.
- `touching` (optional): `marked` = joined on a side to a marked box of the grid (anywhere if there is none); or a
  `copy` shape of the same grid = joined to that patch.
- `turn`, `mirror` (optional, `true`): the shape can also be turned a quarter at a time, or flipped. Tapping the same
  box again tries first the other ways round of the shape there, then the other places.
- `button` (optional): the button's text, **Draw here** by default.
- Named shapes go in the `flow`'s `shapes`: in `shape` and `touching` the name is enough.
- The drawn boxes are marked with their effects. If the shape has no room, the action is skipped. The `fits` condition
  (page **When a box can be marked**) tells beforehand whether it has room.

In the example the printed sprout (`seed_1`, `seed_2`, in the `seed` group with `printed`) is copied into the yard, the
first time anywhere, then joined to what is already there; then the green die gives the piece that makes the sprout
grow in the plot.

### Figures to remove and boxes that fall

For games where colored pieces fall into a well and are removed when they make a figure, the pieces are the values of a
per-box counter (page **Effects, actions and powers**): the value says the color, 0 = empty box.

```json
{
  "counters": {
    "stone": {"scope": "zone", "show": {"look": "die", "color": ["#8a8a8a", "#f4f1ea"], "faces": "column"}},
    "column": {"scope": "zone", "start_zones": {"well_1_1": 1, "well_1_2": 1, "well_2_1": 2, "well_2_2": 2}},
    "taken": {"label": "Color removed"}, "points": {"label": "Points"}
  },
  "turn": [
    {"action": "set", "counter": "stone", "zones": ["drop_1", "drop_2"], "amount": [1, 2], "from": {"die": "white"}},
    {"action": "fall", "counter": "stone", "groups": ["well", "drop"], "to": "s"},
    {"action": "match", "counter": "stone", "grid": "well", "into": "taken", "button": "Remove the stones",
     "figures": [
       {"shape": [[0, 0], [1, 0], [0, 1], [1, 1]], "label": "Square", "do": [{"action": "add", "counter": "points", "amount": 5}]},
       {"shape": [[0, 0], [1, 0], [2, 0]], "turn": true, "label": "Row", "do": [{"action": "add", "counter": "points", "amount": 2}]}
     ],
     "do": [{"action": "fall", "counter": "stone", "groups": ["well"], "to": "s"}]}
  ]
}
```

- `{"action": "fall", "counter": "stone", "groups": ["well"], "to": "s"}` (in effects too): the values different
  from the starting one slide toward one side until they touch the edge or another full box, keeping their order.
  `to`: `s` (down, by default), `n` (up), `e` (right) or `w` (left). The lines are the columns (or the rows) of the
  boxes of the groups in `groups`, worked out from the drawing: the starting boxes above a column fall into the column.
  With `counters` (a list) instead of `counter` the values of the other counters travel with the first one.
- With `steps` (a number or a value, e.g. `{"die": "white"}`) each value slides at most that many steps (still
  stopping before another full box), like pieces moving forward as far as a die says. With `out` (only with `steps`)
  the values that would go past the edge leave the line: the box goes back to its starting value and the value is added
  to the player counter `out` (with `counters`, a list: one counter for each, or `""` for none).
  E.g. `{"action": "fall", "counter": "stone", "groups": ["well_1"], "to": "s", "steps": {"die": "white"}, "out": "lost"}`:
  the stones of the first column move down as far as the white die says, and those leaving the bottom go into `lost`.
- `match` waits for the player to remove a figure: boxes of the grid of `grid` with the same value of `counter` that
  together make one of the shapes in `figures`. The player taps a box: the figure appears veiled; tapping again moves
  to another figure that takes the same box; the button removes it.
- In `figures` each shape has `shape` (cells `[column, row]`, or the name of a shape in `shapes` of the `flow`), `turn`
  (`true` = also turned by a quarter) and `mirror` (with `turn`: also flipped), `label` (the name in the history) and
  `do` (the actions when it is removed). With `need` (a list of `{"cell": [column, row], "if": [conditions]}`) a cell of
  the shape must lie on a box where those conditions hold, turned and flipped together with the shape. E.g. an L with
  its corner on a well: `{"shape": [[0, 0], [0, 1], [1, 1]], "turn": true, "need": [{"cell": [0, 1], "if": [{"type":
  "tile", "words": ["well"]}]}]}`.
- Once a figure is removed, its boxes go back to the starting value; `into` (a player counter) takes the value they
  had; then the actions `do` of the action are done, then those of the figure.
- `zones` (optional, a selection of boxes, page **Effects, actions and powers**): only those boxes can be part of a figure (e.g. not
  those beyond the edge). `button`: the text of the button, **Remove these** by default. `skip`: the text of a button
  that removes nothing, with its actions `skip_do`. Without figures the action is skipped.
- To remove all figures one after another: a `repeat` that sets `into` to 0, does `match` and leaves with `stop` if
  `into` is still 0.

In the example the white die says into which column a grey (1) or white (2) stone falls, then the player removes a
square or a row of equal stones and those above fall. The drawn die shows the number of the column (`faces`).

### Lines between two boxes

`line` waits for the player to draw a straight line between two boxes: they tap the first one (it gets circled), then
the one where the line ends; tapping the first one again lets it go. The boxes a line can start from glow yellow.

```json
{"action": "line", "ends": "stake", "apart": true, "max": 2, "not_over": "bed", "dice": "pick", "per_use": true,
 "do": [{"action": "set", "counter": "closed", "amount": {"isolated": "bed", "by": "stake"}}],
 "skip": "Pass", "skip_do": [{"action": "mark_next", "group": "penalty"}]}
```

- `ends`: the group (or list of groups) of the boxes the lines go between.
- `apart` (optional): `true` = the two ends cannot share a tag (`tags`), for example the same side of the sheet.
- `max` (optional): how many lines a box holds at most. The same line is never drawn twice.
- `not_over` (optional): groups whose marked boxes a line cannot cross.
- `dice` (optional): a dice group of the `flow`. Each end wants a die that meets its box `dice` conditions (its number,
  in `playable` → `zones`), different dice for the two ends; with `per_use`: `true` one more die for each line the end
  already holds. If all the dice suit both ends, they are enough.
- `linked` (optional): `true` = a line only goes between two linked boxes (`links`, page **The game file and the sheet**),
  like the trails of a map.
- `first` (optional): the conditions (as in `playable`) of the box the line starts from, that is the one tapped first;
  the other one can be any.
- `last` (optional): the conditions of the box where the line ends, the one tapped second (e.g. a path that only goes
  into a swamp with two dice).
- `erase` (optional): `true` = it erases instead of drawing: tapping the two ends removes a line that is there.
- `color` (optional): the color of the line (e.g. `"#3b3632"`), instead of the player's.
- `do`: the actions after the line; there `"touched"` is the box where the line ends. `skip` (optional): a button to draw nothing, with the actions `skip_do`. Without
  `skip`, if no line can be drawn the action is skipped.

In the example a string is stretched between two stakes on different sides with the numbers of the dice, never over a
sown bed; then the counter counts the closed beds (`isolated` values, page **When a box can be marked**); **Pass** marks a penalty.

A line can also be drawn by itself, without taps, with the same action `line` and `from` and `to` instead of `ends` (page **Effects, actions and powers**, **Lines
as a network**, which also tells how to count the steps and find the best path).

### Dice to use

`assign` makes the player use the rolled dice one at a time, each for one thing. The player taps a small die (amber
border), then where to use it: a box or a button. If they tap a box or a button right away, the app picks the die:
the one that fits or, among several, the one that fits the fewest places (so the most useful dice are kept); if dice
with different numbers are still left, the player picks one.

```json
{
  "flow": {
    "dice": {"white": {"count": 3, "label": "Dice"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {
        "action": "assign",
        "dice": "white",
        "count": 2,
        "to": [
          {"groups": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"]},
          {"label": "Incassa", "if": [{"type": "compare", "value": {"die": "white"}, "max": 2}], "do": [{"action": "add", "counter": "coins", "amount": {"die": "white"}}]}
        ],
        "change": [{"label": "+1", "amount": 1, "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [{"action": "add", "counter": "coins", "amount": -1}]}],
        "unused": [{"action": "add", "counter": "coins", "amount": -1}],
        "skip": "Basta così"
      }
    ]
  }
}
```

- `dice`: the dice group; `count` (optional): how many are used, all of them by default (a value works too).
- `to`: where they are used. With `groups` and/or `zones`: boxes, which fit if their `playable` conditions hold with
  the chosen die (for example `dice` with `value`: the column of the number) and the target's own `conditions` too
  (optional, as in `touch`: two targets on the same boxes can want different dice and do different actions; the first
  one that fits counts); they are marked with their effects.
  With `label`: a button (with a `note` too, as in `choose`), enabled if `if` holds with the die; with `dice` (for example `2`) the button takes several
  dice: after the first one the player taps the other small dice, then the actions start. `do`: the actions after
  using it. With `mark`: `false`
  the box is not marked and only the target's `conditions` count (to move a piece, page **Pieces**).
- In texts and actions `{"die": "white"}` is the die being used.
- `change` (optional): buttons that change the chosen die before using it (`amount`: how much to add, even less than
zero; the die stays between 1 and its number of faces), with `if` and `do` to pay. With `"wrap": true` the faces loop
around: on a six-sided die a 6 with +1 becomes 1, a 1 with -1 becomes 6.
- `unused` (optional): the actions for each unused die. `skip` (optional): the text of the button to stop early.
  With `hide`: `true` buttons that are off aren't shown.
- The action ends when the dice to use run out or none fits anywhere any more. With `"until_skip": true` it waits for the
  `skip` button anyway (for instance because an `anytime` button can give another die).
- `{"action": "return_die", "dice": "white"}`, among the actions of a used die, puts it back with the dice to use; with
  `value` it comes back with that value (between 1 and the die's number of faces). In a button that takes several dice `which` says which one,
  from `1` in the order they were tapped; the value `{"die": "white", "which": 2}` reads the second one too.
- `{"action": "add_die", "dice": "white"}` adds a die to the group until the next roll: rolled, or with the given
  `value`. Like `return_die`, it only works in turns (`players` `"turns"`).

In the example two dice out of three are used: a die marks the next box of the grid column with its number or, if it
shows 1 or 2, gives as many coins as it shows; paying a coin the chosen die counts one more; each unused die costs a
coin.

### Buttons always at hand

`anytime` (in the `flow`) gives the player extra buttons, which stay in view while the game is waiting for one of their
answers (a roll, a choice, a tap, a die to use): for items or powers to use whenever they like.

```json
{
  "flow": {
    "anytime": [
      {"label": "Buy a star", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [{"action": "add", "counter": "coins", "amount": -2}, {"action": "mark_next", "group": "star"}]}
    ],
    "turn": [{"action": "choose", "options": [{"label": "Work", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]}]
  }
}
```

- Each button has `label` (and `note`, as in `choose`), `if` (it is shown only if it holds) and `do`: the actions, done at once; when they are over
  the game goes back to what was going on. Actions that wait for the player (for example a `touch`) work too.
- `during` (optional): the actions during which the button is shown, by name (for instance `["assign"]`: only while
  choosing a die to use, not halfway through a tap). Without it, it's always shown.
- While its actions are being done, the other `anytime` buttons are not shown.

In the example each turn **Work** gives a coin; with two coins **Buy a star** is in view and marks the next star,
even while the game waits for **Work**.

### Tables

A table gives an entry from a roll; a pile gives an entry drawn at random, which never comes back. Tables go in
`tables`, next to `flow` (they work only with `flow`), and are used with the `table` action, which happens by itself.

```json
{
  "tables": {
    "weather": {"label": "Tempo", "roll": {"dice": 1}, "rows": [
      {"on": [1, 2], "label": "Vento", "do": [{"action": "add", "counter": "coins", "amount": -1}]},
      {"on": [3, 5], "label": "Sereno"},
      {"on": 6, "label": "Arcobaleno", "do": [{"action": "mark_next", "group": "star"}]}
    ]},
    "finds": {"label": "Scrigno", "draw": true, "scope": "shared", "rows": [
      {"label": "Moneta", "copies": 3, "do": [{"action": "add", "counter": "coins", "amount": 1}]},
      {"label": "Stella", "do": [{"action": "mark_next", "group": "star"}]}
    ]}
  },
  "flow": {"turn": [
    {"action": "table", "table": "weather"},
    {"action": "table", "table": "finds", "log": "trova {label}"}
  ]}
}
```

- `label` (optional): the table's name for the players, in the history.
- `roll`: the table's roll: `dice` dice (1 by default) with `sides` sides (6 by default), read with `read` as in values
  (the sum by default; with `count` also `at_least`). Each entry of `rows` has `on`: the number or the range
  `[from, to]`.
- `draw`: `true` = pile: an entry is drawn at random among those left; `copies` = how many there are (1 by default).
  `scope`: `player` (by default, one pile per player) or `shared` (one for everybody). When the pile runs out, the
  action does nothing; with `when_empty`: `reshuffle` everything goes back into the pile.
- Each entry has `label` (the name) and `do` (optional): the actions done when it comes up.
- `{"action": "table", "table": "weather"}` rolls (or draws) and does the actions of the entry that came up; with
  `value` it reads the table with a ready value, without rolling (a table without `roll` or `draw` can only be read
  this way). If no entry covers the value, nothing happens. With `put_back` (a value, from 1) the entry with that
  number goes back into the pile, unless all its copies are already there (e.g. an unfinished encounter can be drawn
  again); with `take` (a value, from 1) exactly the entry with that number is taken from the pile, if it is still
  there, and its actions are done.
- In texts `{label}` is the name of the entry that came up and `{value}` the value it came up with (or the die being
  used, with `assign`).
- In the actions of an entry the value `{"result": true}` is the number it came up with (e.g. `{"action": "set", "counter":
  "last", "amount": {"result": true}}` writes the roll in a counter, to compare it later).

In the example, every turn a die is rolled for the weather (1 or 2 take away a coin, 6 marks a star) and an entry is
drawn from the shared chest: three coins and a star, while there are any left.

### Secrets

Some things are seen only by whoever has them. A sheet group with `hidden`: `true` (in the sheet's `groups`) and a
counter with `hidden`: `true` can be seen only on one's own sheet: whoever looks at someone else's sheet sees all the
group's boxes covered (not which ones are marked) and the counter as **?**.

```json
{"groups": {"bonus_star": {"label": "Stelle segrete", "hidden": true}}}
```

```json
{
  "counters": {"stash": {"label": "Riserva", "hidden": true}},
  "flow": {"turn": [
    {"action": "add", "counter": "stash", "amount": 1},
    {"action": "if", "if": [{"type": "counter", "counter": "stash", "min": 3, "player": "next"}], "then": [{"action": "reveal", "counter": "stash"}]}
  ]}
}
```

- The `reveal` action reveals a hidden group (`group`) or counter (`counter`) to everybody; with a hand (`hand`) the
  history says the cards each player is holding. At the end of the game everything can be seen.
- `player` in conditions and values looks at someone else's sheet (below, **Another player**).
- `secret`: `true` on `choose`, `touch`, `assign` or `play` keeps its history line secret: the others only read
  **Anna has chosen.** until the next round.
- In **Here, taking turns** games, whoever looks at the screen is the player whose turn it is (when it changes, the **Pass to
  X** page covers everything until they tap **I'm X**); online everybody sees their own
  secrets (the game state reaches everybody: the app covers the hidden parts).

In the example the bonus stars are secret; every turn the secret stash grows by 1 and, when the next player has at
least 3, the stashes are revealed.

### All together: waiting, names and teams

When everybody plays together (`players`: `"together"`) everybody does the same actions, each at their own pace. For the
games where one player does something and the others wait (a vote, a leader who chooses), there is a wait, the players'
names in texts and the victory of a team.

```json
{
  "counters": {"pick": {"label": "Scelta"}, "team": {"label": "Squadra"}, "leader": {"label": "Capo", "scope": "shared"}},
  "flow": {
    "players": "together",
    "setup": [{"action": "if", "if": [{"type": "compare", "value": {"seat": true}, "in": [0, 2]}], "then": [{"action": "set", "counter": "team", "amount": 1}]}],
    "turn": [
      {"action": "choose", "text": "Sole o Luna? Il capo è {player:leader}.", "secret": true, "options": [
        {"label": "Sole", "do": [{"action": "set", "counter": "pick", "amount": 1}]},
        {"label": "Luna", "do": [{"action": "set", "counter": "pick", "amount": 2}]}]},
      {"action": "wait", "text": "Aspetta che scelgano tutti."},
      {"action": "if", "if": [{"type": "counter", "counter": "pick", "min": 1, "max": 1}], "then": [{"action": "add", "counter": "leader", "amount": 0, "log": "ha scelto **Sole**"}]},
      {"action": "end", "result": "won", "text": "Il Sole sorge", "winners": [{"type": "counter", "counter": "team", "min": 1}]}
    ]
  }
}
```

- `{"action": "wait"}` (only all together): whoever gets there waits; when everybody has got there (or has finished the
  actions) everybody goes on together, in the order of the seats at the table. `text` is the line that says what to do while waiting
  (by default **Wait for the others.**). What was done before the wait can no longer be undone once everybody goes on.
  Going on one after the other, those who come later already see the shared counters changed by those before them: if
  a counter says who does something (the leader), write the new leader in another counter and copy it after the next
  wait, so only one player does it.
- `{player:3}` in texts is the name of whoever sits in seat 3 (from 0, the first); `{player:leader}` the name of whoever
  sits in the seat given by the counter `leader`. To choose a player there is `choose` with
  `players` (below, **Another player**).
- `winners` in an ending (in `end` or in the `end` action): the conditions that say who wins, checked on each player's
  sheet; everybody they hold for wins (a team), the others lose. It doesn't go with `who`: `"all"`. All together the game
  ends at once, without **Confirm**.
- The points of a team: one more `scoring` entry with the partner's points, so both have the same total and the same
  place. With four players, with whoever sits opposite: `{"type": "value", "label": "Partner", "value": {"counter": "coins", "player":
  {"seat": true, "plus": 2, "mod": 4}}}`.

In the example whoever sits in seats 0 and 2 is on the Sun team. Everybody chooses in secret, then waits for the others;
when everybody has chosen, the history says who chose **Sole** and the Sun team wins.

### Asking the others

With `ask` the player whose turn it is stops and the others answer: an auction, a reaction to an attack, a trade, a secret
vote, a lap where everybody does one thing until all have passed. Whoever answers does the `do` actions on their own sheet;
then the asker's turn goes on. It works with `players` `"turns"` and `"table"`, not with `"together"`.

```json
{
  "counters": {"coins": {"label": "Monete", "start": 4}, "offer": {"label": "Offerta", "scope": "shared"}, "best": {"label": "Migliore", "scope": "shared"}},
  "flow": {
    "players": "table",
    "rounds": 3,
    "turn": [
      {"action": "ask", "players": "all", "until": "passed", "do": [
        {"action": "choose", "text": "Che cosa fai?", "options": [
          {"label": "Lavora", "note": "1 moneta", "do": [{"action": "add", "counter": "coins", "amount": 1}, {"action": "pass"}]},
          {"label": "Compra una stella", "note": "2 monete", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [{"action": "add", "counter": "coins", "amount": -2}, {"action": "mark_next", "group": "star"}]},
          {"label": "Passo", "do": [{"action": "pass"}]}]}]},
      {"action": "set", "counter": "offer", "amount": 0},
      {"action": "ask", "players": "all", "until": "one_left", "do": [
        {"action": "choose", "text": "Offerta: {counter:offer}", "options": [
          {"label": "Rilancia di 1", "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"counter": "offer", "plus": 1}}], "do": [{"action": "add", "counter": "offer", "amount": 1}, {"action": "set", "counter": "best", "amount": {"seat": true}}]},
          {"label": "Lascio", "do": [{"action": "pass"}]}]}]},
      {"action": "ask", "players": {"counter": "best"}, "if": [{"type": "counter", "counter": "offer", "min": 1}], "do": [
        {"action": "add", "counter": "coins", "amount": {"counter": "offer", "times": -1}}, {"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

In the example the round belongs to the whole table. First, one at a time, everybody buys stars until they work or pass;
then there is an auction, until only one is left; at the end the highest bidder pays and marks a star.

- `players` of the `flow`: `"table"`: a round belongs to the whole table, it isn't one player's turn. The `turn` actions are
  done by whoever starts (the next round starts with the following player, or with the one `next` says), who asks the others
  with `ask`; the round ends by itself, without **Confirm**, when the actions are over. Several `ask` in a row are the phases
  of the round. Everybody does `setup` before the first round, and counters with `reset` `"turn"` start again for everybody
  every round.
- `ask`: `players` says who answers: `"all_others"` (default), `"all"` (the asker too, who starts), `"next"`, `"previous"` or
  a value (one player's seat at the table, from 0). They answer one at a time, in order from the seat after the asker; `from`
  (a value) starts from another seat.
- `if` in an `ask`: the conditions checked on each player's sheet when it's their go; if they don't hold, they aren't asked.
- `until`: keep going round. `"passed"`: until everybody has passed, and whoever passes is out; `"one_left"`: until one is
  left; `"quiet"`: until everybody passes one after the other, and whoever passed can come back in. Without `until` there is
  a single lap.
- `{"action": "pass"}`: whoever answers is done and, with `until`, passes. Players with nothing to do must be able to pass:
  a button with `pass` is needed.
- `stop` in an answer (outside a `repeat`) closes the whole lap: the others aren't asked any more.
- `together`: `true`: everybody answers at the same time, each on their own sheet. It doesn't go with `until`, nor with dice
  in the answers.
- `confirm`: `true`: whoever answers closes with **Confirm**, and can undo before that. Without it, after the last choice the
  answer is given.
- `at` (a place): in the answers `"here"` is that space.
- The value `{"asker": true}` is the seat at the table of whoever asked.

An answer can contain another `ask`. Whoever leaves the game or runs out of time passes.

```json
{"action": "ask", "players": "all_others", "if": [{"type": "counter", "counter": "shields", "min": 1}], "do": [
  {"action": "choose", "text": "{player:turn_of} attacca: usi uno scudo?", "options": [
    {"label": "Para", "do": [{"action": "add", "counter": "shields", "amount": -1}, {"action": "set", "counter": "blocked", "amount": 1}, {"action": "stop"}]},
    {"label": "Niente", "do": []}]}]}
```

```json
{"action": "ask", "players": "all", "together": true, "confirm": true, "do": [
  {"action": "choose", "text": "Vota in segreto", "secret": true, "options": [
    {"label": "Sì", "do": [{"action": "set", "counter": "vote", "amount": 1}]},
    {"label": "No", "do": [{"action": "set", "counter": "vote", "amount": 2}]}]}]}
```

In the first example (an action of the attacker, with `turn_of` a shared counter) only players with a shield are asked, and the first who blocks closes the lap. In the
second everybody votes at the same time, in secret.

### Another player

Stealing, giving, hitting, trading, counting the others' pieces: many entries have `player`, which says whose sheet it is.

```json
{
  "players": {"min": 2, "max": 4},
  "counters": {"coins": {"label": "Monete", "start": 3, "min": 0}, "wood": {"label": "Legno", "start": 1, "min": 0}, "hits": {"label": "Colpi", "max": 3}},
  "effects": [{"when": "counter_changed", "counter": "hits", "at_least": 3, "do": [{"action": "mark_next", "group": "round"}]}],
  "flow": {
    "rounds": 4,
    "turn": [
      {"action": "add", "counter": "wood", "amount": 1},
      {"action": "choose", "text": "Che cosa fai?", "options": [
        {"label": "Prendi monete", "note": "una", "do": [{"action": "add", "counter": "coins", "amount": 1}]},
        {"label": "Ruba", "do": [
          {"action": "choose", "players": "all_others", "text": "A chi rubi 2 monete?", "skip": "A nessuno", "if": [{"type": "counter", "counter": "coins", "min": 2}], "do": [
            {"action": "add", "counter": "coins", "amount": -2, "player": {"picked": true}},
            {"action": "add", "counter": "coins", "amount": 2, "log": "ruba 2 monete a {player:picked}"}]}]},
        {"label": "Proponi uno scambio", "note": "1 moneta per 1 legno", "if": [{"type": "counter", "counter": "coins", "min": 1}], "do": [
          {"action": "choose", "players": "all_others", "text": "A chi?", "skip": "Lascia stare", "if": [{"type": "counter", "counter": "wood", "min": 1}], "do": [
            {"action": "ask", "players": {"picked": true}, "do": [
              {"action": "choose", "text": "{player:asker} ti dà 1 moneta per 1 legno.", "options": [
                {"label": "Accetta", "do": [{"action": "each", "players": {"picked": true}, "do": [{"action": "add", "counter": "wood", "amount": -1}, {"action": "add", "counter": "coins", "amount": 1}]},
                  {"action": "each", "players": {"asker": true}, "do": [{"action": "add", "counter": "wood", "amount": 1}, {"action": "add", "counter": "coins", "amount": -1}]}]},
                {"label": "Rifiuta", "do": []}]}]}]}]},
        {"label": "Colpisci", "do": [
          {"action": "choose", "players": "all_others", "text": "Chi colpisci?", "do": [
            {"action": "each", "players": {"picked": true}, "do": [{"action": "add", "counter": "hits", "amount": 1}]}]}]}]},
      {"action": "if", "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"counter": "coins", "player": "all_others", "plus": 1}}], "then": [{"action": "mark_next", "group": "star"}]}
    ]
  }
}
```

In the example every turn you take one wood, then choose: one coin, stealing 2 from someone who has at least 2, offering a
trade to someone with wood, or hitting someone (at the third hit they mark a space). Whoever has more coins than all the
others together marks a star.

- `player` is a word or a value. The words: `next` (the next player), `previous` (the previous one), `all_others` (all the
  others), `all` (everybody) and, only in conditions, `any_other` (at least one of the others). A value is the seat at the
  table, from 0: a number, a counter, `{"picked": true}` (the chosen player), `{"asker": true}` (whoever asked).
- In conditions `player` goes with `counter`, `compare`, `marked`, `token`, `card`, `payable`, `any`, `all`, `not`,
  `group_complete`, `group_open` and `min_marked`; with `all_others` and `all` they must hold for each of them. Playing alone there is nobody
  else and the condition doesn't hold.
- In values it goes with those read from a sheet (`counter`, `marked`, `available`, `stack`, `tokens`, `written`, `score`,
  `zone_count`, `total`…); with `all_others` and `all` it's the sum.
- In `add` and `set` it changes the others' counter (those per space too): `amount` is worked out for the current player,
  with `"all"` for each one on their own sheet. The effects of their sheet don't fire: use `each` for those.
- `{"action": "each", "players": …, "do": […]}` does the actions on those players' sheets (the same words or a seat), as if
  they did them: values and effects are theirs, and `{"asker": true}` is whoever started them. Only actions that don't
  wait; if they have to choose something, use `ask`.
- `{"action": "choose", "players": "all_others", "do": […]}` shows a button with each player's name (`"all"`: your own too).
  `if` is checked on each one's sheet, with `{"asker": true}` = whoever is choosing; `skip` is the text of an extra button to
  choose nobody, with the actions `skip_do`. Without `skip`, if nobody fits the choice is skipped.
- In texts `{player:picked}` is the name of the chosen player and `{player:asker}` that of whoever asked.

### A player out of the game

Whoever runs out of lives, goes bankrupt or is captured leaves and the others go on. It is said by `out`, an entry of `flow`:

```json
{
  "players": {"min": 2, "max": 4},
  "counters": {"life": {"label": "Vita", "start": 5, "min": 0}},
  "flow": {
    "turn": [
      {"action": "choose", "players": "all_others", "text": "Chi colpisci?", "do": [{"action": "add", "counter": "life", "amount": -2, "player": {"picked": true}}]}
    ],
    "out": {"if": [{"type": "counter", "counter": "life", "max": 0}], "last_wins": true, "text": "è affondato"}
  }
}
```

- `if`: the conditions looked at on each player's sheet after every action; as soon as they hold that player is out;
- `do` (optional): the actions on their sheet while they leave (cards to the discards, pieces removed): only those that don't wait;
- `text` (optional): the line of the history, by default **is out of the game**;
- `last_wins` with `true`: when only one is left the game ends and they win; if everybody leaves at once it is a draw;
- `score` with `true`: in the standings whoever is out counts with their points; by default they come after the others, first whoever left later.

Whoever is out has no more turns, `ask` and `choose` with `players` skip them, and the words of `player` (`next`, `all_others`, `all`…) and `rank`
don't count them. If they leave during their own turn, their actions stop. If nobody is left the game is lost for everyone. The value
`{"players": "in"}` is how many are still in the game, and `{"out": true}` is worth 1 for whoever is out (with `player` another one is looked at).

In the example every turn takes 2 lives from someone; whoever reaches 0 has sunk, and the last one afloat wins.

### Paying a cost

A price made of several things (2 wood and 1 stone), sometimes payable in another way (a wild, three coins for a stone), goes in
`costs`, an entry of the rules like `counters`, with a name. The `pay` action pays it; the `payable` condition says whether it can be
paid, to light up a button or a card.

```json
{
  "counters": {
    "wood": {"label": "Legno", "start": 2}, "stone": {"label": "Pietra", "start": 1},
    "wild": {"label": "Jolly", "start": 1}, "coins": {"label": "Monete", "start": 3}, "sheds": {"label": "Capanne"}
  },
  "costs": {
    "shed": {
      "cost": {"wood": 2, "stone": 1},
      "swaps": [
        {"give": {"wild": 1}, "for": ["wood", "stone"]},
        {"label": "3 monete per 1 Pietra", "give": {"coins": 3}, "for": ["stone"], "max": 1}
      ]
    }
  },
  "flow": {"rounds": 5, "turn": [
    {"action": "add", "counter": "wood", "amount": 1},
    {"action": "choose", "options": [
      {"label": "Costruisci", "if": [{"type": "payable", "cost": "shed"}], "do": [
        {"action": "pay", "cost": "shed", "do": [{"action": "add", "counter": "sheds", "amount": 1}]}]},
      {"label": "Passa"}
    ]}
  ]}
}
```

In the example you build by paying 2 wood and 1 stone, and a wild or 3 coins can take the place of one piece. What can be paid in only
one way pays itself; where there is a choice, there is one button for each way that leaves the rest payable.

A cost has:

- `cost`: what is paid. Either the counters with how many (`{"wood": 2}`), or a list of entries with `of` (counters to choose from) and
  `amount`: `{"of": ["wood", "stone"], "amount": 3}` is three pieces, wood or stone. Amounts can be values, so also the price written
  on the card (`{"data": "price"}`) or a formula with the discounts. A counter is spent down to its `min` (0 if there is none);
  counters per box do not work here;
- `swaps` (optional): the substitutes. Each gives the counters in `give` and covers `worth` pieces (1 by default; extra ones are
  lost) of an entry of `cost` that is paid with one of the counters in `for`. Optional: `label` (the text of the button), `max` (how many times per
  payment; required without `give`), `if` (it only works then) and `do` (other effects, every time it is used);
- `own_first` with `true`: as long as the requested resources are enough they are used, without offering the substitutes;
- `keep` (optional): the counters you only need to have, which do not go down, like a production. Each piece counts once per payment.

The `pay` action has `cost` (the name), `do` (the actions after paying), `else` (the actions if it cannot be paid: nothing is
spent) and `skip` (the text of a button for not paying, which leads to `else`; after the first expense it is gone).

```json
{"costs": {"mill": {
  "cost": [{"of": ["wood", "stone"], "amount": 3}, {"of": ["coins"], "amount": {"formula": "price"}}],
  "keep": ["wood", "stone"],
  "swaps": [{"label": "Compra dal vicino", "give": {"coins": 2}, "for": ["wood"], "max": {"counter": "wood", "player": "next"},
    "do": [{"action": "add", "counter": "coins", "amount": 2, "player": "next"}]}]
}}}
```

In the second example you need three pieces among wood and stone, which stay with their owner, plus the coins of the `price` formula. A
missing wood is bought from the neighbour for 2 coins, at most as many as they have, and the coins go to them.

### Hands of cards

A hand is a set of cards each player has and the others can't see (they only know there are some). The cards are the
entries of a table, usually a pile. Hands go in `hands`, next to `tables`. For real cards, with value, suit and picture, a place of the cards on the
table is better, with the same actions (section **Cards in hand and drafting**).

```json
{
  "tables": {"finds": {"label": "Scrigno", "draw": true, "scope": "shared", "rows": [
    {"label": "Moneta", "copies": 4, "do": [{"action": "add", "counter": "coins", "amount": 1}]},
    {"label": "Stella", "copies": 2, "do": [{"action": "mark_next", "group": "star"}]}
  ]}},
  "hands": {"hand": {"label": "Mano", "from": "finds", "max": 3}},
  "flow": {
    "players": "together",
    "setup": [{"action": "table", "table": "finds", "into": "hand"}, {"action": "table", "table": "finds", "into": "hand"}],
    "turn": [
      {"action": "play", "hand": "hand"},
      {"action": "pass_hand", "hand": "hand", "to": "next"}
    ]
  }
}
```

- `hands`: for each hand `label` (the name), `from` (the table the cards come from) and `max` (optional: the most
  cards; with a full hand nothing is drawn).
- `table` with `into`: the drawn entry goes into the hand instead of doing its actions at once. In the history the
  others only read that the player took a card.
- `play` waits for the player to choose a card from the hand (one button per card): the card leaves the hand and does
  its `do` actions. `discard` is the same, without actions. With an empty hand the game goes on.
- `pass_hand` (only with `players`: `"together"`): everybody passes the hand to the next player (`to`: `next`, by
  default) or to the previous one (`previous`), when everybody has got there. This is the draft.

In the example, everybody together: at the start each player draws two cards from the shared chest; every turn they
play a card (a coin or a star) and pass the others to the next player.

### Tiles

Tiles are laid next to each other on a table that the app draws by itself: a grid of square or hexagonal cells. Each
tile is a drawing cut from the sheet (one of its zones): with tiles the game is played on the table, and the sheet only
gives the pictures of the tiles. The sides of two neighbouring tiles must match. Tiles go in `tiles`, next to `flow`
(they only work with the `flow`); they come from the entries of a pile (`tables`) into a hand (`hands`) and are laid
with the `lay` action.

```json
{
  "counters": {"waste": {"label": "Wasted"}},
  "tiles": {
    "table": {"grid": "square", "columns": 7, "rows": 7},
    "list": [
      {"zone": "grid_c1_r1", "label": "Straight", "sides": ["road", "grass", "road", "grass"], "parts": [[0, 2]]},
      {"zone": "grid_c2_r1", "label": "Bend", "sides": ["road", "road", "grass", "grass"], "parts": [[0, 1]]},
      {"zone": "grid_c3_r1", "label": "Well", "sides": ["road", "grass", "grass", "grass"], "parts": [{"spots": [0], "tags": ["well"]}]}
    ]
  },
  "tables": {"bag": {"label": "Bag", "draw": true, "rows": [
    {"tile": "grid_c1_r1", "copies": 4},
    {"tile": "grid_c2_r1", "copies": 4},
    {"tile": "grid_c3_r1", "copies": 2, "do": [{"action": "lift", "into": "spare", "skip": "Leave it"}]}
  ]}},
  "hands": {"hand": {"label": "Hand", "from": "bag", "max": 2}, "spare": {"label": "Aside", "from": "bag"}},
  "flow": {"players": "turns", "rounds": 5, "turn": [
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "repeat", "while": [{"type": "compare", "value": {"cards": "hand"}, "min": 1}], "do": [
      {"action": "lay", "hands": ["hand", "spare"], "apart": ["well"], "skip": "Discard", "skip_do": [{"action": "add", "counter": "waste", "amount": 1}]}
    ]}
  ]},
  "scoring": [
    {"type": "value", "value": {"regions": "tiles", "closed": true}, "label": "Longest closed road"},
    {"type": "value", "value": {"regions": "count", "closed": false, "times": -1}, "label": "Open roads"},
    {"type": "counter", "counter": "waste", "points": -1, "label": "Wasted"}
  ]
}
```

- `table`: the table. `grid` is `square` (sides in order: top, right, bottom, left) or `hex` (hexagons with a flat
  side on top; sides clockwise from the top: top, top right, bottom right, bottom, bottom left, top left); `columns`
  and `rows` say how many cells it has.
- `list`: the tiles. `zone` is the sheet zone with the tile's drawing (for hexagons the zone must be drawn as a
  hexagon, the same way up as the table); `label` the name for the players.
- `sides`: what is on each side, with a word of your choice (e.g. `road`), in the order of the sides: two neighbouring tiles
  may touch only if the touching sides have the same word. With `segments` (1 to 4, 1 by default) each side is split into pieces and written as a list of
  words, clockwise (e.g. `segments`: 2 and a side `["grass", "road"]`): useful when a drawing goes from one tile to
  the next across a corner.
- `parts`: the parts of the drawing that go on into the neighbouring tiles (e.g. a road), as lists of points of the
  sides: side 0 is point 0, side 1 point 1… (with `segments` each side has more points: side × `segments` + piece). A
  part can be `{"spots": [...], "tags": ["well"]}`: `tags` are labels of the part (e.g. an object drawn on it). Parts
  touching across neighbouring tiles make a region; a region is closed when none of its parts reaches a side with no
  tile next to it.
- A table entry with `tile` (the `zone` of a tile) is that tile; its name, if `label` is missing, is the tile's.
- `{"action": "lay", "hands": ["hand"]}` waits for the player to lay a tile from those hands: they tap the tile's
  button (with only one it is already chosen), then a cell glowing yellow. The first tile goes in the middle cell; the
  others next to a tile already laid, where all touching sides match. The tile being tried has an amber
  border; tapping it again turns it to the next way it fits, and two buttons with an arrow turn it one way or the other
  (they appear only if something changes); the button (`button`, **Place here** by default) lays it and does the `do` actions of its
  entry. With `skip` a button removes it from the hand without laying it and does `skip_do`; the history says
  **discards …**, or the sentence of `skip_log` (`""` = no line, for example when `skip_do` has its own). With empty hands the
  action is skipped.
- `apart` (in `lay`): labels of `tags` that never go in the same region. A tile with that label can't be laid where its part
  would join a region that already has it. A tile without the label can instead join two regions that have it.
- `{"action": "lift", "into": "spare"}` waits for the player to tap a tile on the table to take back: it goes into the
  `into` hand. The last tile laid and the tiles that would split the table in two can't be taken back. With `skip` a
  button leaves things as they are.
- The value `{"regions": "tiles"}` is the number of tiles of the largest region; `{"regions": "count"}` how many
  regions there are (with `except_largest`: `true` without the largest). `closed`: `true` only looks at closed
  regions, `false` only at open ones; `tag` only at those with at least `at_least` parts (1 by default) with that label.
- The value `{"cards": "hand"}` is how many cards (or tiles) are in the hand.

The entries of `lay` can also be grouped, to read them more easily: `where` (where it goes: `conditions`, `anywhere`,
`replaced`, `apart`, `modes`, `cover`, `link`, `partial`, `door`, `tile_if`, `net`, `within`, `after`, `fits`), `how` (how it is
laid: `turn`, `mirror`, `down`, `flip`, `seen`, `auto`, `quick`, `now`, `must`) and `then` (what happens next: `do`, `into`,
`button`, `skip`, `skip_do`, `skip_log`). E.g. `{"action": "lay", "hands": ["hand"], "where": {"apart": ["well"]}, "then":
{"skip": "Discard"}}` is the same as `{"action": "lay", "hands": ["hand"], "apart": ["well"], "skip": "Discard"}`. Where the
tiles come from (`hands`, `from`, `tiles`, `tag`) stays outside the groups; the same entry both in a group and
outside is an error.

In the example the table is 7 × 7 squares; every turn two tiles are drawn from the bag and laid, the one set aside
too; the well lets you take back a tile from the table, and two wells never go on the same road. Each tile of the
longest closed road is worth a point, each open road and each wasted tile cost one.

### Cards on the table

Decks, rows of cards and discard piles sit on a table the app draws by itself. As with tiles, you play on the table:
the sheet only gives the pictures of the cards that have one, and the app draws the others (like those of a playing
card deck) with value and suit. Cards go in `cards`, next to `flow` (they only work with `flow`). They go together with
tiles only on a table with `at` (**Tiles with lines**).

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 3, "places": [
      {"id": "stock", "at": [0.1, 0.1, 1.5, 2.2], "label": "Deck", "cards": {"tag": "job"}, "shuffle": true, "down": true},
      {"id": "row_1", "group": "row", "at": [1.8, 0.1, 1.5, 2.8], "label": "Jobs", "fan": 2, "total": true, "hide_empty": true},
      {"id": "row_2", "group": "row", "at": [3.4, 0.1, 1.5, 2.8], "fan": 2, "total": true, "hide_empty": true},
      {"id": "finished", "at": [6.4, 0.1, 1.5, 2.2], "label": "Finished"}
    ]},
    "suits": {
      "sun": {"label": "Sun", "symbol": "star", "color": "#b5651d"},
      "moon": {"label": "Moon", "symbol": "circle", "color": "#2f4b7c"}
    },
    "list": [
      {"id": "fence", "label": "Fence", "value": 2, "suit": "sun", "tags": ["job"]},
      {"id": "roof", "label": "Roof", "value": 4, "suit": "sun", "tags": ["job"]},
      {"id": "lamp", "label": "Lamp", "value": 3, "suit": "moon", "tags": ["job"]},
      {"id": "barn", "label": "Barn", "value": 1, "text": "B", "suit": "moon", "tags": ["job", "big"], "tuck": 1}
    ]
  },
  "flow": {
    "players": "turns",
    "rounds": 8,
    "dice": {"white": {"count": 3, "label": "Dice"}},
    "turn": [
      {"action": "deal", "from": "stock", "to": {"groups": ["row"], "if": [{"type": "card", "empty": true}]}},
      {"action": "roll", "dice": "white"},
      {"action": "assign", "dice": "white", "skip": "That's enough", "to": [
        {"groups": ["row"], "mark": false, "conditions": [{"type": "card", "empty": false}], "do": [
          {"action": "if", "if": [{"type": "compare", "value": {"die": "white", "plus": {"stack": "touched", "times": -1}}, "min": 0}],
            "then": [{"action": "move_cards", "from": "touched", "to": "finished"}],
            "else": [{"action": "move_cards", "from": "touched", "to": "stock", "put": "back"}]}
        ]},
        {"label": "Throw a die: +1 to another", "dice": 2, "do": [
          {"action": "return_die", "dice": "white", "which": 2, "value": {"die": "white", "plus": 1}}
        ]}
      ]}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "finished", "read": "count"}, "label": "Finished jobs"}]
}
```

- `table`: the table, `columns` × `rows` cells (at most 40 × 40), used to say where the places are.
- `places`: where cards go (at most 200). `id` is the name; `at` where it is (`[x, y, width, height]` in table cells, decimals too);
  `label` the text when it's empty and, in **What happened**, the name of the place (with its number, if other places of the group
  have the same text). Places are the game's boxes: conditions, taps and counters name them like those of
  the sheet, by name or by `group` (without one, the group has the place's name). Places of the same group are in a row,
  each linked to the next (for the `distance` condition).
- `links` (in `table`, optional): how places are linked. `"row"` (the default): those of the same group in a row.
  `"sides"`: those of the same group that touch along a side, like the squares of a map (for `around`, `distance` and
  `path`), e.g. a group of 1 × 1 places laid out as a grid. Or a list of pairs of places, like the sheet's `links` (page
  **The game file and the sheet**, **Links**), across groups too: for a map drawn on a card, with a place over each of
  its boxes, or to link the first place of a row to the middle of another one. E.g.
  `"links": [["field_1", "field_2"], ["field_2", "field_5"]]`. A group with one of its places in the list is no longer in
  a row: only the written links count; the other groups stay in a row.
- `blocks` (in `table`, optional): the table split into pieces that the app can move. On an upright phone it puts them one below the
  other, on a wide screen side by side, so cards and texts look bigger. Without it, the table always stays as `at` says. From 1 to 8
  blocks, in the order they are read: the app never changes it. Each place is in one block only (`hidden` ones aren't needed). A
  block has:
  - `places` (a list of places) or `groups` (a list of groups), also together. Nothing moves inside the block: a map with places on
    top stays whole. With tiles, the group `table` is their table;
  - or `blocks`: other blocks, which always stay close to each other;
  - `wrap`: `true` = a row of equal places, which can continue on a new line. Use it for every such row, even with three or four places:
    the app lays it out in a row or in a column, where there is room;
  - `grow` (from 1 to 3): how many times the block can get bigger where there is spare room, before the others. Useful for small
    cards. Without it, it grows a little where there is still room. A place that is almost always empty is best kept small, in a row
    with others: its space stays free.
  E.g. the map, then the offer with its deck, then the hand:
  `"blocks": [{"places": ["map"], "groups": ["spot"]}, {"blocks": [{"groups": ["offer"]}, {"places": ["stock"]}]}, {"groups": ["hand"], "wrap": true, "grow": 2}]`.
  Put in the same block what is looked at together: a deck with its discards, an enemy with its health. The app changes the layout
  only if things get much bigger.
- `cards` of a place: the cards there at the start, from the top one: a list of `id`s, or `{"tag": "job"}` for all the
  ones with that label. `shuffle`: `true` = shuffled.
- How a place looks: `down`: `true` = face down (you see the back and how many there are); `fan`: how many cards show
  at least their edge, one by default; `total`: `true` = with several cards the sum of the values is written; `counted`:
  `true` = it shows how many cards there are; `private`: `true` = the others only see the backs; `hide_empty`: `true` = the empty place isn't drawn; `hidden`: `true` = never seen (the box of cards out of play, `at` isn't needed); `spread`: `true` = the cards lie side by side along the longer edge of the place, all of them whole (for example the few dice and tokens put in one spot, or a hand). `refill`: another place, which makes this one again when it doesn't have enough cards (section **Cards in hand and drafting**).
- `suits`: the suits. `label` is the name, `color` the color, `symbol` the drawing: `spade`, `heart`, `club`,
  `diamond`, `star`, `circle`, `square` or `triangle`.
- `list`: the cards (at most 1000). `id` and `label` are the names; `value` the value used in sums; `text` what's written
  on it (by default the value); `suit` the suit; `tags` any labels you like; `zone` the box of the sheet with its picture,
  if it has one; `tuck` how many cards it brings underneath when `deal` deals it (none, if the deck doesn't have enough);
  `data` other fixed numbers of the card, e.g. `{"cost": 3, "power": 2}`, read with `{"data": "cost", "card": <place>}`
  (page **When a box can be marked**, section **Values and counters**; a face adds or changes its own). A place can
  have `data` too, like boxes.

Card actions happen by themselves:

- `{"action": "deal", "from": "stock", "to": {"groups": ["row"]}}`: one card in each empty place of the selection, in order.
- `{"action": "move_cards", "from": {"groups": ["row"]}, "to": "finished"}`: moves the cards, all or as many as `count` says; with
  `card`, `tag` or `suit` only the ones like that. `take` says which end they come from and `put` where they go: `front`
  (on top, the default) or `back` (at the bottom).
- `{"action": "swap_cards", "places": {"groups": ["row"]}}`: swaps the cards of the first two places of the selection; with
  `"what": "front"` only the ones on top.
- `{"action": "line_up", "places": {"groups": ["row"]}}`: closes the gaps by moving the piles towards the first place; `order`
  sorts them by value, `high` from the highest or `low` from the lowest (`keep`, the default, leaves the order).
- `{"action": "shuffle_cards", "place": "stock"}`: shuffles a place.
- `player` in `deal` and `move_cards`: the cards go to another player's places (their `private` cards, like a hand):
  `next`, `previous` or a value, the seat from 0. For example `{"action": "deal", "from": "stock", "to": {"groups":
  ["hand"], "if": [{"type": "card", "empty": true}], "count": 1}, "player": {"counter": "turn_of"}}` gives a card to the
  player sitting at the seat in the `turn_of` counter; with a `repeat` that increases the counter, cards are given out in
  turn to everybody, skipping full hands.

Spots and selections are written as for counters (page **Effects, actions and powers**, **Spots and box selections**):
`"touched"` is the place just tapped.

- The condition `{"type": "card"}` looks at the top card of the place: the one about to be tapped, or `place`. `card`
  (one or more `id`s), `suit` (one or more suits) and `tag` say what it is; `"empty": true` that the place is empty,
  `false` that it isn't.
- The value `{"stack": {"groups": ["row"]}}` reads the piles. `read`: `sum` (the sum of the values, the default), `count` (how
  many cards), `front` (the value of the top card), `lowest` and `highest` (the lowest and highest sum among the piles),
  `piles` (how many piles have cards), `best` (the highest value of a single card), `suits` (how many different suits there are among all the cards; cards without a suit don't count). With `tag` or `suit` only cards like that
  count; with `player` (`next`, `previous` or a seat) it looks at the piles of the following or the previous player, or of the
  player in that seat.

In the example every turn fills the two job places and rolls three dice: a die at least as big as the pile finishes it,
a smaller one sends it back to the bottom of the deck. The barn brings another card underneath, so its pile is worth the
sum of the two. With two dice you throw one away and the other is ready again, one higher.

### Cards that turn over

A card with two sides, or one to turn upside down, has its `faces`: each face only says what changes, the rest is the
card's. A card can also carry the actions it makes happen, instead of writing them all in the turn. This works for the
cards of the paragraph above, **Cards on the table**.

```json
{
  "cards": {
    "table": {"columns": 7, "rows": 3, "places": [
      {"id": "street_1", "group": "street", "at": [0.1, 0.1, 2.1, 2.8], "cards": ["gate"]},
      {"id": "street_2", "group": "street", "at": [2.4, 0.1, 2.1, 2.8], "cards": ["well"]},
      {"id": "street_3", "group": "street", "at": [4.7, 0.1, 2.1, 2.8], "cards": ["tower"]}
    ]},
    "list": [
      {"id": "gate", "faces": {
        "day": {"label": "Gate", "value": 5, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 1}]}},
        "night": {"label": "Gate by night", "value": 9, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 3}]}}
      }},
      {"id": "well", "faces": {
        "day": {"label": "Well", "value": 6, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 2}]}},
        "night": {"label": "Well by night", "value": 8}
      }},
      {"id": "tower", "label": "Tower", "value": 10, "do": {"visit": [{"action": "add", "counter": "coins", "amount": 4}]}}
    ]
  },
  "counters": {"coins": {"label": "Coins"}},
  "flow": {
    "players": "turns",
    "rounds": 6,
    "dice": {"white": {"count": 2, "label": "Dice"}},
    "turn": [
      {"action": "roll", "dice": "white"},
      {"action": "assign", "dice": "white", "count": 1, "hide": true, "skip": "That's fine", "to": [
        {"label": "Reroll this die", "do": [{"action": "roll", "dice": "white", "place": {"die": "white", "read": "place"}, "auto": true}]}
      ]},
      {"action": "touch", "groups": ["street"], "mark": false, "text": "Which place do you visit?", "do": [
        {"action": "if", "if": [{"type": "compare", "value": {"dice": "white", "read": "sum", "plus": {"stack": "touched", "times": -1}}, "min": 0}],
          "then": [{"action": "run", "card": "touched", "part": "visit"}]},
        {"action": "turn_cards", "places": "touched"}
      ]}
    ]
  },
  "scoring": [{"type": "counter", "counter": "coins", "points": 1}]
}
```

- `faces` (at most 12): the faces, each with any name you like (here `day` and `night`). Each can have its own `label`,
  `value`, `text`, `suit`, `tags`, `zone` (its picture on the sheet) and `do`. At the start the first one shows.
- `{"action": "turn_cards", "places": "touched"}`: turns the cards to the next face (after the last one, the first
  again); with `"face": "night"` to that very face, and cards without it stay as they are. With `"what": "front"` it
  only turns the top card. Turning shows something new, so the move can't be undone; with `"known": true` it can (the
  player already knows the other side, for example because the cards can be looked through at any time).
- `turn_cards` with `"tile": <spot>` instead of `places` (with tiles, when a face has the `zone` of a tile): turns the
  card whose tile is shown in that spot of the table (the first card with that picture, in the order of the places) and
  swaps the tile for the one of the new face, in the same spot. E.g. `{"action": "turn_cards", "tile": "touched", "face":
  "ripe", "known": true}`: the touched tile turns to its `ripe` side.
- The condition `{"type": "card", "face": "night"}` holds if the top card shows that face. `card` recognizes the card
  whichever way it is turned.
- `do`, in the card or in a face: the actions it carries, each with a name (here `visit`), with the same actions as
  `turn`. `{"action": "run", "card": "touched", "part": "visit"}` starts them with the top card of that place; if the
  card doesn't have that name, nothing happens.
- In texts `{card:street_1}` becomes the name of the top card of the place `street_1`, and `{card:touched}` the name of the
  top card of the place just touched (also in the `log` of the touch).

In the example two dice are rolled, one can be rerolled, then a place is visited: if the sum reaches its value the card
gives its coins. After the visit the card turns over: by night the gate pays more but asks for a higher roll, the well
gives nothing and the tower, which has a single face, stays as it is.

### Cards in hand and drafting

A hand of real cards (with value, suit, picture and actions) is a place of the cards on the table, one per player: cards
get there with `deal` or `move_cards`, as many as you like, and with `spread` they are all visible, side by side,
smaller and smaller when there are many; with `private` the others only see their backs. The actions of the hands in the
section **Hands of cards** work here too, with `place` instead of `hand`. This is the way to prefer for cards: the hands
of that section remain for table entries and for tiles.

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 4, "places": [
      {"id": "deck", "at": [0.1, 0.1, 1.5, 1.8], "label": "Mazzo", "cards": {"tag": "seed"}, "shuffle": true, "down": true, "refill": "used"},
      {"id": "hand", "at": [1.8, 0.1, 6, 1.8], "label": "Mano", "spread": true, "private": true},
      {"id": "garden", "at": [1.8, 2.1, 4, 1.8], "label": "Orto", "fan": 3, "total": true},
      {"id": "used", "at": [6.3, 2.1, 1.5, 1.8], "label": "Usate"}
    ]},
    "list": [
      {"id": "bean_1", "label": "Fagiolo", "value": 1, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 1}]}},
      {"id": "bean_2", "label": "Fagiolo", "value": 1, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 1}]}},
      {"id": "pea", "label": "Pisello", "value": 2, "tags": ["seed"]},
      {"id": "corn", "label": "Mais", "value": 3, "tags": ["seed"], "do": {"play": [{"action": "add", "counter": "food", "amount": 2}]}},
      {"id": "leek", "label": "Porro", "value": 2, "tags": ["seed"]}
    ]
  },
  "counters": {"food": {"label": "Cibo"}},
  "flow": {
    "players": "together",
    "rounds": 3,
    "setup": [{"action": "move_cards", "from": "deck", "to": "hand", "count": 3}],
    "turn": [
      {"action": "play", "place": "hand", "to": "garden", "part": "play", "log": "semina {label}"},
      {"action": "pass_hand", "place": "hand", "to": "next"},
      {"action": "move_cards", "from": "deck", "to": "hand", "count": 1}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "garden"}, "label": "Orto"}, {"type": "counter", "counter": "food", "points": 1}]
}
```

- `{"action": "play", "place": "hand", "to": "garden"}` waits for the player to choose a card of the place `place` (one
  button per card, with its name): the card goes on top of the place `to` and, with `part`, does the actions with that
  name it carries (`do` of the card, section **Cards that turn over**; a card without them does nothing). With `tag` or
  `suit` only those cards can be chosen. `discard` is the same, without `part`. If there is nothing to choose in the
  place, the game goes on. In texts `{label}` is the name of the chosen card.
- `{"action": "pass_hand", "place": "hand"}` (only with `players`: `"together"`): when everybody has got there, the cards
  of that place go to the same place of the next player (`to`: `next`, by default) or of the previous one (`previous`).
  The cards that arrive were unknown: after passing, **Undo** doesn't go back.
- `refill` of a place (the name of another place): when cards are taken from a place that doesn't have enough (`deal`,
  or `move_cards` with `count`), first the cards of `refill` are shuffled and put under the ones left. This way a
  finished deck is made again from the discards.

In the example, everybody together: at the start each player takes three cards from their deck; every turn they sow one
in the garden (the bean and the corn also give food), pass the others to the next player and draw one. The garden is
worth the sum of its cards.

### Choosing cards by what they are

Buying what you can afford, following suit, searching the deck for a card of some type, counting the symbols on revealed
cards: the actions and values of cards can look at one card at a time and take only the ones that fit.

```json
{
  "cards": {
    "table": {"columns": 9, "rows": 5, "places": [
      {"id": "nursery", "at": [0.1, 0.1, 1.5, 2], "label": "Nursery", "cards": {"tag": "plant"}, "shuffle": true, "down": true, "shared": true},
      {"id": "bench_1", "group": "bench", "at": [1.8, 0.1, 1.5, 2], "label": "Bench", "shared": true},
      {"id": "bench_2", "group": "bench", "at": [3.4, 0.1, 1.5, 2], "shared": true},
      {"id": "bench_3", "group": "bench", "at": [5, 0.1, 1.5, 2], "shared": true},
      {"id": "mine", "at": [0.1, 2.5, 8, 2], "label": "My plants", "spread": true}
    ]},
    "list": [
      {"id": "fern", "copies": 6, "label": "Fern", "tags": ["plant", "shade"], "data": {"cost": 1, "water": 2}},
      {"id": "cactus", "copies": 4, "label": "Cactus", "tags": ["plant"], "data": {"cost": 2, "water": 0}},
      {"id": "palm", "copies": 3, "label": "Palm", "tags": ["plant", "tall"], "data": {"cost": 4, "water": 3},
        "do": {"bought": [{"action": "add", "counter": "coins", "amount": 1}]}}
    ]
  },
  "counters": {"coins": {"label": "Coins", "min": 0}},
  "flow": {
    "rounds": 6,
    "turn": [
      {"action": "deal", "from": "nursery", "to": {"groups": ["bench"]}, "log": ""},
      {"action": "add", "counter": "coins", "amount": 2},
      {"action": "play", "place": {"groups": ["bench"]}, "to": "mine", "part": "bought", "text": "Which plant do you buy?",
        "note": "Costs {data:cost}", "log": "buys the plant {label} for {data:cost}", "skip": "Buy nothing",
        "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"data": "cost"}}],
        "do": [{"action": "add", "counter": "coins", "amount": {"data": "cost", "times": -1}}]}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "mine", "data": "water", "if": [{"type": "card", "tag": "tall"}]}, "label": "Water of the tall plants"},
    {"type": "value", "value": {"stack": "mine", "read": "count"}, "label": "Plants"}]
}
```

In the example every turn fills the bench, gives two coins and lets you buy a plant you can pay for (the button says what
it costs). The palm gives a coin back at once.

- `if` is a list of conditions checked on each card: inside it, `"here"` is that card. `{"data": "cost"}` is its number
  (the same as `{"data": "cost", "card": "here"}`) and `{"type": "card", "tag": "tall"}` checks what it is like. Everything
  else belongs to the player: counters, discounts (`{"data": "cost", "plus": {"counter": "discount", "times": -1}}`), other
  cards. `if` works in `play`, `discard`, `move_cards`, in the `stack` value and in `each` with `cards`, together with `tag`
  and `suit`.
- In `play` and `discard` the place `place` can be a choice of several places (`{"groups": ["bench"]}`), `shared` ones too, or
  a deck to search. There is a button for every card that fits; only one for equal copies in the same place. If none
  fits, the game goes on.
- `note` is the smaller line under the card's name; `{data:cost}` in texts becomes the card's number. `skip` is the label
  of a button for not choosing, with the actions `skip_do`.
- `to` is the place where the card goes, another player's too with `player`; in `play` it can be left out: the card stays
  where it is. First comes `part`, then the actions in `do`. There `"here"` is still the chosen card, wherever it went: to
  move it again, `{"action": "move_cards", "from": "here", "to": "discard", "card": "here"}`. Whoever answers an `ask` made
  there knows it too.
- `{"action": "each", "cards": "mine", "do": […]}` does the actions once for every card in the place (or places) that
  fits; `{"action": "run", "card": "here", "part": "…"}` does the ones the card carries.
- `data` in `stack` reads that number instead of the value: `{"stack": "mine", "data": "water"}` is the total water, with
  `"read": "best"` the highest.
- `copies` of a card: how many there are, all equal. In the lists of places and in `card` its `id` means all of them; from
  the second on they are called `fern#2`, `fern#3`…

### Cards that count while they are in play

A discount while you own a card, a coin every time you build, a tax when someone else builds, an event that changes the
rules for everyone while it is face up: these cards don't do something when they are played, but as long as they are in a
certain place. The place says so with `active`; the card says what it changes with `changes` and what it reacts to with
`effects`.

```json
{
  "players": {"min": 1, "max": 4},
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "sky", "at": [0.1, 0.1, 1.5, 2], "label": "Sky", "cards": {"tag": "weather"}, "shuffle": true, "shared": true, "active": "front"},
      {"id": "depot", "at": [1.8, 0.1, 1.5, 2], "label": "Depot", "cards": {"tag": "building"}, "shuffle": true, "down": true, "shared": true},
      {"id": "lot_1", "group": "lot", "at": [3.5, 0.1, 1.5, 2], "label": "Building sites", "shared": true},
      {"id": "lot_2", "group": "lot", "at": [5.1, 0.1, 1.5, 2], "shared": true},
      {"id": "lot_3", "group": "lot", "at": [6.7, 0.1, 1.5, 2], "shared": true},
      {"id": "sky_used", "at": [0, 0, 1, 1], "hidden": true, "shared": true},
      {"id": "street", "at": [0.1, 2.5, 8.5, 2], "label": "My street", "spread": true, "active": true}
    ]},
    "list": [
      {"id": "sun", "label": "Sun", "tags": ["weather"], "copies": 3},
      {"id": "rain", "label": "Rain", "tags": ["weather"], "copies": 2, "changes": {"price": 1}},
      {"id": "saw", "label": "Sawmill", "tags": ["building", "wood"], "copies": 4, "data": {"cost": 2},
        "changes": {"price": {"amount": -1, "if": [{"type": "card", "tag": "wood"}]}}},
      {"id": "house", "label": "House", "tags": ["building", "wood"], "copies": 6, "data": {"cost": 3, "beauty": 2}},
      {"id": "market", "label": "Market", "tags": ["building"], "copies": 3, "data": {"cost": 4, "beauty": 1},
        "effects": [{"when": "signal", "signal": "built", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]},
      {"id": "toll", "label": "Toll house", "tags": ["building"], "copies": 2, "data": {"cost": 3, "beauty": 1},
        "effects": [{"when": "signal", "signal": "built", "who": "all_others", "do": [{"action": "add", "counter": "coins", "amount": 1}]}]}
    ]
  },
  "counters": {"coins": {"label": "Coins", "min": 0, "start": 3}},
  "formulas": {"price": {"data": "cost", "min": 1}},
  "flow": {
    "rounds": 6,
    "turn": [
      {"action": "deal", "from": "depot", "to": {"groups": ["lot"]}, "log": ""},
      {"action": "add", "counter": "coins", "amount": 2},
      {"action": "play", "place": {"groups": ["lot"]}, "to": "street", "text": "What do you build?", "note": "Costs {formula:price}",
        "log": "builds the card {label}", "skip": "I don't build",
        "if": [{"type": "compare", "value": {"counter": "coins"}, "min": {"formula": "price"}}],
        "do": [
          {"action": "add", "counter": "coins", "amount": {"formula": "price", "times": -1}},
          {"action": "signal", "signal": "built"}
        ]},
      {"action": "move_cards", "from": "sky", "to": "sky_used", "count": 1}
    ]
  },
  "scoring": [{"type": "value", "value": {"stack": "street", "data": "beauty"}, "label": "Beauty of the street"}]
}
```

In the example a building costs `price`: its `cost`, at least 1. The **Sawmill** takes 1 off the price of wood cards for
whoever owns it, the **Rain** raises it by 1 for everyone while it is the front card of the **Sky**. Whoever has a
**Market** gets a coin when they build, whoever has a **Toll house** when someone else builds.

- `active` of a place: with `true` all the cards in it count, with `"front"` only the front one. A place each player has
  concerns its owner, a `shared` place concerns everyone. As soon as the card leaves it stops counting.
- `changes` of a card: `{"<formula>": …}`. The formula is in `formulas` (page **When a box can be marked**, **Values
  and counters**); the quantity is a number, a value, `{"amount": …, "if": […]}` if it only counts under some conditions, or a
  list of these. In `if` the card `"here"` is the one whose price is asked, not the one that changes it.
- `effects` of a card: written like the effects of the game (page **Effects, actions and powers**), with `when`, `if` and
  `do`: a counter that changes, a marked box, a round that begins, a signal.
- The action `signal` tells every card and every effect that something the game gives a name to has happened
  (`"signal": "built"`); effects with `"when": "signal"` and the same name hear it. Put it at the point of the turn where it
  happens: in the `do` of `play` the effects also know which card was played (`{"type": "card", "place": "here", …}`).
- `who`, in an effect or in an entry of `changes`, says whose: without it, the card owner's; with `"all_others"` the other
  players' (here the **Toll house**); with `"all"` everyone's. The actions are always done by the card's owner, on their own
  sheet; `{"asker": true}` is the seat of whoever set the effect off. In a game played all together `who` can't be used in
  effects.
- `"this"` is the card carrying the effect: for example `{"action": "move_cards", "card": "this", "from": "this", "to":
  "discard"}` discards it once it has done its job, and `{"data": "power", "card": "this"}` reads one of its numbers. It also
  works in the actions a card carries in `do`.
- Effects happen on their own and at once, so they can't offer a choice. For a reaction with a choice, look at the cards one
  by one at the point of the turn where it matters: `{"action": "each", "cards": "street", "do": [{"action": "run", "card":
  "here", "part": "after_building"}]}`; to let the others answer, do the same inside an `ask`.
- Each face of a card can have its own `effects` and `changes`, which replace the card's.

### Tiles with lines

Roads, channels, pipes, tracks: tiles with a line going from one side to another, laid one after the other until they reach
some stops. They go in `tiles` like the others (above, **Tiles**), but instead of `sides` they have `tracks` or `stop`,
they don't pass through a hand and they can replace a tile already laid. The engine knows where each line goes and finds
the most valuable routes by itself.

```json
{
  "counters": {
    "flag": {"label": "Flags", "scope": "zone", "shared": true, "show": {"look": "star", "color": "#2f4b7c", "area": [0.3, 0.3, 0.4, 0.4]}},
    "water": {"label": "Water"},
    "flowing": {"scope": "shared"},
    "lead": {"scope": "shared", "start": -1}
  },
  "cards": {
    "table": {"columns": 8, "rows": 5, "places": [
      {"id": "shop", "at": [6.2, 0.2, 1.6, 2.2], "label": "Pumps", "cards": ["big", "medium", "small"], "counted": true, "shared": true},
      {"id": "mine", "at": [6.2, 2.6, 1.6, 2.2], "label": "Yours", "private": true, "total": true}
    ]},
    "list": [
      {"id": "small", "label": "Small pump", "value": 2, "tags": ["pump"]},
      {"id": "medium", "label": "Medium pump", "value": 2, "tags": ["pump"]},
      {"id": "big", "label": "Big pump", "value": 3, "tags": ["pump"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 6, "rows": 5, "at": [0, 0, 6, 5], "colors": ["#e3ecd2", "#cfdcb8"]},
    "shared": true,
    "nets": ["flag"],
    "list": [
      {"zone": "grid_c1_r1", "label": "Straight channel", "tracks": [[0, 2]], "copies": 8},
      {"zone": "grid_c2_r1", "label": "Bent channel", "tracks": [[0, 1]], "copies": 8},
      {"zone": "grid_c3_r1", "label": "Fountain", "stop": {"sides": [0, 2], "points": 10, "slots": 1}, "copies": 6, "tags": ["well"]},
      {"zone": "grid_c4_r1", "label": "Big fountain", "stop": {"sides": [0, 1, 2], "points": 30, "slots": 2}, "copies": 2, "over": ["grid_c3_r1"], "tags": ["well"]}
    ]
  },
  "flow": {"players": "turns", "rounds": 8, "next": {"counter": "lead"}, "turn": [
    {"action": "if", "if": [{"type": "compare", "value": {"written": "flag"}, "max": 0}], "then": [
      {"action": "lay", "tiles": ["grid_c3_r1"], "button": "Start here", "do": [{"action": "set", "counter": "flag", "amount": 1}]}
    ]},
    {"action": "lay", "tiles": ["grid_c1_r1", "grid_c2_r1", "grid_c3_r1", "grid_c4_r1"], "net": "flag", "within": 3, "skip": "No channel", "do": [
      {"action": "lay", "tiles": ["grid_c1_r1", "grid_c2_r1", "grid_c3_r1"], "net": "flag", "after": true, "skip": "No more channels"}
    ]},
    {"action": "touch", "groups": ["table"], "mark": false, "skip": "No flag", "conditions": [
      {"type": "tile", "tag": "well"}, {"type": "counter", "counter": "flag", "max": 0}, {"type": "linked", "net": "flag", "free": 1}
    ], "do": [{"action": "set", "counter": "flag", "amount": 1}]},
    {"action": "move_cards", "from": "shop", "to": "mine", "count": 1},
    {"action": "routes", "net": "flag", "runs": {"cards": "mine"}, "counter": "flowing"},
    {"action": "add", "counter": "water", "amount": {"counter": "flowing"}},
    {"action": "set", "counter": "lead", "amount": -1},
    {"action": "if", "if": [{"type": "counter", "counter": "flowing", "min": 60}, {"type": "compare", "value": {"stack": "mine", "read": "best", "tag": "pump"}, "min": 3}], "then": [{"action": "set", "counter": "lead", "amount": {"seat": true}}]}
  ]},
  "scoring": [{"type": "counter", "counter": "water", "points": 1, "label": "Water"}]
}
```

The tiles:

- `tracks`: the lines, each with the two sides it joins (numbered as in `sides`, with the tile upright): `[[0, 2]]` goes
  from top to bottom, `[[0, 2], [1, 3]]` are two lines that cross without touching.
- `stop` (instead of `tracks`): a stop in the middle of the tile, with a line to each side in `sides`. `points` is what it's
  worth to those passing through; `slots` how many markers fit there (0 by default); with `end`: `false` a route passes
  through but can't start or finish there.
- `copies`: how many there are in all; without it, they never run out.
- `over`: the tile only goes in place of one of these (their `zone`). The lines that were there must stay, and the removed
  tile is available again.
- `on`: the conditions on the cell where it can go (e.g. `[{"type": "counter", "counter": "soil", "min": 1}]`).
- `tags`: any labels you like, for the `tile` condition.

A line can't run off the table, and two lines meeting on a side join up. Two neighbouring tiles don't have to match.

The nets: `nets` lists some counters per box (page **Effects, actions and powers**, **Counters per box**). A cell with the
counter at 1 or more has a marker of that net; the net is everything you can reach from there by following the lines. You
can't go past a stop whose places (`slots`) are all taken by markers of other nets: you can only arrive there.

The table:

- `at` (in the `table` of `tiles`): `[x, y, width, height]`, where the grid is when there are cards too. Only with `at` can
  tiles and cards (`cards`) be together, on a single table.
- `colors`: two colors for the cells, alternating like on a checkerboard.
- `label` (in the `table` of `tiles`): the name of the table cells for the players, as in **What happened** (**Garden, row 2,
  column 3**); without it, **Table**.
- `shared`: `true` = the same thing for all players, only when taking turns. It works for the tiles (in `tiles`), for a card
  place and for a counter per box. Without it, everyone has their own table.
- `private` (of a card place): the others only see the backs. `counted`: shows how many cards there are.

The actions:

- `{"action": "lay", "tiles": ["grid_c1_r1"]}` waits for the player to lay one of those tiles, with a button for each one
  that has a place; you try it out and turn it like the others. `net`: it must carry on a line of that net or, when
  replacing another tile, be part of it. `within` (a value): a stop can be replaced only if the net gets there counting at most
  that many stops, the starting one included. `conditions`: more conditions on the cell. `after`: `true` = only at the end of
  the tile just laid. `do`: the actions afterwards, with `"touched"` = the tile's cell. `button`, `skip` and `skip_do` are
  those of the tiles; if none has a place the action is skipped.
- `{"action": "routes", "net": "flag", "runs": [2, 3], "counter": "flowing"}` finds the routes that are worth the most
  together and writes the total in the counter; they stay drawn on the table until the end of the turn. `runs` says how many stops
  each route can touch at most (6 routes at most) or, with `{"cards": "mine"}`, one route for each card in those places,
  as long as its value. A route goes from one stop to another, passes through at least one marker of the net and counts
  each stop once; two routes can meet at a stop, but never use the same line.

The conditions look at the cell being checked, or at the one of `zone`:

- `{"type": "tile"}`: there is a tile; with `tiles` one of those, with `tag` one with that label, with `"empty": true`
  none.
- `{"type": "linked", "net": "flag"}`: the net reaches the tile; with `within` in at most that many stops, with `free` if at
  least that many places have no marker.

The turn order: `next` (in the `flow`, only when taking turns) is a value, the seat at the table of who plays next (0 the
first); below zero, it's the following player's turn.

In the example everybody builds channels on the same table. On the first turn you lay a fountain with your flag; then, every turn, you
extend the line by up to two tiles, or enlarge a fountain, you can put a flag on a fountain you have reached, and you take a
pump. Each pump carries water along one route, and whoever carries at least 60 with the big pump plays another turn right away.

### Tile corners and walking pieces

Where three hexagonal tiles (or four square ones) meet there is a meeting point: a game can look at what each tile has in
that corner and put something there. And a piece can walk along the drawn roads, from one tile to the next.

```json
{
  "counters": {"hive": {"label": "Hives", "scope": "zone", "show": {"look": "star", "color": "#b07a10"}}},
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "bag", "at": [7.2, 0.2, 1.6, 2.6], "label": "Bag", "cards": {"tag": "bed"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "at": [7.2, 3.6, 1.6, 2.6], "label": "To lay"},
      {"id": "compost", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Avenue", "zone": "grid_c1_r1", "tags": ["bed"]},
      {"id": "b", "label": "Bend", "zone": "grid_c2_r1", "tags": ["bed"]},
      {"id": "c", "label": "Fork", "zone": "grid_c3_r1", "tags": ["bed"]}
    ]
  },
  "tiles": {
    "table": {"grid": "hex", "columns": 7, "rows": 6, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Avenue", "sides": ["path", "grass", "grass", "path", "grass", "grass"], "parts": [[0, 3]],
        "corners": ["rose", "lily", "lily", "rose", "", "lily"]},
      {"zone": "grid_c2_r1", "label": "Bend", "sides": ["path", "grass", "path", "grass", "grass", "grass"], "parts": [[0, 2]],
        "corners": ["lily", "rose", "rose", "", "lily", "rose"]},
      {"zone": "grid_c3_r1", "label": "Fork", "sides": ["path", "grass", "path", "grass", "path", "grass"], "parts": [[0, 2, 4]],
        "corners": ["rose", "rose", "lily", "lily", "rose", "lily"]}
    ]
  },
  "tokens": {
    "walker": {"label": "Gardener", "picture": "grid_c4_r1", "size": 0.2},
    "trace": {"label": "Where they come from", "color": "#8a6a3d", "size": 0.07}
  },
  "flow": {"players": "turns", "rounds": 3, "turn": [
    {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
    {"action": "if", "if": [{"type": "compare", "value": {"tokens": "walker"}, "min": 1}], "then": [
      {"action": "lay", "from": "next", "auto": true, "must": true, "conditions": [{"type": "along", "token": "walker", "behind": {"token": "trace"}}],
        "skip": "It doesn't fit", "skip_do": [{"action": "move_cards", "from": "next", "to": "compost"}], "do": [
        {"action": "move_token", "kind": "trace", "to": {"token": "walker"}},
        {"action": "move_token", "kind": "walker", "to": "touched"},
        {"action": "touch", "groups": ["corners"], "mark": false, "skip": "No hive",
          "conditions": [{"type": "corner", "word": "rose", "min": 2, "tile": {"token": "walker"}}],
          "do": [{"action": "add", "counter": "hive", "amount": 1, "zone": "touched"}]}
      ]}
    ], "else": [
      {"action": "lay", "from": "next", "auto": true, "button": "Start here", "do": [
        {"action": "put_token", "kind": "trace", "zone": "touched"},
        {"action": "put_token", "kind": "walker", "zone": "touched"}
      ]}
    ]}
  ]},
  "scoring": [{"type": "value", "value": {"written": "hive"}, "label": "Hives"}]
}
```

- `corners` (of a tile in `tiles`): what is in each corner, with words of your choice (`""` = nothing), clockwise, as many
  as the sides. The first is the corner where side 0 starts: the top left one, both in hexagons and in squares. Corners
  don't have to match. If a tile has them, every meeting point of the table is a small round box of the group `corners`:
  it can be tapped with `touch` and has its own counters per box.
- `{"type": "corner", "word": "rose", "min": 2}`: at the meeting point at least `min` tiles (1 by default) have that word.
  With `tile` (a spot) one of them is the tile of that box.
- `{"type": "corner", "words": ["rose", "rose", "lily"]}`: the tiles around the point are as many as the words and say them in
  this order, clockwise, starting from any of them. Here too you can add `tile`.
- `{"corners": {"token": "walker"}}` is the selection of the meeting points of a box, clockwise from the first (page
  **Effects, actions and powers**, **Spots and selections of boxes**), with `if` too.
- `{"type": "along", "token": "walker"}`: the box is next to the piece's, on a side its road reaches, with or without a
  tile. The roads are the `parts` of the tile, or its lines. With `behind` (a spot: the box the piece comes from) only the
  road coming from there counts: useful when a tile has more than one road.
- `lay` with `from` instead of `hands`: the tiles are the cards of that place on the table, the ones with the `zone` of a
  tile. Once laid, the card is gone; with `skip` it stays where it is, and `skip_do` moves it.
- More entries of `lay`, with `hands` or with `from`: `conditions` (more conditions on the box), `do` (the actions after
  laying it, with `"touched"` = its box), `auto`: `true` (the tile shows up already tried in the first place where it
  fits), `must`: `true` (the `skip` button is only there if the tile doesn't fit anywhere), `turn` (a value: the tile can
  only be laid turned this way, in quarter turns clockwise on squares and sixths on hexes; 0 = as drawn), `now`: `true`
  (with `auto`: the tile goes straight to the first place where it fits, with no taps or button; if it fits nowhere the
  action moves on and the card stays where it is). E.g. a row of cards laid one next to the other:
  `{"action": "lay", "from": "hand", "into": "row", "auto": true, "now": true}`.
- `{"side": "touched", "from": {"token": "walker"}}` (a value, on the table): on which side of the box `from` the other box
  lies, from 1 = top, then clockwise (up to 4 on squares, 6 on hexes); 0 if they are not next to each other. With `turn`
  it lays a tile with its bottom side toward whoever arrives: `"turn": {"side": "touched", "from": {"token":
  "walker"}, "plus": -1}`.
- `follow` (in the `table` of `tiles`): `true` = when a tile reaches the edge, everything on the grid moves together back to
  the middle, as long as there is room. It doesn't work with `shared`.
- `picture` (of a piece in `tokens`): a box of the sheet; its drawing goes inside the round piece.

In the example, every turn you draw a flower bed and lay it at the end of the gardener's path, and the gardener walks onto it.
Where two roses meet in a corner of the new bed you can put a hive, and each hive is worth a point.

### Tiles with several boxes

A tile can cover several boxes of the table, each with something of its own, and it can be laid **on top of** the ones already
there, like overlapping cards. In each box only what you can see counts: the last tile laid there.

```json
{
  "counters": {
    "thread": {"label": "Thread"},
    "lint": {"label": "Dust", "scope": "zone", "max": 6, "show": {"look": "die", "color": "#8a6a3d"}}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "basket", "at": [7.2, 0.2, 1.6, 2], "label": "Basket", "cards": {"tag": "cloth"}, "shuffle": true, "down": true, "counted": true},
      {"id": "left", "at": [7.2, 2.5, 1.6, 2], "group": "hand", "label": "To sew"},
      {"id": "right", "at": [7.2, 4.8, 1.6, 2], "group": "hand", "label": "To sew"},
      {"id": "scraps", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Roses", "zone": "grid_c1_r1", "tags": ["cloth"], "copies": 2},
      {"id": "b", "label": "Tear", "zone": "grid_c2_r1", "tags": ["cloth"], "copies": 2},
      {"id": "c", "label": "Patch", "zone": "grid_c3_r1", "tags": ["cloth"], "copies": 2}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 8, "rows": 8, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Roses", "cells": [["rose", "hole"], ["patch", "rose"]]},
      {"zone": "grid_c2_r1", "label": "Tear", "cells": [["hole", "patch"], ["hole", "rose"]]},
      {"zone": "grid_c3_r1", "label": "Patch", "cells": [["patch", "patch"], ["rose", ""]]}
    ]
  },
  "flow": {"players": "turns", "rounds": 4, "turn": [
    {"action": "deal", "from": "basket", "to": {"groups": ["hand"], "if": [{"type": "card", "empty": true}]}},
    {"action": "lay", "from": ["left", "right"], "modes": ["cover", "beside"],
      "cover": [
        {"put": ["patch"], "on": ["hole", "patch"]},
        {"put": ["rose"], "on": ["rose"]},
        {"put": ["hole"], "on": ["hole"], "if": [{"type": "counter", "counter": "lint", "max": 0}]}
      ],
      "must": true, "skip": "It doesn't fit", "skip_do": [{"action": "move_cards", "from": "touched", "to": "scraps"}],
      "do": [
        {"action": "add", "counter": "thread", "amount": {"laid": "covered", "plus": {"laid": "matched"}}},
        {"action": "set", "counter": "lint", "amount": 0, "zones": {"groups": ["table"], "if": [{"type": "tile", "last": true}]}},
        {"action": "add", "counter": "lint", "amount": 1, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["hole"], "last": false}]}}
      ]}
  ]},
  "scoring": [
    {"type": "value", "value": {"counter": "thread"}, "label": "Thread"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "words": ["rose"], "next_to": ["rose"]}]}, "times": 2}, "label": "Roses together"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "words": ["hole"]}]}, "times": -1}, "label": "Holes"}
  ]
}
```

The tiles and their table:

- `cells` (of a tile in `tiles`, instead of `sides`): the boxes it covers, row by row from the top, each with a word of
  your choice; `""` = nothing there. The rows all have the same length, 8 × 8 at most. The drawing of the `zone` is split into
  your choice; `""` = nothing there. The rows all have the same length, 5 × 5 at most. The drawing of the `zone` is split into
  equal parts, one per box. Either all the tiles have `cells` or none, and only on squares.
- `ratio` (in the `table` of `tiles`, only with squares): how many times a box is as tall as it is wide, from 0.5 to 4 (1 by
  default). Use it when the tiles are rectangular: then they can only be turned upside down.
- `turns` (in `tiles`): the allowed turns, in clockwise quarter turns. All of them by default; `[0]` = always upright, `[0, 2]` =
  upright or upside down.
- `mirror` (of a tile with `cells`): the box of the sheet with the drawing of the other face, as when you turn over a tile
  printed on both sides (the drawing is mirrored left to right). Then the tile can also be laid on its other face: its boxes
  are mirrored, and that drawing is shown. Without it, the tile turns but is never turned over.

Laying a tile (the other entries of `lay` work as usual):

- `modes`: how it can be laid, in order; the second way only counts if there is no place with the first. `"cover"` (the default):
  it covers at least one box already covered, and the rest can stick out onto the empty table. `"beside"`: it covers nothing and
  at least one of its boxes touches, side by side, a box with the same word. `"free"`: it covers nothing and goes anywhere, even
  far from the others. The first tile goes in the middle of the table, except with `"free"`.
- `cover`: what can go on top of what. Each entry says that the words of `put` go on the words of `on`, with `if` only when those
  conditions hold in the covered box. A word goes on another if at least one entry allows it; every covered box must be
  fine.
- `most` (in an entry of `cover`, optional): the entry counts for at most that many boxes of the same tile, a number or a
  value (e.g. `{"counter": "patches_left"}`); the boxes another entry without `most` allows don't count. With
  `{"put": ["rose", "hole"], "on": ["rose", "hole"], "most": 1}` a tile can cover only one word different from its own.
- `from` can be a list of places: the tile is chosen among the cards of all of them, for example a hand in plain sight. The
  player taps the card itself on the table, or its button.

The player taps a box the tile has to cover; tapping it again moves or turns the tile, until the button is pressed.
The tile being tried lies on top of the others; the bottom right corner of each box shows in small what it covers, with its
die if there is one.

A tile printed on both sides (the back is its picture mirrored), drawn from the bag and laid anywhere without covering
others:

```json
{
  "tiles": {
    "table": {"grid": "square", "columns": 6, "rows": 6, "at": [0, 0, 6, 6]},
    "list": [{"zone": "grid_c1_r1", "label": "Hook", "mirror": "grid_c2_r1", "cells": [["tile", ""], ["tile", "tile"]]}]
  },
  "tables": {"bag": {"label": "Bag", "draw": true, "rows": [{"tile": "grid_c1_r1", "copies": 6}]}},
  "hands": {"hand": {"label": "Hand", "from": "bag", "max": 1}},
  "flow": {"players": "turns", "rounds": 6, "turn": [{"action": "table", "table": "bag", "into": "hand"},
    {"action": "lay", "hands": ["hand"], "modes": ["free"]}]}
}
```

Looking at the boxes:

- `{"type": "tile", "words": ["rose"]}`: one of those words can be seen in the box. With `next_to` one of those is in view beside it (not
  diagonally); with `last` the box belongs (`true`) or doesn't belong (`false`) to the last tile laid.
- The value `{"laid": "covered"}`, in the `do` actions of a `lay`, is how many boxes the tile covered;
  `{"laid": "matched"}` how many of its sides touch a box with the same word.

In the example you sew a quilt: every turn you choose one of two pieces of cloth and lay it on top of the others. Patches
cover holes, roses only other roses, holes only holes without dust; if that can't be done, the cloth goes beside, and if it
doesn't fit there either it's thrown away. Each covered box is a point of thread, the holes still in view gather dust, and at
the end the roses next to each other and the holes count.

### Squares to complete

Tiles with several boxes can also go **beside or partly on top of** the others, as long as one of their things touches a thing
already in view, and four boxes in a square can make a figure that makes something happen: three signs around a lantern, for
example, light it.

```json
{
  "counters": {
    "shine": {"label": "Lit lanterns"},
    "light": {"label": "Light", "scope": "zone", "show": {"look": "circle", "color": "#e0a800"}}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "deck", "at": [7.2, 0.2, 1.6, 1.6], "label": "Deck", "cards": {"tag": "glass"}, "shuffle": true, "down": true, "counted": true},
      {"id": "hand", "at": [7.2, 2.2, 1.6, 1.6], "label": "To lay"},
      {"id": "used", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Moon", "zone": "grid_c1_r1", "tags": ["glass"], "copies": 3},
      {"id": "b", "label": "Sun", "zone": "grid_c2_r1", "tags": ["glass"], "copies": 3},
      {"id": "c", "label": "Star", "zone": "grid_c3_r1", "tags": ["glass"], "copies": 3}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 7, "rows": 7, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Moon", "cells": [["moon_blue", "lamp"], ["lamp", "sun_red"]]},
      {"zone": "grid_c2_r1", "label": "Sun", "cells": [["sun_blue", "lamp"], ["lamp", "star_green"]]},
      {"zone": "grid_c3_r1", "label": "Star", "cells": [["star_red", "lamp"], ["lamp", "moon_green"]]}
    ],
    "traits": {"moon_blue": ["moon", "blue"], "sun_red": ["sun", "red"], "sun_blue": ["sun", "blue"],
      "star_green": ["star", "green"], "star_red": ["star", "red"], "moon_green": ["moon", "green"]}
  },
  "flow": {"players": "turns", "rounds": 8, "turn": [
    {"action": "if", "if": [{"type": "compare", "value": {"round": true}, "min": 5, "max": 5}], "then": [
      {"action": "clear_tiles"},
      {"action": "set", "counter": "light", "amount": 0, "zones": {"groups": ["table"], "if": [{"type": "counter", "counter": "light", "min": 1}]}},
      {"action": "move_cards", "from": "used", "to": "deck"},
      {"action": "shuffle_cards", "place": "deck"}
    ]},
    {"action": "deal", "from": "deck", "to": "hand"},
    {"action": "lay", "from": "hand", "into": "used", "modes": ["any"], "partial": true,
      "link": {"put": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"],
        "to": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"]},
      "cover": [{"put": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green", "lamp"],
        "on": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green", "lamp"],
        "if": [{"type": "counter", "counter": "light", "max": 0}]}],
      "must": true, "skip": "It doesn't fit", "skip_do": [{"action": "move_cards", "from": "touched", "to": "used"}],
      "do": [
        {"action": "add", "counter": "shine", "amount": {"zone_count": {"groups": ["table"], "if": [
          {"type": "tile", "words": ["lamp"], "square": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"], "set": true},
          {"type": "counter", "counter": "light", "max": 0}]}}},
        {"action": "set", "counter": "light", "amount": 1, "zones": {"groups": ["table"], "if": [
          {"type": "tile", "words": ["lamp"], "square": ["moon_blue", "sun_red", "sun_blue", "star_green", "star_red", "moon_green"], "set": true},
          {"type": "counter", "counter": "light", "max": 0}]}}
      ]}
  ]},
  "scoring": [{"type": "counter", "counter": "shine", "points": 1, "label": "Lit lanterns"}]
}
```

Laying the tile (on top of what **Tiles with several boxes** says):

- `modes`: `"any"` = the tile may cover or not; what it covers must be allowed by `cover`.
- `link`: `{"put": [...], "to": [...]}`: a box of the tile with a word of `put` must touch, side by side (not diagonally),
  a box outside the tile where a word of `to` is in view. It counts in every mode, except for the first tile.
- `partial`: `true` = the tile can't cover a tile already laid entirely (all of its boxes together): it covers it only in part.
- `into` (with `from`): the card laid goes into that place (usually hidden) instead of disappearing, so it can be taken back later.
  With `skip` the chosen card moves in front of the others in its place: `skip_do` moves it with `"count": 1`.
- `{"action": "clear_tiles"}` removes every tile from the table; the next tile goes in the middle again. Per-box counters stay as
  they are: reset them with a `set` action.

Looking at the squares:

- `traits` (in `tiles`): the traits of each word, `{"<word>": [<trait>, …]}`, with lists of the same length (e.g. shape and colour).
- `{"type": "tile", "words": ["lamp"], "square": [...]}`: `lamp` is in view in the box and the box is in a square of 2 × 2
  boxes where a word of `square` is in view in the other three.
- `set`: `true` = for every trait of `traits`, those three words are all the same or all different (three moons, or moon, sun and
  star; and three equal colours or all different).

In the example you lay tiles: every turn you draw a tile and lay it beside or partly on top of the others, with a
sign next to a sign already in view; never on a lit lantern. Every lantern closed in a square by three signs all the same or all
different, in shape and in colour, lights up and is worth a point. At the start of the fifth round the table is cleared and the
tiles go back into the deck.

### Covered tiles

A tile can lie covered: its back shows, it has no roads or tags and its name stays hidden until it is uncovered. The
back is a sheet box, `back` in `tiles`. On the tile table neighbouring boxes (side by side, not diagonally) are linked:
there `distance` and `around` work too (page **Effects, actions and powers**).

```json
{
  "counters": {"roses": {"label": "Roses"}},
  "cards": {
    "table": {"columns": 7, "rows": 6, "places": [
      {"id": "bag", "at": [5.2, 0.2, 1.6, 1.6], "label": "Bag", "cards": {"tag": "bed"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Avenue", "zone": "grid_c1_r1", "tags": ["bed"]},
      {"id": "b", "label": "Bend", "zone": "grid_c2_r1", "tags": ["bed"]},
      {"id": "c", "label": "Crossing", "zone": "grid_c3_r1", "tags": ["bed"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 5, "rows": 5, "at": [0, 0, 5, 5]},
    "back": "grid_c4_r1",
    "list": [
      {"zone": "grid_c1_r1", "label": "Avenue", "sides": ["x", "x", "x", "x"], "parts": [[0, 2]], "tags": ["rose"]},
      {"zone": "grid_c2_r1", "label": "Bend", "sides": ["x", "x", "x", "x"], "parts": [[0, 1]]},
      {"zone": "grid_c3_r1", "label": "Crossing", "sides": ["x", "x", "x", "x"], "parts": [[0, 1, 2, 3]], "tags": ["rose"]}
    ]
  },
  "tokens": {"walker": {"label": "Gardener", "picture": "grid_c5_r1", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 6,
    "setup": [
      {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "auto": true, "button": "Start", "do": [{"action": "put_token", "kind": "walker", "zone": "touched"}]}
    ],
    "turn": [
      {"action": "choose", "options": [
        {"id": "hide", "label": "Covered bed", "if": [{"type": "compare", "value": {"stack": "bag", "read": "count"}, "min": 1}], "do": [
          {"action": "move_cards", "from": "bag", "to": "next", "count": 1},
          {"action": "lay", "from": "next", "down": true, "auto": true, "conditions": [{"type": "distance", "token": "walker", "at_most": 1}]}
        ]},
        {"id": "show", "label": "Uncover a bed", "do": [
          {"action": "lay", "flip": true, "skip": "Nothing", "conditions": [{"type": "distance", "token": "walker", "at_most": 1}]}
        ]},
        {"id": "walk", "label": "Walk", "do": [
          {"action": "touch", "groups": ["table"], "mark": false, "skip": "Stay here",
            "conditions": [{"type": "along", "token": "walker", "both": true}, {"type": "tile", "down": false}],
            "do": [
              {"action": "move_token", "kind": "walker", "to": "touched"},
              {"action": "if", "if": [{"type": "tile", "tag": "rose", "zone": "touched"}], "then": [{"action": "add", "counter": "roses", "amount": 1}]}
            ]}
        ]},
        {"id": "cover", "label": "Turn a bed over", "do": [
          {"action": "touch", "groups": ["table"], "mark": false, "skip": "Nothing",
            "conditions": [{"type": "tile"}, {"type": "distance", "token": "walker", "at_least": 1, "at_most": 1}],
            "do": [{"action": "turn_tile", "zone": "touched"}]}
        ]}
      ]}
    ]},
  "scoring": [{"type": "counter", "counter": "roses", "points": 1, "label": "Roses"}]
}
```

- `back` (in `tiles`): the sheet box with the back, the same for every tile. Everything that covers needs it.
- `tags` (of a tile in `list`): tags of the whole tile, to look at with the `tile` condition and `tag`.
- `lay` with `down`: `true` puts the tile down covered: the player only chooses where, not how it is turned, and does not
  see it.
- `lay` with `flip`: `true` takes no tile from a hand or a place: the player taps a covered tile on the table (where the
  `conditions` hold), then taps it again to turn it as they like; the button uncovers it there. What shows when it is
  uncovered is new: the move cannot be undone.
- `{"action": "turn_tile", "zone": "touched"}`: turns the tile in that box (a place) to its other side; with `down`:
  `true` it covers it, with `down`: `false` it uncovers it. It stays turned as it was.
- In the `tile` condition, `down`: `true` means the box has a covered tile, `false` an uncovered one. A covered tile never
  has the `tiles`, tags or words the condition asks for.
- In the `along` condition, `both`: `true` also wants the box's tile to have the road on the piece's side, so one only
  passes where the roads go on.

In the example the gardener walks among covered and uncovered beds. Each turn a covered bed goes next to them, one is
uncovered and turned as it suits, they walk where the paths go on (each bed with roses is worth a point) or a nearby bed
is turned over.

### Tiles to move

Multi-box tiles already on the table can be moved during the game, for example two rows of overlapping tiles, where a
free tile is taken and slid onto the other row. The table's boxes are the places of conditions and per-box counters, so
you also need `cards` with the table (above, **Cards on the table**), as in the example.

```json
{
  "counters": {
    "level": {"label": "Height", "scope": "zone", "start": -1},
    "reach": {"label": "Steps", "scope": "zone", "start": -1},
    "crumbs": {"label": "Crumbs"},
    "effort": {"label": "Effort"}
  },
  "cards": {
    "table": {"columns": 8, "rows": 6, "places": [
      {"id": "note", "at": [0.2, 4.3, 1.6, 1.4], "label": "Note", "cards": ["n"]}
    ]},
    "list": [{"id": "n", "label": "Note", "zone": "grid_c5_r1"}]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 8, "rows": 2, "ratio": 2, "at": [0, 0, 8, 4]},
    "turns": [0],
    "list": [
      {"zone": "grid_c1_r1", "label": "Low box", "cells": [["1", "1", "2"]]},
      {"zone": "grid_c2_r1", "label": "Middle box", "cells": [["2", "3", "2"]]},
      {"zone": "grid_c3_r1", "label": "Tall box", "cells": [["3", "3c", "1"]]}
    ]
  },
  "tables": {"boxes": {"label": "Boxes", "draw": true, "rows": [{"tile": "grid_c1_r1"}, {"tile": "grid_c2_r1"}, {"tile": "grid_c3_r1"}]}},
  "hands": {"boxes": {"label": "Boxes", "from": "boxes"}},
  "tokens": {"mouse": {"label": "Mouse", "color": "#7a5c3a", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 5,
    "setup": [
      {"action": "repeat", "times": 3, "do": [{"action": "table", "table": "boxes", "into": "boxes"}]},
      {"action": "put_tile", "hand": "boxes", "at": "0_0", "random": true},
      {"action": "put_tile", "hand": "boxes", "at": "2_0", "random": true},
      {"action": "put_tile", "hand": "boxes", "at": "4_0", "random": true},
      {"action": "put_token", "kind": "mouse", "zone": "0_0"}
    ],
    "parts": {"levels": [
      {"action": "set", "counter": "level", "amount": -1, "zones": {"groups": ["table"], "if": [{"type": "tile", "empty": true}]}},
      {"action": "set", "counter": "level", "amount": 1, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["1"]}]}},
      {"action": "set", "counter": "level", "amount": 2, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["2"]}]}},
      {"action": "set", "counter": "level", "amount": 3, "zones": {"groups": ["table"], "if": [{"type": "tile", "words": ["3", "3c"]}]}},
      {"action": "measure", "counter": "reach", "from": {"token": "mouse"}, "if": [{"type": "counter", "counter": "level", "min": 1}],
        "climb": {"counter": "level", "up": 1, "down": 2}}
    ]},
    "turn": [
      {"action": "shift_tile", "rows": [0, 1], "columns": 2, "overlap": true, "button": "Move here", "skip": "Leave it",
        "conditions": [{"type": "tile", "on_top": true}, {"type": "not", "of": [{"type": "tile", "same": {"token": "mouse"}}]}],
        "do": [{"action": "add", "counter": "effort", "amount": {"laid": "shifted"}}]},
      {"action": "run", "part": "levels"},
      {"action": "touch", "groups": ["table"], "mark": false, "skip": "Stay here",
        "conditions": [{"type": "counter", "counter": "reach", "min": 1}],
        "do": [
          {"action": "move_token", "kind": "mouse", "to": "touched"},
          {"action": "if", "if": [{"type": "tile", "zone": "touched", "words": ["3c"]}], "then": [{"action": "add", "counter": "crumbs", "amount": 1}]}
        ]}
    ]},
  "scoring": [
    {"type": "value", "value": {"counter": "crumbs", "times": 3}, "label": "Crumbs"},
    {"type": "value", "value": {"tile_count": ["0_1", "1_1", "2_1", "3_1", "4_1", "5_1", "6_1", "7_1"]}, "label": "Boxes below"},
    {"type": "value", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "depth": 1, "words": ["3c"]}]}, "times": -1}, "label": "Covered crumbs"},
    {"type": "value", "value": {"counter": "effort", "times": -1}, "label": "Effort"}
  ]
}
```

- `{"action": "put_tile", "hand": "boxes", "at": "0_0", "random": true}`: puts a tile from the hand on the table at once
  (`hands`, with table rows that give the `tile`), with its top left box on `at`, on top of those already there; the first
  one in the hand, or a random one with `random`. With an empty hand nothing happens. It is meant for setting up the table.
- `shift_tile`: the player touches a box showing a tile that no other tile covers and where the `conditions` hold; the
  tile appears shaded in the first place it can go. Touching it again moves it to the next place, touching another box
  moves it to the nearest place that covers that box; the button (`button`, **Move here** by default) puts it there, on top
  of all the others, and does the actions in `do`, with its top left box as `"touched"`. Tiles keep the way they were turned.
  - `rows`: by how many rows it can move, e.g. `[0, 1]` = on the same row or the one below (default `[0]`); a negative
    number goes up.
  - `columns`: by how many columns at most it can move sideways (a value, default 0).
  - `overlap`: `true` wants the tile to cover at least one box already covered by another tile, if there is one in the row
    where it goes.
  - `skip` and `skip_do`: a button to leave it, and the actions it does. If there is nothing to move, the action is skipped.
  - A tile never goes over the box of a piece.
- The value `{"laid": "shifted"}`, in the `do` actions of a `shift_tile`, is by how many columns the tile moved.
- In the `tile` condition: `"on_top": true` wants the tile shown in the box not to be covered by any other in any box
  (`false` the opposite); `depth` looks at the `words` not in sight but that many tiles further down (1 = the one just
  below); `same` (a place) wants the box to show the same tile shown in that place.
- The value `{"tile_count": <choice of boxes>}` is how many tiles cover at least one of those boxes, including tiles
  covered by others.
- The `measure` action with `climb` (page **Effects, actions and powers**, **Measures on the map**) makes a piece walk up and
  down the tiles.

In the example three boxes stand in a row, one on top of the other. Each turn you may slide a free box sideways or into
the row below (the effort is the columns moved), then the mouse walks where it climbs at most one and goes down at most
two; crumbs on top are worth 3 points, those left under a box take one away.

### Doors and straight steps

Tiles with more boxes can have **doors** in their edge: a piece leaves a tile only through them. Inside the tile the piece
goes straight until it bumps into something, like a marble in a maze.

```json
{
  "counters": {
    "seen": {"label": "Already passed", "scope": "zone"},
    "bones": {"label": "Bones"}
  },
  "cards": {
    "table": {"columns": 9, "rows": 7, "places": [
      {"id": "pile", "at": [7.2, 0.2, 1.6, 2], "label": "Rooms", "cards": {"tag": "room"}, "shuffle": true, "down": true, "counted": true},
      {"id": "next", "hidden": true}
    ]},
    "list": [
      {"id": "a", "label": "Kitchen", "zone": "grid_c1_r1", "tags": ["room"]},
      {"id": "b", "label": "Cellar", "zone": "grid_c2_r1", "tags": ["room"]}
    ]
  },
  "tiles": {
    "table": {"grid": "square", "columns": 12, "rows": 12, "at": [0, 0, 7, 7], "follow": true},
    "list": [
      {"zone": "grid_c1_r1", "label": "Kitchen", "cells": [["floor", "bone", "floor"], ["crate", "floor", "floor"], ["floor", "floor", "bone"]],
        "doors": [{"cell": [1, 0], "side": 0}, {"cell": [2, 2], "side": 1, "word": "gate"}]},
      {"zone": "grid_c2_r1", "label": "Cellar", "cells": [["floor", "floor", "floor"], ["bone", "crate", "floor"], ["floor", "floor", "floor"]],
        "doors": [{"cell": [0, 2], "side": 3}, {"cell": [2, 0], "side": 0}]}
    ]
  },
  "tokens": {"dog": {"label": "Dog", "size": 0.3}},
  "flow": {"players": "turns", "rounds": 6,
    "setup": [
      {"action": "move_cards", "from": "pile", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "auto": true, "button": "Let's start"},
      {"action": "touch", "groups": ["table"], "mark": false, "conditions": [{"type": "door"}],
        "do": [{"action": "put_token", "kind": "dog", "zone": "touched"}]}
    ],
    "turn": [
      {"action": "move_cards", "from": "pile", "to": "next", "count": 1},
      {"action": "lay", "from": "next", "must": true, "cover": [{"put": ["floor", "bone", "crate"], "on": ["floor", "bone"]}],
        "door": {"on": [{"type": "tile", "last": true}], "to": [{"type": "tile", "last": true}]},
        "skip": "It doesn't fit", "skip_do": [{"action": "end", "result": "lost"}]},
      {"action": "touch", "groups": ["table"], "mark": false, "skip": "Stay here", "conditions": [{"type": "any", "of": [
          {"type": "slide", "token": "dog", "stop": [{"type": "tile", "words": ["crate"]}], "if": [{"type": "counter", "counter": "seen", "max": 0}]},
          {"type": "door", "toward": {"token": "dog"}, "words": [""]}]}],
        "do": [
          {"action": "repeat", "while": [{"type": "compare", "value": {"zone_count": {"straight": {"token": "dog"}, "to": "touched"}}, "min": 1}], "do": [
            {"action": "move_token", "kind": "dog", "to": {"straight": {"token": "dog"}, "to": "touched", "count": 1}, "line": true},
            {"action": "set", "counter": "seen", "amount": 1, "zone": {"token": "dog"}},
            {"action": "if", "if": [{"type": "tile", "words": ["bone"], "zone": {"token": "dog"}}], "then": [{"action": "add", "counter": "bones", "amount": 1}]}
          ]},
          {"action": "if", "if": [{"type": "compare", "value": {"zone_count": {"straight": {"token": "dog"}, "to": "touched"}}, "max": 0}, {"type": "tile", "last": true, "zone": "touched"}],
            "then": [{"action": "move_token", "kind": "dog", "to": "touched"}]}
        ]}
    ]},
  "scoring": [{"type": "counter", "counter": "bones", "points": 1, "label": "Bones"}]
}
```

The doors:

- `doors` (of a tile in `tiles` with `cells`): the doors of the tile, 16 at most. Each door has `cell`, the box of the
  tile as [column, row] counted from 0, and `side`, the side it opens on: 0 top, 1 right, 2 bottom, 3 left. The side must
  be on the edge of the tile. `word` (optional, `""` by default) names the door, to tell different doors apart. Doors
  turn with the tile; a door covered by another tile is gone.
- `lay` with `door`: `{"on": [<conditions>], "to": [<conditions>]}`: the tile can only go where at least one of its doors
  is over a box where the `on` conditions hold and opens onto a box, outside the tile, where the `to` conditions hold. The
  conditions look at the table before the new tile.

Looking at boxes (conditions of a box of the table):

- `{"type": "door", "toward": <place>, "words": [""]}`: the box shows on its tile and has a door opening onto the place,
  which must be next to it (for example `{"token": "dog"}`, the box of the piece). Without `toward` any door will do; with
  `words` the door must have one of those words (`""` = a door without a name). With `"outside": [<conditions>]` the door
  must open onto a box where those conditions hold.
- `{"type": "slide", "token": "dog", "stop": [<conditions>], "if": [<conditions>]}`: the piece reaches this box going
  straight as far as it can, at least one step. It stops before the edge of the tile in view (doors too: to go through
  them the `door` condition is needed), before a box without a tile, the edge of the table and a box where `stop` holds.
  Every box crossed, the last one included, must have `if`, otherwise that way is closed. With `"from_door": true` only
  the way leading away from a door of the starting box counts. With `"passing": true` it holds for every box the piece
  passes through, not only for the one where it stops: together with `outside` in `door`, a door that opens onto a box
  of the run (to turn into a door without bumping into anything first).

Two more choices of boxes for actions and values (page **Effects, actions and powers**):
`{"straight": <place>, "to": <place>}` are the boxes in a straight line between the two places, without the first, up to
the second included, and `{"outside": <place>}` are the boxes onto which the doors of the box open. With `"count": 1` in `move_token` the piece
takes one step at a time, so each box it passes can be looked at; with `"to": {"outside": "touched"}` it walks up to the
box in front of the touched door.

In the example a dog runs through the rooms. Each turn a room is drawn and put on top of the last one, with a door over
it; then the dog runs straight to a crate or a wall, never passing where it has already been, picking up bones on the way,
or goes through a door without a name into the new room.

### Markers on tiles

Players can put one of their markers on a piece of the tile they have just laid (a stream, a grove, a meadow), if there
is no marker yet in the region of that piece. When the region is closed, whoever has the most markers in it takes the
points and the markers go back to the supply. You need **Tiles** (above) and a counter for each player with their supply
of markers.

```json
{
  "counters": {
    "flags": {"label": "Flags", "start": 4, "min": 0},
    "points": {"label": "Points"}
  },
  "tiles": {
    "table": {"grid": "square", "columns": 9, "rows": 9},
    "shared": true,
    "list": [
      {"zone": "grid_c1_r1", "label": "Stream", "sides": ["water", "grass", "water", "grass"], "parts": [
        {"spots": [0, 2], "tags": ["stream"], "label": "Stream"},
        {"spots": [1], "tags": ["grass"], "label": "Meadow"},
        {"spots": [3], "tags": ["grass"], "label": "Meadow"}
      ]},
      {"zone": "grid_c2_r1", "label": "Grove", "sides": ["wood", "grass", "grass", "grass"], "parts": [
        {"spots": [0], "tags": ["grove", "fruit"], "label": "Grove", "at": [0.5, 0.2]},
        {"spots": [1, 2, 3], "tags": ["grass"], "label": "Meadow", "touches": [0]}
      ]},
      {"zone": "grid_c3_r1", "label": "Well", "sides": ["grass", "grass", "grass", "grass"], "parts": [
        {"spots": [], "around": true, "tags": ["well"], "label": "Well"},
        {"spots": [0, 1, 2, 3], "tags": ["grass"], "label": "Meadow"}
      ]}
    ]
  },
  "tables": {"bag": {"label": "Bag", "draw": true, "scope": "shared", "rows": [
    {"tile": "grid_c1_r1", "copies": 6},
    {"tile": "grid_c2_r1", "copies": 6},
    {"tile": "grid_c3_r1", "copies": 2}
  ]}},
  "hands": {"hand": {"label": "Tile", "from": "bag", "max": 1, "public": true}},
  "flow": {"players": "turns", "rounds": 6, "turn": [
    {"action": "table", "table": "bag", "into": "hand"},
    {"action": "lay", "hands": ["hand"], "must": true, "skip": "Does not fit", "do": [
      {"action": "claim", "tags": ["stream", "grove", "well", "grass"], "supply": "flags", "skip": "No flag"},
      {"action": "settle", "tag": "stream", "counter": "points", "supply": "flags"},
      {"action": "settle", "tag": "grove", "points": 2, "bonus": {"fruit": 1}, "counter": "points", "supply": "flags"},
      {"action": "settle", "tag": "well", "counter": "points", "supply": "flags"}
    ]}
  ]},
  "scoring": [
    {"type": "counter", "counter": "points", "points": 1, "label": "Closed regions"},
    {"type": "value", "value": {"claims": "stream", "closed": false}, "label": "Open streams"},
    {"type": "value", "value": {"claims": "grove", "closed": false, "bonus": {"fruit": 1}}, "label": "Open groves"},
    {"type": "value", "value": {"claims": "well", "closed": false}, "label": "Open wells"},
    {"type": "value", "value": {"claims": "grass", "touching": "grove", "points": 3}, "label": "Meadows"}
  ]
}
```

- More entries of the pieces in `parts` (written as `{"spots": [...], "tags": [...]}`):
  - `label`: the name of the piece for players (in the line that says what to do and in the history); without it, the first label of `tags`.
  - `at`: `[x, y]`, where the marker sits on the upright tile, from 0 to 1 (`[0.5, 0.5]` = in the middle); without it,
    near the side points of the piece. The marker turns with the tile.
  - `around`: `true` for a piece with an empty `spots`, which sits in the middle of the tile and does not continue onto
    the neighbours: it is a region on its own, it includes the tiles around it (diagonals too on squares) and it is
    closed when every cell around it has a tile.
  - `touches`: the pieces of the same tile that the piece touches (their number in `parts`, from 0), for `touching`.
- `{"action": "claim", "tags": [...], "supply": "flags"}` (in the `do` actions of a `lay`): if the player's `supply`
  counter is at least 1 and the tile just laid has a piece with a label from `tags` whose region has no markers, the
  marker appears on the first of those pieces; tapping the tile moves it to the next piece, and the button (`button`,
  **Place here** by default) puts it there and takes 1 from `supply`. `skip` is the button for not putting it. If there
  is no free piece, or the supply is empty, the action is skipped. Markers have the colour of whoever put them.
- `{"action": "settle", "tag": "stream", "counter": "points"}` happens by itself: every closed region with a piece
  labelled `tag` and at least one marker gives its points to whoever has the most markers in it (on a tie to all those
  tied), in their `counter`; then the markers of the region go back to their owners, in the `supply` counter.
  - The points of a region: `points` (1 by default) for each of its tiles, plus `bonus` (`{"fruit": 1}`) for each piece
    of the region with that label. With `touching` (only in the value), instead, `points` for each closed region with that
    label that the region touches, through the `touches` of its pieces.
- The value `{"claims": "stream"}` is the points, counted the same way, of the regions with that label where the player
  has the most markers (`closed`: `true` only closed ones, `false` only open ones); it goes in the scoring entries for the
  regions still holding markers at the end of the game.
- `public` (in `hands`): `true` = the cards or tiles in the hand are not a secret, so when several people play on the
  same device the screen is not passed covered (**Pass to …**).
- `put_tile` (further down, **Tiles to move**) also puts a normal tile in a cell of the table: use it for the starting
  tile.

In the example, each turn you draw a tile and lay it; then you can put a flag on the stream, the grove, the well or a
meadow of the tile. A closed stream is worth one point per tile, a closed grove two plus one per fruit, a well nine when
it has tiles all around. At the end of the game the regions still open with flags count too, and each meadow is worth 3
points for each closed grove it touches.

### Everyone's tiles

On the shared table (`shared`) everyone can book a box with a face-down tile and build on it later, with a face-up
tile: the earlier tile goes back to the hand. Tiles remember who laid them.

```json
{
  "cards": {
    "table": {"columns": 8, "rows": 9, "places": [
      {"id": "hand", "at": [0.1, 7.1, 6.0, 1.8], "label": "Hand", "fan": 6, "private": true, "cards": {"tag": "plot"}, "shuffle": true}
    ]},
    "list": [
      {"id": "well", "label": "Well", "zone": "grid_c1_r1", "tags": ["plot"]},
      {"id": "barn", "label": "Barn", "zone": "grid_c2_r1", "tags": ["plot"]},
      {"id": "mill", "label": "Mill", "zone": "grid_c3_r1", "tags": ["plot"]},
      {"id": "hut", "label": "Hut", "zone": "grid_c4_r1", "tags": ["plot", "home"]}
    ]
  },
  "tiles": {
    "table": {"grid": "hex", "columns": 5, "rows": 5, "radius": 2, "at": [0.1, 0.1, 7.8, 6.8]},
    "shared": true,
    "turns": [0],
    "list": [
      {"zone": "grid_c1_r1", "label": "Well", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["water"]},
      {"zone": "grid_c2_r1", "label": "Barn", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["farm"]},
      {"zone": "grid_c3_r1", "label": "Mill", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["farm"],
        "if": [{"type": "compare", "value": {"zone_count": {"around": "here", "if": [{"type": "tile", "tag": "water"}]}}, "min": 1}]},
      {"zone": "grid_c4_r1", "label": "Hut", "sides": ["x", "x", "x", "x", "x", "x"], "back": "grid_c5_r1", "tags": ["home"]}
    ]
  },
  "flow": {"players": "turns", "rounds": 6, "turn": [
    {"action": "choose", "options": [
      {"id": "plot", "label": "Book a spot", "do": [
        {"action": "lay", "from": "hand", "down": true, "seen": true, "anywhere": true, "conditions": [{"type": "tile", "empty": true}]}
      ]},
      {"id": "build", "label": "Build", "do": [
        {"action": "lay", "from": "hand", "anywhere": true, "fits": true, "replaced": "hand", "conditions": [{"type": "tile", "mine": true, "down": true}]}
      ]},
      {"id": "home", "label": "Build a hut", "do": [
        {"action": "lay", "from": "hand", "tag": "home", "anywhere": true, "tile_if": false, "conditions": [{"type": "tile", "empty": true}]}
      ]}
    ]}
  ]},
  "scoring": [
    {"type": "value", "label": "Huts with company", "value": {"zone_count": {"groups": ["table"], "if": [{"type": "tile", "mine": true, "tag": "home"},
      {"type": "compare", "value": {"variety": {"around": "here"}, "tags": ["water", "farm", "home"]}, "min": 2}]}}},
    {"type": "value", "label": "Wells", "value": {"sum": {"zone_count": {"around": "here", "if": [{"type": "tile", "mine": true, "down": false}]}},
      "zones": {"groups": ["table"], "if": [{"type": "tile", "tag": "water"}]}}},
    {"type": "majority", "label": "Avenue", "points": 3, "ties": false,
      "value": {"zone_count": {"line": "2_2", "toward": "2_1", "if": [{"type": "tile", "mine": true, "down": false}]}}}
  ]
}
```

- `radius` (in `table` of `tiles`, only with `hex`): the table is the hexagon of boxes at no more than that many steps from
  the middle one, instead of the whole rectangle.
- `back` and `if` (of a tile of `list`): the back of that tile, instead of the one of all tiles, and the conditions of the
  box where it can be laid face up (as in `playable`; `"here"` is the box).
- `lay` with `seen`: `true` (together with `down`): the player chooses the tile seeing it, then it goes face down.
- `lay` with `anywhere`: `true`: the tile goes in any box of the table where the `conditions` hold, even far from the
  others or in place of one already laid; the one removed goes back, as a card, to the place `replaced` (in front), or
  leaves the game. A face-up tile goes only where its `if` holds too, except with `"tile_if": false`.
- `lay` with `fits`: `true`: only the tiles that have a spot can be chosen; if none has one the action is skipped. With
  `tag` (and `from`) only the cards with that tag can be chosen. With `quick`: `true` (without `auto`) tapping the space lays
  the tile at once, in the first way it fits, without the button.
- In the condition `tile`, `mine`: `true` means that the tile was laid by whoever owns the sheet being looked at
  (`false`: someone else, or the game). Of a face-down tile you can see whose it is.

In the example each turn you book a spot with a face-down card, build on one of your spots (the mill only next to a
well) or lay a hut wherever you like. A hut is worth one point if there are at least two kinds of tiles around it;
every well gives one point for each of your tiles next to it; whoever has more tiles on the avenue that goes from the
middle box northwards takes 3 points, nobody on a tie.

### A whole game

Alone, on the examples' test sheet (page **Create your game**): roll as long as you dare. Each turn two dice are rolled and their sum goes into the pot; a
double loses the pot and one stamina point; stopping, every 5 in the pot moves the sequence on. Out of stamina, you lose. Not
one line of code for this game: it's all here.

```json
{
  "counters": {
    "stamina": {"label": "Fiato", "start": 5, "min": 0, "max": 5, "show": {"zones": ["penalty_1", "penalty_2", "penalty_3", "penalty_4", "penalty_5"], "count": "missing", "look": "cross"}},
    "pot": {"label": "Bottino", "reset": "turn", "show": {"zone": "score_b", "look": "number"}}
  },
  "flow": {
    "players": "turns",
    "rounds": 16,
    "dice": {"white": {"count": 2}},
    "turn": [
      {"action": "repeat", "do": [
        {"action": "roll", "dice": "white"},
        {"action": "if", "if": [{"type": "dice_double"}], "then": [
          {"action": "set", "counter": "pot", "amount": 0},
          {"action": "add", "counter": "stamina", "amount": -1, "log": "Doppio: bottino perso"},
          {"action": "stop"}
        ]},
        {"action": "add", "counter": "pot", "amount": {"dice": "white", "read": "sum"}},
        {"action": "choose", "text": "Bottino {counter:pot}: continui?", "options": [
          {"label": "Ancora", "do": []},
          {"label": "Mi fermo", "do": [{"action": "mark_next", "group": "sequence", "amount": {"counter": "pot", "divide": 5}}, {"action": "stop"}]}
        ]}
      ]},
      {"action": "mark_next", "group": "round"}
    ],
    "end": [{"if": [{"type": "counter", "counter": "stamina", "max": 0}], "result": "lost", "text": "Senza fiato"}]
  },
  "scoring": [{"label": "C", "type": "threshold", "group": "sequence", "values": [0, 2, 5, 9, 14, 20, 27, 35]}]
}
```

The pot goes back to 0 every turn (`reset`) and shows written in the box `score_b`; lost stamina is crossed out on the
`penalty` boxes. The turn repeats roll and choice until a double or **Mi fermo** leaves the repeat (`stop`); then the
round is marked.


# When a box can be marked

> This page explains the `playable` entry. A game's rules go in the `rules` section of the
> `game.json`, the file the creator program prepares for you (page **The game file and the sheet**).
>
> **Is an AI writing the rules?** This page is already in the text you copy with **Copy for the AI**: you don't
> have to give it separately.
> All the steps are on the page **Writing the rules with an AI**.

The `playable` entry says when a box can be marked by hand. Conditions are written per group (`groups`, for all its
boxes) or per box (`zones`); they all apply together, the group's and the box's. A box without conditions can always be
marked, with a move, as long as it is free.

```json
{
  "playable": {
    "groups": {
      "grid_c1": [{"type": "in_order"}, {"type": "dice", "value": 1}]
    },
    "zones": {
      "grid_c1_r3": [{"type": "dice_double"}]
    }
  }
}
```

In the example, in the column `grid_c1` you mark the first free box with a die showing 1; its third box also needs a
double. During the game the boxes that can be marked with the current dice light up in yellow.

## Order

- `never`: never marked by hand, only by effects (tracks, rewards, penalties).
- `in_order`: only the group's first free box.
- `after_last`: left to right, skipping: no box further along the group is marked (the skipped ones are lost).

```json
[{"type": "never"}]
```

## Dice

- `dice`: you need a die with the value `value`. Optional: `dice` (the indexes of the dice that count, from 0; the
  others don't), `sum` (how many dice added together make the value; `0` = all those that count), `symbol` (a die or a
  card with that symbol, even without `value`).
- `dice_double`: you need a double.
- `row_or_column`: a die shows the number of the box's row or column in the group's grid (rows and columns counted
  from 1, from the top and from the left). Optional `dice` (which dice) and `anywhere` (`true`: if there is no free box
  in the die's row and column, the die is good for all the group's free boxes).
- `nearest`: goes together with `dice`. If a die's number has no free boxes left (e.g. its column is full), the die counts as
  the nearest number that has some; between two equally near, as the one with more free boxes.

```json
[
  {"type": "dice", "value": 7, "sum": 2},
  {"type": "dice", "value": 3, "dice": [0]},
  {"type": "dice", "symbol": "Star"},
  {"type": "row_or_column", "dice": [0], "anywhere": true}
]
```

In the example, one condition per line: two dice add up to 7; the first die (index 0) shows 3; a die or a card with
the symbol **Star**; the first die gives the row or the column.

## Other groups

- `group_complete`: the group `group` must be fully marked.
- `group_open`: the group `group` must **not** be fully marked.
- `min_marked`: you need at least `count` marked boxes in the group `group`.
- `max_marked`: the group (`group`, by default the box's own) has at most `count` marked boxes (`0` = only one box of
  the group gets marked).
- `rounds`: only in those rounds (`rounds`, counting the setup ones).
- `uncovered`: no marked box of the groups `groups` at the same spot of the sheet (boxes on top of each other).

```json
[
  {"type": "group_complete", "group": "grid_c1"},
  {"type": "min_marked", "group": "sequence", "count": 3},
  {"type": "max_marked", "count": 0},
  {"type": "rounds", "rounds": [1, 2]},
  {"type": "uncovered", "groups": ["rock"]}
]
```

In the example, one condition per line: the column `grid_c1` must be full; you need at least 3 marks in `sequence`;
only one box of the group gets marked; only in rounds 1 and 2; there is no marked box of `rock` at the same spot.

## Numbers to write

With `write` a number is written in the box instead of a cross:

- by default a die's value; with `sum` and `dice` as for `dice`, the sum;
- `times`: the number multiplied (e.g. `2` = doubled);
- `face`: the sum of the dice equal to that face;
- `combo`: if the dice make the combination, the points `points` are written (or, without them, the sum of the dice),
  otherwise `0` (the box is crossed out). Combinations: `pair`, `two_pairs`, `three` (three of a kind), `four` (four
  of a kind), `all_same` (all equal), `full` (full house), `small_straight` (straight of 4), `large_straight`
  (straight of 5);
- `change`: the number can be changed by up to ±N (`change_symbol`: only with a die or a card with that symbol).

If more numbers are possible, the player chooses. Together with `write` these conditions on numbers apply:

- `increasing`: the numbers written increase along the group: each is higher than the ones before (never equal;
  gaps allowed);
- `unique_with`: the number differs from those written in the boxes `zones`;
- `unique_column`: the number differs from those written in the same column of the sheet;
- `at_least`: the number is not lower than `value` (e.g. the value printed in the box).

```json
[
  {"type": "write", "sum": 0},
  {"type": "increasing"},
  {"type": "write", "combo": "full", "points": 15},
  {"type": "at_least", "value": 4}
]
```

In the example: you write the sum of all the dice, and the group's numbers must increase; in another box you write 15
if the dice make a full house, otherwise 0; in yet another one the number written must be at least 4.

## Neighbouring boxes and resources

- `touches`: the box must touch a marked box (with `group`: of that group) or be one of the starting `zones`.
- `cluster`: a move marks as many neighbouring boxes of the group as a die says (`dice`: which dice count). You tap
  the first, then mark the others, always attached. Only allowed if they fit.
- `cost`: marking it costs `amount` resources of the row `group`: the available resources are the marked boxes not yet
  crossed out, and marking crosses out that many.

```json
[
  {"type": "touches", "zones": ["start_1"]},
  {"type": "cluster", "dice": []},
  {"type": "cost", "group": "coins", "amount": 2}
]
```

In the example, one condition per line: you start from `start_1` and go on next to the marks; a move marks as many
attached boxes as any die says; marking costs 2 coins from the row `coins`.

## Shapes, paths and symbols

- `shape`: a move draws a shape from a turned card or from a die (page **The round**). You tap the first box, then the others
  of the shape; the shape can be moved and, if the deck allows it, rotated and flipped. Each box takes the card's
  symbol.
- `path`: a move draws the path piece of a die or a card, rotated as the player chooses. It must connect with a line
  of the same type to a neighbouring piece or be in one of the starting `zones`, and it cannot touch a line of another
  type. With `free`: `true` it goes anywhere.
- `draw`: a move draws in the box the symbol of a die (the face's label) or of a card. With `cross` the symbol is the
  one of another die (one die says where, the other what). With `setup` (a list of symbols) in the setup round you
  choose among those symbols, each once.
- `fits`: a whole shape has room, with `grid`, `shape`, `touching`, `turn` and `mirror` as in the `place` action (page
  **The round**). It doesn't look at a box: it's fine in the `flow`'s buttons and `if`s, for example to choose only a
  die whose shape has room: `{"type": "fits", "grid": "yard", "shape": "sprout", "touching": "marked"}`.
- `step`: the box is one step away from the box marked last among those of the `from` groups (by default those of
  `grid`), like a token that leaves a trail. `grid`: the groups of the grid (rows and columns from the drawing);
  `directions` (optional): the directions, among `"n"`, `"e"`, `"s"`, `"w"` (all by default); `distance` (optional, a
  number or a value): how many steps in a straight line (1 by default); `wrap` (optional, a value): if it is not 0 the
  opposite edges touch. With no marked box it doesn't hold. Example: `{"type": "step", "grid": "path", "directions": ["n", "s"]}`.
- `at`: the box is at column `column` and row `row` (two values, for example two dice) of the grid of the `grid`
  groups (rows and columns from the drawing). Optional: `columns` and `rows`, the numbers printed above the columns
  (from the left) and beside the rows (from the top), 1, 2, 3… by default; `any`, a value that matches every column and
  every row; `block`, a value N: every other box of the N × N block (counted from the top left) of a matching box also
  holds (0 = only the matching boxes). Without `column` every column matches, without `row` every row. Example, the red
  die gives the column and the blue one the row, numbered 1 2 3 2 1, and a 6 matches all:
  `{"type": "at", "grid": "yard", "column": {"die": "red"}, "row": {"die": "blue"}, "columns": [1, 2, 3, 2, 1], "rows": [1, 2, 3, 2, 1], "any": 6}`.

```json
[
  {"type": "shape"},
  {"type": "path", "zones": ["port_1"], "free": false},
  {"type": "draw", "cross": true, "setup": ["Tower", "Bridge"]}
]
```

In the example, one condition per line: a shape from the cards; a path piece starting from `port_1`; the other die's
symbol, and during the setup a **Tower** and a **Bridge**.

## Values and counters

These conditions look at numbers: the counters (page **Effects, actions and powers**), the marked boxes, the round.

- `counter`: the counter `counter` is between `min` and `max` (either or both, included; numbers or values, e.g.
  `"min": {"counter": "goal"}`), or is one of the numbers in `in`. It is a shortcut for `compare` with
  `"value": {"counter": …}`: the two forms work the same.
- `compare`: the value `value` is between `min` and `max` (numbers or values), or is one of the numbers in `in` (numbers or values).
- `payable`: the player can pay the cost `cost`, a name in `costs` (page **The round**, **Paying a cost**).
- `marked`: at least `min` boxes of the group `group` (or of the boxes `zones`) are marked (with `max`: at most).
- `any`: at least one of the conditions in `of` holds; `all`: all of them hold (useful inside `any` and `not`); `not`:
  none of them holds. Inside `of` go the conditions that
  only look at the sheet (order, other groups, rounds, neighbouring boxes, values and `dice_double`), not those that
  pick a die or a number to write.

A **value** is a number worked out during the game. It is written as a number or with one of these entries:

- `counter`: the counter's value;
- `marked`: how many boxes of the group are marked;
- `available`: the resources at hand in a row (boxes marked and not crossed out, as for `cost`);
- `round` with `true`: the round number;
- `players` with `true`: how many are playing (with `"in"` only those not out of the game; page **The round**, **A player out of the game**);
- `seat` with `true`: the player's seat at the table, from 0 (e.g. the second and third start with something extra);
- `option` with the `id` of a game option: the value chosen in the setup (e.g. `{"option": "level"}`; page **The game
  file and the sheet**, **Game options**);
- `formula` with the name of a formula (below): a sum written only once;
- `rank` with another value: the place in the standings, or the prize of that place (below, **Place in the standings and prizes**);
- `score` with `true`: the sheet's points right now (for conditions and the end, not in score entries);
- `random` with two numbers or values: a random number between the two, included (e.g. `{"random": [1, 3]}` instead of
  a table that is only there to roll). It goes in the actions of the course of the game, not in the conditions of
  buttons (it would be drawn every time they are looked at). In **Learn to play** it takes the first number of the next
  roll in `throws`;
- a scoring entry that measures the sheet, e.g. `{"largest_region": ["field"]}` (the largest patch) or
  `{"per_unmarked": "trap"}` (the empty boxes): page **Points**, **Entries as values**.

Optional, in this order: `times` (multiplied by: a number or another value), `divide` (divided by, rounded down),
`plus` (added: a number or another value, e.g. `{"die": "jump", "plus": {"counter": "boots"}}`), `abs` with `true`
(without sign: −3 becomes 3), `mod` (the remainder of the division: with `"mod": 4` the value goes from 0 to 3), `min`
(the value doesn't go below) and `max` (it doesn't go above). `mod`, `min` and `max` can also be another value: the
smaller of two counters is `{"counter": "coins", "max": {"counter": "room"}}`.

```json
{"action": "set", "counter": "gap", "amount": {"counter": "left", "plus": {"counter": "right", "times": -1}, "abs": true, "min": 1, "max": 6}}
```

In the example `gap` becomes the difference between `left` and `right`, without sign, but at least 1 and at most 6.

A sum needed in several places (a price, a limit, a strength) is written once in `formulas`, an entry of the rules, with a
name, and is read with `{"formula": "<name>"}` wherever a value goes, or with `{formula:<name>}` in texts:

```json
{"formulas": {
  "price": {"counter": "level", "times": 2, "min": 1, "changes": [{"amount": -1, "if": [{"type": "marked", "group": "star", "min": 3}]}]},
  "hand_limit": 5
}}
```

In the example `price` is twice the level, one less with three marked stars, never below 1; `hand_limit` is 5. `changes` is a
list of additions, each with `amount` (a number or a value) and, if needed, `if`; `min` and `max` apply at the end, after the
additions. Cards in play can add something to the same formula (page **The round**, **Cards that count while they are in
play**): so it is worth writing as a formula even a fixed number that a card changes. A formula is worked out where it is
read, with the box or the card of that moment, and can read another one, never itself.

### Place in the standings and prizes

`rank` puts the players in order by a value, read on each player's sheet: whoever is ahead takes a prize, the highest bidder starts, whoever has
the fewest points plays first. It is worth the place: 1 for whoever has the most, then 2, 3… With the course of the game (`flow`) it can be used
at any time, not only at the end. Optional:

- `least`: how much it takes at least to be in the standings (whoever has less is worth 0 and takes no prizes), e.g. `1` = whoever has 0 is out;
- `low` with `true`: the first is whoever has the **least**;
- `then`: a list of values that count when tied, one after the other (whoever has more is ahead; with `"times": -1` whoever has less);
- `prizes`: a list of numbers or values, the prize of the first place, of the second… The value is no longer the place but the prize (0 for
  the places without one);
- `ties`, whoever is tied in everything: `"share"` (the default) has the same place and the places after are skipped (1, 1, 3); `"last"` has the
  last of the places taken (2, 2, 3: with two tied for first nobody takes the first prize); `"split"`, only with `prizes`, shares the prizes of
  those places, rounded down;
- `place` (instead of `prizes` and `ties`): it is worth the **seat at the table**, from 0, of whoever is in that position, −1 if there is nobody;
  when tied in everything whoever sits first is ahead. It is useful where a player goes: in `player`, in `next`, in a counter.

```json
[
  {"action": "each", "zones": {"groups": ["region"]}, "do": [
    {"action": "add", "counter": "coins", "player": "all", "amount": {"rank": {"counter": "crew", "zone": "here"}, "least": 1, "ties": "split", "prizes": [6, 3]}}]},
  {"action": "add", "counter": "coins", "player": {"rank": {"counter": "power"}, "low": true, "then": [{"seat": true}], "place": 1}, "amount": 2}
]
```

In the example, for every region, whoever has the most crews there (at least one) takes 6 coins and the second 3, shared when tied; then 2 coins
to whoever has the least power, when tied to whoever sits later in the turn order. With `"player": "all"` all the prizes are worked out before
giving them.

In the course of the game (`flow`, page **The round**) a value can also read the dice rolled in the turn (before the
roll the dice are worth 0):

- `die`: the only die of the group, only for one-die groups; with `assign` the die being used, and with
  `"read": "place"` its place in the group, from 1 (e.g. the first two dice of a group give different things from the
  others).
- `dice` with `read`:
  - `"sum"`: the total; `"best"`: the highest; `"worst"`: the lowest;
  - `"count"`: how many show at least `at_least` and/or at most `at_most` (numbers or values);
  - `"pairs"`: how many pairs;
  - `"tens"`: with two dice, the first gives the tens and the second the units (from 11 to 66);
  - `"first"`: with `at_least` and/or `at_most` as in `"count"`, the place (from 1) of the first die that fits, 0 if
    none;
  - `"hand"`: the dice as a poker hand (the higher, the better the hand); it is compared with a written hand, e.g.
    `{"hand": [5, 5, 5, 2, 2]}`, with `compare`. `ranks` (optional, the same in the rolled hand and in the written one)
    is the order of the hand types from the best, among `five`, `four`, `full`, `straight` (at least five dice all
    different and in a row), `three`, `two_pairs`, `pair` and `high`; with the same type, the most repeated faces
    count first, then the highest.
- `places` (places from 1, e.g. `[1, 2]`): only those dice of the group are read.

Other values, for particular mechanics:

- with lines (`line`, page **The round**): `isolated` with `by` (how many marked boxes of the `isolated` groups are
  closed in by the lines between the boxes of `by`: apart from every other one and with only lines around; touching
  the border at one point is fine) and `unused` (how many boxes of the groups hold no line);
- with pieces on the sheet: `tokens` (how many pieces, page **Pieces**, which also has their conditions `token`,
  `distance` and `reach`);
- with counters per box and maps (page **Effects, actions and powers**): `counter` with `zone`, `written`,
  `zone_count`, `spread` and `steps`; with the drawn lines, `trail`;
- what never changes about a box (a place: a box, `"touched"`, `"here"` or `{"token": …}`): `data` with `zone` (the
  box's fixed property, written in its `data` entry, page **The game file and the sheet**; without `zone` the box being
  checked or the one just tapped) or with `card` (that of the card at the front of the place); `column` and `row` (the
  box's column and row in its group, from 1, worked out from the drawing) and `index` (the box's place in its group,
  from 1). A property that isn't there is worth 0. E.g. `{"data": "cost", "card": "market_2"}`, `{"column": "touched"}`.

Examples: `{"die": "red"}`, `{"dice": "white", "read": "sum", "plus": 1}`,
`{"dice": "white", "read": "count", "at_least": 5}`.

```json
[
  {"type": "counter", "counter": "coins", "min": 3},
  {"type": "compare", "value": {"marked": "star", "divide": 2, "plus": 1}, "min": 2},
  {"type": "marked", "zones": ["bonus_star_1", "bonus_star_2"], "max": 0},
  {"type": "any", "of": [{"type": "dice_double"}, {"type": "marked", "group": "star", "min": 3}]}
]
```

In the example, one condition per line: at least 3 coins are needed; half the marked stars, plus one, makes at least 2;
neither of the first two `bonus_star` boxes is marked; a double is needed, or at least 3 marked stars.

## Why a tap does nothing

If a player taps a box that cannot be marked, the line that says what to do says why, in the words of the missing condition. The
group names in those sentences are the groups' `label`: they are worth writing.


# Effects, actions and powers

> This page explains the `effects`, `counters`, `actions` and `powers` entries. A game's rules go in the `rules` section of the
> `game.json`, the file the creator program prepares for you (page **The game file and the sheet**).
>
> **Is an AI writing the rules?** This page is already in the text you copy with **Copy for the AI**, except
> the part on the counters. If the AI asks for that too, copy it with **Copy a part of the manual…** (**Rules** tab of
> the creator program).
> All the steps are on the page **Writing the rules with an AI**.

## Chain effects

An effect does something by itself when an event happens: the `effects` entry is a list of effects, each with the event
(`when`) and the actions (`do`).

```json
{
  "effects": [
    {"when": "group_completed", "group": "grid_c1", "do": [{"action": "mark", "zone": "star_c1"}, {"action": "mark_next", "group": "sequence"}]},
    {"when": "round_ended", "do": [{"action": "mark_next", "group": "round"}]},
    {"when": "passed", "do": [{"action": "mark_next", "group": "penalty"}]},
    {"when": "dice_double", "do": [{"action": "extra_move", "amount": 1}]}
  ]
}
```

The events:

- `zone_marked`: a box gets marked (with `zone`: that box; with `group`: a box of the group).
- `group_completed`: the group `group` is fully marked.
- `count_reached`: the marked boxes reach `count`; it counts those with the tag `tag`, those of the group `group` or
  those listed in `zones` (only one of the three).
- `round_ended`: a round ends.
- `round_started`: as soon as the dice are rolled; with `rounds` (e.g. `[3, 6, 9]`) only in those rounds, counted
  without the setup.
- `passed`: a player confirms without having made moves; with `roller`: `true` only if it is whoever rolled.
- `dice_double`: at the start of the round, if the dice show a double.
- `symbol_used`: a move used a die or a card with the symbol `symbol`.
- `counter_changed`: a counter changes (below, **Counters**).
- `zone_touched`: in the course of the game (`flow`) a player taps a box with the `touch` action, even when the tap
  doesn't mark it (with `zone` or `group` like `zone_marked`): this way each box does its own thing, even when tapped
  more than once.
- `signal`: in the course of the game (`flow`) a `signal` action gave the signal with the same name (entry `signal`). It is for
  things the game has its own name for, such as **you built** or **you won a fight**.

Any effect can have `if`: conditions that don't look at a box (counters, values, marked boxes, `any`, `all`, `not`…);
if they don't hold the effect does nothing. Example: `{"when": "zone_marked", "zone": "gem_3", "if": [{"type":
"counter", "counter": "lamp", "min": 1}], "do": [{"action": "mark_next", "group": "treasure"}]}` gives a treasure only
with the lamp lit.

The actions (`action`):

- `mark`: marks the box `zone`.
- `mark_next`: marks the next free box of the group `group` (with `amount`: the next N). With `write` a value is written in the marked boxes
  (**Values and counters**, page **When a box can be marked**), as in a numbered score pad: e.g. `"write": {"dice": "roll", "read": "best"}`.
  With `"spent": true` the marked boxes are crossed out at once (e.g. a monster that ran away in a row of monsters).
- `spend`: crosses out `amount` resources of the row `group` (a number or a value; 1 by default): the first boxes
  marked and not yet crossed out, as with the `cost` condition. If there are fewer, it crosses out those there are.
- `mark_at`: marks the box of the grid `grid` (a group or a list) at column `column` and row `row` (numbers or
  values, from 1; rows and columns come from the sheet drawing). If it is already marked nothing happens.
- `extra_move`: `amount` extra moves in this round.
- `close`: at the end of the round closes the group `group` for everyone: afterwards nobody marks it any more.
- `add`, `set`: change a counter (below, **Counters**).
- `signal`: gives the signal `signal`, a name chosen by the creator (e.g. `{"action": "signal", "signal": "harvest"}`): the
  effects waiting for it go off, both the game's and those of the cards in play (page **The round**, **Cards that count while
  they are in play**).
- `bonus`: a free mark to choose among the boxes of the groups `targets`. It uses no moves and no dice and is used at
  once, before confirming. `label` is its name (e.g. **Star**); `ignore` lists the conditions that don't count (e.g.
  `["dice"]`); with `symbol` the box takes that symbol; with `after_moves`: `true` it is chosen after making the
  round's moves.

```json
{"when": "count_reached", "tag": "star", "count": 3, "do": [{"action": "bonus", "label": "Star", "targets": ["grid_c1", "grid_c2"], "ignore": ["dice", "in_order"]}]}
```

In the example, when a player has marked 3 boxes tagged `star` they get a **Star**: they mark any box of the columns
`grid_c1` or `grid_c2`, without a die and without following the order.

Effects chain together: a box marked by an effect can complete a group, which triggers another effect. A chain
that would never end (a counter that raises itself) stops on its own.

## Counters


A counter is a number the app keeps for each player: coins, lives, moves left. It has a name in the file (the key),
a starting value and, if needed, a minimum and a maximum. On the sheet it shows the way a player would mark it in
pencil.

```json
{
  "counters": {
    "coins": {"label": "Coins", "start": 0, "max": 9, "show": {"zone": "score_b", "look": "number"}},
    "lives": {"label": "Lives", "start": 5, "min": 0, "max": 5, "show": {"zones": ["penalty_1", "penalty_2", "penalty_3", "penalty_4", "penalty_5"], "count": "missing", "look": "cross"}}
  }
}
```

- `label`: the name players see; `start`: the starting value (0 by default); `min`, `max`: the limits, optional. A
  value that would go past a limit stops at it.
- `show` (optional): how it shows on the sheet.
  - With `zones` (boxes in a row) and `count`: `"value"` (default: as many first boxes marked as the value),
    `"missing"` (the boxes missing to the maximum are marked, e.g. lost lives crossed out; needs `max`) or
    `"position"` (only the box of the value is marked, like a token on a track; the first box is `min`, 0 by
    default) or `"log"` (a register, like a tally kept in pencil: the first box has the starting value printed and is
    crossed out at the first change, then every new value is written in the next box and the previous one is crossed
    out; when the boxes run out the last ones stay written; not with `scope` nor with `seats`).
    `look` is the mark: `cross` (default), `circle`, `fill`, `strike`, `dot`, `star` or `cube` (a coloured cube, as
    on a track: it goes well with `color` and `position`); or a list, one mark per box of the row (the same box can
    come back: with `"zones": ["target_a", "target_a"]` and `"look": ["circle", "cross"]` at 1 the box is circled, at 2
    it is circled and crossed out). With `die` a drawn die keeps the value, as on a table: up to 6 in the first box of
    `zones`, from 7 to 12 in the second, and so on (only with `count` `"value"`, not with `seats`).
  - With `zone` (one box): the value written inside (`look`: `number`); with `when`: `"end"` only once the game is over.
  - With `seats` instead of `zones`: one row per seat at the table (all the same length), each player sees their value
    in their own row (e.g. the character cards on a shared board). `from` (with `position`): the value of the first
    box, if it is not `min`. `color`: the color of the mark, instead of the player's.
- `public` (optional): `true` = everyone's sheet also shows the others' values, each in its owner's color (with
  `seats`, in the boxes of their seat).
- `scope` (optional, only with `flow`): `"player"` (default, one per player) or `"shared"` (a single one for the whole
  table, for example a common supply). There is also `"zone"`, one per box, which does not need the `flow`: it is explained
  below, in **Counters per box**.
- `reset` (optional, only with `flow`): `"turn"` or `"round"`, the counter goes back to `start` at the beginning of
  every turn or round (values that last one turn), without firing `counter_changed`.
- `keep` (optional, only with `"scope": "shared"` and without `reset`): `true` = the game remembers the value from one game
  to the next. It is explained below, in **Remembering from one game to the next**.
- `choice` (optional): `true` = the counter only remembers what the player has picked (for example which card has the coloured border).
  Changing it is not a move: **Undo** ignores it and the pick is changed on the table. Never for a value that matters in the game.

Counters change with two effect actions: `add` adds `amount` to the counter `counter` (a negative number takes away),
`set` sets it to `amount`. With `player` (only with `flow`) it changes another player's counter (page **The round: dice, cards and the end of the
game**, **Another player**); with `"player": "all"` it changes it for every player, and `amount` is worked out on each
player's own sheet (e.g. `{"action": "add", "counter": "coins", "player": "all", "amount": {"marked": "star"}}`: each
player gets a coin for every star they have marked). `amount` is a number or a value (page **When a box can be marked**, **Values and counters**). When a counter
changes, the event `counter_changed` fires, with `counter`; with `at_least` and `at_most` only when the value gets
there (it wasn't before, it is now).

```json
[
  {"when": "zone_marked", "group": "star", "do": [{"action": "add", "counter": "coins", "amount": 2}]},
  {"when": "group_completed", "group": "sequence", "do": [{"action": "set", "counter": "lives", "amount": 5}]},
  {"when": "counter_changed", "counter": "coins", "at_least": 9, "do": [{"action": "mark_next", "group": "sequence"}]}
]
```

In the example each marked star gives 2 **Coins**; completing the sequence sets the **Lives** back to 5; when the coins
reach 9 the next box of the sequence is marked.

Counters also work in conditions (`counter`, `compare`) and in points (entry `counter`). Resources can be
kept in two ways: with a row of boxes to mark and cross out (condition `cost`) or with a counter. Choose the first if the
sheet has that row, the second if a number is enough.

### Remembering from one game to the next

It is for campaigns and for rewards to unlock: which chapter you are playing, a key you found, the treasure you saved.
With `"keep": true` a new game starts from the value the previous one ended with. `start` only counts the first time.

```json
{
  "counters": {
    "chapter": {"label": "Chapter", "scope": "shared", "start": 1, "min": 1, "max": 5, "keep": true},
    "silver_key": {"label": "Silver key", "scope": "shared", "min": 0, "max": 1, "keep": true}
  }
}
```

- The value is remembered when the game **ends**, even if you lose. A game left halfway changes nothing. Raise the
  counter before the `end` action.
- For something you either have or don't, use a counter from 0 to 1, like the key. The `counter` conditions and the `add`
  and `set` actions are the usual ones: in the `setup` an `if` checks what is already unlocked.
- Everyone has their own progress on their own device. Online, the host's progress counts.
- **Learn to play** and the tests of **Check** always start from `start`.
- Players don't have to write anything down. When something is remembered, the game page shows **Reset progress**, which
  lists the counters' `label`: write names that make sense on their own.

### Counters per box

With `"scope": "zone"` the counter has a value for every box of the sheet, not per player: the terrain drawn in a hex
of the map, how many times a crossing was passed, a box already visited. The starting value is `start`; `start_zones`
gives the value of some boxes already printed on the sheet (e.g. `{"cell_c3": 2}`). They don't go with `reset`, `public` and
`hidden`. With `shared`: `true` (only with `flow`, taking turns) the values are the same for all players, like on a
shared map.

```json
{
  "counters": {
    "soil": {"label": "Terreno", "scope": "zone", "start": 0, "start_zones": {"cell_c3": 2},
      "show": {"look": ["stamp", "stamp", "text"], "stamps": ["legend_a", "legend_b", ""], "texts": ["", "", "X"]}}
  }
}
```

- `show` (optional): how it looks in the boxes whose value is at least 1 and different from the starting one (printed
  boxes stay as they are). `look` is one mark for all values or a list, one mark per value (the first for 1, the
  second for 2…): `cross`, `circle`, `fill`, `strike`, `dot`, `star`, `outline` (the box's outline), `die` (a die with that value; with `faces`, the name of another per-box counter, the
  number on the die is that counter's value in the same box and this value only picks mark and color), `stamp` (copies the
  legend box of `stamps` for that value, as it is drawn on the sheet) or `text` (writes the entry of `texts` for that
  value, or the number; with `"look": ["text"]` and no `texts` every number different from the starting one is
  written, 0 and below zero too). `color`: one color, or one per value, instead of the player's. `area`
  (`[x, y, width, height]` in parts of the box, from 0 to 1): the marks `text`, `cross`,
  `circle`, `star`, `outline`, `stamp`, `die` and `dot` only in that part (with `outline`, the border of that part: e.g. the row that counts now).

The actions `add` and `set` say which box with `zone` (a spot, below) or `zones` (a selection of boxes, below);
without them, the box just tapped. With several boxes `amount` can be a list: the first box takes the value number
`from` of the list (0 by default, also a value such as a die), the others the following ones, starting again from the
beginning when the list ends. In conditions and values `counter` looks at the box being checked (in `touch`,
`playable`, in the targets of `assign`), or at the one of `zone`. The value `written` counts the boxes whose value
differs from the starting one (e.g. one point for every drawn box).

```json
[
  {"action": "set", "counter": "soil", "zones": {"around": {"token": "scout"}}, "amount": [1, 2, 1, 3, 1, 2], "from": {"die": "map"}},
  {"action": "add", "counter": "soil", "zone": "touched", "amount": 1}
]
```

In the example the boxes around the piece `scout` take, clockwise, the values of the list starting from the one of the
die `map`; the tapped box goes up by 1.

### Counters that follow a component

The damage of a creature, the load of a truck, the charges of a tool: the number belongs to the component, not to the box, and
goes where it goes. It is a counter with `"scope": "zone"` plus `with`:

- `"with": "cards"`: every card has its own value. The spot means the front card; with `"here"` and `"this"`, where one precise
  card is meant (in the `do` of `each` with `cards`, in the `if` that picks a card, in the effects of a card), it means
  that one, even in the middle of the others. The value stays when the card is turned and goes with it to another player. `places` (optional) is
  the list of the places where the value lasts: when the card is elsewhere it goes back to `start`, so discards need no manual reset;
- `"with": ["<kind>", …]`: every piece of those kinds (`tokens`) has its own. The spot means the first of those pieces in the
  box; `{"token": "<kind>"}` finds it wherever it is. A removed piece loses its value, a new one begins from `start`.

```json
{
  "counters": {
    "wear": {"label": "Usura", "scope": "zone", "with": "cards", "places": ["bench"], "min": 0,
      "show": {"look": "text", "color": "#a02010", "area": [0.62, 0.7, 0.34, 0.26]}},
    "load": {"label": "Carico", "scope": "zone", "with": ["cart"], "min": 0, "max": 4, "show": {"look": "text", "when": "always"}}
  }
}
```

They are read and changed like every counter per box (`add`, `set`, `counter`, `total`, `written`…). Where no component carries it
the value is the starting one and doesn't change. `show` is the one of the counters per box, plus `"when": "always"` to see the starting
value too. On cards it shows in the `area` part of those face up on the table; on pieces it is a tag with the number or the entry of
`texts` (`look` is `text`, without `area`). They don't go with `start_zones`, `shared` (in common places the value of the cards already belongs to
everyone; for pieces their own `shared` says so) and with the action `fall`.

```json
[
  {"action": "add", "counter": "load", "zone": {"token": "cart"}, "amount": 1},
  {"action": "each", "cards": {"groups": ["bench"]}, "if": [{"type": "compare", "value": {"counter": "wear"}, "min": {"data": "strength"}}],
    "do": [{"action": "move_cards", "card": "here", "from": "here", "to": "scrap"}]}
]
```

In the example the cart takes 1 load, wherever it is; then every card of the bench with as much wear as its strength goes to the scrap.

### Spots and selections of boxes

The actions and values that look at the boxes of a map (counters per box, pieces) use the links between the boxes
(`links`, page **The game file and the sheet**). A **spot** is a single box: its name, `"touched"` (the box just tapped),
`"here"` (inside a condition, the box being checked) or `{"token": "..."}` (where the first piece of the kind is; with `with` and `without` the first with those labels, e.g. `{"token": "scout", "with": ["chosen"]}`). A **selection** is a list of boxes, in order:

- a list of written boxes, or a spot;
- `{"around": ...}`: the boxes next to the spot; with `"steps": [2, 3]` those from 2 to 3 steps away. The nearest
  first and, at the same distance, clockwise starting from the northernmost one. With `if` (conditions as in
  `playable`) only those where they hold;
- `{"zones": [...]}` or `{"groups": [...]}` with `if`: the boxes where the conditions hold;
- `{"path": ..., "to": {"zones": [...]}}` (or `groups`): the shortest way from the spot (included) to the nearest of
  those boxes;
- `{"column": ...}`: the spot and its neighbours above and below (with `if`, only those where they hold);
- `{"sight": ...}`: the boxes seen from the spot in a straight line, in every direction of the links, up to the edge (the
  spot is not included). With `stop` (conditions) the view ends at the first box where they hold, which is left out; with
  `if` only the boxes where they hold count. Without `stop`, on a grid linked side by side, they are all the other boxes
  of the same row and of the same column;
- `{"straight": ..., "to": ...}`: the boxes in a straight line between the two spots, in the same row or column, without the
  first and up to the second included; none if they are not in line. `to` can also be a choice of boxes: then up to the
  first of them in line. With `count` the first N, starting from the first spot;
- `{"box": ..., "columns": N, "rows": M}`: the boxes of the spot's grid at most N columns and M rows away from it, row
  by row, the spot included (with `if`, only those where they hold). `"columns": 1, "rows": 1` = the spot and the eight
  around it, diagonals too; `"columns": 99, "rows": 0` = its whole row;
- `{"outside": ...}`: the boxes onto which the doors of the tile in view in the spot open (page **The round: dice, cards
  and the end of the game**, **Doors and straight steps**);
- `{"corners": ...}`: the meeting points around a tile (page **The round: dice, cards and the end of the game**, **Tile corners and walking pieces**); in a
  game without tiles, the linked boxes on the corners of the spot (for example the crossings around a triangle of the
  path);
- `{"line": ..., "toward": ...}`: the boxes in a straight line from one edge to the other that go through the spot `line`
  and its neighbour `toward` (both a spot or a selection, whose first box counts), in order; if the two boxes are not
  neighbours, only the spot. E.g. the row chosen by the player, marked with a counter per box: `{"line": "middle",
  "toward": {"groups": ["map"], "if": [{"type": "counter", "counter": "arrow", "min": 1}]}}`.

Every selection written as a dictionary can also have `from` (a value: the box to start from, from 1, then the next
ones going back to the first) and `count` (a value: only the first that many). The order is: the list is turned with
`from`, the boxes where `if` doesn't hold are dropped, the first `count` are taken. With `from` and `count` you can also pick
a box by its number, without `if`: `{"groups": ["beds"], "from": {"counter": "turn"}, "count": 1}`. E.g. three empty boxes of a row starting
from the one of the die: `{"zones": ["ring_1", "ring_2", "ring_3", "ring_4"], "if": [{"type": "counter", "counter":
"filled", "max": 0}], "from": {"die": "start"}, "count": 3}`.

The values (page **When a box can be marked**, **Values and counters**) that look at spots and selections:

- `zone_count`: how many boxes a selection has; for example the neighbours still empty:
  `{"zone_count": {"around": {"token": "scout"}, "if": [{"type": "counter", "counter": "soil", "max": 0}]}}`;
  or, in a condition, how many lamps light the box being checked, if walls stop the light:
  `{"zone_count": {"sight": "here", "stop": [{"type": "counter", "counter": "wall", "min": 1}], "if": [{"type": "counter",
    "counter": "lamp", "min": 1}]}}`;
- `spread`: how many boxes of a selection can be taken together with never two in the same row or column (e.g. to know
  whether there is still room for a tower in every row);
- `steps` with `to`: how many steps from the spot to the nearest of those boxes (-1 if it can't be reached);
- with a counter per box and a selection in `zones`, `total`: the sum of the values of the boxes, e.g.
  `{"total": "digit", "zones": ["top_1", "top_2"]}`;
- in the same way `number`: the digits of the boxes read in order as a number (3, 1 and 5 make 315), e.g.
  `{"number": "digit", "zones": ["top_1", "top_2", "top_3"]}`;
- `lowest` and `highest`: the lowest and the highest value among the boxes of the selection (0 if there are none), e.g. the
  pot with the least water: `{"lowest": "water", "zones": {"groups": ["beds"], "if": [{"type": "counter", "counter": "seed",
  "min": 1}]}}`;
- `sum` with a selection in `zones`: the sum of a value worked out in every box of the selection, which inside the value is
  `"here"`. E.g. one point every two marked boxes around each well: `{"sum": {"zone_count": {"around": "here", "if":
  [{"type": "counter", "counter": "seed", "min": 1}]}, "divide": 2}, "zones": {"groups": ["beds"], "if": [{"type":
  "counter", "counter": "well", "min": 1}]}}`;
- with tiles, `variety` with `tags`: how many tags of the list there are among the face-up tiles of the selection, e.g.
  how many different colours around the box: `{"variety": {"around": "here"}, "tags": ["red", "blue", "green"]}`.

### Measures on the map

The action `measure` writes in a counter per box a measure taken from one or more starting boxes: the steps needed to get
there or what can be seen. The sum is done only once; the conditions and selections that come later read the counter, even
on large maps.

```json
[
  {"action": "measure", "counter": "walk", "from": {"token": "scout"}, "what": "steps", "first": "side", "if": [{"type": "counter", "counter": "puddle", "max": 0}]},
  {"action": "measure", "counter": "seen", "from": {"token": "scout"}, "what": "sight"},
  {"action": "measure", "counter": "clear", "from": {"token": "scout"}, "what": "sight", "block": [{"type": "counter", "counter": "hedge", "min": 1}]}
]
```

- `counter`: a counter with `"scope": "zone"`. The boxes that can't be reached, or can't be seen, go back to its `start`:
  for the steps `"start": -1` works best.
- `from`: a spot or a selection of boxes.
- `"what": "steps"` (also when left out): how many steps along the links, 0 in the starting boxes. With `if` only the boxes
  where the conditions hold can be entered; with `"first": "side"` the first step can't be diagonal. With `"lines": true` the
  steps go along the drawn lines (`line`, page **The round**) instead of the links; with `stop` (conditions) the boxes where
  they hold are reached but not passed (the starting boxes never stop): e.g. a network of roads that doesn't go through
  the villages of the others.
- `climb` (only with steps), e.g. `{"counter": "level", "up": 1, "down": 2}`: a step climbs at most `up` and goes down at
  most `down` in the values of that per-box counter, for example the heights of tiles (page **The round**, **Tiles to
  move**). `up` and `down` can be computed values, on the box the step starts from.
- `cost` (only with steps): how much it costs to enter each box, instead of 1. Usually it is a datum of the box
  (`{"data": "terrain"}`: 1 for a meadow, 2 for a wood) or a counter per box; 0 is a free step. With `across` a step between two
  specific boxes, both ways, costs more: a river, a mountain pass, a toll. The counter gets the cost of the
  cheapest way.
- `"what": "sight"`: 1 in the boxes seen from the starting ones, which are left out. A box is seen if at least one straight
  line from one of its corners to a corner of the other crosses no wall (`walls`, page **The game file and the sheet**);
  marked boxes and pieces don't block the view. With `block` (conditions) the boxes where they hold block the view too, like
  a hedge or a building: a box is hidden if the straight line between the centres of the two boxes goes through one of
  them (just grazing its edge doesn't count); the blocking boxes themselves can be seen.

In the example the piece `scout` avoids the puddles: a tap with the condition `{"type": "counter", "counter": "walk",
"min": 1, "max": 4}` takes it four steps away at most, and with `seen` at least 1 only where it can see; `clear` is 1
only where no hedge stands in between.

When the terrain matters, the counter says how many movement points are needed:

```json
{"action": "measure", "counter": "walk", "from": {"token": "scout"}, "cost": {"data": "terrain"}, "across": [{"between": ["field_4", "field_9"], "cost": 2}]}
```

The tap that moves the piece asks for `{"type": "counter", "counter": "walk", "min": 1, "max": {"counter": "energy"}}`, and its `do`
takes that cost away before moving it: `{"action": "add", "counter": "energy", "amount": {"counter": "walk", "zone": "touched",
"times": -1}}`.

**Shots on a grid.** With `"what": "aim"` the measure says, for every box of a grid, how much it costs to hit it from a
starting box and send it to an exit on the edge, like a marble pushed towards a hole. It helps in games where a shot is
harder when it's long, when things are in the way or when the angle is tight.

```json
[
  {"action": "measure", "what": "aim", "counter": "effort", "obstacles": "in_way", "from": {"zones": ["pond_1", "pond_2", "pond_3", "pond_4", "pond_5", "pond_6"], "if": [{"type": "counter", "counter": "frog", "min": 1}]},
    "zones": {"groups": ["pond"], "if": []}, "block": [{"type": "counter", "counter": "leaf", "min": 1}],
    "exits": {"pond_1": "nw", "pond_3": "ne", "pond_4": "sw", "pond_6": "se"},
    "costs": {"before": 2, "after": 1, "exit": 1, "straight": -1, "square": 1, "bank": 1}}
]
```

- `from`: the first box of the selection is the one that hits. `zones`: the grid (rows and columns come from the drawing);
  a step goes to one of the eight boxes around.
- `block`: the conditions of the boxes that are in the way (the box that hits is never in the way).
- `exits`: the exits, each a box on the edge with the direction it leaves in: `n` (up), `ne`, `e` (right), `se`, `s`
  (down), `sw`, `w` (left), `nw`. Without `exits` only the way to the box that's hit is measured.
- The base cost is the steps from the box that hits to the one that's hit and from there to the exit, along the shortest
  way that doesn't leave a row or a column to come back to it later. `costs` adds (or takes away, with a negative number):
  `before` for each box in the way on the first part, `after` for each one on the second (the exit included), `exit` for
  the exit, `square` if the box that's hit leaves at 90° (and then the first part must be free), `straight` if the three
  are in a straight row, sideways or diagonal, with the exit in the same direction and nothing in the way. The box that's
  hit never goes back: the direction of its first step makes at least 90° with the direction the shot comes from.
- `bank`: a bank shot counts too, along any way between free boxes, with this extra cost (without `square` or
  `straight`).
- `clear`: `true` = only shots with nothing in the way. Without it, the cheapest shot (at the same cost, the one with
  fewer things in the way).
- `obstacles` (optional): another counter per box, where the number of boxes in the way of the chosen shot is written.
  Where there's no shot, both counters go back to their `start`: for the cost a high number works best, e.g. `"start": 99`.

In the example the frog hits the other boxes of the pond; a tap with the condition `{"type": "counter", "counter":
"effort", "max": 6}` only picks shots that cost 6 at most, and the value `{"counter": "in_way", "zone": "touched"}`
says how many leaves were in the way.

### Values that come closer

The action `approach` moves the values of one or more counters per box towards a spot, one step at a time along the
links, by the shortest way: chasers coming closer to the player, water flowing down to a drain.

```json
[
  {"action": "approach", "counters": ["wolf", "crow"], "to": {"token": "scout"}, "steps": 1, "if": [{"type": "counter", "counter": "rock", "max": 0}]}
]
```

- `counter` (one) or `counters` (more than one): counters with `"scope": "zone"`. In each box what is above the starting
  value moves; when it arrives it adds to what is already there.
- `to`: a spot or a selection of boxes (the nearest one). There the values stay.
- `steps` (a number or a value, 1 by default): how many steps each value takes.
- `if` (optional): only the boxes where the conditions hold can be crossed; from where `to` can't be reached nothing
  moves.

In the example wolves and crows take a step towards the piece `scout`, never through the boxes with a rock.

### Lines as a network

The lines drawn between boxes (action `line`, page **The round**) make a network: two boxes joined by a line are one step apart.

```json
[
  {"action": "line", "from": "touched", "to": {"around": "touched", "hour": 12, "counterclockwise": true, "if": [{"type": "distance", "zones": "touched", "lines": true, "at_least": 2}]}, "color": "#2a6fb0"},
  {"action": "set", "counter": "harvest", "amount": {"trail": {"token": "scout"}, "worth": "fruit", "stop": [{"type": "counter", "counter": "fence", "min": 1}]}}
]
```

- The action `line` with `from` and `to` instead of `ends` draws a line by itself from the first box of the selection
  `from` (usually a spot) to the first box of the selection `to`; if either is missing, or the line is already there,
  nothing happens. `color` (optional) is the color of the line, instead of the player's; with `"linked": true` the line is
  drawn only if the two boxes are linked; with `"erase": true` the line that is there is erased. It is the same action as
  the lines the player taps: the lines are the same and the same values hold (`isolated`, `unused`, `trail`). `draw_line`
  is the old name of the line drawn by itself, and it is still read.
- In `around`, `"lines": true` counts the steps along the drawn lines instead of the links. `hour` (1 to 12, as on a
  clock: 12 up, 3 right) says which direction the turn starts from, and `"counterclockwise": true` turns the other way
  round: it is for rules such as **the first free neighbour, starting from the top**.
- The condition `distance` (page **Pieces**) with `"lines": true` counts the steps in the same way: the boxes the lines don't
  reach are as far as can be.
- `{"trail": <spot>, "worth": "<counter per box>"}` is the best path along the lines that starts from the spot and never
  goes through the same box twice: the one with the highest sum of that counter (without `worth`, the one with the most
  boxes). With `stop` (conditions) it gets to the boxes where they hold but goes no further. As a value it is the total,
  the starting box included; as a selection it is the boxes of the path in order. In the selection, with `last` (conditions),
  there is only the last box of the path where they hold; if several paths are equally good, one for each (only the ones
  closest to the end).

In the example, a blue trail leaves the tapped box towards the first neighbour not yet joined to it, turning
counterclockwise from the top; then the counter `harvest` takes the fruit of the best trail that starts from the piece
`scout`, without going past the fences.

## Actions with a limit per round

In games where each round you do different things (e.g. **collect** once and **build** once), the `actions` entry
splits the moves: each move by hand belongs to the action of its group, with a number of moves per round. With actions,
only the boxes of their groups are marked by hand (the others by effects, free marks and powers).

```json
{
  "actions": [
    {"name": "collect", "label": "Collect", "groups": ["fruit", "wood"], "per_round": 1, "mandatory": false},
    {"name": "build", "label": "Build", "groups": ["house"], "per_round": 1, "mandatory": true, "after": "collect"}
  ]
}
```

- `name`: the name in the file (unique); `label`: the name players see.
- `groups`: the action's groups (a group belongs to one action only).
- `per_round`: how many moves of this action in a round.
- `mandatory`: `true` = by the end of the round it must have been done, if there was a possible box.
- `after` (optional): the name of an action written earlier in the list, which must be done first. As long as that one
  has a possible box, this one waits. Without `after` the actions are done in any order.

In the round, `on_double` says which actions ignore the dice on a double (`free`) or are not done (`skip`).

## Powers

A power is a mark to spend: each marked and not yet spent box of the group `group` is an available power. Using it
costs a move (unless it is `free`): you mark a box of the groups `targets` without looking at the conditions listed in
`ignore`. The power's box stays marked and gets crossed out (spent).

```json
{
  "powers": [
    {"group": "star", "label": "Wild", "targets": ["grid_c1", "grid_c2", "grid_c3", "grid_c4", "grid_c5", "grid_c6"], "ignore": ["dice"]}
  ]
}
```

Optional:

- `free`: `true` = it does not use the move.
- `when`: `"any"` (default), `"double"` (only on a double) or `"no_double"` (never on a double).
- `effect`: instead of marking a box it does something else:
  - `extra_action`: one more move of the action `action`; with `free_action` the given action ignores the dice in this
    round;
  - `skip_action`: the action `action` is not done in this round;
  - `replace`: removes the round's last mark among the `targets` and gives a free mark among the `targets`;
  - `reroll`: whoever rolls gets one more reroll;
  - `extra_die`: one more move, even with a die already used (with actions, of the action `action`);
  - `set_die`: the die `die` (index, from 0) is worth, for whoever uses it, the number they choose, in this round.

```json
[
  {"group": "potion", "label": "Potion", "effect": "reroll", "targets": []},
  {"group": "key", "label": "Key", "effect": "set_die", "die": 0, "targets": []}
]
```

In the example, each marked **Potion** is worth one more reroll; each marked **Key** lets you choose the value of the
first die.

During the game the available powers are buttons next to the actions.


# Points

> This page explains the `scoring`, `tiebreak` and `lowest_wins` entries. A game's rules go in the `rules` section of the
> `game.json`, the file the creator program prepares for you (page **The game file and the sheet**).
>
> **Is an AI writing the rules?** This page is already in the text you copy with **Copy for the AI**: you don't
> have to give it separately.
> All the steps are on the page **Writing the rules with an AI**.

The `scoring` entry is the list of score entries: a player's points are their sum. Each entry has a `type`, a `label`
(the entry's name in the score box, usually the letter printed on the sheet) and the data of its type. Points are shown
entry by entry during the game (**Info**) and at the end.

**A game without points** has no `scoring` entry: you just win or lose (with the end of the game flow, section **The course of the game** of the
page **The round: dice, cards and the end of the game**, or with the goal of the pieces). Then the app shows neither points nor best scores, and the end says
**Victory** or **Defeat**. Don't add points the rulebook doesn't have.
If only bigger groups score points, every entry has `"if": [{"type": "compare", "value": {"players": true}, "min": 2}]`: alone, the
game shows no points and ends with **Victory** or **Defeat**.

```json
{
  "scoring": [
    {"label": "B", "type": "per_complete_group", "groups": ["grid_c1", "grid_c2"], "points": 3},
    {"label": "C", "type": "threshold", "group": "sequence", "values": [0, 2, 5, 9, 14, 20, 27, 35]},
    {"label": "E", "type": "per_marked", "group": "penalty", "points": -3}
  ]
}
```

An entry about a group, with `only_complete`: `true`, counts only if the group is complete.

With `if` (conditions that don't look at a box, as in the effects' `if`, page **Effects, actions and powers**) the entry counts only if the conditions hold
at the end of the game; otherwise it doesn't show. For example goals rolled at the start: each one is an entry with
`"if": [{"type": "marked", "zones": ["goal_2"], "min": 1}]`.

With `box` (a box) the entry's points are written in pencil in that box at the end of the game (several entries with
the same box add up); `score_box`, next to `scoring`, is the box for the total. These boxes are not marked by hand:
in `playable` their group is `never`.

## Marked boxes

- `per_marked`: `points` for each marked box of the group `group` (or of the boxes `zones`). Negative points for
  penalties.
- `per_unmarked`: `points` for each box left empty in the group `group` (or in the `zones`).
- `per_available`: `points` for each box marked and not crossed out (e.g. the resources left).
- `per_complete_group`: `points` for each complete group among `groups`.
- `largest_region`: `points` for each box of the largest patch: marked boxes of the `groups` groups (printed ones too)
  joined on a side, in the grid of those groups.
- `threshold`: the value of `values` matching the group's last marked box (the first box = the first value).
- `count_table`: the value of `values` matching how many boxes of the group are marked (1 = the first; past the last
  one, the last one counts). With `groups` instead of `group` the table applies to each group and the points add up
  (e.g. 10 points for each fully marked block).
- `counter`: the points of the counter `counter` (page **Effects, actions and powers**): `points` for each unit, or `values` as in
  `count_table` (value 1 = the first; past the last one, the last one counts; 0 or less gives no points).
- `first_complete`: for each group of `groups` completed, `first` points to whoever completed it first (several players
  too, in the same round), `later` to whoever did later. With `sets` (lists of boxes, e.g. the columns) each list
  counts as a group.
- `times_lowest`: for each marked box of `group`, the points of the group with the fewest among `groups` (a group's
  points are the sum of the other entries that name it).

```json
[
  {"label": "Fruit", "type": "count_table", "group": "fruit", "values": [1, 3, 6, 10, 15]},
  {"label": "Columns", "type": "first_complete", "groups": [], "sets": [["a_1", "a_2", "a_3"], ["b_1", "b_2", "b_3"]], "first": 5, "later": 2},
  {"label": "Owls", "type": "times_lowest", "group": "owl", "groups": ["fruit", "wood", "stone"]}
]
```

In the example: 1, 3, 6, 10 or 15 points for 1, 2, 3, 4 or 5 fruits marked; 5 points to whoever first completes
column `a` or column `b`, 2 to whoever does later; each owl is worth the points of the group that scores least among
fruit, wood and stone.

## Values and majorities

- `value`: the points are the value `value` (page **When a box can be marked**), e.g. the pieces left times their price.
- `majority`: `points` to whoever has the highest value `value` of all (and more than 0); on a tie the points are
  split (rounded down), with `"split": false` each one takes them whole, with `"ties": false` nobody takes them. Alone:
  `points` if the value reaches `alone` (1 by default).

With a prize for the second and third too, or given during the game, there is the value `rank` (page **When a box can be marked**, **Place
in the standings and prizes**): `{"type": "value", "value": {"rank": {"marked": "star"}, "least": 1, "prizes": [10, 6, 3]}}`.

```json
[
  {"label": "Cookies sold", "type": "value", "value": {"marked": "cookie", "times": {"counter": "price"}}},
  {"label": "Most stars", "type": "majority", "value": {"marked": "star"}, "points": 10, "alone": 5}
]
```

In the example: each marked cookie is worth the price in the counter; 10 points to whoever has the most stars (alone
with at least 5).

## Entries as values

The entries that measure the sheet (`per_marked`, `per_unmarked`, `per_available`, `per_complete_group`,
`largest_region`, `threshold`, `count_table`, `sum_values`, `last_value`, `sum_bonus`, `per_symbol`, `largest_area`,
`areas`, `full_lines`, `networks`, `longest_path`, `open_ends`, `route`, `route_count`, `fenced_areas`,
`largest_fenced_area`) are also **values**: you write `{"<type>": {…}}` (the data of the entry) wherever a value goes
(`compare` conditions, counters, texts, the `value` entry). They are worth the points the entry would give; without
`points`, the entries that count something times `points` are worth 1 for each thing counted (boxes, areas, lines).
Instead of the data the group is enough (a text, for `group`) or the list of groups (for `groups`). The data cannot
hold `type`, `label`, `if` and `box`. The entries are still valid as before, and give the same points as their value:
`{"type": "largest_region", "groups": ["a"], "points": 2}` is worth the same as
`{"type": "value", "value": {"largest_region": ["a"], "times": 2}}`. The value of `row_areas` is
`{"sum_values": <track row>}`; `first_complete` and `times_lowest` stay entries only.

```json
[
  {"label": "Patch", "type": "value", "value": {"largest_region": ["field"], "times": 2}},
  {"label": "Bonus", "type": "value", "value": {"per_unmarked": "trap", "times": -1, "min": -5}}
]
```

In the example: 2 points for each box of the largest patch of `field`; -1 for each empty box of `trap`, at most -5.
For a condition: `{"type": "compare", "value": {"largest_region": ["field"]}, "min": 4}`.

## Written numbers

- `sum_values`: the sum of the numbers written in the group `group`.
- `last_value`: the last number written in the group `group`.
- `sum_bonus`: `points` if the sum of the numbers written in the groups `groups` reaches `at_least`.

```json
[
  {"label": "Total", "type": "sum_values", "group": "row_1"},
  {"label": "Bonus", "type": "sum_bonus", "groups": ["row_1", "row_2"], "at_least": 40, "points": 10}
]
```

In the example: the first row's numbers are added up; if the first two rows together make at least 40 there are 10
extra points.

## Symbols and areas

For games where boxes take a symbol (card shapes, dice symbols):

- `per_symbol`: `points` for each box with the symbol `symbol`; with `touching` (a symbol or a group) only those next
  to a box with that symbol or of that group; with `touching_all` (a list) only those next to all of them.
- `largest_area`: `points` for each box of the largest area of neighbouring boxes with the symbol `symbol`.
- `areas`: `points` for each area of at least `size` neighbouring boxes with the symbol `symbol`.
- `full_lines`: `points` for each fully marked row or column of the grid of the groups `groups`; `lines` is `"rows"`,
  `"columns"` or `"both"`.
- `row_areas`: points written at the end of each round on a track (`track`): the sum of the dice says which row of the
  grid (`groups`) counts (`rows`: the sums of each row, from the top); each area of neighbouring boxes with the same
  symbol touching the row gives the sum of the points printed in its boxes (`values`: box → points); `symbols`: the
  symbols that count (empty = all). The entry is worth the sum of the numbers written on the track.

```json
[
  {"label": "Forests", "type": "largest_area", "symbol": "Forest", "points": 1},
  {"label": "Towers", "type": "per_symbol", "symbol": "Tower", "points": 2, "touching": "Bridge"},
  {"label": "Lines", "type": "full_lines", "groups": ["map"], "points": 5, "lines": "both"}
]
```

In the example: 1 point for each box of the largest forest; 2 points for each tower next to a bridge; 5 points for each
full row or column of the map.

## Paths

- `networks`: for each network (boxes connected to each other by paths) the points of `values` according to how many
  exits it touches (`exits`: the exit boxes; 1, 2, 3… exits; past the last one, the last one counts).
- `longest_path`: `points` for each box of the longest path of the line type `line`, without going over a box twice.
- `open_ends`: `points` (usually negative) for each line that ends towards a neighbouring box without connecting
  (towards the edge it doesn't count).
- `route`: the terminals are marked boxes of the groups `ends`, recognised by their symbol; the pair `from`–`to` is
  worth `points` if connected, plus `per_cell` for each box of the shortest path; with `bonus` (a group) and
  `bonus_points`, extra points if the shortest path passes through a box covered by that group.
- `route_count`: the points of `values` according to how many terminals (of the groups `ends`) are connected to a
  marked box of the group `to_group`.

```json
[
  {"label": "Networks", "type": "networks", "exits": ["exit_1", "exit_2", "exit_3"], "values": [0, 4, 8, 12]},
  {"label": "Trail", "type": "longest_path", "line": "Trail", "points": 1},
  {"label": "Errors", "type": "open_ends", "points": -1},
  {"label": "1-2", "type": "route", "ends": ["port"], "from": "1", "to": "2", "points": 4, "per_cell": 0, "bonus": "", "bonus_points": 0}
]
```

In the example: a network is worth 0, 4, 8 or 12 points if it touches 1, 2, 3 or more exits; 1 point per box of the
longest trail; −1 for each line left unfinished; 4 points if port **1** and port **2** are connected.

## Fences

For sheets with strokes between dots (boxes with the `line` mark) that close areas:

- `fenced_areas`: the areas closed by the marked strokes of the group `group`; each is worth the value of `values`
  according to how many boxes of the group `items` (e.g. printed trees) are inside (1, 2, 3…; none = 0). Optional
  `walls` (groups of strokes always closed, e.g. a printed hedge) and `border` (`true` = the edge of the grid closes).
- `largest_fenced_area`: `points` for each square of the largest closed area (with `group`, `walls`, `border`).

```json
{"label": "Areas", "type": "fenced_areas", "group": "fence", "items": "tree", "values": [1, 3, 6, 10], "walls": [], "border": true}
```

In the example a closed area with 1, 2, 3 or more trees inside is worth 1, 3, 6 or 10 points; the edge of the sheet
counts as closed.

## Tiebreak

`tiebreak` is a list of entries like those of `scoring`, which are not added up: with equal points, whoever scores
more in them wins, in order. If they are equal there too, they share the place.

```json
{"tiebreak": [{"label": "Largest area", "type": "largest_fenced_area", "group": "fence", "points": 1}]}
```

## Lowest score wins

With `"lowest_wins": true` in the rules whoever scores fewer points wins, and the best scores go from the lowest. It is
for games that count something to keep low: mistakes, time, damage. The tiebreak stays as it is: with equal points,
whoever scores more in it wins.

A player who loses with an end of the game flow that has `"score": false` does not enter the best scores and comes
after the others in the ranking: this way a game lost early does not become the best score.

```json
{"lowest_wins": true, "scoring": [{"label": "Mistakes", "type": "counter", "counter": "errors", "points": 1}]}
```


# Pieces


> This page explains the `pieces` and `tokens` entries. A game's rules go in the `rules` section of the
> `game.json`, the file the creator program prepares for you (page **The game file and the sheet**).
>
> **Is an AI writing the rules?** If the game has pieces, the AI will ask you for this page: copy it with **Copy a
> part of the manual…** (**Rules** tab of the creator program) and paste it into the chat.
> All the steps are on the page **Writing the rules with an AI**.

For board games on a shared sheet: everyone plays on the same sheet and the pieces stand on the boxes, one per box.
Pieces move along the links between boxes (the sheet's `links`, page **The game file and the sheet**). Usually players take turns, without dice:

```json
{
  "round": {"dice": 0, "turns": "roller", "must_move": true},
  "players": {"min": 2, "max": 2},
  "pieces": {
    "kinds": [
      {"name": "Red piece", "color": "#c0392b", "owner": 1, "start": ["field_1", "field_2"], "move": "slide", "no_trap": true},
      {"name": "Blue piece", "color": "#3f7fc4", "owner": 2, "start": ["field_9", "field_10"], "move": "slide", "no_trap": true},
      {"name": "Marker", "color": "#8a5bb0", "owner": 0, "start": ["track_1"], "move": "track", "track": "track", "capture": {"to": "out"}}
    ],
    "goal": {"group": "home", "count": 5, "idle": 30}
  }
}
```

In the example two players play: each has two pieces, which slide in a straight line along the links; a marker belonging to nobody moves
by itself around the group `track` and sends the pieces it surrounds to the group `out`; whoever first brings 5 pieces
to the group `home` wins, and the game also ends after 30 rounds without arrivals.

Each kind of piece (`kinds`):

- `name` and `color`: its name and colour.
- `owner`: the player it belongs to (1 = the first); `0` = nobody's, it moves by itself.
- `start`: the boxes where it starts, one piece per box.
- `move`: how it moves:
  - `slide`: its owner moves it in a straight line along the links until the line ends or meets another piece, without
    jumping or turning; with `no_trap`: `true` the move is not allowed if it leaves another piece, which could move
    before, completely stuck;
  - `track`: after each player's move it moves by itself along the group `track` (around, clockwise) by as many boxes
    as the piece just moved went.
- `capture` (optional), with `to` (a group): when it stops and there is a piece on every corner of its box, those
  pieces go to the first free boxes of the group `to`.

`goal` (optional): the game ends, at the end of a turn, when a player has `count` of their pieces in the boxes of the
group `group`; each of their pieces there is worth one point. With `idle` it also ends when no piece gets there for
that many rounds in a row. If nobody can move, the game always ends.

During the game, the player whose turn it is taps one of their pieces, then the box where it goes. The same, and more,
can also be done with the pieces of `tokens` (below, **Pieces as on a board**).

## Pieces on each player's sheet (`tokens`)

In games with a course of the game (`flow`, page **The round**) each player can have pieces on their own sheet: they are
placed, moved along the links (`links`, page **The game file and the sheet**) and carry tags (for example **stuck**). They are saved and
undone with the marks on the sheet.

```json
{
  "tokens": {
    "explorer": {"label": "Explorer", "color": "#2e6fd6"},
    "boulder": {"label": "Boulder", "color": "#7a6a5a", "shape": "square", "size": 0.12, "dim": ["stuck"]}
  },
  "flow": {
    "dice": {"move": {"count": 1, "label": "Steps"}, "slope": {"count": 1, "label": "Slope", "color": "#444444"}},
    "setup": [
      {"action": "put_token", "kind": "explorer", "zone": "gate"},
      {"action": "put_token", "kind": "boulder", "until": 3, "random": {"groups": ["path"], "conditions": [{"type": "distance", "zones": ["gate"], "at_least": 2}]}}
    ],
    "anytime": [
      {"label": "Wedge a boulder", "if": [{"type": "counter", "counter": "wedges", "min": 1}], "do": [
        {"action": "touch", "groups": ["path"], "mark": false, "skip": "Never mind", "conditions": [{"type": "token", "kind": "boulder", "without": ["stuck"]}, {"type": "distance", "token": "explorer", "at_most": 2}], "do": [{"action": "tag_token", "kind": "boulder", "zone": "touched", "add": "stuck"}, {"action": "add", "counter": "wedges", "amount": -1}]}
      ]}
    ],
    "turn": [
      {"action": "tag_token", "kind": "boulder", "remove": "stuck"},
      {"action": "roll", "dice": "move"},
      {"action": "touch", "groups": ["path"], "mark": false, "conditions": [{"type": "reach", "token": "explorer", "steps": {"die": "move"}, "line": true, "through": {"groups": ["path"], "free_of": ["boulder"]}}], "do": [{"action": "move_token", "kind": "explorer", "to": "touched", "trail": true}]},
      {"action": "roll", "dice": "slope"},
      {"action": "move_tokens", "kind": "boulder", "value": {"die": "slope"}, "chain": true, "still": ["stuck"], "plan": true},
      {"action": "choose", "options": [{"label": "Roll the boulders"}]},
      {"action": "move_tokens", "kind": "boulder", "value": {"die": "slope"}, "chain": true, "still": ["stuck"], "hit": "explorer", "hit_tag": "hit"},
      {"action": "add", "counter": "bumps", "amount": {"tokens": "boulder", "with": ["hit"]}},
      {"action": "tag_token", "kind": "boulder", "remove": "hit"}
    ]
  }
}
```

In the example the explorer starts on the box `gate` and three boulders go at random on the path, at least two steps
from the entrance. Each turn the explorer goes straight as many steps as the die says, only on the path and never over
a boulder, and marks the boxes it crosses. Then the slope die: the sheet shows where the boulders will roll, the
player taps **Roll the boulders** and each boulder follows the arrows of the sheet for that face; one that reaches the
explorer stops just before and counts as a bump. With a wedge, **Wedge a boulder** keeps a nearby boulder still for
the turn.

Each kind of piece (the key is its name): `label`, `color`, `shape` (`circle`, the default, or `square`, a cube),
`size` (its size compared with the box, 0.13 by default) and `dim` (tags that make it look lighter). With
`"color": "player"` the piece has its owner's color; with `"public": true` everyone's sheet also shows the other
players' pieces (a shared board where each one moves their own piece). With `picture` (a box of the sheet) that drawing goes
inside the round piece.

The conditions on boxes (in `touch`, in the targets of `assign` and in `playable`), with `with` and `without` (tags the
piece must have or not have):

- `token`: there is a piece on the box (of kind `kind`, if given).
- `distance`: the steps along the links from the nearest piece of kind `token` (or from the boxes of `zones` or
  `groups`) are at least `at_least` and/or at most `at_most` (numbers or values). With `"zones": "touched"` they are counted
  from the box just tapped, without any pieces too (for instance the second of two adjacent places). With no pieces, `at_least` always
  holds. With `"lines": true` the steps are the lines drawn between the boxes (page **Effects, actions and powers**,
  **Lines as a network**).
- `reach`: the piece `token` gets here in `steps` steps (a value), with `line` in a straight line; it only enters the
  boxes of the groups of `through` (`groups`) and never where there is a piece of the kinds `free_of`. With `up_to`
  it gets there in at most `steps` steps; with `stop` (`zones` or `groups`) it goes no further than those boxes (it
  stops there, as in a shelter).

The actions (also in effects), for the pieces of kind `kind`; `"touched"` is the box just tapped:

- `put_token`: a piece on the box `zone`; with `random` (`groups` or `zones` and `conditions`) it places pieces at
  random until there are `until`, where the conditions hold (if there is no room, on any free box).
- `move_token`: the first piece of the kind (with `with` and `without`) goes to the box `to` (a spot or the first box
  of a selection, page **Effects, actions and powers**); with `trail` the boxes it crosses are marked, with `line` a line is drawn from the
  previous box to the new one. With `map` instead of `to` (a table: for each box, the box to go to) every piece of the kind
  goes where the table says for the box it is on, and those without an entry stay put: e.g. a conveyor belt that
  carries each piece one box on,
  `{"action": "move_token", "kind": "crate", "map": {"belt_1": "belt_2", "belt_2": "belt_3"}}`.
- `remove_token`: removes the pieces of the kind (with `with` and `without`; with `zone`, only those on that box).
- `tag_token`: `add` gives a tag, `remove` takes it away, to the pieces of the kind (only the one on `zone`, if given).
- `move_tokens`: each piece of the kind, in the order it was placed, goes where the arrow of its box for `value`
  points (the arrows are in the sheet's `arrows`, page **The game file and the sheet**); with `chain` it goes on while the box it reaches has
  the arrow for the same value in the same direction. It stops in front of another piece; the ones with a tag of
  `still` stay put. If it finds the piece of kind `hit` it stops just before and gets the tag `hit_tag`. With `plan`
  nothing moves: the sheet shows in red the ways they will go (until they really move).

The value `tokens` counts the pieces of the kind (with `with` and `without`); with `near` only those at most `within`
steps (1 by default) from a piece of that kind, with `zones` or `groups` only those on those boxes.

## Pieces as on a board

With the pieces of `tokens` and the course of the game you can do everything `pieces` does (above), and change it: for
a new game this is the better way. The entries you need:

- `"shared": true` in a kind of piece: the pieces of that kind are the same on everyone's sheet; the player moves them
  for everybody (only when taking turns). Everyone does the setup (`setup`) on their first turn: the shared pieces are
  placed only if they are not there yet, with an `if` as in the example.
- `reach` with `"slide": true`: the piece gets here sliding, in a straight line along the links until the line ends or
  meets another piece, without jumping or turning (`steps`, `line`, `up_to` and `stop` are not needed). With `no_trap`
  (kinds of piece) a destination does not count if afterwards a piece of those kinds, which could move before, is
  completely stuck.
- The value `{"slides": "red"}` counts the destinations the pieces of the kind have when sliding (with `with`,
  `without`, `no_trap` and `through` as above); with `zone` (a spot) only the one there, for example `"here"`: only the
  pieces that can move can be tapped. With 0 for everyone nobody can move: an end in the `flow`.
- `move_token` with `track` (a group) and `steps` (a value): the pieces of the kind standing on the group move that many
  steps ahead, around clockwise.
- `move_token` with `from` (a selection of boxes) and `to` (a selection): the pieces (of kind `kind`, if given, otherwise
  of every kind) standing on the boxes of `from` go, one after the other, to the first free boxes of `to`; when there
  are none left, to the last one.

```json
{
  "tokens": {
    "red": {"label": "Pedina rossa", "color": "#c0392b", "shared": true},
    "blue": {"label": "Pedina blu", "color": "#3f7fc4", "shared": true},
    "runner": {"label": "Segnalino", "color": "#8a5bb0", "shared": true}
  },
  "counters": {"steps": {"label": "Passi"}},
  "flow": {
    "setup": [{"action": "if", "if": [{"type": "compare", "value": {"tokens": "runner"}, "max": 0}], "then": [
      {"action": "put_token", "kind": "red", "zone": "field_1"},
      {"action": "put_token", "kind": "blue", "zone": "field_9"},
      {"action": "put_token", "kind": "runner", "zone": "track_1"}]}],
    "turn": [
      {"action": "touch", "groups": ["field"], "mark": false, "conditions": [{"type": "token", "kind": "red"}, {"type": "compare", "value": {"slides": "red", "zone": "here", "no_trap": ["red", "blue"]}, "min": 1}], "do": [{"action": "tag_token", "kind": "red", "zone": "touched", "add": "chosen"}]},
      {"action": "touch", "groups": ["field"], "mark": false, "conditions": [{"type": "reach", "token": "red", "with": ["chosen"], "slide": true, "no_trap": ["red", "blue"]}], "do": [
        {"action": "set", "counter": "steps", "amount": {"zone_count": {"straight": {"token": "red", "with": ["chosen"]}, "to": "touched"}}},
        {"action": "move_token", "kind": "red", "with": ["chosen"], "to": "touched"},
        {"action": "tag_token", "kind": "red", "remove": "chosen"}]},
      {"action": "move_token", "kind": "runner", "track": "track", "steps": {"counter": "steps"}},
      {"action": "if", "if": [{"type": "compare", "value": {"zone_count": {"corners": {"token": "runner"}, "if": [{"type": "token"}]}}, "min": {"zone_count": {"corners": {"token": "runner"}}}}], "then": [{"action": "move_token", "from": {"corners": {"token": "runner"}}, "to": {"groups": ["out"]}}]}
    ]
  }
}
```

In the example the pieces belong to everyone. The player taps one of their red pieces that can move (it gets the tag
`chosen`), then where it slides to, but never where another piece would be left stuck; the steps taken (the boxes in a
straight line up to there, value `zone_count` of the selection `straight`) move the marker ahead on the group `track`.
If every corner of the marker's box has a piece, those pieces go to the group `out`. With two players, the second one
does the same with the blue pieces: a `case` on the value `seat` (page **The round**) picks each player's actions. The
ends are written in `end` with values: for example their points in a counter, `{"tokens": "red", "groups": ["out"]}`.


# Learn to play


**Learn to play** is a guided game that teaches the game one step at a time. Players open it from
the game's page, with the **Learn to play** button.

Each step is a speech bubble with a sentence. If the step asks for a move (roll, mark a box, confirm, choose), the game
goes on when the player makes it; if it is just to read, it goes on with **Next**. The box, the die or the button to tap
has a pulsing yellow outline; an equal die, with the same number (or the same word showing) and the same colour, works too. During the guided game only the step's
move is allowed, and the dice always show the numbers you wrote: this way the sentences always match what is on the
screen. The last step is to read, and **Done** goes back to the game's menu. The guided game is not saved and does not
count in the best scores.

You write the steps in the `tutorial` entry of the `game.json`, the game file (page **The game file and the sheet**).
Write them after the rules, because they use the sheet's boxes. An AI can write them too: copy this page with **Copy a
part of the manual…** (creator program, **Rules** tab), paste it into the chat and ask it to write the `tutorial`.

```json
{
  "tutorial": {
    "players": 1,
    "seed": 1,
    "steps": [
      {"text": "Welcome! Each round 2 dice are rolled and with one die you mark a box."},
      {"text": "In the grid each column has a number.", "show": ["grid_c3"]},
      {"text": "Tap the dice to roll them.", "do": "roll", "dice": [3, 5]},
      {"text": "You rolled a 3: mark the first box of column 3.", "do": "mark", "zone": "grid_c3_r1"},
      {"text": "Tap **Confirm** to close the round.", "do": "confirm"},
      {"text": "Here you see your points, entry by entry.", "at": "score"},
      {"text": "Now you know how to play: tap **Done** and start a real game."}
    ]
  }
}
```

- `players`: how many play, all on the same device (by default the game's minimum).
- `seed`: the random seed, for everything the steps don't write.
- `sheet`: with more sheets, the `name` of the one played on (by default the first).
- `options`: the game options (page **The game file and the sheet**, **Game options**), e.g. `{"level": 1}`: the guided
  game always has them, whatever is chosen in the setup (the missing ones have their starting value).
- `steps`: the steps, in order.

Each step:

- `text`: the bubble's sentence. Buttons and names quoted go in bold, between `**`, with the app's own words:
  the button that confirms is **Confirm** (**Confermo** in the Italian app).
- `do`: what the player must do: `""` or nothing (just to read), `"roll"` (roll), `"mark"` (mark), `"confirm"`
  (confirm), `"choose"` (press a choice button, in the course of the game).
- `dice`: with `"roll"`, the dice values (otherwise from the seed).
- `zone`: with `"mark"`, the box to tap; `value`: the number to write (or the number of the choice) if there is more
  than one.
- `choice`: with `"choose"`, the button to press (its `id`, or `"pick:2"` and `"hold:2"` for the third die of the
  panel: counting starts from 0); `throws`: the results of the rolls the choice makes, in order
  (`[[5, 2], [3]]`). `throws` also goes with `"mark"` and `"confirm"`, if they start a roll (for instance the dice that
  roll by themselves on the next turn).
- `player`: the player who makes the move or whose sheet is shown (default 0, the first).
- `show`: boxes or groups to show on the sheet.
- `at`: where the bubble points outside the sheet: `dice` (the dice), `confirm` (the confirm button), `score` (the
  points), `menu` (the menu), `players` (the players), `choices` (the choice buttons),
  `resources` (the resources), `goals` (the tab of the goals).

**Check** plays the steps one by one and lists those that don't work (a box that cannot be marked with those dice, a
choice that isn't there). It also warns if the tutorial is missing, if it plays a third turn, if with more than one button lit
the sentence doesn't name the right one, if a button or a place on the sheet is never explained and if an explanation is
tucked between two commas. It cannot tell whether the tutorial is understood: that is what the test at the end of this page is for.

## A complete and clear tutorial

**The tutorial replaces the rulebook.** Whoever finishes it plays a whole game without reading anything else and without doubts.
If a rule is missing or can be read two ways, the game is not finished. Never send the reader to the rulebook.

**Everything is explained well, rare cases too.** The tutorial teaches what is always true. What concerns one
specific card, a rare case or games with several players is explained by the game when it is needed (**Explanations at the right
moment**, below). A rule that is in neither place is missing.

The order:

- first of all who you are, what you want to achieve and who is against you. If there is a dummy opponent, say that nobody
  controls it, which pieces belong to it, what it does and how it gets in your way;
- then how a turn goes, in a few words;
- then one whole turn is played, two at most. Each thing is explained when it appears on the screen. If the game has two kinds of
  turn or encounter, let the player play both: what you do is remembered, what you only read is not;
- then a bubble says that this is enough for a first game and what is still to be seen;
- then what the played turn did not show and every game needs: the other buttons, the other places on the sheet, every
  resource. Never one card after the other: say where to read what a card does when it arrives;
- at the end how the game ends, every way to win and to lose and, if there are points, how they are counted with an
  example.

How to write a bubble:

- **one idea only**, about one part of the screen, with the arrow there. Two ideas are two bubbles. It must fit on a phone screen
  next to what it points at, without covering it;
- **the idea first, then the name**. Describe the thing in common words and give it its name in a sentence of its own. Yes: **The grey
  pieces belong to a dummy opponent. It is called Rival.** No: **The grey pieces belong to the Rival, a dummy opponent, and stay still.**;
- **no asides**: never an explanation between two commas, in brackets or between two dashes. If a word needs explaining, write one
  more sentence;
- **every game word is explained before it is used**: what it is, what it is for, how you get it and how you lose it. The same goes
  for icons and printed numbers;
- **every move has a reason**: what changes if you make it, what you lose if you choose something else, why it is good here. After
  the move, a bubble shows what changed on the screen;
- **say where everything ends up**: is a leftover resource kept or lost? And when? Also say who or what it can be used on and what
  happens if it can't;
- **one thing, one name**: the same name in the bubbles, on the buttons and in the player aid. If a printed word means two things,
  say so and call the second one something else;
- **many icons need an aid page**: picture, printed name and what it does, one line per icon. The tutorial explains them once and
  says which button opens the aid;
- **say what is really on the screen**: if in the app you choose between two buttons, don't say to turn a card. If two frames are
  the same card, say so;
- always say what to tap with the words on the screen: the button's name between `**`, the die's number, or the word on its
  face if the dice have `faces` (and its colour, if two dice show the same number);
- numbers say where they come from (**the black die shows 3**, not **column 3**), and points have an example
  (**each marked box is worth 1 and a full row 5 more**);
- each bubble makes sense on its own, without remembering the one before;
- things are always called by the word printed on the sheet, the cards or the tiles, in the language it is printed in, so the
  reader finds it. Only those: common words that are not printed (hand, deck, turn, money) are written in the tutorial's
  language (**you have three cards in hand**, not **you have three cards in your MANO**);
- the same rules apply to the words the tutorial shows: names of groups, buttons and powers;
- simple sentences that flow, as you would say them to a friend. No words that can be read two ways and no words of context the
  game doesn't use (**today** in a game without days).

## Explanations at the right moment

A beginner cannot remember thirty cards they have not seen yet. So three things stay out of the tutorial: what **one specific
card** does, a **rare case**, a rule that only matters **with several players**. They go in the `hints` entry of `game.json`, next to
`tutorial`. Each explanation is a bubble that appears the first time it is needed, during a real game. The player taps **Got it**
and that one never comes back. In the game menu, under **Explanations**, they can read them all again, turn them off or make them
appear again.

```json
{
  "hints": [
    {"title": "Four stars", "text": "You have marked four stars. With all the stars you get the prize of the row.",
     "if": [{"type": "marked", "group": "star", "min": 4}], "show": ["star"]},
    {"title": "Playing with others", "text": "Everyone marks their own sheet. Tap a name to look at someone else's sheet.",
     "if": [{"type": "compare", "value": {"players": true}, "min": 2}], "at": "players"}
  ]
}
```

- `title`: the name of the explanation, different from the others. It is shown at the top of the bubble and in the menu.
- `text`: the sentence, written with the same rules as the tutorial bubbles.
- `if`: when it appears. It is a list of conditions that do not look at a box (page **When a box can be marked**). All of them must
  hold.
- `choice`: in the course of the game, the `id` of a button. The explanation appears the first time it can be pressed. At least one of
  `if` and `choice` is needed. If both are there, they must hold together.
- `show` and `at`: what the bubble points at, as in the tutorial steps.

Where each thing goes:

- how you win, how a turn works, costs, resources, places on the sheet, symbols: in the tutorial;
- how to read a card: in the tutorial, early, by having the player do it on a real card;
- what one specific card or icon does: in `hints`, when that card arrives;
- a rare case: in `hints`, when it happens. The text says what happened, why and what can be done;
- a rule that only matters with two or more players: in `hints`, with the condition on the number of players.

**Never take anything for granted.** Something leaves the tutorial only if the game explains it on its own, completely, when it is
needed. Write the explanation in `hints` first, then remove the bubble.

## The test before you finish

First make the list of the rules. Read the rulebook again and write one line for each rule, resource, symbol, button, place on the
sheet, rare case and way the game ends. Next to each line write the number of the bubble or the title of the
explanation that contains it. An empty line is a text to add.

Then let someone who doesn't know the game read **only the bubbles and the explanations**: a person, or another AI in a new conversation, without the
rulebook. They must answer these questions:

- who you are, who is against you and what it does;
- how you win and in which ways you lose;
- what you do in a turn, step by step;
- what each thing on the screen is for, how you get it and how you lose it;
- why each move of the guided turn is a good one;
- what happens in each rare case on the list;
- which words or sentences are not clear.

Compare the answers with the rulebook. Where an answer is wrong, unsure or missing, rewrite the bubble and repeat the test with a
new reader. The tutorial is finished when no doubt is left.

The tutorial's texts, like the group names, stay in the language you write them in.


# Writing the rules with an AI

An AI (an assistant like Claude) can write the game's rules for you. This page works for any AI you talk to in a
**chat**: you copy a text from the creator program and paste it into the chat, then you copy the answer and paste it into
the program.

If instead you have an AI that opens your files and runs programs, like Claude Code, it can create the whole game: the steps
are on the page **An AI that creates the game on its own**.

Try the simplest way first: in a chat that uses attached files, such as ChatGPT or Claude, the AI can create the whole game
on its own if you attach the kit, the sheet and the rulebook. The steps are on the website's **Create a game** page. This page
is for when the chat can't run programs.

## What you need and where to find it


- **The creator program**, One Page Tabletop Creator: it is free and separate from the app you play with. You open it from
  the website, on the page **Create it yourself, step by step**: **Open in the browser** or **Download for Windows**. All the buttons named on
  this page are in the program.
- **The game sheet**: an image or a PDF on your computer.
- **The game's rules**: the rulebook, a PDF too, or an explanation in your own words.
- **The chat of an AI**, open in another window or another browser tab.

You don't have to look for the manual for the AI: it is already in the text you copy from the program.

## Where things are in the program


The first screen has **Create it yourself**, with the **New game** button, and the list **Your games**. When you open a game, five tabs appear at the
top:

- **Boxes**: your sheet, with the boxes to mark. **Find** looks for the boxes; **Group…** names the ones you selected.
- **Rules**: the buttons to exchange texts with the AI. From top to bottom:
  - **Copy for the AI**: copies the text to paste into the chat;
  - **Copy a part of the manual…**: for when the AI asks you for a part of the manual it doesn't have;
  - **Save the numbered sheet…**: saves an image of the sheet with numbered boxes, for an AI that can see images;
  - **Paste the rules…**: this is where you paste the AI's answer.
- **Check**: the errors, the warnings and **The rules in sentences**. The **Copy for the AI** button in this tab copies the
  errors too, so the AI can fix them.
- **Try**: **Play a game** and **Let the computer play**.
- **Share**: **Create the .optgame file**, that is the finished game to send to the others.

## The steps, one by one


1. **In the program, first screen**: tap **New game**, choose the sheet and give the game a name.
2. **In the program, Boxes tab**: tap **Find**. To remove the extra boxes tap them with **Select**, then tap **Delete**; add the
   missing ones with **Wand** or **Rectangle**. Then select the boxes that go together (a row, a column, a track) and give them
   a clear name with **Group…**: the AI will use those names. If your AI can see images, you can have it fix the boxes and the
   groups, and go straight to step 3.
3. **In the program, Rules tab**: tap **Copy for the AI**. The copied text contains the manual and your sheet's boxes and
   groups. If your AI can see images, also tap **Save the numbered sheet…**.
4. **In the chat**: paste the text and, if you saved it, attach the numbered sheet. Then attach or paste the rulebook. If you
   don't have one, explain the game in your own words: how many play, what happens in a round, how each part of the sheet is
   marked, what rewards there are, how points are scored and when the game ends. There is an example below.
5. **In the chat**: the AI answers with the rules in the program's format (the `rules` section) and with a list in
   sentences. Read the list: if a rule is wrong, tell the AI. When everything is right, copy the whole answer.
6. **In the program, Rules tab**: tap **Paste the rules…**. A window opens with the answer you copied; if it is empty, paste
   it yourself. Tap **Use these rules**: the program saves them and opens the **Check** tab.
7. **In the program, Check tab**: read the errors and **The rules in sentences**. If there are errors, or a sentence differs
   from the rulebook, tap **Copy for the AI** in this tab, paste the text into the chat and explain what is wrong. Then
   repeat steps 5 and 6.
8. **In the program, Try tab**: play a game. If something doesn't work as it should, explain it to the AI in the chat and
   repeat steps 5 and 6. When the game is right, open the **Share** tab and tap **Create the .optgame file**.

An example of how to explain the game in the chat (step 4):

> Here is my game. It plays 1 to 4. Each round whoever rolls throws two dice and everyone uses the same dice. The grid
> has six columns, groups `grid_c1` to `grid_c6`: with one die you mark the first free box of the column with that
> number. Whoever marks nothing takes a penalty (group `penalty`). A full column is worth 3 points, each penalty −3.
> The game ends after 16 rounds or with five penalties. Write me the `rules` section.

## If something goes wrong


- **The AI asks for a part of the manual.** That's normal: the copied text contains the parts almost every game needs and
  lists the others (the course of the game, the counters, the pieces, **Learn to play**). In the program, **Rules** tab, tap
  **Copy a part of the manual…**, choose the one the AI asked for and paste it into the chat.
- **The chat says the text is too long, or cuts part of it.** Paste the text into a file and attach the file to the chat, or
  use an AI that accepts longer texts.
- **The boxes or the groups are wrong.** Fix them yourself in the **Boxes** tab, or give the AI the numbered sheet and ask it
  to fix them: the corrections arrive together with the rules, and **Paste the rules…** applies them. To undo them, tap
  **↶** in the **Boxes** tab.
- **Paste the rules… doesn't find the rules in the answer.** Copy the AI's whole answer again: the rules are the block of
  text that starts with `{`.
- **You want to ask the AI questions before you start.** On the website, on the page **Create it yourself, step by step**, tap **Copy the
  manual** and paste it into the chat. That text is only the manual: to have the rules written use **Copy for the AI**,
  which also contains your sheet's boxes.

The three parts below (**The text for the AI**, **Correcting the boxes**, **Common mistakes**) are instructions for the AI, which
already gets them with **Copy for the AI**. For you, the page continues from **Checking the work**.

## The text for the AI

You are the assistant of someone creating a game for **One Page Tabletop**, an app that plays one-page roll & write
games. Your task is to write the `rules` section of the `game.json` (and, if asked, the `tutorial`) for the game they
describe. Follow these rules:

1. **Use only what is in the manual.** Every entry, condition, event, action and score type must be written as in the
   manual. Don't invent new entries: the app rejects them. If a rule of the game cannot be written with the manual,
   say so clearly and suggest the closest thing that can be done.
2. **Use the sheet's boxes and groups.** You are given the boxes' `id` and the groups' names: use only those. If a
   rule needs a group that does not exist (e.g. a row split into two groups) or a box is missing, the boxes change, not
   the rules: if you can see the sheet correct them yourself (**Correcting the boxes**), otherwise say so. Groups with a
   provisional name (`gruppo_1`, `gruppo_2`…, or with **group** in an English program) were found by the program: give them the right name.
3. **One rule at a time.** First the round (dice, moves, end of the game), then when each group is marked
   (`playable`), then the effects, then the points, then the powers.
4. **Ask questions** when the rulebook is unclear, instead of deciding on your own.
5. **Answer with valid JSON**: the whole `rules` section, without comments in the JSON, then a short list in sentences
   of how you translated each rule.
6. **Give a `label` to the groups** players see named (in the sheet's `groups` section): the app's sentences use them.
7. **After Check**: the creator sends you back the errors, the warnings and the summary of the rules in sentences.
   Fix things until the summary says what the rulebook says.

## Correcting the boxes

With the **numbered sheet** image in front of you (outline in the group's color, number = place in the group's list) you
can change the boxes with the `sheet_edits` entry, next to `rules` in the same answer. The boxes are changed first, then
the rules are read: the rules already use the new names.

```json
{
  "sheet_edits": {
    "remove": ["gruppo_4", "gruppo_2_9"],
    "groups": {
      "round": ["gruppo_1"],
      "grid_c1": ["gruppo_2_1", "gruppo_2_4", "gruppo_2_7"]
    },
    "add": [
      {"group": "penalty", "box": [10, 88, 30, 4], "columns": 5, "cell": [5, 4]},
      {"group": "score", "shape": "ellipse", "box": [82.5, 40, 6, 5]}
    ]
  },
  "sheet": {"groups": {"round": {"label": "Round"}, "penalty": {"label": "Penalties"}}}
}
```

- `remove`: the boxes to remove, by `id`; the `id` of a group removes all of them.
- `groups`: for each group its boxes, in the order they are marked; the `id` of a group means all of its boxes. The name
  is in lowercase letters, numbers and underscores; the one players see is the `label`, in `sheet`. A box found by the
  program takes the `id` of its new group: `grid_c1_1`, `grid_c1_2`, `grid_c1_3`.
- `add`: new boxes in the group `group`. `box` is [left, top, width, height] in percent of the sheet (0–100); with
  `columns` and `rows` it is the whole grid, and `cell` ([width, height]) is needed if there is space between the boxes.
  `shape` is `rect` (the default) or `ellipse`. If there is a printed border the box takes that one: getting close is
  enough.
- `sheet`: with more than one sheet, the name of the one to correct (the first by default); to correct more than one,
  `sheet_edits` is a list.

If one correction is wrong none is made, and the creator sends you the reason: write the whole `sheet_edits` again. Once
they are made don't send them again: the next answer only needs `rules` and the new corrections.

## Common mistakes

- A group marked by effects but with normal conditions: it lacks `never` and can also be marked by hand.
- `in_order` forgotten on a track: any box can be marked instead of the next one.
- A box with the conditions of two groups: the group's conditions already apply to all its boxes, those in `zones` are
  added.
- Positive penalty points: penalties have negative `points`.
- `values` of `threshold` with one value missing: the first value belongs to the first marked box.
- A turn-based game written with `turns` `"all"`: if only whoever rolls marks, it needs `"roller"`.
- Translated or invented types: types are always those of the manual, in English (`in_order`, never a translation).

## Checking the work


In the creator program, the **Check** tab shows three things:

- the **errors**: badly written parts of the rules, to fix before sharing the game;
- the **warnings**: parts that work but might be a mistake, for example a group that is never marked, or texts too long
  for a phone;
- **The rules in sentences**: read them as if you were a player. If a sentence differs from the rulebook, that rule needs
  fixing.

Then open the **Try** tab: with **Play a game** you play a real one, with **Let the computer play** you check that the game
reaches its end.


# An AI that creates the game on its own


An AI that works on your computer can create the whole game for you, from the sheet to the `.optgame` file. You send it a
message and answer its questions: it takes care of the rest.

You need a Windows computer with an AI that opens files and runs programs, such as Claude Code. Do you only have a chat,
such as ChatGPT or Claude, even on your phone? Then follow the steps with the kit on the website's **Create a game** page:
you attach the kit, the sheet and the rulebook, and the AI does everything. If the chat can't run programs, follow the page
**Writing the rules with an AI**.

## What you do

1. **Prepare a folder.** Put the game's sheet and rulebook in it: photos, images or PDFs.
2. **Send the AI the message below.** At the end, write where the folder is, for example `C:\Games\My game`.
3. **Wait and play.** If the AI asks for a permission or how a rule works, answer. At the end you find the `.optgame` file
   in the folder: add it to the app with **Import**.

Did you find a wrong rule while playing? Tell the AI: it corrects the game and makes the file again.

The message to copy:

> Create a game for One Page Tabletop and do it all yourself, up to the .optgame file: you download and use the program, I don't run anything. The instructions for you are here:
> https://rimanto98.github.io/one-page-tabletop/en/create/commands.html
> If you can't read the files on this computer and run programs, tell me right away and stop.
> Ask me only about the rules that are unclear. The sheet and the rulebook are in this folder:

Do you already have the creator program on your computer? There is a ready-made message on its first screen too, in the
box **Let an AI create it**: tap **Copy the message**.

## Instructions for the AI

From here on, the page is written for the AI. If you are creating a game and you are not an AI, you can stop: you don't
have to type these commands.

### The program

The creator program is a single file. If it is not on the computer, download it:

```
curl.exe -L -o One-Page-Tabletop-Creator.exe https://github.com/rimanto98/one-page-tabletop/releases/latest/download/One-Page-Tabletop-Creator.exe
```

Then ask it for the instructions. From the Command Prompt and from PowerShell:

```
.\One-Page-Tabletop-Creator.exe --headless -- help
```

From Bash:

```
./One-Page-Tabletop-Creator.exe --headless -- help
```

`help` writes this page again with the complete command for this computer: that one works in all three terminals and from
any folder. If the command starts with quotes (the path has spaces), in PowerShell write `&` and a space before it.

Always use `--headless`: without it, the window for people opens. Don't ask the creator to use the program in your place.

### The commands

`<program>` starts the program: `help` writes the complete command. `<game>` is the game's folder (`new` tells you) or its
name.

- `<program> new "<name>" "<sheet>" [page]`: a new game from the image or PDF of the sheet (`page`: which page of the
  PDF), with the boxes found by itself.
- `<program> sheet <game>`: the boxes by group and the image of the sheet with numbered boxes, to look at.
- `<program> manual`: the whole manual of the rules' format.
- `<program> apply <game> <file>`: writes into the game a JSON file with `rules`, `tutorial`, the groups' names (`sheet`
  with `groups`) and the corrections to the boxes (`sheet_edits`), all optional; then checks.
- `<program> check <game>`: errors, warnings, rules in sentences and one computer game for each number of players.
- `<program> play <game> [players] [seed]`: a computer game told move by move, with the points entry by entry. The same
  `seed` replays the same game.
- `<program> rulebook <game> <file>`: the rulebook (PDF or image) to leaf through during the game.
- `<program> pack <game> <file>`: the `.optgame` file to share.
- `<program> zones <game>`: looks for the sheet's boxes again and adds the missing ones.

From PowerShell add `| Out-String` at the end, otherwise it doesn't wait for the answer. Write files with their full path. A successful command exits with 0; otherwise it exits with 1 and writes the problems in the lines starting with `ERROR`.

### How to work

1. Read the rulebook and look at the sheet. If a rule is unclear, ask about it before starting. Don't read small symbols
   (pips on dice, numbers, icons next to boxes) from the whole sheet: crop and enlarge each part, write down what you read in
   a table and check every line again on the crops. Rules built on a wrong number pass `check` but make a different game.
2. Create the game with `new`, then look at the numbered image: a box's number is its place in the group's list. The
   search finds boxes closed by a border and repeated: isolated or borderless ones are missing, and some drawing may
   look like a box.
3. Fix the boxes with `sheet_edits` (page **Writing the rules with an AI**, **Correcting the boxes**): remove the extra
   ones, add the missing ones, make the groups the rules need. Then look at the image again.
4. Read the manual with `manual` and write `rules`. Give the groups a `label`.
5. Fix things until `check` has no errors and the rules in sentences say what the rulebook says.
6. Read two or three games with `play` and work out the points by hand: it proves that the rules do what they should.
7. Write **Learn to play** (`tutorial`) following the manual's **Learn to play** page: it is
   required and replaces the rulebook, so it explains everything well, rare cases too. Do the test at the end of that page
   (list of the rules and a reader who doesn't know the game) and fix it until no doubt is left. Then add the
   rulebook with `rulebook` and finish with `pack`: the file goes next to the sheet, unless the creator said where.
8. Tell the creator how you translated each rule and what the manual does not allow.
