# The Track: 2008
## Creative and game design brief, current to Build 187

**Play it at [thetrack2008.com](https://thetrack2008.com/).** Every build, past and present, is also at grey-monkey.github.io/the-track-2008/.

**Read this first.** This brief was written on October 15, 2026 from the owner's direction for anyone continuing or redeveloping the game. It was brought up to date on December 2, 2026 for Build 186, the current build. The playable build and the source in this folder (game/) are a reference for the experience. You don't have to keep their code. Approved direction, current behaviour and open questions are kept apart below. GAME-NOTES.md is the short version.

**Section 13 gives away the game's secrets.** The in-game How to ride page leaves them out on purpose, and so does the site README.

## 1. What are we making, and why?

The Track: 2008 is a personal, playable memory of friends skating behind a Mercedes through an unfinished neighborhood in Charlotte, North Carolina. The owner describes it as **“a very dreamy, melodic memory of a good time skate game.”** That is the central brief.

The player should feel the pleasure and slight danger of being pulled along on a board with friends: carving against the rope's pull, hearing the wheels change over pavement, catching a turn, and letting go into a downhill glide as the car and its music move away. It is the feeling of being there together in the last light. Familiar people, a familiar car, a specific place and the music they listened to give that movement personal meaning.

The purpose is to make this memory something you can be inside. Smooth, responsive skating is how you get there. A beautiful still scene would not be enough. Nor would a technically good skate controller without the friends, place, music and evening atmosphere.

A useful test for any change: **Does this make the ride feel more physical, the place more remembered, or the company more present, while staying enjoyable on a phone?** If it does none of those things, it is probably not a priority.

## 2. Story and emotional structure

The story is a shared activity, not a scripted plot. It is 2008. A small crew is spending time in a partly built neighborhood, using the roads and a car to skate. The landscape is unfinished: houses, bare graded lots, curbs, utilities, a makeshift ramp, construction scrap and woodland around the edge. The evening and the music carry the mood.

A short intro plays while the game loads: GREY DOG LOVES YOU, then the logo builds and glides up into the selection screen (Build 182; a tap skips it). The player then meets the crew gathered around the running Mercedes. Choosing a rider and board feels like deciding whose turn it is. A run begins with taking the tow. Straightaways offer acceleration and flow; corners bring anticipation and a risky swing. Surface changes and obstacles give the rider something physical to react to. Letting go turns the run into an independent glide. A wipeout breaks that flow with a physical event that has consequences and can be chaotic. Riding again returns to the same evening: music and ambience never switch off and restart.

This gives each run a small story: **choose → take the pull → find a rhythm → manage risk → hold on or let go → want another run.** That sums up the existing design. It is not a mandate for cutscenes, dialogue or a scripted sequence of crashes.

The evening has an ending. Riding out through the neighborhood gates in free ride fades to black and rolls a short outro reel (the logo, a thank-you, the publisher mark). The reel also ends the night if the player is still on the rope after full dark (section 13).

There is no campaign plot, antagonist, competition story or character dialogue. Do not invent personal histories or personalities for the owner's friends. Any more story should come from the owner.

## 3. The people and their personal signatures

The crew is Dog, Sally, Black, Boss and Sprad. These are the friends' high-school nicknames. Keep their names, portraits, recognizable clothing and relative proportions. They are specific people, not interchangeable generic skateboard avatars. Use the included models and build as visual references; the text alone is not a likeness specification.

| Character | Personal identity to keep | Current gameplay (Build 187) |
|---|---|---|
| Dog | Shortest rider, 5 ft 3 in. Dark charcoal T-shirt with the supplied blue C emblem, its white inner outline kept and the large white background removed. Emblem on the chest, below the collar. | Playable. No regular tricks. Riding straight above about 14 mph (6.3 m/s) on any board builds a speed wobble that ends in a fall; carving settles it. Can powerslide the Pintail. Drives when someone else rides. |
| Sally | 5 ft 4 in; established hoodie, hair and face. | Playable. Best grip and control. On the Element or Lords of Dogtown deck: ollie, 50-50 and boardslide (the only rider who grinds). Can powerslide the Pintail. Drives when Dog rides, and pushes the pace harder each lap. The owner's direction: Sally "is supposed to be stupid fast" — reckless on purpose, not a bug. |
| Black | About 5 ft 9–10 in; medium navy shirt with a yellow 311 print (Build 163), established hair and portrait. | Playable. On the Element or Lords of Dogtown deck: ollie and kickflip. Can powerslide the Pintail. |
| Boss | Keep the established face, clothing and intermediate height. Do not make everyone the same body size. | Playable; the least capable skater by design. No tricks and the stiffest steering. Wipes out the moment a wheel touches a curb, the ramp, a manhole cover, the divot, a repair patch or dirt. Gets a slower version of Dog's speed wobble above the same speed, plus a faint harmless wobble at low speed. Cannot collect Secret Spliff; Boss has a separate secret (section 13). |
| Sprad | Keep the established portrait and proportions; seated height must reflect standing height. | Front passenger, not playable. Has a card in Riders. |

When one person is skating, the other four are in the car. Sprad sits in the front passenger seat; Dog drives, or Sally when Dog rides; the remaining two sit in back. Backs should meet the seatbacks, nobody should sit against the dash, and seated heights should stay visibly different. On the selection screen the chosen rider stands outside behind the car, clear of the exhaust (Build 167); nobody appears both outside and in the car.

**Riders cards (Build 182).** Settings › Riders opens one card per crew member: a pixel-retro portrait made from that person's 2008 yearbook photo, stats computed from the game's own tuning and trick rules, and the name of their special (never how to do it). The cards show nicknames only. The yearbook scans show full names, so they are never committed: they stay in authoring/players182/, which git ignores, and authoring/headshots182.html regenerates the portraits from them. The specials' names are the owner's to change, in source/players182/crew.js.

The skill differences above are design choices, not claims about the real people. Confirm facial likenesses, exact clothing and any personal anecdotes with the owner if a new asset pipeline replaces them.

## 4. Place, track shape and landmarks

The setting is an unfinished Charlotte neighborhood in autumn, with Piedmont clay and a wooded boundary. The lighting setup is named **Greenbriar / Copperleaf, Charlotte** and uses **October 15, 2008** as its evening reference. Treat that date as the scene reference, not as a biographical fact. The map is based on aerial references and estimated terrain, not a survey.

The track is a stretched, irregular road loop, not a perfect oval. Near the three entrance houses at the upper (northern) end, an entrance road comes in at a three-way junction. The open gates on that entrance are the way out of the evening (section 2). One long side bends down toward a cul-de-sac attached near the lower (southwestern) part of the loop. The opposite side returns through several bends. A concrete walking path winds through the interior over a grassy hill. There, grading and the hill give chances to let go of the tow and glide downhill.

What has been added since the original brief:
- **Walking path (Builds 148–149).** One continuous curve, 2.1 m wide. Its entrances flare to 4.3 m at the curb with a level first 4 m, and they meet the road at the gutter. The terrain is cut down under it, so the board, the rider and the rendered surface all use the same concrete.
- **Construction corner (Build 142)** by the plywood ramp: low foundation forms, timber wall frames, stacked panels. All of it is solid.
- **Grind spots.** The 26 m curb crown at that corner, and a homemade lumber ledge on the first long straight: framing offcuts on scrap supports with a metal angle on the street edge (Builds 154–156). The car's lines all clear it.
- **Five residential work areas** with tarp-covered lumber, housewrap and offcuts, plus sparse grass tufts (Build 157).
- **The cul-de-sac's raised circular concrete island** (Build 178), with a 9 cm bevelled edge that the car drives around. It matters for section 13.
- **Woodland and ground.** 64 upright Piedmont-style foreground trees in front of the woodland backdrop (Build 161). The ground layout follows the owner's October 18 drawing (Build 162): grass along the walking-path hill, dirt shoulders, red-orange clay beside the roads, and muted sage grass (Build 163).

**TRACK-MAP.svg** still shows the road footprint correctly. It was drawn from Build 133, so its walking path and car line are out of date: the path was rebuilt in Builds 148–149 and the car's lines in Build 182.

Tell the **road** apart from the **car's driving line**. The car should use the open asphalt deliberately rather than trace the curb. At the cul-de-sac the owner's arrows ask for an inward approach, a turn around the center and a diagonal departure through the throat, not a perfect outer circle. The owner's sketch is in **references/cul-de-sac-owner-sketch.jpg** and takes precedence over any implementation that misses it.

Since Build 182 the car drives **ten lines** instead of one or six. Each is a smooth arc with its own lean and its own way through the bends, spread up to 2.4 m across the road. Each is checked metre by metre against the car's footprint, so the car stays on the pavement and clear of the island and the Canopy opening. The car drives each line once every ten laps in a shuffled order and keeps a single braking circle in the cul-de-sac. Builds 146–147 also took the tight cul-de-sac turn about 44% faster than before.

Keep the landmarks that make this place recognizable: the entrance houses (rebuilt in detail in Build 158 on the same footprints), solid foundations, lamps, electrical cabinets, hydrants, continuous raised curbs, road repairs, the depression/divot, the plywood ramp and its support blocks, the cul-de-sac barrier and island, and the walking path. If you simplify the house assets, keep the specified upstairs space: two rooms and a hallway. Other interiors do not need expensive unseen detail.

## 5. What the player does

**Selection.** The main screen sets Rider, Board, Rope (about 8–25 ft) and Speed, with Ride and a question-mark Settings control. The world stays visible and alive behind them. In landscape the car and crew sit to the left and the controls to the right (Build 164). Settings (Build 173) holds:
- the album picker,
- sound on/off,
- HUD on/off,
- regular/goofy stance,
- Riders,
- How to ride, behind a spoiler gate: "Reading this basically ruins the game.",
- Credits,
- the Grey Dog Loves You publisher mark.

Sound, HUD, stance and album choices are saved on the device.

**Tow.** Steer across the lane and carve behind the car. The rope transmits pull and slack; it is not a rigid bar or a decoration. Short and long rope settings should change the distance, timing and room for carving. The car slows for turns and runs fastest on the straights. The top Speed setting is 30% faster than the original, and Sally's push scales with it (Build 183).

**Controls** (the How to ride page is the in-game wording):
- **Touch.** Drag sideways to carve. Hold still, then lift, to crouch and ollie. Flick up while towing to let go of the rope. Once free: tap to push, drag down to brake, flick up to ollie. Black flicks up and to the right for a kickflip. Sally grinds by ollieing right next to a grind spot: the board catches by itself (Build 187). Coming in at an angle makes it a boardslide. Drag to keep the balance marker centred, with the same finger if it is still down; flick up to jump off, drag down to step off. In free ride a flick counts from any moment of a drag. Tap the score to pause.
- **Keyboard.** A/D steer; W push; S brake; Space crouch/ollie; X kickflip; ollie next to a grind spot to grind (holding G or B reaches a little further, and B is a boardslide); on a rail, Space jumps off and S steps off; E lets go; Esc pauses.
- **First-ride tips (Build 184).** A few seconds into the first tow, one line says "Swipe up to let go". After the first let-go, one line says "Tap to push". Neither appears again.

**Free ride.** Letting go keeps momentum. The rider looks toward travel and the camera follows that direction, while the Mercedes keeps driving its own route. The walking path and the downhill grade are there to be found. A run ends below 0.5 mph for 0.5 seconds, by a crash, or by riding out through the gates.

**Endings.** After a wipeout the box offers **Continue run** or **Back to the car**; after riding out through the gates (Run complete), **Another run** or **Back to the car**.

**Scoring.** Scoring exists but stays quiet: white text over the game, no panels. Tricks, grinds and powerslides join a combo. Each adds its base value and raises the multiplier by one. The combo banks half a second after a clean landing; a wipeout loses it. Base values are in physics.js `addTrick()`. Each rider keeps a running evening total for as long as the page is open (Build 174). Each rider's best evening is kept on the device and shown on the Wipeout and Run complete boxes as "Best 3,450" or "New best" (Build 184).

**Camera.** On phones held upright the chase camera sits 4.9 m behind the rider and 2.45 m up, and it catches up along the direction of travel so the rider doesn't shrink at speed (Build 184). Landscape is unchanged. It follows the car's heading on the tow and the direction of travel in free ride, never a boardslide's sideways deck. Landings give a small dip that eases out (Build 155).

## 6. Board feel and rider dynamics

These are four different ride choices, not four skins on the same physics. Keep their relative feel through any rewrite; the exact solver and numbers may change.

| Board (in-game name) | Feel | Tricks and risks |
|---|---|---|
| Luxury Longboard | Longest deck, smoothest rolling, most forgiving over small bumps; calm, broad carving and strong momentum. | No tricks for anyone. The stable baseline for enjoying the tow. |
| Hand-Me-Down Pintail | Nearly as long, less polished, with a loose slide character. | No tricks. **Arcade powerslide** for Sally, Black and Dog (Builds 169–171). It needs at least 6.2 m/s (about 14 mph) with firm steering held for a moment. The slide angle grows with speed up to about 86°, and the slide ends below 4.6 m/s. Ease off or countersteer to recover. It scores 20 points a second with no cap, banked after a clean recovery. Boss keeps the original, non-drifting handling. |
| Lords of Dogtown (cruiser) | Shorter, more responsive and lively; stronger cornering support, more road feedback than the longboard. | Ollie: Sally and Black. Kickflip: Black. Grind: Sally. Must still feel grounded and weighty. |
| Element Street Deck | Short, quick, more rolling resistance and more sensitive to bumps and speed. | Same tricks as the cruiser. The more technical choice, not simply the fastest or easiest. |

Manuals and shove-its are switched off in normal riding to keep the trick set simple (Build 152). source/trick-rules.js is the single authority for who can do what. The Riders cards read their stats from it, so a card never claims something the ride doesn't do. Secret Spliff and The Canopy lift these limits (section 13).

Rope tension, rolling resistance, steering, side slip, speed wobble, crouch stability, terrain slope, takeoff and landing need to feel like one physical system. Keep useful momentum through a carve; a turn should not feel like an unexplained brake. Grip loss and recovery should be gradual and readable, not an instant snap.

Crouching and body movement show load. When slack is taken up, the rider should feel a noticeable yank through the arm, shoulder and torso. When the car brakes, the body should adjust. Carving must read from the actual gameplay camera, not only in a close-up animation viewer. The free arm counterbalances in every movement; the rope arm stays believable and connected to the handhold. Grounded decks bank gently with the carve, and each wheel follows the slope (Build 155).

## 7. Surfaces, obstacles and consequences

| Feature | Experience to keep |
|---|---|
| Asphalt and curb tops/banks | Rideable. A curb or asphalt seam is not automatically a crash. Smooth curb curves and continuous height matter for both feel and readability. (Boss is the exception: see section 3.) |
| Walking path and its road entries | Rideable alternative line after letting go, with flared, level entrances (section 4). |
| Dirt beyond pavement | Loss of ride. Only touching dirt while grounded counts; flying over it does not (Build 147). After a hard fall on dirt the rider gets up again; a hard fall on pavement stays down. |
| Divot / depression | The board follows the dip with feet planted and the body compressing and recovering. It may cause a small physical departure, never the old intentional ollie animation. |
| Raised repair patches | A noticeable but light response going on and coming off, with matching sound. Curbs may be harsher, but the responses should feel like one family. |
| Plywood ramp | Visible loading on the approach, planted feet, takeoff and landing. The support block sits underneath so the plywood overhangs the departure edge. Keep its makeshift construction logic. |
| Curb crown and lumber ledge | Grind surfaces. Since Build 187 an ollie within about 0.8 m catches by itself, with nothing held, and the board glides across onto the rail. Balance tips slowly: about five seconds to a fall with no steering. A light brush along the ledge slides instead of wiping out (not Boss). The settings are on each rail (scrap-grind152.js, spot142/rails.js); the rules are in spot142/grind.mjs. |
| Manhole covers and seams | One clank per truck, a small disturbance and a body response; not every surface difference should stop the run. |
| Drain grates | A wheel can catch, stopping the board and throwing the rider forward. Make the cause clear. |
| Mercedes, center barrier, hydrants, cabinets, posts, construction scrap | Real collision obstacles with audible impact and a fall that fits the situation. Rendered placement and collision boundaries must agree. |
| Cul-de-sac island edge | 9 cm bevel. Rideable for Sally, Black and Dog; Boss trips on it. |
| Open gates at the entrance | Riding out through them in free ride ends the run with a fade and the outro reel. While towing they are just road. |

Road hazards should invite a line choice, a well-timed move or a mistake the player learns from. Avoid invisible collision boxes, floating objects, curbs that pop in, and overlaps that make a safe line look unsafe. Cinder blocks belong to the ramp area. Do not fill the world with props just because assets are available.

## 8. Animation and wipeout direction

Riding should have coordinated hips, knees, shoulders, head and hands. Feet stay on the deck wherever the action calls for contact. Compression and recovery should be noticeable at speed. Tony Hawk's Pro Skater was cited for readable body mechanics, with less exaggeration wanted here. It is a reference for clarity, not a request to copy its tricks, interface or scoring.

Since Build 141 the movement draws on that reference directly. Builds 142–144 decoded animation clips from the owner's copy of THPS4 for PC: turns, crouches, pushes, landings, grinds, brakes, powerslide poses, and hands with fingers. Those clips were retargeted onto the Track's own riders, making a bank of 73 clips. The Secret Spliff backflip came the same way (Build 150). Each adaptation is recorded in authoring/ (the THPS4-*.json and REA*.json files). Head, neck and arm orientation were rebuilt in Build 141, and Sally's sleeves use a deformation method that keeps them from pinching.

Falls need separate causes: a sideways loss of grip, a forward tumble when the board stops, and a harder uncontrolled collision. Momentum continues through slide, roll or tumble, then dies away. The owner wants believable amateur wipeouts, not only skilled, controlled falls. A fall should finish in a plausible collapsed position with natural joints and body contact, not a symmetrical starfish or awkwardly cocked limbs.

**Status: accepted as they are (December 2, 2026).** The owner rejected Build 133's relaxed resting poses as unnatural and promised reference screenshots and videos, which never became necessary. After playing Build 186 through, the owner accepted the game, falls included: "It's got its wonkiness and stuff, but I think that's okay for what it is." Treat the current falls as approved. If they are ever reworked, use real references for the timing, contact and final rest, and review in slow motion and at gameplay speed before replacing them. Don't guess at new limb arrangements.

## 9. Art, atmosphere and sound

Make the world feel deliberately painted. The evening sky is the quality benchmark: broad, composed colour and values, not a screen-wide noise or filter treatment. Build 147 restored the Build 145 sky after a decoded-texture experiment. The ground is dirty peach and red-orange clay, brown dirt, gravel near the road, and muted sage grass on the hill, with lavender/indigo shadow. Fine marks are strongest near the road and the player and fade with distance. Distant land should stay calm without becoming a featureless peach sheet.

The material tiles for asphalt, concrete, soil, wood and foliage come from textures decoded from the same THPS4 copy (Builds 142, 146 and 160; provenance in authoring/). They are lit by the Track's own shared warm-sun and cool-sky light, which also lights skin and clothing.

Keep long, soft-edged sunset shadows grounded at their sources. Actor shadows use a depth test, so they fall only on the side away from the sun (Build 157). The evening moves toward dusk and night over about ten minutes, with lamps and headlights belonging to the same world. The timing is an implementation detail, not a fixed story length.

The world is composed from the enclosed woodland, grounded houses, essential road fixtures and the construction details listed in section 4. Do not add props for their own sake. Phone performance decides how much vegetation the scene can afford: the 64 foreground trees take three draws in all.

**The interface is minimal white (Build 153).** White marker titles, score digits and small sans-serif text sit directly on the moving game, with no panels, borders or fills. The balance meter is only a rail, a centre tick and a marker (Build 157). How to ride, Settings and Credits use a plain black reading surface. HUD off leaves only a small pause icon.

The Mercedes and the music are personal anchors. Keep the dark W124, its North Carolina First in Flight plate **5330-LRD**, and the thin warm off-white braided rope.

**Music.** The car carries four albums: The Lo and Beholds' **Lo and Behold!** (from **Four Mile Scar**, in album order; the owner's friend's band and what they listened to at the time), Dude Ranch, Nevermind and In Rainbows. A hidden fifth album, the Secret Mixtape, unlocks in play (section 13). Tracks stream one at a time and play continuously through the menu, pause, Settings, wipeouts and new runs. The chosen album is remembered between visits. Music comes from the car's side windows: fairly loud and imperfect near them, receding behind the trunk and with distance, where the wheels and exhaust take over. It must not become a soundtrack heard everywhere. Only the intro, loading card and outro play the album centred, with wind and night ambience. Music starts as soon as the browser allows; until then "Tap for sound" shows.

**Sound effects.** Use real recordings for engine, exhaust, tires, wheels, scrapes, carving, chatter, grinds and slides, braking and collisions. The wheel sound is a 16 s loop of a CC0 board-on-road recording, and the powerslide is CC0 gritty scrub that builds with the slide (Build 182, credits/audio182). Prefer the pavement hum over constant tapping. Falls need the whole event: first strike, board clatter, body impacts, a sliding or tumbling tail, and a natural finish. Quiet cicadas, wind in the trees and distant neighborhood sounds keep the setting alive. There is no ambient chime bed. The only sounds made in the browser rather than recorded belong to the secrets: the Mixtape chime, the smoke-ring and hit sounds, and the Canopy's echo, lamp hum and CD. The owner asked for those.

## 10. Priorities for whoever picks this up

1. **Keep what is approved.** The crew, the car, the place, the evening, music inside the car, the board and rider differences, the minimal interface and the secrets.
2. **Phone first.** Builds 182–183 removed the loading lock-up and mid-ride shader stalls, and added adaptive resolution on phones (section 14). Test performance on a real phone: development checks only simulate phone-sized screens and slowed processors. Check cold start, first ride, the houses coming into view, the cul-de-sac, falls, Continue run, and The Canopy.
3. **Its wonkiness is accepted.** The owner played Build 186 through and is happy with it "for what it is", falls included (section 8). Polish is welcome only where it clearly serves the brief.
4. **Don't change the ride by accident.** A replay test compares two scripted 120 s rides against a recorded baseline move for move. If it fails, the ride changed. Update the baseline only when that change is intended.
5. Keep source and authoring backups before baking or simplifying. Don't let unseen model detail eat the phone's frame budget.

## 11. What counts as success?

- The owner recognizes the people, place, car and music as this memory.
- A run feels good on a phone straight away, with responsive input and steady frame pacing.
- The road and its useful hazards read clearly; background detail supports rather than competes.
- Board choices make meaningful differences, and outcomes have understandable causes.
- Letting go of the rope feels like freedom, with a smooth camera handover and usable path and downhill riding.
- Hands and feet belong to the motion; impacts are visible and audible; falls settle believably.
- The audio stays the same outdoor scene across menus and play, and the music stays inside the moving car.
- The secrets stay secret. Nothing in the normal interface points at them, and once found they feel like part of the same evening.
- A developer can explain which details are personal requirements and which are still open decisions.

## 12. Open decisions — do not silently invent answers

- **Driving lines:** Build 182's ten lines replaced the Build 133 cul-de-sac revision. The notes record no formal sign-off on either.
- **Sprad** is a passenger. Making Sprad playable has not been asked for.
- **Scope:** scoring, per-rider totals, best scores and the Secret Mixtape unlock exist. Missions, progression beyond those, dialogue, friend biographies and monetization do not. Discuss with the owner before adding any of them. Don't treat a missing feature as a request to add it.
- **Old files at the site root:** the original v0.3 prototype (app.js, game.js, service-worker.js, early bundles and study pages) is still at the root of the site. Only those old pages register the service worker. It fetches from the network first, so it can't serve a stale build. Removing them is tidying, not a fix.

This brief keeps the established direction without claiming to be a complete biographical record. The source and playable build show the reference behaviour; the owner remains the authority on personal history and on whether the experience feels right.

## 13. Secrets (spoilers)

None of this appears in How to ride or the README. The release notes for each build describe it in full; Canopy-Secret-Route-Design176.txt is the agreed design for The Canopy.

**Secret Spliff** (Builds 149–151, reworked in 184). A hand-rolled joint hovers at neck height at the midpoint of the walking path. It can be collected once per run, and never by Boss.
- **Launch.** Collecting it launches the rider with a backflip (the THPS4-derived clip, slowed to 1.85 s).
- **Float.** Gravity drops to 0%, climbs to 15% over 4.5 s, holds there until 40 s, and is back to normal by 60 s (Build 187; it was 15 s and 35 s).
- **Tricks.** While it lasts, every rider can do every trick on any board.
- **Hits.** A tap in mid-air (W) takes one of three "hits" for another lift, with a puff of smoke.
- **Smoke rings.** Two routes are laid for that rider's own launch: a slalom one way along the path and a big-air sweep over the field the other way. A ring that glows orange inside means "fly through, then tap". Each ring adds 3 s and 100 points.
- **Trip score.** Everything goes into one combo, shown as "Trip", which pays out once gravity is normal and the rider is back on their wheels. Its multiplier stops at ×10.
- **Look.** A restrained warm grade and glints.

**Second-Hand Smoke** (Boss only; Builds 165–168, 175, 182). Sprad exhales puffs from the car. Each one Boss catches scores 10, and 420 points (42 puffs) brings on 60 seconds of a slowly radiating rainbow sky. During that minute Boss can't wipe out from anything, though solid objects still block. Caught puffs carry over through a wipeout and Continue run; Back to the car clears them. Nothing is saved between visits.

**The Canopy** (Builds 176–179, finished in 185). It's a hidden concrete room under the cul-de-sac.
- **Finding it.** After letting go of the rope, roll over the loose plank at the clay edge of the cul-de-sac. The plank is stowed while towing. It sets off a 9.4 s chain reaction (paint can, scrap lumber, generator starter), shown by a camera move. The barrier then slides aside and a hatch opens in the concrete island onto a passage down.
- **The room.** Moonlit concrete with a round bistro table, four chairs and an umbrella, a knee-high round wall and eleven warm wall lamps.
- **Secret Mixtape.** One full lap around the table, either way, unlocks it: a ten-track album in Settings. The unlock is saved on the device, and the passage stays open for the rest of the evening.
- **Build 185 additions:**
  - Every trick for everyone down there.
  - The wall is a grind ledge all the way round, except beside the tunnel mouth.
  - One running combo, "Sesh": each full lap adds 150 and raises the multiplier; the Mixtape adds 500. It pays out when the rider rolls back up the tunnel.
  - Everything echoes off the concrete. The lamps hum faintly, and the Mixtape snaps a CD case shut.
  - **Hotbox:** arrive with Secret Spliff still lit and the room fills with smoke. There are twelve rings per Hotbox. Each ollie lays the ones still to catch ahead of the rider, flown by a ghost rider from that jump, and the last set fades. Sesh and Trip become one combo, "Hotbox".
- **Code.** source/canopy179/ and source/canopy185/.

**The night ending** (Build 182). Riders still on the rope for two full laps in total darkness at the end of the evening are stopped. The box offers only "Head to the Canopy", which rolls the outro reel and returns to the car. It happens once per evening.

## 14. Working on the game

**Source.** This folder (game/) is the editable source. It needs Node 22 or later.

```
npm install
npm run build   # node build.cjs -> build/playtest187.html plus its scripts and assets
npm start       # node serve.cjs, then open http://127.0.0.1:4173/ (the newest playtest page)
npm test        # 48 test files, 128 checks
```

**Layout.** The entry point is source/portrait-selection-app.js. Most modules carry the number of the build that introduced them (secret-trip184.mjs, canopy185/ …), so the history is readable from the names. Useful places to start:

| Area | Files |
|---|---|
| Simulation | source/physics.js |
| Rider and board tuning | source/world.js (`RIDERS`, `BOARDS`) |
| Who can do which trick | source/trick-rules.js |
| Boss's surface rules and the speed wobbles | source/character-rules140.js |
| Car lines | source/driving138/ |
| Sound | source/memory-sound.js |
| Score display | source/hud137/score.js |
| Crew cards | source/players182/ |
| Albums | source/albums172.js |
| Evening totals and best scores | source/evening-scores174.mjs, source/best-scores184.mjs |
| Phone graphics settings and adaptive resolution | source/graphics-profile.js, source/adaptive-resolution.js |

**Address switches for testing:** `?nointro` skips the intro; `?quality=…` picks a graphics preset and turns adaptive resolution off.

**Tests.** tests/replay183.test.mjs is the move-for-move ride check described in section 10. It has stayed matched since Build 183, because the changes since then are confined to the secrets.

**New build.** The build number is written into build.cjs (`p187-…`, `playtest187.html`, `BUILD 187`) and package.json (`0.187.0`). Change all of them together.

**Publishing.** The site is the repository one level up (grey-monkey/the-track-2008), served by GitHub Pages from its main branch. Every earlier build stays playable in its own folder, and index.html redirects to the newest one. The repository is large; a sparse checkout of the root files, game/, shared/ and the newest build folder is enough to publish.
1. Copy the contents of game/build/, plus game/build-manifest.json and the game/credits/ folder, into a new buildNNN/ (with a sparse checkout, run `git sparse-checkout add buildNNN` first), then `git add buildNNN`.
2. Move its assets into shared/:
   ```
   node game/tools/share-site-assets.cjs . --dry   # must report missingCount 0
   node game/tools/share-site-assets.cjs .
   git checkout -- buildNNN shared
   ```
   The tool works on the git index. It moves every content-named asset (`p46-<hash>.*`) into shared/ once and repoints the pages. It leaves the eight textures named inside the 3D models beside the page, because the game looks for them there. The files it moved are left behind in buildNNN/ as untracked copies; check that each has an identical copy in shared/, then delete them.
3. Point index.html at the new page and update README.md. Add RELEASE-NNN.txt with the details. By the owner's preference, the README stays vague about the secrets and the release notes carry the specifics.
4. Load the new page and the home page and check nothing is missing. Commit, then push to main when the owner says so.
5. Publish the same build to **thetrack2008.com**. That domain is served by GitHub Pages from a separate repository, grey-monkey/the-track-2008-game, which holds only the current build at its root (no build folders, no shared/). In a checkout of it:
   ```
   node <path to game>/tools/publish-domain.cjs <path to game>/build . --dry
   node <path to game>/tools/publish-domain.cjs <path to game>/build .
   ```
   The tool makes the build's playtestNNN.html the site's index.html, with the poster ("the track poster.jpg") as the link preview and tab icon. It copies the build's files beside it with game/credits/, and deletes game files the new build no longer uses. It leaves CNAME, .nojekyll and the poster files alone. Load https://thetrack2008.com/ after the push to check it. Saved settings, best scores and the Secret Mixtape unlock are kept per address, so they are separate on thetrack2008.com and on github.io.

**Keep out of the repository:**
- the yearbook scans (authoring/players182/), which show full names;
- the original Freesound downloads (authoring/audio182-sources/; the CC0 clips actually used are credited in credits/audio182).

Both are ignored by git and exist only on the machine that made them, so back them up separately. thetrack2008.com is published from its own repository, as in step 5.

**Asset rights.** Provenance is in credits/ and in Settings › Credits:
- The Mercedes is adapted under CC BY-NC-SA 3.0, and the active skater under CC BY-NC 4.0, so this is not a cleared commercial bundle.
- The animation clips, the backflip and the material tiles named in sections 8 and 9 were decoded from the owner's copy of THPS4 for PC. Their archive offsets and hashes are in authoring/THPS4-*.json.
- The owner supplied the albums.

Confirm rights before any commercial release. Keep third-party notices.
