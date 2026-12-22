# DROPSHIPPERS · Playtest 4H

**The galaxy's most dangerous side hustle.**

A top-down co-op shooter for 1–5 players. Walk an armoured delivery truck through a swarm, get the parcels signed for and make it back to the dropship. Bring friends or fill seats with bots.

**[Download Playtest 4H for Windows x64](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.4.0-playtest.4h/dropshippers-playtest-4h.zip)** (172 MB) · [Get the official Godot 4.8 player](https://github.com/godotengine/godot/releases/download/4.8-stable/Godot_v4.8-stable_win64.exe.zip) (70 MB)

**Everyone in the crew needs 4H.** This download contains the game data. Godot runs it.

1. Extract both ZIPs. In the playtest folder, open the folder containing `PLAYTEST.txt`.
2. From the Godot download, copy the **application** `Godot_v4.8-stable_win64.exe` next to `Godot_v4.8-stable_win64.pck`. Keep both filenames as they are.
3. Double-click that application. The first launch can take a minute. Press any key to skip the intro.

If you see the Godot project manager, check that the application and the game pack are in the same folder. Windows may hide the file extensions. Use the regular application without “console” in the name. The included guide also has a command-line launch option.

[Release notes and checksum](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.4.0-playtest.4h) · [Earlier builds](https://github.com/denisulmer/dropshippers-playtest/releases)

### What changed since 4D

- **New stops.** Drive a forklift to haul a heavy pallet. When a bunker locks the crew out, work together to get the door open.
- **A three-job shift.** Finish three contracts with the same crew, spend company funds between jobs and decide whether to risk the tunnel for a tip.
- **Five classes with two abilities each.** Pick your look in the Driver Locker. Choose a perk in slow motion after a customer signs.
- **Clearer fights.** Smaller HUD panels leave more space for the swarm. New warning effects, a new soundtrack and a reworked extraction sequence round out the shift.

### Get the crew together

**Solo** · Choose **PLAY**, pick a class and bot count, then **START**.

**Host** · Choose **PLAY** and leave one seat open per friend. For three humans in a full crew, take two bots. Choose **HOST** and wait in orbit before you **DROP IN**. Keep the host's window in front.

**Join** · Choose **PLAY → JOIN**, enter the host's address on your LAN or shared Tailscale network and choose **CONNECT**. The default port is UDP 24500. This build uses direct connections. Steam invites are unavailable.

Choose a courier name in **SETTINGS**. The **DRIVER LOCKER** is personal. In orbit, anyone can spend the shared company funds in the **GARAGE**. Keep the same host to keep your upgrades.

### Your first run

Stay close to the Hauler to keep it moving. At each stop, follow the marker and hold **E** or **A** to do the job. At a doorstep, take parcels from the truck bed, deliver them and keep someone at the door until the customer signs. At a rail yard, choose between a quiet trip and a faster, riskier one. When someone drives the forklift, cover them. The driver can't shoot.

After a signature, pick one of the three perks. The fight slows down while the crew decides. At the end of the road, call the dropship from the cab and get inside the pickup ring before lift-off.

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Move and aim | WASD and mouse | Left and right sticks |
| Shoot and reload | Left mouse and R | RT and X |
| Work, revive or repair | Hold E | Hold A |
| Aim a throw and release | Hold right mouse | Hold LT |
| Quick throw | G | LB |
| Dash | Space | B |
| Class abilities | Q and F | RB and Y |
| Pick a perk | 1, 2 or 3 | D-pad left, down or right |
| Ping or call for cover | V or middle mouse | D-pad up or R3 |
| Menu | Esc | Start |

Online play continues when you open the menu. **PLAYTEST.txt** includes class details, upgrade prices and a hint at the end if you get stuck at the bunker.

### Playtest notes

Progress and balances may change between builds. At the largest HUD scale the ability panel can cover part of a teammate near the lower-left edge. We are still investigating unexpected exits reported in an earlier build.

[Send feedback or report a bug](https://github.com/denisulmer/dropshippers-playtest/issues). Which stop made you hesitate? What did you buy first? Include the route, crew size and whether you hosted or joined. If the game closes unexpectedly, keep a copy of `%APPDATA%\Godot\app_userdata\BROODLOCK\logs\godot.log` before restarting. Avoid posting private logs or network addresses publicly.

### Screenshots from Playtest 3

The earlier build showed a contract board. In 4H the crew prepares for an assigned route in orbit.

| ![At a customer: parcels to the door, "Cover me!"](media/pt3-stop.jpg) | ![The extraction: hold the pad until lift-off](media/pt3-extraction.jpg) |
|:---:|:---:|
| At a customer: carry the parcels to the door | The extraction: be in the ring at lift-off |
| ![Payday: pay, tips and a review from every customer](media/pt3-report.jpg) | ![The contract board: pick one of three offers](media/pt3-board.jpg) |
| Payday: pay, tips and the customers' reviews | The contract board |

## Teaser

The teaser shows playtest 1, before the Contract.

[![Teaser preview: "So has the swarm." Click for the full video.](media/teaser-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)

**[Watch the teaser](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)** (50 seconds, with sound, 63 MB) ·
[smaller version for phones and chats](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-720p.mp4) (15 MB)

## Credits

© Pleiades Arts. Free to play for this playtest. Please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) ([MIT license](https://godotengine.org/license)).
- Crew: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, © 2020 Microsoft (MIT
  license), animation from Quaternius' Universal Animation Library 1 and 2 (CC0).
- Creatures: ["Coconut Crab Birgus latro"](https://sketchfab.com/3d-models/coconut-crab-birgus-latro-b6cabd256a294816a1591a5936e78dbe)
  by Western Australian Museum, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reshaped.
  "CC0 Giant Isopod, B. doederleinii" by ffish.asia / floraZia.com and "European stag beetle" by Virtual Museums of
  Małopolska (both CC0).
- Rock, ground, sky and props: CC0 scans from [Poly Haven](https://polyhaven.com).
- Earlier builds used music by Kevin MacLeod, including "Corruption", "Cowboy Sting", "Lobby Time", "Mesmerizing Galaxy", "Ready Aim Fire" and "Your Call" (incompetech.com), licensed under [Creative Commons By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
- Original score, stingers and effects by Pleiades Arts. Rifle recording by Pole Position Production via Sonniss. Additional sound from the Sonniss #GameAudioGDC bundles, Kenney and rubberduck. Earlier stingers used recordings by InspectorJ and Jake Fielding.
- Fonts: Saira Stencil One, Saira Semi Condensed, Jost and IBM Plex Mono, under the SIL Open Font License. The
  license files are inside the build.
