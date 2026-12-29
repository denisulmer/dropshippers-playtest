# DROPSHIPPERS · Playtest 7 · Special Delivery

**The galaxy's most dangerous side hustle.**

![The Heavy waits at the first button as the Thawed pour across the road in Cold Storage](media/pt7-cold-storage.jpg)

A top-down co-op shooter for 1 to 5 players. Walk a very large truck through a swarm, get the parcels signed for and make it back to the dropship. Bring friends, or fill the seats with bots.

**[Download Playtest 7 for Windows x64](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.7.0-playtest.7/dropshippers-playtest-7.zip)** (647 MB)

1. Extract the whole ZIP into its own folder.
2. Open **Play Dropshippers.cmd**. It starts the game with the official Godot 4.8 program, which is in the folder.
3. The very first start takes longer. It says GETTING THE TRUCK READY for a while, and the Garage may stutter a little that one time.

**Everyone in the crew needs BUILD 0.7.0.** Check the corner of the title screen before joining.

Your Playtest 6 company and settings carry over. Use the same host to keep your crew's progress.

[Release notes and checksum](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.7.0-playtest.7) · [Earlier builds](https://github.com/denisulmer/dropshippers-playtest/releases)

## What's new since Playtest 6

Try **World - Hot Drop (night).cmd**. You're the Courier, three bots have your back and your parcel is melting. Leap over the flames with **F**, or bring the parcel back to the truck to refreeze it while there's still ice.

- **Handle with Care** is the seventh world. Shoot into a tight group of glass creatures. Flying shards can shatter the rest.
- Every world has its own enemies, **two bosses and three mini bosses**. The salvage robots in Sea Freight can electrify the water. In Dead Letter Hall, check whether that stray parcel is breathing.
- Local customers have special requests. Stamp Registered Mail before handing it in. Keep the egg warm in Cold Storage. Refill the Live Catch tank in a tide pool.
- The **14 World shortcuts** let you reach both boss routes in every world with bots. The **23 Try alone shortcuts** let you practise a delivery or road event. Both sets use practice saves. Close the game and open Play Dropshippers.cmd to return to your company.

| ![A loaded truck between towers of violet crystal](media/pt7-handle-with-care.jpg) | ![The Rifleman faces green aliens in a dust storm](media/pt7-high-winds.jpg) |
|:---:|:---:|
| Handle with Care | High Winds |

## Pick a class

Both buttons work on your first job. You can upgrade them for the crew at the Garage tool bench.

| Class | Q or RB | F or Y |
|---|---|---|
| Rifleman | Stamp enemies and turn them back into the swarm | Call in Air Mail along a friend's path |
| Heavy | Charge a lane through the crowd | Open a corridor between walls of fire |
| Engineer | Put up a barrier your crew can walk through | Draw the swarm away with a detour sign |
| Courier | Fetch a parcel on the line or pull yourself across a gap | Leap with a parcel and leave a decoy behind |
| Medic | Share a coffee so both of you can carry and fire | Revive friends and keep them standing nearby |

![The Courier follows the headlights between lava and hot vents in Hot Drop at night](media/pt7-hot-drop.jpg)

## Trailer

[![The company film. Click for the full video with sound.](media/trailer-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)

The company film from Playtest 5: **[watch it](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)** (74 seconds, with sound).

## Get the crew together

**Alone** · **PLAY**, then **JUST ME**. The same page has your class and the number of bots.

**Host** · Choose **PLAY**, then **HOST FRIENDS**. To invite friends during a game, press Esc or Start and choose **LET FRIENDS IN**. If Windows asks, let the game accept connections on the private network you're playing on.

**Join** · Choose **PLAY**, then **JOIN A FRIEND**. Enter the address under FRIENDS TYPE in the host's pause menu. Use the same local network or a shared Tailscale network. Direct connections use UDP port 24500. This build doesn't support Steam invites.

The host keeps the company's funds, gear and truck parts.

## Controls

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Move and aim | WASD and mouse | Left and right sticks |
| Fire and reload | Left button and R | RT and X |
| Do what the screen shows: use, buy, revive, repair | Hold E | Hold A |
| Throw a parcel or a grenade | Hold right button, let go | Hold LT, let go |
| Quick throw or grenade | G | LB |
| Dash | Space | B |
| On the road, use your two abilities | Q and F | RB and Y |
| In the Garage, open the job board and vote | Tab and Enter | Y and A |
| Pick a card when a customer has signed | 1, 2, 3 or click | D-pad left, down, right |
| Ping | V | D-pad up |
| Menu | Esc | Start |

Opening the menu pauses a solo game. In co-op, the job keeps going.

## Good to know

- Stay near the truck. It only drives while somebody of the crew is beside it.
- Something gnaws on the truck? It is eating your pay. Shoot it off.
- Lost a parcel? Its name and price stand over it, or at the edge of the screen.
- Slow computer? SETTINGS, GRAPHICS, MEDIUM or LOW. Too dark at night? SETTINGS, GAMEPLAY, NIGHT BRIGHTNESS.
- To start over, close the game and rename `%LOCALAPPDATA%\Dropshippers Day Shift`. Give it the old name to go back.

## After your shift

[Tell us how it went or report a bug](https://github.com/denisulmer/dropshippers-playtest/issues). A few lines are enough.

- Did you use a class ability to get a friend or a parcel out of trouble?
- Was it clear which enemies were still alive?
- When did you lose track of what to do or where to go?
- What killed you, and did you see it coming?
- Which job did you pick, and why that one?
- What did you buy first, and did you notice it in the next job?
- What made you want one more job, or want to stop?

If something broke, say what happened just before, how many you were, and whether you hosted or joined. If the game closed by itself, please attach the newest `godot.log` from `%LOCALAPPDATA%\Dropshippers Day Shift\Godot\app_userdata\BROODLOCK\logs`. Please don't post network addresses publicly.

## Credits

© Moustache O'Clock Studios, published by Knead to Know Publishing. Free to play for this playtest. Please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) ([MIT license](https://godotengine.org/license)). The official Godot 4.8 program ships in the ZIP with its license.
- Crew: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, © 2020 Microsoft (MIT license). Animation from Quaternius' Universal Animation Library 1 and 2 (CC0).
- Creatures: ["Coconut Crab Birgus latro"](https://sketchfab.com/3d-models/coconut-crab-birgus-latro-b6cabd256a294816a1591a5936e78dbe) by Western Australian Museum, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reshaped. "CC0 Giant Isopod, B. doederleinii" by ffish.asia / floraZia.com and "European stag beetle" by Virtual Museums of Małopolska (both CC0).
- Rock, ground, sky and props: CC0 scans from [Poly Haven](https://polyhaven.com). Paint, metal, rubber and wood: CC0 materials from [ambientCG](https://ambientcg.com).
- Music, all under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cut and levelled for the game:
  - "It's Not Over 'Til The Bossa Nova", "What's The Angle?", "Walk Happy" and "Chicken Hut Bluegrass" by [Shane Ivers](https://www.silvermansound.com)
  - "Unexpected Hoedown In Bagging Area" by Doctor Turtle (freemusicarchive.org)
  - "Corruption", "Cowboy Sting", "Mesmerizing Galaxy", "Ready Aim Fire", "Impact Prelude", "Future Gladiator", "Clash Defiant", "Cretaceous Dawn", "Firebrand" and "Death and Axes" by Kevin MacLeod (incompetech.com)
- Music in the trailer, under the same licence and edited: "It's Not Over 'Til The Bossa Nova" by [Shane Ivers](https://www.silvermansound.com) and "Ready Aim Fire" by Kevin MacLeod (incompetech.com)
- Sound: original effects by Moustache O'Clock Studios. Rifle recording by Pole Position Production, stings with recordings by InspectorJ and Jake Fielding, and more from the Sonniss #GameAudioGDC bundles. Under CC0 by Kenney, rubberduck, Jordan Irwin, and from Freesound by LamaMakesMusic, connorgrail, myluckyfeet, lovesbody, jhumbucker, o_ciz, unfa, 221Beimesche, ulla_petersen, harrisonlace, gristi, Dwums96, Reitanna, SamuelGremaud, tantaramusic, Dead_Tegan, Sadiquecat, TheM00n1985 and kyles.
- Fonts: Saira Stencil One, Saira Semi Condensed, Jost, IBM Plex Mono, Titan One and Grenze Gotisch, and Overpass on the road signs, under the SIL Open Font License. The license files are inside the build.
