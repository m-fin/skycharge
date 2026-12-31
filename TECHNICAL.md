# SKYCHARGE: browser plane game

Public build: <https://m-fin.github.io/skycharge/>. It uses three.js 0.186.1 (copied into `vendor/`, no CDN), esbuild for the single-file build, and headless Chrome with puppeteer-core for tests and stills.

The playable world is open sky. There is no island, no terrain mesh, no water and no trees. Clouds, the sky dome and orange charge rings are the world. A soft sky floor at y = 0 keeps you in it. Nothing crashes for hitting that floor.

## Run it
- **Easiest:** open `out/PlaneGame_play.html` by double-clicking it. It's one self-contained file that runs from `file://` with no server and no internet. Use Chrome or Edge. Plug in or pair the Xbox controller, then press any button so the browser detects it. `npm install` once, then `npm run build` (or `node build.mjs`) writes that file. `NO_MUSIC=1 node build.mjs` skips the music.
- **From source:** ES modules need http, so start a server with `python3 -m http.server 8765` in this folder and open `http://127.0.0.1:8765/index.html`.
- **URL options:** `?seed=N` changes cloud and thermal placement. It does not build an island. `&manual=1` turns off the render loop so `window.pg` can drive it. `&w=1280&h=720` sets a fixed canvas size. `&hud=0` hides the HUD (hard override: U cannot restore it). `&weather=clear|cloudy|rain|fog` starts on that mood. `&view=chase` starts in chase view (cockpit is the default).

## How to play
Take off from Home Field. Fly through open sky. Keep an eye on the battery. The orange ⚡ beams mark the 5 charge rings: Home Field, Ridge Skycharger, North Cove Solar, Lagoon Pad and Harbor Field. The names are the old station names. Each ring is a floating disc, an orange ring and a lightning bolt, with a black pylon and a tall beam. There is no runway. The top-center arrow and the minimap point to the nearest one. The minimap is pale sky with a few cloud specks, not a land map.

Sky beacons (small rings in the air) stand where the lighthouse and the wind turbines used to be. Landmark coins and the blimp tour still use those points. They are not buildings on land.
- **Battery:** drains with time and throttle. Below 20% you get a LOW BATTERY warning. At 0% the motor has no thrust, so the plane glides and the blimp slowly sinks.
- **Charging:** slow down inside a charge ring (plane: under about 22 km/h, about 6 m/s, and settled on the sky floor) to charge at about 9%/s. In the blimp, sink onto the ⚡ pad and hold nearly still. The seaplane charges at the Lagoon Dock ring, not at the five station rings. Roadster and scooter charge in a bay or on a pad when stopped, a bit faster (about 12%/s).
- **Sky floor, not crashes:** a hard dive does not crash. The plane bounces back into the air. A slow, level arrival settles so you can taxi and charge. The glider is caught and kept airborne. The seaplane floats on the floor wherever it meets it; a hard arrival bounces onto the floats (`splashdown:hard`) and does not crash. The blimp and the hover vehicles are held at their clearance height. `crash()` is still in `vehicles.mjs`, and a crash event would still fail a mission and respawn you, but the current flight models do not call it for the floor. A or R still respawns: plane at the nearest station, glider at the sky launch, seaplane at the Lagoon Dock.
- **Cabin chill (Y / C):** shows that vehicle's interior and turns on the autopilot. The autopilot holds a level cruise and, past about 2300 m from the centre, turns back toward the middle of the sky. It does not climb over terrain, because there is none. Settled on the floor, it holds still. The right stick or arrow keys look around. The left stick, either trigger, the bumpers or any flight key gives you back control. Cockpit view (R3 / B, the default) is separate from chill: you can fly from the cockpit with the autopilot off.
- **Blimp (X / V):** slow and floaty. It holds its altitude, bobs gently, turns with smoothed yaw, and can't stall. Switching vehicles continues around the cycle below. Switching from the scooter while high up puts the plane in the air; lower than that, the plane is placed at the nearest station.
- **Vehicles (X / V cycles plane → blimp → hang glider → seaplane → roadster → sky scooter → plane).** The HUD shows the vehicle name, and the choice is saved.
- **Hang glider:** no motor and no battery (the HUD says "no motor" / "no battery"). Trim is about 41 km/h and it sinks about 1 m/s in still air. The left stick pitches and banks; throttle does nothing. Hands off, it settles into its trim glide. It starts at the **sky launch** (a windsock in the air, around y = 578, not a ramp on a summit) already moving. **Rising air:** thermals only. There is no ridge lift, because there are no hills. Up to six thermals (three near sky beacons, three farther out), drawn as faint columns while you fly the glider. The sky floor catches a sink and keeps the glider airborne. A or R relaunches from the sky launch.
- **Seaplane:** the e-plane's flight model, heavier and slower (stall about 90 km/h), with twin floats. It starts floating at the **Lagoon Dock**, a charge ring in the sky near Lagoon Pad. There is no lagoon and no beach. The whole sky floor floats you: you bob, taxi and can take off again (pull back above about 100 km/h). Slow down inside the dock's orange ring to charge. A hard hit bounces onto the floats. It does not crash, and there is no shore to run into.
- **Roadster and sky scooter:** they rest on the sky floor. RT fires the air jets (the air does not run out) to hover and fly. LT sinks. The battery only powers the wheel motors.

