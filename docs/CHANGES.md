# Changes since the previous handoff (v2 → v3)

If you already started building, apply only these. `design/` contains the updated mockups.

## Home — Right now collage (`design/Main.dc.html`)
1. **Remove the yellow sticky note** ("open to: …").
2. **Add the retro wired gamepad** (see HANDOFF §4 → RightNow): dusty-blue body, ink D-pad, cream start/select, pink + ink buttons, cable ending in a plug on the notebook, paper label "fav game lately — [game title]" with semi-transparent yellow tape `rgba(255,232,140,.75)`. Position/rotation as in the mockup (lower-left of the notebook, −7deg).
3. **Vinyl shading**: replace the bright white sheen/rings with the soft version from HANDOFF (faint conic sheen ≤ .14 alpha, darker pink rim, warm pink shadow). No white ring around the record.
4. **Collage height 520px**, left text column `align-items: center` against it — remove the empty space under the "UPDATED" stamp.
5. Reading polaroid uses `public/images/east-of-eden-quote.png`, caption "reading: East of Eden", polaroid 250px wide, image 134px tall, `object-fit: cover`.

## Envelope — Home teaser and /contact (`design/Main.dc.html`, `design/Contact.dc.html`)
6. Add the paper lighting from HANDOFF §4 → Envelope: inner shade on the back, light-to-dark gradient on the front pocket, highlight + shadow fold lines on the V, faint side folds, layered warm drop shadow, highlight + shadow on the card inside. (If you already added your own shadows, compare and keep whichever matches these values more closely.)

## Home — final section spacing
9. "and that's a wrap" section: `padding: 120px 0 104px` (was 56px top / 140px bottom). The card in the envelope was almost touching the divider and there was too much empty space above the footer. Phones: 72px top / 64px bottom. Apply the same rule everywhere: anything that pokes above its box gets ≥ 64px clear space to the line above.

## Global
7. Tape rule: all tapes semi-transparent (see HANDOFF §4 → Tape).
8. Responsive rules for the new pieces (§9 Right now): on phones the gamepad sits under the notebook at full rotation ±4deg, cable shortened; vinyl spins on scroll-into-view.
