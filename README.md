# DROPSHIPPERS: playtest builds

**The galaxy's most dangerous side hustle.**

DROPSHIPPERS is a co-op top-down shooter for 1 to 5 players. A dropship puts your crew down on a hostile moon with a
job to do. Between attacks you build walls, turrets and sensors. When the swarm comes, you keep all of it running:
haul ammo to empty turrets, repair what breaks, pick each other up, and hold on until the dropship is back.

This is an early test build. It's here so you can play it and tell us what's fun and what isn't.

## Playtest 2

**The newest build, from 20 December 2026:**
**[dropshippers-playtest-2.zip](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.2.0-playtest.2/dropshippers-playtest-2.zip)** (362 MB) ·
[release notes](https://github.com/denisulmer/dropshippers-playtest/releases/tag/v0.2.0-playtest.2). Playtest 1 and every other build are on the
[Releases page](https://github.com/denisulmer/dropshippers-playtest/releases).

New since playtest 1:

- **Sound and music**, with separate volumes in SETTINGS.
- **Five classes**, each with its own gun and two abilities. Find out for yourself what they do.
- **Grenades** for everyone, and grenade crates from the dropship.
- **A real difficulty ramp:** wave 1 is a warm-up, every wave after it is clearly harder.
- **Turrets get dearer** the more you have, and can be **upgraded** once.
- **Hits you can feel:** every hit shows, and it pushes the enemy back and slows it for a moment.
- **A new look:** new lighting, a whole new moon, creatures built from scans of real animals and a new crew.
- **Smoother frames** and four **graphics presets**, Low to Ultra.
- **A new interface** with a pause menu, UI scale and colour-blind safe team colours.

## Teaser

[![Teaser preview: "So has the swarm." Click for the full video.](media/teaser-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)

**[Watch the teaser](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)** (50 seconds, with sound, 63 MB) ·
[smaller version for phones and chats](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-720p.mp4) (15 MB)

![The title menu of playtest 2](media/title.jpg)

| ![Hold: wave 5, the swarm at the reactor](media/wave-5.jpg) | ![Delivery run: "Cover me!" while carrying goods](media/delivery-run.jpg) | ![The Breacher charges, its lane lit up](media/breacher-charge.jpg) |
|:---:|:---:|:---:|
| Hold: wave 5 reaches the reactor | Delivery run: "Cover me!" | The Breacher charges: get out of its lane |

## Download and start it

For **Windows 10 or 11, 64-bit**.

1. Download **[dropshippers-playtest-2.zip](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.2.0-playtest.2/dropshippers-playtest-2.zip)**
   (362 MB). All builds are on the [Releases page](https://github.com/denisulmer/dropshippers-playtest/releases).
2. Right-click the zip and choose **Extract All**. Don't start the game from inside the zip.
3. Open the `dropshippers-playtest-2` folder and double-click **dropshippers.exe**.
4. A short studio intro plays (any key skips it), then the title menu. Pick **PLAY**, choose your **CLASS**, the
   **MISSION** and how many **BOTS** come along (Left/Right or a click changes a line), then **START**.

**SETTINGS** has the graphics presets, fullscreen, vsync, UI scale, team colours, screen shake and the volumes.

### If Windows blocks it

The game isn't signed with a certificate yet, so Windows doesn't know who published it.

- **"Windows protected your PC"** (a blue box, "unknown publisher"): click **More info**, then **Run anyway**.
- **"Part of this app has been blocked"** (Smart App Control, Windows 11): there is no "run anyway" for this one. Use
  the launcher that comes with the game instead. It runs the same game through the official Godot engine program,
  which is signed, so Windows trusts it:
  1. Get the official **Godot 4.8** from godotengine.org:
     [godotengine.org/download/archive/4.8-stable](https://godotengine.org/download/archive/4.8-stable/). Pick the
     standard **Windows 64-bit** download (not .NET), `Godot_v4.8-stable_win64.exe.zip`.
  2. Unzip `Godot_v4.8-stable_win64.exe` into the `dropshippers-playtest-2` folder, next to `dropshippers.exe`.
  3. Double-click **Play Dropshippers.cmd**.

  You don't need to change any Windows security settings for this.

### What your PC needs

Our estimate; the game has only been measured on a fast PC so far, so tell us how yours does.

- A graphics card from about 2016 on that does Vulkan or DirectX 12: something like a GeForce GTX 1050 Ti or a
  Radeon RX 570 on Low, a GeForce GTX 1660 or a Radeon RX 580 for Medium (the default) at 60 frames a second at
  1080p. Older cards start in a simpler mode by themselves. Built-in laptop graphics will probably struggle.
- A processor with 4 cores, 8 GB of memory and about 1 GB free on the disk.

## Controls

Keyboard and mouse. A gamepad only works in the menus so far.

| Key | What it does |
|---|---|
| WASD or arrow keys | move |
| mouse | aim |
| left mouse | fire. Carrying a crate: throw it (to a teammate, into a turret, into the bunker) |
| R | reload |
| hold E | the job in front of you: pick up ammo, scrap, goods or a grenade crate, refill a turret, repair, restart the reactor, revive a teammate, deliver goods at the bunker |
| G | throw a grenade at the mouse |
| Q and F | your class's two abilities |
| 1 / 2 / 3 | when you can build: wall (5 scrap), turret (from 50, dearer for every turret standing), sensor (25). The same key or Esc puts it away |
| left mouse while building | place it. Hold and drag for a row of walls. A turret placed on a turret upgrades it (50) |
| right mouse while building | sell what is under the cursor |
| Enter | ready: the next wave starts early once everyone is |
| Esc | put away what you are placing, otherwise pause. Alone, the game stops; with other people it goes on |
| F1 | statistics, with frames per second |

F2 to F7 are test keys (cheats and a debug look). Please leave them alone so your verdict is about the real game.

## The two missions

**Hold.** Defend the reactor through five waves while the dropship brings scrap between them. Wave 1 is a warm-up;
every wave after it is clearly harder. In the final wave the Breacher boss leads the attack: hold out until the last
delivery lands.

**Delivery run.** Carry 18 crates of goods from the landing pad to the bunker while the swarm gets angrier with time,
deliveries and gunfire. Then everyone to the pad for the extraction: whoever isn't on it gets left behind. To try a
bunker that can be destroyed, start the game with **Bunker can fall.cmd** in the game folder; only the host's setting
counts.

Both end with a mission report: what happened, a highlight for each player, and a 1 to 5 star review from the
customer.

## The crew

Five classes: **Rifleman**, **Heavy**, **Engineer**, **Courier** and **Medic**. Each has its own gun and two
abilities, and the card on the PLAY page says what the class is good at. Everyone can still do every job; a class
does some of them better.

Everyone has grenades. The dropship brings grenade crates: hold E at one to fill up, or with a full belt pick it up
and carry or throw it to someone who needs it. Carrying a crate is quicker than throwing it ahead and running after
it; throw it for the last few metres, or pass it to a teammate close by.

## Playing together

Up to five players, and the host can fill empty seats with bots. Everyone needs this same build: playtest 1 can't
join it.

- **The host** picks **PLAY**, sets **CLASS**, **MISSION** and **BOTS**, then **HOST**. The match starts at once, so
  the others join right away. Bots don't give up their seat when someone joins, so set BOTS to the seats nobody will
  take. The first time, Windows asks whether to allow public and private networks to access DROPSHIPPERS: click
  **Allow** (on Windows 10: **Allow access**, with private networks ticked). Until someone does, Windows keeps
  everyone else out, over Tailscale too.
- **Same network (LAN):** the host finds their address with `ipconfig` (the "IPv4 Address", something like
  `192.168.1.23`). Everyone else picks **PLAY**, then **JOIN**, types that address and presses Enter or **CONNECT**.
- **Over the internet, the easy way:** Tailscale, free, with no router settings. The steps are below.
- **Over the internet, if you know your router:** the host forwards **UDP port 24500** on their router to their PC.
  Friends then join the host's public IP address the same way. Need a different port? Everyone starts the game with
  `dropshippers.exe -- --port=24600` (any free port, the same for all).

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

1. **Difficulty and the early waves.** Too easy, too hard, about right? Does wave 1 feel like a warm-up?
2. **The jump at wave 2.** It now comes all at once. A good step up, or a wall?
3. **Hits and stagger.** Do your shots feel like they land? Enemies get pushed back and slowed when hit: does that
   feel good, or do they slide around?
4. **The night.** Too dark? Can you always see the enemies, the crates and where to go?
5. **The camera.** Its angle and how far you can see: anything you wished you could see?
6. **Performance.** Your graphics card and processor, the preset you used, and whether it ran smoothly (F1 shows the
   frames per second). Stutters, and when they happened.
7. **Your class.** Which did you play, and did you find your job in the team?
8. **Anything confusing:** something you didn't understand, couldn't find, or found out too late.

## Known issues

- No gamepad in matches, only in the menus.
- The very first start can show a black screen for up to a minute after the studio intro. Later starts reach the
  title menu in about 10 seconds.
- Behind other windows the game drops to about 30 frames per second. Keep the host's game window in front.
- The team shows as P1 to P5, not your names.
- The crew don't flinch when hit and don't crawl when down yet.
- In the simpler graphics mode (cards without Vulkan or DirectX 12) the night looks flatter and the creatures paler.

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