## Controls
| Action | Xbox controller (standard mapping, deadzone 0.15) | Keyboard |
|---|---|---|
| Plane / seaplane / glider pitch / roll | Left stick | W / S pitch (W = nose down), A / D roll |
| Blimp forward / turn | Left stick | W / S forward / back, A / D turn |
| Throttle up (blimp: rise) | RT (7) | Shift |
| Throttle down + brake/airbrake (blimp: sink) | LT (6) | Ctrl or Space |
| Rudder / yaw | LB / RB (4 / 5) | Q / E |
| Camera look | Right stick | Arrow keys |
| Cabin chill | Y (3) | C |
| Switch vehicle (plane → blimp → glider → seaplane → roadster → scooter) | X (2) | V |
| Cockpit or chase view | Right stick click (R3) | B |
| Respawn (nearest station; glider: sky launch; seaplane: Lagoon Dock) | A (0) | R |
| **Start the mission offered on this pad** | **B (1)** | **Enter** |
| Pause menu | Menu (9) | P |
| Pause menu: move / select / back / adjust volume | D-pad ↑↓ (12/13) / A / B / D-pad ←→ (14/15) | ↑↓ / Enter / Esc / ←→ (mouse clicks work too) |
| Toggle HUD (flight instruments) | — | U |
| Mute / unmute audio | — | M |
| Controls panel | View (8) | ? or H (Esc closes) |

Pause → Settings also has **HUD: On/Off** (show / hide flight instruments, same as U) next to Sound, Volume and Vario.

A message appears when a controller connects or disconnects. Throttle is a setting: RT and LT raise and lower it, and it stays where you leave it. Tip: Ctrl+W closes a browser tab, so use Space to brake.

## Coins, missions, upgrades, saving, audio
- **Coins (51 on the default seed):** route coins (2 ₿) along the legs between stations, landmark coins (3 ₿) around the sky beacons (the old lighthouse and turbine points), and big white **blimp-only** coins (5 ₿) about 15 m above the sky floor. A pickup gives an orange screen flash, a "+N ₿" popup and the coin sound. **Each coin is collected once and saved.** The HUD shows `found/51`. The old island layout had 59. Repeatable mission rewards keep coins coming in for upgrades.
- **Missions (start one while settled in the matching charge ring, slow, then press B / Enter).** A prompt appears at the bottom of the screen, and the HUD shows the objective line plus a target arrow and a minimap dot. The first completion pays the full reward and repeats pay 25%. Best times are saved. A crash event, respawning or switching vehicle fails a mission. The sky floor does not raise a crash. You can abandon one from the pause menu.
  1. **Ring Run** (plane, Home Field, +60): 8 rings in order within 2:30.
  2. **Express Delivery** (plane, Ridge Skycharger → Lagoon Pad, +80): settle in the Lagoon Pad charge ring and stop before the timer runs out.
  3. **Island Sightseeing** (blimp, Lagoon Pad, +100): the name is unchanged. The pause menu sends you past sky beacons and still calls them "wind turbine 1, the lighthouse, wind turbine 2", then back to Lagoon Pad. Those targets are rings in the air, not buildings. No timer, but the best time is kept.
  4. **Eco Flight** (plane, North Cove Solar → Harbor Field, +120): needs 95% to start, allows no charging stops, and you must arrive with at least 70% battery.
