# Game intention and current direction (Build 187)

Play it at https://thetrack2008.com/. This is the short version of START-HERE-GAME-DESIGN.md, which has the details, the secrets (section 13) and how to build and publish (section 14). Updated December 2, 2026.

## The feeling

A personal memory of friends skating behind a Mercedes in an unfinished Charlotte, North Carolina neighborhood in 2008. Dreamy, melodic, intimate and a little dangerous. The pleasure is carving, the pull of the rope, pavement passing underneath, and being there with the crew. Keep the quiet screen and the sense of one specific evening. The interface is white text straight over the game, with no panels.

## Play

The menu sets Rider, Board, Rope and Speed. Settings (the question mark) holds album, sound, HUD, stance, Riders cards, How to ride (behind a spoiler gate) and Credits.

On the tow:
- Drag sideways (A/D) to carve.
- Hold still, then lift (Space), to crouch and ollie where allowed.
- Flick up (E) to let go of the rope.

Free ride:
- Keeps momentum. The camera follows travel while the car drives on.
- Tap (W) to push and drag down (S) to brake.
- The walking path and the downhill are there to be found.
- Entering dirt causes a wipeout; asphalt, curbs and the path are rideable.
- Riding out through the entrance gates ends the evening with the outro reel.

Endings:
- A wipeout offers Continue run or Back to the car.
- Run complete offers Another run or Back to the car.

Who can do what (source/trick-rules.js is the authority):
- Tricks only on the Element Street Deck or Lords of Dogtown cruiser.
- Sally: ollie, 50-50, boardslide (the only grinder). An ollie next to a grind spot catches by itself.
- Black: ollie, kickflip.
- Dog and Boss: no tricks.
- Manuals and shove-its are off in normal riding.
- Pintail: Sally, Black and Dog can hold an arcade powerslide above about 14 mph. It scores 20 points a second and banks on a clean recovery.
- Grind spots: the curb crown at the ramp corner and the lumber ledge on the first long straight.

Rider handling:
- Boss wipes out on the first wheel contact with a curb, the ramp, a manhole cover, the divot, a patch or dirt, and steers the stiffest.
- Dog, and more slowly Boss, build a speed wobble riding straight above about 14 mph; carving settles it.

Scores:
- Tricks join a combo that banks half a second after a clean landing; a wipeout loses it.
- Each rider keeps an evening total while the page is open.
- Each rider's best is saved on the device.

First-ride tips say "Swipe up to let go", then "Tap to push", once each.

The car drives ten varied lines (shuffled, one braking circle in the cul-de-sac). When Dog rides, Sally drives and pushes the pace harder each lap. That is intended: Sally "is supposed to be stupid fast".

## The people

These are the owner's friends, by their high-school nicknames. Do not invent biographies or replace their identities.

| Character | Role and defining details |
|---|---|
| Dog | Playable. 5 ft 3 in. Dark charcoal shirt with the supplied blue C logo and its inner white outline, centered below the collar. Drives when someone else rides. |
| Sally | Playable. 5 ft 4 in. Hoodie silhouette; keep the established portrait and clothing. Drives when Dog rides. |
| Black | Playable. About 5 ft 9–10 in. Medium navy shirt with a yellow 311 print. |
| Boss | Playable. Keep the existing portrait, clothing and intermediate height defined in rider-proportions.js. |
| Sprad | Front passenger, not playable. |

All five are in the scene: one rider outside and four in the car, Sprad in front. Seated heights reflect standing proportions, and backs meet the seatbacks.

Settings › Riders shows a card for each, with a pixel-retro portrait from the 2008 yearbook photo. The yearbook scans show full names and never go in the repository (authoring/players182/ is ignored by git).

## Look

An illustrated, deliberately painted world. Red-orange and peach clay, dirt and gravel by the roads, muted sage grass on the path's hill (laid out from the owner's October 18 drawing), lavender/indigo shadows, Piedmont woodland and a rich evening sky. Ground detail is stronger near the road and calmer far away. Long, soft-edged sunset shadows attach convincingly to their objects.

Keep roadside objects purposeful:
- the three entrance houses;
- lamps, utility boxes, hydrants and road hazards;
- the plywood ramp and its construction corner;
- the lumber ledge;
- the residential work areas;
- the cul-de-sac's raised concrete island.

Vegetation is limited by phone performance: 64 foreground trees in three draws, plus the woodland backdrop.

The Mercedes is a dark W124 sedan with a North Carolina First in Flight plate, 5330-LRD. The rope is a thin warm off-white braid. Both should belong to the painted world rather than look lit-up or artificially crisp.

## Sound

The car plays four albums: The Lo and Beholds' Lo and Behold! (from Four Mile Scar), Dude Ranch, Nevermind and In Rainbows, plus a hidden fifth. It is car audio, not a soundtrack heard everywhere: strongest through the side windows, muffled behind the trunk, fading with distance. Tracks stream one at a time and continue through menus, pause, wipeouts and new runs; the album choice is remembered. Only the intro and outro play the music centred.

Recordings make the physical scene: engine, exhaust, tires, wheels (a CC0 board-on-road loop), powerslide scrub, impacts, scrapes and falls. Pavement hum should dominate over tapping. Sparse cicadas, wind in the trees and distant life support the mood. There is no ambient chime bed. The only sounds made in the browser belong to the secrets, at the owner's request.

## Animation and the next priority

Carve, braking, grip recovery, powerslide, rope yank, takeoff, landing, grinds and hands are developed. Clips decoded from the owner's copy of THPS4 were retargeted onto the Track's riders (Builds 142–150; provenance in authoring/). Feet stay planted on the deck.

**Falls are accepted as they are.** After playing Build 186 through, the owner said: "It's got its wonkiness and stuff, but I think that's okay for what it is." If falls are ever reworked, author them from real references rather than guessed limb arrangements.

## Performance and development boundaries

The phone comes first.
- Builds 182–183 removed the loading lock-up and mid-ride shader stalls.
- Static scenery is frozen and culled.
- Phones use a 1.15 pixel ratio, sun-only shadows on the road shaders, and adaptive resolution (never below 0.8).

Keep those gains rather than adding detail broadly. Test on a real phone: cold start, first ride, the houses, the cul-de-sac, falls, Continue run and The Canopy. Desktop checks at phone size do not count as phone testing.

`npm test` runs 128 checks, including a move-for-move replay of two scripted rides. If it fails, the ride changed; update its baseline only on purpose. Keep debug address switches out of normal play.

## Asset rights

Provenance is in credits/ and Settings › Credits.
- The Mercedes is CC BY-NC-SA 3.0, and the skater CC BY-NC 4.0, so this is not a cleared commercial asset bundle.
- Animation clips and material tiles were decoded from the owner's copy of THPS4 (authoring/THPS4-*.json).
- The owner supplied the albums.

Confirm rights before any commercial release, and keep third-party notices.
