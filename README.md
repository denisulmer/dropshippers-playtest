# DROPSHIPPERS · Playtest 5 · Three Worlds

**The galaxy's most dangerous side hustle.**

![A driver with a parcel at your front door](media/pt5-front-door.jpg)

A top-down co-op shooter for 1 to 5 players. Walk a very large truck through a swarm, get the parcels signed for and make it back to the dropship. Bring friends, or fill the seats with bots.

**[Download Playtest 5 for Windows x64](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-playtest-5.zip)** (779 MB)

1. Extract the whole ZIP into its own folder.
2. Open **dropshippers.exe**.
3. The very first start takes longer. It says GETTING THE TRUCK READY for a while, and the Garage may stutter a little that one time.

If Windows refuses the game, open **Play Dropshippers.cmd** in the same folder. It runs the game with the official Godot 4.8 program and tells you where to get that.

**Everyone in the crew needs this same build:** the corner of the title says BUILD 0.5.1.

[Release notes and checksum](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.5.1-playtest.5) · [Earlier builds](https://github.com/denisulmer/dropshippers-playtest/releases)

## Trailer

[![The company film. Click for the full video with sound.](media/trailer-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)

**[Watch the trailer](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-1080p.mp4)** (74 seconds, with sound, 57 MB) · [smaller version for phones and chats](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.5.1-playtest.5/dropshippers-trailer-720p.mp4) (15 MB)

You ring. You smile. You hand over the parcel. How hard can it be?

## What is new

- **Three worlds.** The Last Mile, Cold Storage and Hot Drop, each with weather and trouble of its own.
- **You start in the Garage** and walk around in it. Shelves with gear and truck parts, a radio, a horn, and a duck with two goals.
- **You pick the job.** Signs show the place, the danger and the pay. More of them light up as your company delivers.
- **Night shifts.** The truck brings the light. Stay in it, or bring your own.
- **Holes in the road.** The ground falls in and the swarm pours out. Carry a charge down and seal it.
- **A short first job** for new companies: two doors, then the way out.
- **New drivers, a new title and recorded music** everywhere.

| ![Burning fuel runs through the swarm beside the truck](media/pt5-fire.jpg) | ![Cold Storage: the ice opens under the swarm](media/pt5-cold-storage.jpg) |
|:---:|:---:|
| The Last Mile. The fuel was meant for a customer | Cold Storage. Mind the ice |
| ![Hot Drop: a fissure throws fire](media/pt5-hot-drop.jpg) | ![The dropship over the truck, the ring of light is full](media/pt5-dropship.jpg) |
| Hot Drop. Mind the cracks | Everybody in the ring, and off you go |

## Get the crew together

**Alone** · **PLAY**, then **JUST ME**. The same page has your class and the number of bots.

**Host** · **PLAY**, then **HOST FRIENDS**. In a game that runs already: Esc or Start, **LET FRIENDS IN**. Windows may ask about the firewall.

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
- Slow computer? SETTINGS, GRAPHICS, LOW. Too dark at night? SETTINGS, GAMEPLAY, NIGHT BRIGHTNESS.
- Played an earlier playtest on this PC? Your company comes along, with its funds and gear.

## After your shift

[Tell us how it went or report a bug](https://github.com/denisulmer/dropshippers-playtest/issues). A few lines are enough:

- When did you not know what to do or where to go?
- What killed you, and did you see it coming?
- Which job did you pick, and why that one?
- What did you buy first, and did you notice it in the next job?
- What made you want one more job, or want to stop?

If something broke, say what happened just before, how many you were, and whether you hosted or joined. If the game closed by itself, start it with **Play with exit log.cmd** next time and look at `exit-log.txt` in the game's folder and `%APPDATA%\Godot\app_userdata\BROODLOCK\logs\godot.log`. Please don't post network addresses publicly.

![Five drivers, and what stands between them and the customer](media/pt5-night-road.jpg)

## Credits

© Moustache O'Clock Studios, published by Knead to Know Publishing. Free to play for this playtest. Please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) ([MIT license](https://godotengine.org/license)).
- Crew: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, © 2020 Microsoft (MIT license). Animation from Quaternius' Universal Animation Library 1 and 2 (CC0).
- Creatures: ["Coconut Crab Birgus latro"](https://sketchfab.com/3d-models/coconut-crab-birgus-latro-b6cabd256a294816a1591a5936e78dbe) by Western Australian Museum, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reshaped. "CC0 Giant Isopod, B. doederleinii" by ffish.asia / floraZia.com and "European stag beetle" by Virtual Museums of Małopolska (both CC0).
- Rock, ground, sky and props: CC0 scans from [Poly Haven](https://polyhaven.com).
- Music, all under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cut and levelled for the game:
  - "It's Not Over 'Til The Bossa Nova", "What's The Angle?", "Walk Happy" and "Chicken Hut Bluegrass" by [Shane Ivers](https://www.silvermansound.com)
  - "Unexpected Hoedown In Bagging Area" by Doctor Turtle (freemusicarchive.org)
  - "Corruption", "Cowboy Sting", "Mesmerizing Galaxy", "Ready Aim Fire", "Impact Prelude", "Future Gladiator", "Clash Defiant", "Cretaceous Dawn", "Firebrand" and "Death and Axes" by Kevin MacLeod (incompetech.com)
- Music in the trailer, under the same licence and edited: "It's Not Over 'Til The Bossa Nova" by [Shane Ivers](https://www.silvermansound.com) and "Ready Aim Fire" by Kevin MacLeod (incompetech.com)
- Sound: original effects by Moustache O'Clock Studios. Rifle recording by Pole Position Production, stings with recordings by InspectorJ and Jake Fielding, and more from the Sonniss #GameAudioGDC bundles. Under CC0 by Kenney, rubberduck, Jordan Irwin, and from Freesound by LamaMakesMusic, connorgrail, myluckyfeet, lovesbody, jhumbucker, o_ciz, unfa, 221Beimesche, ulla_petersen, harrisonlace and gristi.
- Fonts: Saira Stencil One, Saira Semi Condensed, Jost, IBM Plex Mono, Titan One and Grenze Gotisch, under the SIL Open Font License. The license files are inside the build.
