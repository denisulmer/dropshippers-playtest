# DROPSHIPPERS · Playtest 6 · After Dark

**The galaxy's most dangerous side hustle.**

![Night on The Last Mile: fire, swarm and a truck full of parcels](media/pt6-night-fight.jpg)

A top-down co-op shooter for 1 to 5 players. Walk a very large truck through a swarm, get the parcels signed for and make it back to the dropship. Bring friends, or fill the seats with bots.

**[Download Playtest 6 for Windows x64](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.6.11-playtest.6/dropshippers-playtest-6.zip)** (502 MB)

1. Extract the whole ZIP into its own folder.
2. Open **Play Dropshippers.cmd**. It starts the game with the official Godot 4.8 program, which is in the folder.
3. The very first start takes longer. It says GETTING THE TRUCK READY for a while, and the Garage may stutter a little that one time.

**Everyone in the crew needs this same build:** the corner of the title says BUILD 0.6.11. It does not play together with earlier playtests.

Playtest 6 starts a fresh company. Your Playtest 5 company stays where it was.

[Release notes and checksum](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.6.11-playtest.6) · [Earlier builds](https://github.com/denisulmer/dropshippers-playtest/releases)

## What is new since Playtest 5

- **Six worlds.** High Winds, where you hide from the gusts. Dead Letter Hall, where the sorting belt fights for you. Sea Freight, a drained seabed where two of you sweep the swarm up in a net.
- **A company that climbs.** New guns on the gun wall, Marks that upgrade them, work clothes that take a hit for you and a bigger hull for the truck. RECKLESS, RIDICULOUS and RESIGNATION jobs pay what they cost you.
- **Parcels with opinions.** Wet Paint, Hot Lasagne, This Side Up, Soft Serve, a Wake-Up Call and a parcel on wheels. Some of them help, if you let them.
- **One job board** in the Garage. Everybody votes.
- **After dark.** Fire lights the world and leaves it scorched, blasts climb the rocks, and the night got its own light in every world it visits.
- **New danger signs to try.** SETTINGS, GAMEPLAY, SIGN STYLE, CRACKS: attacks crack the ground open instead of drawing red glass. Tell us which one you dodge better with.

| ![Cold Storage at night](media/pt6-cold-storage.jpg) | ![Hot Drop: the bridge over the lava](media/pt6-hot-drop.jpg) |
|:---:|:---:|
| Cold Storage. Nest or around? | Hot Drop. The spaceport is that way |

![SIGN STYLE: CRACKS. The ground breaks open where the attack will land](media/pt6-cracks.jpg)

## Trailer

[![The company film. Click for the full video with sound.](media/trailer-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)

The company film from Playtest 5: **[watch it](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)** (74 seconds, with sound).

## Get the crew together

**Alone** · **PLAY**, then **JUST ME**. The same page has your class and the number of bots.

**Host** · **PLAY**, then **HOST FRIENDS**. In a game that runs already: Esc or Start, **LET FRIENDS IN**. The first time, Windows asks whether the Godot program may use the network: choose **Allow**, or nobody can join.

**Join** · **PLAY**, then **JOIN A FRIEND**, and enter the host's address. The host reads it in the pause menu, at FRIENDS TYPE. You need the same network, or a shared Tailscale network. The port is UDP 24500. Steam invites are not in this build.

The company's funds, gear and truck parts are kept by the host. The same host next time means the same company.

## Controls

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Move and aim | WASD and mouse | Left and right sticks |
| Fire and reload | Left button and R | RT and X |
| Do what the screen shows: use, buy, revive, repair | Hold E | Hold A |
| Throw a parcel or a grenade | Hold right button, let go | Hold LT, let go |
| Quick grenade | G | LB |
| Dash | Space | B |
| Your two abilities | Q and F | RB and Y |
| Pick a card when a customer has signed | 1, 2, 3 or click | D-pad left, down, right |
| Ping | V | D-pad up |
| Menu | Esc | Start |

The job waits while the menu is open if you are alone. With friends it does not.

## Good to know

- Stay near the truck. It only drives while somebody of the crew is beside it.
- Something gnaws on the truck? It is eating your pay. Shoot it off.
- Lost a parcel? Its name and price stand over it, or at the edge of the screen.
- Slow computer? SETTINGS, GRAPHICS, MEDIUM or LOW. Too dark at night? SETTINGS, GAMEPLAY, NIGHT BRIGHTNESS.
- To start over, close the game and rename `%LOCALAPPDATA%\Dropshippers Day Shift`. Give it the old name to go back.

## After your shift

[Tell us how it went or report a bug](https://github.com/denisulmer/dropshippers-playtest/issues). A few lines are enough:

- When did you not know what to do or where to go?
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
