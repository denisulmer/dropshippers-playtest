# DROPSHIPPERS · Playtest 9 · Split Shift

**The galaxy's most dangerous side hustle.**

![A courier on the footbridge over the lava in Hot Drop](media/pt9-cross.jpg)

A top-down co-op shooter for 1–5 players. Escort the truck through a swarm, get the parcels signed for and catch the ship home. Bring friends or fill the seats with bots.

**[Download Playtest 9 for Windows x64](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.9.6-playtest.9/dropshippers-playtest-9.zip)** (644 MB)

1. Extract the whole ZIP into a new folder.
2. Open **Play Dropshippers.cmd** and keep the Game folder beside it. The official Godot 4.8 player is included.
3. Choose **PLAY**, then **JUST ME** or **HOST FRIENDS**. The first start can spend a while on GETTING THE TRUCK READY.

**Everyone in a crew needs version 0.9.6.** Your regular company from an earlier playtest carries on.

[Release notes and checksum](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.9.6-playtest.9) · [Earlier playtests](https://github.com/denisulmer/dropshippers-playtest/releases)

## Who stays with the truck?

[Watch the crossing from both sides](https://denisulmer.github.io/dropshippers-playtest/#crossing). It's silent game footage with scripted players and optional English captions.

Lava cuts the road in Hot Drop. One valve is beside the truck. The other is across a narrow footbridge. Send a friend over while you cover the truck, or cross together. Open both and the lava hardens long enough to drive across.

Each valve stays open, so you can do both on your own in either order. If the lava melts again behind the truck, take the footbridge to catch up.

Try it with bots under **PLAY → PRACTICE JOB → HOT DROP**. With friends, play First Day, then look for a Hot Drop job on the Galaxy Map.

## More to do

- **Pick a planet.** The new Galaxy Map shows the cargo, pay and risks before the crew votes. Two jobs on one planet can differ.
- **Raid a nest.** Every truck part has a guard. Beat it and get the part home. Each cash case you bring back is worth $200.
- **Open a road.** Fit the part in the Workshop to reach another planet. You keep your money until you choose to spend it.
- **Know your parcel.** Short films in the Crew Handbook show a courier get it wrong, then get it right.
- **Stamp the mail.** On First Day, toss Registered Mail to a friend for a catch, or take it to the stamp plate while they stand on the doorstep. If you’re the only human courier on your feet, use the plate on your own. On later jobs, the plate works without a witness.
- **Spend the seal.** Hand over a plain box with an intact seal to heal your crew and give everyone six seconds of faster running and shooting. Throw it through the door to blast the crowd and deliver at once.

| ![The details of a delivery job on the Galaxy Map](media/pt9-ticket.png) | ![The crew fights at a guarded nest in Hot Drop](media/pt9-nest.jpg) |
|:---:|:---:|
| Pick a planet | Raid a nest |

| To reach | Fit | Bring home | From a nest on | Cash |
|---|---|---|---|---|
| Cold Storage | Heated Bed | Power Cell | The Last Mile | $500 |
| High Winds | Cargo Cage | Locking Mesh | Dead Letter Hall | $850 |
| Sea Freight | Breakwater Plough | Furnace Plate | Hot Drop | $3,500 |
| Handle With Care | Shock Rollers | Frost Bearing | Cold Storage | $6,000 |

## Get the crew together

**Alone** · Choose **PLAY**, then **JUST ME**. Set your class and the number of bots on the same page.

**Practice** · **QUICK RUN** is a two-stop run. **PLAY → PRACTICE JOB** takes you to any of the seven worlds. Both are solo with your chosen bots, and no pay or parts carry over.

**Host** · Choose **PLAY**, then **HOST FRIENDS**. Press Esc or Start and share the address under FRIENDS TYPE with your crew. If Windows asks, let the game accept connections on your private network. The host needs UDP port 24500.

**Join** · Choose **PLAY**, then **JOIN A FRIEND** and enter the host's address. Use the same local network or a shared Tailscale network. This build doesn't support Steam invites.

Meet in the Garage and start **FIRST DAY** together. Pay and parts go to the host's company.

## Pick a class

You have both abilities from your first job. Upgrade them for the crew at the Garage tool bench.

| Class | Q or RB | F or Y |
|---|---|---|
| Rifleman | Stamp enemies and turn them back into the pack | Call Air Mail along a friend's path |
| Heavy | Charge a path through the crowd | Open a lane between two walls of fire |
| Engineer | Put up a barrier friends can walk through | Draw the swarm away with a detour |
| Courier | Fetch a parcel or pull yourself along the line | Leap with a parcel and leave a decoy behind |
| Medic | Share a coffee so you can both carry plain boxes and fire | Pick up nearby friends and keep them standing |

## Controls

| Action | Keyboard and mouse | Controller |
|---|---|---|
| Move and aim | WASD and mouse | Left and right sticks |
| Fire and reload | Left click and R | RT and X |
| Pick up, sign, revive or open a valve | Hold E | Hold A |
| Aim a throw, then let go | Hold right click | Hold LT |
| Quick throw | G | LB |
| Dash | Space | B |
| Class abilities on the road | Q and F | RB and Y |
| Ping | V | D-pad up |
| Galaxy Map in the Garage | Tab | Y |
| Browse planets and jobs | A/D and W/S | D-pad |
| Job details or find a missing part | F | LB |
| Vote for a job | Enter | A |
| Workshop in the Garage | R | X |
| Crew Handbook in the Garage | H | View |
| Menu | Esc | Start |

Opening the menu pauses a solo game. In co-op, the job keeps going.

## Good to know

- Stay near the truck. It waits when everyone leaves it.
- Stand on the doorstep to sign. Leave every customer empty-handed and the job fails.
- Shoot anything that climbs onto the truck bed before it eats a delivery.
- Slow computer? Try MEDIUM or LOW under SETTINGS, GRAPHICS. Too dark at night? Try NIGHT BRIGHTNESS under SETTINGS, GAMEPLAY.
- Your company is saved in `%LOCALAPPDATA%\Dropshippers Day Shift`. To start over, close the game and rename that folder. Restore the old name to go back. Companies from One for Us and the Choir stay in their own folders.

## After your shift

[Tell us how it went or report a bug](https://github.com/denisulmer/dropshippers-playtest/issues). A few lines are enough.

- What did a friend do that made you change your plan?
- When did you lose track of what to do or where to go?
- What would you skip next time?

If something broke, say which road you were on, how many people and bots you had and what happened just before. A picture helps. `Game\VERSION.txt` identifies the build. If the game closed by itself, attach the newest `godot.log` from `%LOCALAPPDATA%\Dropshippers Day Shift\Godot\app_userdata\BROODLOCK\logs`. Please don't post network addresses publicly.

## Credits

© Moustache O'Clock Studios, published by Knead to Know Publishing. Free to play for this playtest. Please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) ([MIT license](https://godotengine.org/license)). The official Godot 4.8 program ships in the ZIP with its license.
- Crew: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, © 2020 Microsoft (MIT license). Animation from Quaternius' Universal Animation Library 1 and 2 (CC0). Driver bodies reshaped from the [Human Base Meshes](https://www.blender.org/download/demo-files/) by Blender Studio (CC0).
- Creatures: ["Coconut Crab Birgus latro"](https://sketchfab.com/3d-models/coconut-crab-birgus-latro-b6cabd256a294816a1591a5936e78dbe) by Western Australian Museum, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reshaped. "CC0 Giant Isopod, B. doederleinii" by ffish.asia / floraZia.com and "European stag beetle" by Virtual Museums of Małopolska (both CC0).
- Rock, ground, sky and props: CC0 scans from [Poly Haven](https://polyhaven.com). Paint, metal, rubber and wood: CC0 materials from [ambientCG](https://ambientcg.com).
- Music, all under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cut and levelled for the game:
  - "It's Not Over 'Til The Bossa Nova", "What's The Angle?", "Walk Happy" and "Chicken Hut Bluegrass" by [Shane Ivers](https://www.silvermansound.com)
  - "Unexpected Hoedown In Bagging Area" by Doctor Turtle (freemusicarchive.org)
  - "Corruption", "Cowboy Sting", "Mesmerizing Galaxy", "Ready Aim Fire", "Impact Prelude", "Future Gladiator", "Clash Defiant", "Cretaceous Dawn", "Firebrand" and "Death and Axes" by Kevin MacLeod (incompetech.com)
- Music in the [Playtest 5 trailer](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4), under the same licence and edited: "It's Not Over 'Til The Bossa Nova" by [Shane Ivers](https://www.silvermansound.com) and "Ready Aim Fire" by Kevin MacLeod (incompetech.com)
- Sound: original effects by Moustache O'Clock Studios. Rifle recording by Pole Position Production, stings with recordings by InspectorJ and Jake Fielding, and more from the Sonniss #GameAudioGDC bundles. Under CC0 by Kenney, rubberduck, Jordan Irwin, and from Freesound by LamaMakesMusic, connorgrail, myluckyfeet, lovesbody, jhumbucker, o_ciz, unfa, 221Beimesche, ulla_petersen, harrisonlace, gristi, Dwums96, Reitanna, SamuelGremaud, tantaramusic, Dead_Tegan, Sadiquecat, TheM00n1985 and kyles.
- Fonts: Saira Stencil One, Saira Semi Condensed, Jost, IBM Plex Mono, Titan One and Grenze Gotisch, and Overpass on the road signs, under the SIL Open Font License. The license files are inside the build.
