# DROPSHIPPERS: playtest builds

**The galaxy's most dangerous side hustle.**

DROPSHIPPERS is a co-op top-down shooter for 1 to 5 players. A dropship puts your crew down on a hostile moon with a
delivery contract. An armoured truck, the Hauler, rolls along the road with the parcels on its bed. You walk beside it
through a swarm of hundreds, carry the parcels to each customer's door by hand, and get everyone and the truck out on
the dropship at the end.

This is an early test build. It's here so you can play it and tell us what's fun and what isn't. Bots fill any seat
nobody takes, so you can play alone too.

## Playtest 3

**The newest build, from 21 December 2026:**
**[dropshippers-playtest-3.zip](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.3.0-playtest.3/dropshippers-playtest-3.zip)** (361 MB) ·
[release notes](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.3.0-playtest.3). Playtests 1 and 2 and every other build are
on the [Releases page](https://github.com/denisulmer/dropshippers-playtest/releases).

Nearly everything is new: playtest 3 is a different game from the one you played before.

- **The Contract** replaces Hold and the delivery run. No more building walls and turrets: you escort the Hauler,
  hand parcels over at the doors, and call the dropship when you're ready to leave.
- **The swarm:** hundreds of small creatures that die in one hit, coming in waves with quiet stretches between them,
  and a few special creatures that each go after something different. Watch your parcels.
- **New controls:** everyone can dash, throw with an aiming arc, and ping. Each class has one ability, on Q. F is a
  call-in the whole crew shares.
- **Gamepad** support in matches, with optional aim assist.
- **Payday:** after each contract, a report with your pay, tips and a star rating from every customer. Pay goes into a
  wallet that is saved between contracts. Before a contract you pick one of three offers on the contract board.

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

## Download and start it

For **Windows 10 or 11, 64-bit**.

1. Download **[dropshippers-playtest-3.zip](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.3.0-playtest.3/dropshippers-playtest-3.zip)**
   (361 MB). All builds are on the [Releases page](https://github.com/denisulmer/dropshippers-playtest/releases).
2. Right-click the zip and choose **Extract All**. Don't start the game from inside the zip.
3. Open the `dropshippers-playtest-3` folder and double-click **dropshippers.exe**.
4. A short studio intro plays (any key skips it), then the title menu. Pick **PLAY**, choose your **CLASS**, one of
   the three **CONTRACT** offers and how many **BOTS** come along (Left/Right or a click changes a line), then
   **START**.

**SETTINGS** has the graphics presets, fullscreen, vsync, UI scale, team colours, the volumes, and under
**GAMEPLAY** screen shake, aim assist and lazy aim.

### If Windows blocks it

The game isn't signed with a certificate yet, so Windows doesn't know who published it.

- **"Windows protected your PC"** (a blue box, "unknown publisher"): click **More info**, then **Run anyway**.
- **"Part of this app has been blocked"** (Smart App Control, Windows 11): there is no "run anyway" for this one. Use
  the launcher that comes with the game instead. It runs the same game through the official Godot engine program,
  which is signed, so Windows trusts it:
  1. Get the official **Godot 4.8** from godotengine.org:
     [godotengine.org/download/archive/4.8-stable](https://godotengine.org/download/archive/4.8-stable/). Pick the
     standard **Windows 64-bit** download (not .NET), `Godot_v4.8-stable_win64.exe.zip`.
  2. Unzip `Godot_v4.8-stable_win64.exe` into the `dropshippers-playtest-3` folder, next to `dropshippers.exe`.
  3. Double-click **Play Dropshippers.cmd**.

  You don't need to change any Windows security settings for this.

### What your PC needs

Our estimate; the game has only been measured on a fast PC so far, so tell us how yours does.

- A graphics card from about 2016 on that does Vulkan or DirectX 12: something like a GeForce GTX 1050 Ti or a
  Radeon RX 570 on Low, a GeForce GTX 1660 or a Radeon RX 580 for Medium (the default) at 60 frames a second at
  1080p. Older cards start in a simpler mode by themselves. Built-in laptop graphics will probably struggle.
- A processor with 4 cores (the host's PC also runs the bots, the swarm and the match for everyone), 8 GB of memory
  and about 1 GB free on the disk.

## Controls

Keyboard and mouse, or a gamepad. Whichever you touched last is the one that aims.

| Keyboard and mouse | Gamepad | What it does |
|---|---|---|
| WASD or arrow keys | left stick | move |
| mouse | right stick | aim. On a gamepad, with the right stick at rest you face the way you walk |
| left mouse (hold) | RT | fire. Your gun reloads by itself; while you carry a parcel you fire a sidearm |
| right mouse: hold to aim, let go to throw | LT: hold and let go | throw. Empty-handed it's a grenade, and the ring shows where it will hit. Carrying, it's the parcel: a teammate where you aim catches it |
| G | LB | throw a grenade at once, where you aim |
| Space | B | dash: a quick hop out of trouble |
| hold E | A | the job in front of you: take a parcel off the Hauler's bed, hand it over at a customer's door, pick up a dropped parcel, revive a teammate, repair the Hauler, pull a lever at a fork, put out a fire. At the cab: floor it (faster for a while, but the engine heats up) or call the dropship on the radio |
| Q | RB | your class's ability |
| F | Y | the crew's call-in |
| V or middle mouse | d-pad up or R3 | ping: marks a spot for everyone. Carrying a parcel, hurt or down, a ping calls for cover |
| R | X | reload early |
| Esc | Start | pause. Alone, the game stops; with other people it goes on |
| F1 | | statistics, with frames per second |

**AIM ASSIST** (SETTINGS, GAMEPLAY) gently pulls a gamepad's shots towards the nearest enemy; **LAZY AIM** lets the
gun pick the nearest enemy ahead while the right stick is at rest.

F2 to F7 are test keys (cheats and a debug look). Please leave them alone so your verdict is about the real game.

## A contract

1. **The drop.** You land beside the Hauler with the swarm already close. The Hauler only rolls while the crew is near
   it, and it slows down if most of you wander off.
2. **The road.** The swarm comes and goes: quiet stretches, a build-up, then a horde from one side, announced on the
   radio. At a fork, pull a lever to choose the road, or the Hauler takes the main one.
3. **Customers.** At each stop the Hauler parks at the curb. Take the parcels off the bed, carry them to the door and
   hand them over (hold E in the door zone). When the last one is in, the customer signs for a few seconds while
   someone stands in the door. The swarm knows you've stopped. One stop on the way is optional: more pay, more heat.
4. **The special parcel.** One parcel on each contract is alive, worth a lot, and doesn't like being woken.
5. **The extraction.** At the turn-off, call the dropship on the cab radio. Then drive to the pad and hold it through
   the biggest wave of the run, keep the winch hooked on, and be inside the ring at lift-off. Whoever isn't gets left
   behind.

Downed players bleed out unless someone holds E on them. A player who bleeds out comes back in an insurance drop pod,
as long as the crew has claims left. The contract fails if everyone is down at once or the Hauler burns out (a
breakdown nobody repairs in time).

### Payday

The report after a contract shows what you earned: a fee for each customer, the parcels' worth (less what got dented,
dropped or stolen), tips for good work, and costs for claims, breakdowns and lateness. Each customer gives a 1 to 5
star review. At some stops everyone picks a perk for the rest of the contract; you have a few seconds, so pick
quickly.

Your pay goes into a wallet that's kept between contracts. On the PLAY page, **CONTRACT** chooses one of three offers.
Each has its own road and maybe a twist, and the board shows what each one pays. You get a new board after every
contract.

## The crew

The five classes from playtest 2 are back: **Rifleman**, **Heavy**, **Engineer**, **Courier** and **Medic**, each with
its own gun and one ability on Q now. The card on the PLAY page says what each class is good at. We won't tell you
more: finding out is part of the fun. Everyone can still do every job; each class just does some of them better. Bots
each take a different class, never the host's.

## Playing together

Up to five players, on the same network or over the internet. Everyone needs this same build: playtests 1 and 2 can't
join it.

- **The host** picks **PLAY**, sets **CLASS**, **CONTRACT** and **BOTS**, then **HOST**. The match starts at once, so
  the others join right away (they can also join later). Bots don't give up their seat when someone joins, so set BOTS
  to the seats nobody will take: no bots if five people play. The first time, Windows asks whether to allow public and
  private networks to access DROPSHIPPERS: click **Allow** (on Windows 10: **Allow access**, with private networks
  ticked). Until someone does, Windows keeps everyone else out, over Tailscale too.
- **Same network (LAN):** the host finds their address with `ipconfig` (the "IPv4 Address", something like
  `192.168.1.23`). Everyone else picks **PLAY**, then **JOIN**, types that address under "THE HOST'S ADDRESS" and
  presses Enter or **CONNECT**.
- **Over the internet, the easy way:** Tailscale, free, with no router settings. The steps are below.
- **Over the internet, if you know your router:** the host forwards **UDP port 24500** on their router to their PC.
  Friends then join the host's public IP address the same way. Need a different port? Everyone starts the game with
  `dropshippers.exe -- --port=24600` (any free port, the same for all).

Keep the host's game window in front: behind other windows it slows down, and the match with it.

### Over the internet with Tailscale

[Tailscale](https://tailscale.com) puts your PCs on one private network over the internet.

1. Everyone installs Tailscale and signs in. A free personal account is enough.
2. The host [shares their PC](https://tailscale.com/kb/1084/sharing) with the others. In the Tailscale admin console
   on the website, open **Machines**, click the **...** menu in their PC's row, then **Share**. Under **Copy invite
   link**, switch on **Reusable link**, click **Copy share link** and send the link to the others. Each friend opens
   it and accepts.
3. The host starts the game and picks **HOST**, as above.
4. Each friend finds the host's PC in their own Tailscale app, or on the **Machines** page of their admin console,
   and types its address into **JOIN**: four numbers starting with 100, like `100.101.102.103`.

Nobody gets in? On the host's PC, right-click the Tailscale icon next to the clock: **Allow incoming connections**
must be ticked. If the firewall question got **Cancel**, open Windows Security, **Firewall & network protection**,
**Allow an app through firewall**, click **Change settings** and tick **Private** for dropshippers.exe. If the host
has changed Tailscale's access controls, they must let shared users in on UDP port 24500.

## What we'd like to know

Play a few contracts: alone with bots, and with friends if you can. After each one, please note:

1. **A rating** from 1 to 5, and would you go again? Yes or no is enough.
2. **The swarm.** Its size and its look. Too many, too few? Can you read what's coming at you, and from where?
3. **The quiet and the busy stretches.** Does the road between customers feel tense, or empty? Do the hordes feel
   fair?
4. **Escorting the Hauler.** Did walking with it feel like a job, or like babysitting? Did you ever pull a lever,
   floor it, or take the optional stop, and was it worth it?
5. **Carrying parcels.** Handing over at the door, throwing parcels to each other, losing them to the swarm. Fun, or
   a chore?
6. **The extraction.** Tense in a good way? Did anyone get left behind, and did that feel fair?
7. **The controls**, keyboard or gamepad: dash, throw, ping, your ability and the call-in. Anything awkward?
8. **Friendly fire.** Grenades hurt the crew. Did that cause funny moments or just annoying ones?
9. **The bots.** Did they help, or get in your way?
10. **Payday and the board.** Did the stars and the pay match how the contract went?
11. **Performance.** Your graphics card and processor, the preset you used, and whether it ran smoothly (F1 shows the
    frames per second), especially in the biggest hordes.
12. **Anything confusing:** something you didn't understand, couldn't find, or found out too late.

## Known issues

- A contract that goes well lasts 9 to 10 minutes, a little shorter than we're aiming for.
- Bots don't open wrecks by the road. They leave those to people.
- The very first start can show a black screen for up to a minute after the studio intro. Later starts reach the
  title menu in about 10 seconds.
- Behind other windows the game drops to about 30 frames per second. Keep the host's game window in front.
- The team shows as P1 to P5, not your names.
- No voice for the radio yet: Dispatch's lines are text.
- In the simpler graphics mode (cards without Vulkan or DirectX 12) the night looks flatter and the creatures paler.
- The window's title says "(DEBUG)": this is a test build.

If something breaks, the game writes a log to `%APPDATA%\Godot\app_userdata\BROODLOCK\logs\godot.log`. Paste that
path into the Explorer address bar to find it, and send it along with your feedback.

## Feedback

Send your feedback to whoever sent you this link. Short notes are fine: what you loved, what annoyed you, where you
got lost.

## Credits

© Pleiades Arts. Free to play for this playtest; please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) ([MIT license](https://godotengine.org/license)).
- Crew: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox) avatars, © 2020 Microsoft (MIT
  license); animation from Quaternius' Universal Animation Library 1 and 2 (CC0).
- Creatures: ["Coconut Crab Birgus latro"](https://sketchfab.com/3d-models/coconut-crab-birgus-latro-b6cabd256a294816a1591a5936e78dbe)
  by Western Australian Museum, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), reshaped;
  "CC0 Giant Isopod, B. doederleinii" by ffish.asia / floraZia.com and "European stag beetle" by Virtual Museums of
  Małopolska (both CC0).
- Rock, ground, sky and props: CC0 scans from [Poly Haven](https://polyhaven.com).
- Music: "Corruption", "Cowboy Sting", "Lobby Time", "Mesmerizing Galaxy", "Ready Aim Fire" and "Your Call" by Kevin
  MacLeod (incompetech.com), licensed under [Creative Commons By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/).
- Sound: stingers with recordings by InspectorJ and Jake Fielding, and effects from the Sonniss #GameAudioGDC
  bundles, Kenney (CC0) and rubberduck (CC0).
- Fonts: Saira Stencil One, Saira Semi Condensed, Jost and IBM Plex Mono, under the SIL Open Font License. The
  license files are inside the build.
