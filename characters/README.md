# Characters — Otong, Pak RT, Mbah Dayem

The three fixed identities of the `@sticmanter` channel. `characters.js`
is the canonical code (v5, approved 2026-12-07). `character-sheet-v5.png`
is the approved reference sheet. `character-sheet-v3.png` and
`character-sheet-v4.png` are earlier versions, kept for reference only —
do not use them as the base.

## The one rule

**Body = clothes, one round bean form.** The torso IS the garment: one
rounded bean shape (the original stickman bean: `roundRect(-.125, -.62,
.25, .35)` with radii `[.1, .1, .12, .12]`), filled with the garment's
colour and pattern. Collar, placket, buttons, motif, belt and sash are
drawn ON the bean (clipped inside it). There is NO separate body
underneath and NO clothes layered on top of a body. Arms are thin stick
lines. Legs are thin navy stick lines with dark shoes.

## The three characters

### Otong
- Kid. Anime bangs in front (Nobita-style spiky fringe), round glasses.
- The bean IS his bright orange collared shirt: white collar triangles,
  centre placket, 3 buttons, belt with gold buckle.
- Navy stick legs, dark shoes. Scale is smaller than the adults
  (a kid: shorter).

### Pak RT
- Black peci (songkok, normal height — about one head-radius above the
  base, NOT a tall top-hat), wide mustache, open smile, hands on hips.
- The bean IS his brown batik shirt. The batik motif must be **dense and
  HD-clear**: a tight grid of small yellow 4-petal flowers covering the
  whole bean (7 rows), like the JadiBeginiClip reference shirt. Cream
  collar, placket + buttons, belt with gold buckle.
- **NO sarung.** Thin navy stick legs + dark shoes, exactly like Otong.

### Mbah Dayem
- White hair pulled back in a bun on top, wrinkles clearly visible
  (forehead lines, under-eye bags, crow's feet, nasolabial folds, chin
  crease). Friendly, slight elderly stoop.
- The bean IS her dusty-pink kebaya: V-neck with gold trim, gold brooch,
  centre placket, waist sash, sparse small cream flowers.
- **NO sarong.** Thin navy stick legs + dark shoes, exactly like Otong.

## Design rules (learned the hard way)

- **Slim, not fat.** The bodies are narrower than the heads. Wide/fat
  bodies were tried and rejected — nobody ordered them.
- **Round, not boxy.** Every garment is a rounded form (curved sides,
  rounded shoulders and hems). No rectangles, no trapezoids, no straight
  vertical sides. The clothes follow the round body.
- **Batik motif dense and clear.** Many small flowers, tight grid,
  covering the whole shirt. A sparse or blurry motif is wrong.
- **Faces are shared.** All three use the same reference-style face:
  big round head, solid black oval eyes with white highlights, thin brow
  arcs, pink blush cheeks. Only the extras differ (glasses, mustache,
  wrinkles).
- **Same line weight, same head size, same style** across all three —
  they must read as one family.
- **Change only what was named.** On a fix, touch only the named part.
  Do not rebuild the whole sheet.

## How to use the code

`characters.js` depends on the stick-figure kit's `lib.js` + `chars.js`
(load order: `lib.js` -> `chars.js` -> `characters.js`). It is NOT
self-contained — the kit is a prerequisite installed separately and is
not in this repo.

```js
drawCharacter(ctx, { ...OTONG, x, y, s, face, legs, arms })
drawCharacter(ctx, { ...PAK_RT, x, y, s, face, legs, arms })
drawCharacter(ctx, { ...MBAH_DAYEM, x, y, s, face, legs, arms })
```

`x, y` = feet position in pixels, `s` = scale. Painter's order inside
`drawCharacter`: contact shadow -> stick legs -> the bean (garment) ->
arms (emerge from the shirt) -> head + face -> head extras (hair, hat,
glasses, mustache, wrinkles).
