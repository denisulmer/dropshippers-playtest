# DROPSHIPPERS: playtest builds

**The galaxy's most dangerous side hustle.**

DROPSHIPPERS is a co-op top-down shooter for 1 to 5 players. A dropship puts your crew down on a hostile moon with a
job to do. Between attacks you build walls, turrets and sensors. When the swarm comes, you keep all of it running:
haul ammo to empty turrets, repair what breaks, pick each other up, and hold on until the dropship is back.

This is an early test build. It's here so you can play it and tell us what's fun and what isn't.

## Teaser

[![Teaser preview: "So has the swarm." Click for the full video.](media/teaser-preview.webp)](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)

**[Watch the teaser](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-1080p.mp4)** (50 seconds, with sound, 63 MB) ·
[smaller version for phones and chats](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-teaser-720p.mp4) (15 MB)

![The title menu](media/title-menu.jpg)

| ![Hold: wave 3 closes in on the reactor](media/hold-wave.jpg) | ![Delivery run: "Cover me!" while carrying goods](media/delivery-run-escort.jpg) | ![The Breacher, the boss of the final wave](media/breacher-boss.jpg) |
|:---:|:---:|:---:|
| Hold: wave 3 closes in on the reactor | Delivery run: "Cover me!" | The Breacher boss charges |

## Download and start it

For **Windows 10 or 11, 64-bit**.

1. Download **[dropshippers-playtest-1.zip](https://github.com/denisulmer/dropshippers-playtest/releases/download/v0.1.0-playtest.1/dropshippers-playtest-1.zip)**
   (218 MB). All builds are on the [Releases page](https://github.com/denisulmer/dropshippers-playtest/releases).
2. Right-click the zip and choose **Extract All**. Don't start the game from inside the zip.
3. Open the `dropshippers-playtest-1` folder and double-click **dropshippers.exe**.
4. A short studio intro plays (any key skips it), then the title menu. Pick **PLAY**, choose a **MISSION**, then
   **SOLO** to play alone or with 1 to 4 bots (Left/Right picks, Enter starts).

**SETTINGS** has fullscreen, vsync and volume. There is no sound yet, so don't worry about your speakers.

### If Windows blocks it

The game isn't signed with a certificate yet, so Windows doesn't know it.

- **"Windows protected your PC"** (a blue box): click **More info**, then **Run anyway**.
- **"Part of this app has been blocked"** (Smart App Control, Windows 11): there is no "run anyway" for this one. Use
  the launcher that comes with the game instead. It runs the same game through the official Godot engine program,
  which is signed, so Windows trusts it:
  1. Get the official **Godot 4.8** from godotengine.org:
     [godotengine.org/download/archive/4.8-stable](https://godotengine.org/download/archive/4.8-stable/). Pick the
     standard **Windows 64-bit** download (not .NET), `Godot_v4.8-stable_win64.exe.zip`.
  2. Unzip `Godot_v4.8-stable_win64.exe` into the `dropshippers-playtest-1` folder, next to `dropshippers.exe`.
  3. Double-click **Play Dropshippers.cmd**.

  You don't need to change any Windows security settings for this.

## Controls

Keyboard and mouse. A gamepad only works in the menus so far.

| Key | What it does |
|---|---|
| WASD or arrow keys | move |
| mouse | aim |
| left mouse | fire. Carrying a crate: throw it (to a teammate, into a turret, into the bunker) |
| R | reload |
| hold E | the job in front of you: pick up ammo, scrap or goods, refill a turret, repair, restart the reactor, revive a teammate, deliver goods at the bunker |
| 1 / 2 / 3 | when you can build: wall (5 scrap), turret (50), sensor (25). The same key or Esc puts it away |
| left mouse while building | place it. Hold and drag for a row of walls |
| right mouse while building | sell what is under the cursor |
| Enter | ready: the next wave starts early once everyone is |
| Esc | put away what you are placing, otherwise back to the menu |
| F1 | statistics |

F2 to F7 are test keys (cheats and a debug look). Please leave them alone so your verdict is about the real game.

## The two missions

**Hold.** Defend the reactor through five waves while the dropship brings scrap between them. In the final wave the
Breacher boss leads the attack: hold out until the last delivery lands.

**Delivery run.** Carry 18 crates of goods from the landing pad to the bunker while the swarm gets angrier with time,
deliveries and gunfire. Then everyone to the pad for the extraction: whoever isn't on it gets left behind.

Both end with a mission report: what happened, a highlight for each player, and a 1 to 5 star review from the
customer.

## Playing together

Up to five players, and the host can fill empty seats with bots. Everyone needs this same build: other versions may
not connect.

- **Same network (LAN):** the host picks **PLAY**, then **HOST** (Left/Right adds bots), then Enter. The first time,
  Windows Firewall asks whether DROPSHIPPERS may use the network: **allow it on private networks**. The host finds
  their address with `ipconfig` (the "IPv4 Address", something like `192.168.1.23`). Everyone else picks **PLAY**,
  types that address into the field under **JOIN** and presses Enter.
- **Over the internet:** the host forwards **UDP port 24500** on their router to their PC. Friends then join the
  host's public IP address the same way. Need a different port? Everyone starts the game with
  `dropshippers.exe -- --port=24600` (any free port, the same for all).

## What we'd like to know

1. Hold or Delivery run: which is more fun, and why?
2. Mission length: too long, too short, about right? (A mission takes roughly 6 to 9 minutes.)
3. Should the bunker be able to fall? Right now a delivery run is only lost when everyone is down at once. To try it
   the other way, double-click **Bunker can fall.cmd** in the game folder. Only the host's setting counts. (If Windows
   blocks the game and you use the launcher, type `"Play Dropshippers.cmd" -- --set.bunker_can_fall=true` in a
   command prompt opened in the game folder instead.)
4. Carrying goods: does it make "cover me!" moments, or does it feel tedious?
5. The swarm's heat on a delivery run: does it feel fair?
6. Stars and reviews: do they make you want another go?
7. The boss: can you tell where the Breacher will charge, and where to shoot it?
8. The final stand in Hold: the last dropship lands about 40 seconds after the boss attack begins. Too long, too
   short?
9. Do waves drag on because the last few enemies are somewhere out of sight?

## Known issues

- No sound yet.
- No gamepad in matches, only in the menus.
- The first start stutters for a few seconds in the menu while the graphics warm up. Later starts only hitch briefly.
- The busiest moments (the last wave, on very large screens) can stutter.
- Behind other windows the game drops to about 30 frames per second. Keep the host's game window in front.
- The stunned Breacher's glowing sac turns white.
- During a blackout, distant swarmers show up as just their eyes.
- The extraction doesn't show the dropship taking off.

If something breaks, the game writes a log to `%APPDATA%\Godot\app_userdata\BROODLOCK\logs\godot.log`. Paste that
path into the Explorer address bar to find it, and send it along with your feedback.

## Feedback

Send your feedback to whoever sent you this link. Short notes are fine: what you loved, what annoyed you, where you
got lost.

## Credits

© Pleiades Arts. Free to play for this playtest; please don't re-upload.

- Made with the [Godot Engine](https://godotengine.org) (MIT license).
- 3D models and textures: CC0 assets from [Poly Haven](https://polyhaven.com).
- Fonts: Saira Stencil One, Saira Semi Condensed and Jost, under the SIL Open Font License. The license files are
  inside the build.