- **Upgrades (pause menu):** Battery pack, 150 🪙 (−25% drain). Fast charger, 120 🪙 (1.75× charging).
- **Saving:** localStorage key `skycharge.save.v1`, which works from `file://`. It stores the wallet, collected coin ids, completed missions, run counts, best times, last vehicle, upgrades and settings (invert pitch, speed units, sound on/off, volume, HUD on/off). It autosaves on every coin, mission result, vehicle switch, upgrade and setting change. **Reset progress** in the pause menu asks for confirmation first ("No, keep" / "Yes, erase everything").
- **Audio:** Sonic Rift's `audio/sfx.js` is bundled into the single-file build. The AudioContext is created on the first key, click or controller button press. Every frame the game calls `setVehicle`, `setThrottle`, `setSpeed`, `setCharging(on, battery)`, `setCabin` and `setPaused`. It calls `coin()`, `missionComplete()`, `crash()` and `lowBattery()` on those events, and autoCues handles the chill, switch and full-charge sounds. The HUD **VSI** row shows climb and sink: vertical speed smoothed over about 0.5 s and scaled so +5 m/s reads as full. `syncAudio()` passes that same smoothed value to `setLift` only while the glider is airborne. `setOnWater(hullOnWater())` runs every frame and is true while the seaplane is settled on the sky floor. There is no water mesh. The plane does not set it. `applyAudioSettings()` calls `setVario(on)` from the saved **Vario tone** setting (pause menu, default on). `setVehicle` receives the current vehicle, including glider, seaplane, roadster and scooter.

## Music
Sonic Rift's two loops (`audio/music/out/cabin_chill_loop.*`, `flight_theme_loop.*`, 128.000 s = 5,644,800 samples, mono 44.1 kHz, seamless) play under the game: the flight theme in flight and the cabin loop in cabin chill (sfx.js crossfades them). They start after the first key, click or controller button, like the rest of the audio.
- **Single file (`file://`):** `build.mjs` embeds both loops as base64 **MP3** in a small `<script>` (`window.__SKYCHARGE_MUSIC`) ahead of the game bundle. The game decodes them with `decodeAudioData` (no fetch), then drops the base64 text. MP3 was chosen because every browser decodes it, and it's only about 1.19× the OGG size. Embedding both formats would have pushed the file past 8 MB.
- **The MP3s** (`cabin_chill_loop.mp3`, `flight_theme_loop.mp3`, 1.47 MB each) are encoded by `build.mjs` with ffmpeg from the 24-bit WAV masters in `audio/music/out/wav/`: mono 44.1 kHz, CBR 96 kbps, with a LAME gapless header. They're re-encoded only when missing or older than the WAVs. Chrome decodes them to exactly 5,644,800 samples, sample-aligned with the WAV, so the loop stays seamless. (The 192 kbps `previews/` MP3s would have made the file about 9 MB.) If there's no ffmpeg and no MP3, the OGGs are embedded instead.
- **Served over http / separate files (index.html, the Xbox package):** the loader tries `audio/music/out/<loop>.ogg` first and then `<loop>.mp3`. If the browser's `canPlayType` says it can't play Ogg Vorbis, it tries the MP3 first.
- **Fallback:** anything that fails to load or decode is skipped quietly, so the game just plays without music. `pg.music` reports `{ cabin, flight, source }`.
- **Codecs:** the OGGs are **Ogg Vorbis** (q5, about 96 kbps), not Opus. Chrome, Edge (Chromium) and Firefox decode Vorbis. Safari only gained Ogg Vorbis in recent versions, and legacy EdgeHTML (Xbox UWP) doesn't support Ogg, so those use the MP3. MP3 decoding and the seamless loop were verified only in headless Chrome. Gapless MP3 trimming on Safari and EdgeHTML is untested, so a tiny click at the loop point is possible there.
- **Memory:** the decoded loops take about 45–50 MB of RAM (32-bit float, mono, at the device's sample rate).

## Files
| File | Role |
|---|---|
| `index.html` | HUD, minimap, controls panel, pause and chill overlays (black with #F7931A orange). Loads `src/main.mjs`. |
| `src/main.mjs` | Renderer, fixed 60 Hz loop, camera (chase and cabin), autopilot, vehicle switching, HUD and minimap, and the `window.pg` hook. |
| `src/world.mjs` | Open sky. `heightAt` / `groundAt` are the soft sky floor (y = 0) everywhere, and `openSky` is true. Sky dome, clouds, five charge rings, sky-beacon rings (the old lighthouse and turbine points), thermals (`liftAt` is thermals only, no ridge lift), the sky launch, and the Lagoon Dock charge ring. No terrain mesh, water, trees or runways. `treeHit` returns null. |
| `src/vehicles.mjs` | Plane, blimp, hang glider, seaplane, roadster and sky scooter. The sky floor settles or bounces them. It does not crash them. |
| `src/interiors.mjs` | Per-vehicle cockpit. This is what cabin chill and cockpit view show. |
| `src/cabin.mjs` | Older shared cabin. Not imported by `main.mjs`. |
| `src/life/` | Island life (herds, villages, boats). `init` returns immediately when `openSky` is set, so none of it is spawned. See `src/life/README.md`. |
| `src/weather.mjs` | Always-daytime clear, cloudy, rain and fog. |
| `src/input.mjs` | Gamepad API polling with button edge detection, plus the keyboard fallback. |
| `src/coins.mjs` | Coin placement, meshes and pickup checks. |
| `src/missions.mjs` | The 4 missions (ring course, delivery, blimp tour, eco flight), with objectives and targets. |
| `src/progress.mjs` | localStorage save, load and clear. |
| `audio/` | Sonic Rift's sound module (`sfx.js`, its README, a test page and music job files) and the music loops in `audio/music/out/`. Not edited by me, except that `build.mjs` adds the two `.mp3` encodes next to the OGGs. |
| `vendor/` | three.js. |
| `build.mjs` | esbuild inline bundle, writes `out/PlaneGame_play.html`. |
| `test.mjs` | Headless behavior checks: takeoff, cruise, chill, a dive into the sky floor (no crash, no NaN), charging, blimp, the vehicle cycle, coins, all 4 missions, save/load, and audio. The glider sinks in still air, climbs in a thermal, and is caught by the sky floor. The seaplane charges at the Lagoon Dock, floats and taxis on the sky floor, and a hard arrival bounces onto the floats instead of crashing. Music: both loops are embedded as MP3 when the files are present. |
| `test_pad.mjs` | Fake Xbox pad through the real input path: buttons, deadzone, chill, pause menu, and the vehicle cycle (plane → blimp → glider → seaplane → roadster → scooter). |
| `test_audio_mock.js` | Mock Web Audio, injected by both tests. |
| `stills.mjs` | `node stills.mjs <scene>` takes one headless still into `stills/`, then closes the browser. Exterior scenes switch to chase view first (cockpit is the default). `10_glider_thermal` is the glider in a thermal. `11_seaplane_dock` is the seaplane floating at the Lagoon Dock charge ring. `11_seaplane_lagoon` was the old name, from when that shot showed a lagoon. |

## window.pg (test hook)
`pg.step(n, input)`, `pg.frame(dt)`, `pg.render()`, `pg.set({x,z,y,agl,heading,pitch,speed,battery,throttle,grounded,look,zoom})`, `pg.view('chase'|'cockpit')`, `pg.respawn(stationIndex, kind)` (the glider uses the sky launch and the seaplane the Lagoon Dock), `pg.hullOnWater()` (seaplane settled on the sky floor), `pg.world.liftAt(x,y,z)`, `pg.world.thermals`, `pg.world.launch`, `pg.world.dock`, `pg.world.openSky`, `pg.chill(on)`, `pg.vehicle(kind)`, `pg.press('chill'|'vehicle'|'respawn'|'pause'|'panel'|'view')`, `pg.hold(input)`, `pg.toast(msg)`, `pg.info()`, `pg.stations`, `pg.G`, `pg.startMission(id)`, `pg.progress`, `pg.save()`, `pg.reload()`, `pg.resetProgress()`, `pg.menuOpen()`, `pg.menuItems()`, `pg.coins`, `pg.missions`, `pg.audio`, `pg.initAudio()`.

## Not in the current build
On-foot walking, a hangar and a cottage are design only (`ON_FOOT_DESIGN.md`, `HOUSE_STYLE.md`). They assumed land. There is no day/night. Weather moods (clear, cloudy, rain, fog) are in, and they stay daytime. The glider and the seaplane have no missions of their own. They can collect route and landmark coins, not the blimp-only ones. There is no ridge lift and no turbine to collide with. The seaplane charges at the Lagoon Dock ring, not inside the five station rectangles. A gamepad press may not count as a "user activation" in Edge, so sound might not start until a key or click.
