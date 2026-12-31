# SKYCHARGE

SKYCHARGE: a cozy always-daytime sky-exploration game by Matthew "Frog" Finley and the SKYCHARGE Studio team (current build: 1.0.8.x "Always Daylight").

**Play it in the browser:** <https://m-fin.github.io/skycharge/>

Fly a little electric plane (and a blimp) through open sky. There is no land: clouds, the sky dome and orange charge rings are the world, and a soft sky floor keeps you from falling out of it. Keep your battery topped up at the charge rings, collect coins, run missions and chill in your cabin. No combat, just flying.

Built with plain JavaScript ES modules and [three.js](https://threejs.org/) 0.186.1 (vendored in `vendor/`, no CDN). Plays with an Xbox controller or keyboard.

## Run it
The public build is on GitHub Pages at the link above. To run a local copy, ES modules need to be served over http:

```sh
python3 -m http.server 8765
# then open http://127.0.0.1:8765/index.html in Chrome or Edge
```

Plug in or pair an Xbox controller and press any button so the browser detects it, or use the keyboard (press `?` or `H` for the controls panel). `U` toggles the HUD, `M` mutes or unmutes audio, and Pause → Settings has a **HUD** On/Off option.

### Single-file build
`npm install` once, then `npm run build` (or `node build.mjs`) bundles everything with the esbuild from `node_modules` (or set `ESBUILD` to another binary) into `out/PlaneGame_play.html`, one self-contained file that runs from `file://`. `NO_MUSIC=1 node build.mjs` skips the music.

### Tests
`npm test` builds and then runs `test.mjs`, which does the headless behaviour checks in Chrome via puppeteer-core. It prints `N/N checks passed` and exits 1 on any failed check or page error. The `qa/` scripts use the same setup. Chrome defaults to `/usr/bin/google-chrome`; set `CHROME=/path/to/chrome` to use another. The cabin and flight music loops in `audio/music/out/` are in the repository. A few optional music checks still skip if a derived file is missing, and print a `SKIP` line.

See [TECHNICAL.md](TECHNICAL.md) for controls, systems, and implementation notes, plus the design docs (`SKY_DESIGN.md`, `LIFE_DESIGN.md`, `STYLE_GUIDE.md`, `VEHICLES_ROADMAP.md`). Design docs that still talk about an island, runways or walking on the ground are labeled as older plans. They are not what this build does.

## Screenshots
Taken from the current build with `node stills.mjs <name>` (headless Chrome, 1280×720). Every shot is open sky: no land, no water, no island.

![Electric plane in open sky, chase view, HUD on](stills/01_flying_hud.png)

**Flying.** Chase view. Clouds, the sky dome and the soft sky floor. The minimap is sky with station dots, not a land map.

![Plane cockpit during cabin chill, sky through the windscreen](stills/02_cabin_chill.png)

**Cabin chill.** Y / C. The plane's cockpit and the autopilot, looking out at open sky.

![Plane charging on the Ridge Skycharger ring](stills/03_charging_station.png)

**Charging.** Settled on the Ridge Skycharger ring. There is no runway.

![Blimp flying in open sky](stills/04_blimp.png)

**Blimp.** Slow cruise. Nothing under it but sky.

![Controls panel over open sky](stills/05_controls_panel.png)

**Controls.** The panel describes open sky, charge rings and the sky floor.

![Low battery warning while flying in open sky](stills/06_low_battery.png)

**Low battery.** The warning points you at a charge station. The world under the plane is sky.

![Ring Run mission, plane approaching an orange ring](stills/07_mission_ring_run.png)

**Ring Run.** Ring 2 of 8. The course hangs in open sky.

![Pause menu listing the four missions](stills/08_pause_missions.png)

**Pause menu.** Ring Run, Express Delivery, Island Sightseeing and Eco Flight. Island Sightseeing keeps its name. Its stops are sky beacons, and the menu still calls them a lighthouse and wind turbines.

![Plane collecting a route coin in open sky](stills/09_coin_pickup.png)

**Coin.** A route coin, +2 ₿. The default seed places 51 coins. The HUD shows how many you have found.

![Hang glider circling in a thermal column](stills/10_glider_thermal.png)

**Hang glider.** Circling in a thermal. There are no hills and no ridge lift. The sky floor keeps the glider in the air.

![Seaplane charging at the floating Lagoon Dock ring](stills/11_seaplane_dock.png)

**Seaplane.** Charging at the Lagoon Dock, a ring on the sky floor. This replaces `stills/11_seaplane_lagoon.png`, which showed a wooden dock on a lagoon.

## Not in this repo
Build output (`out/`), QA screenshots (`qa/**/*.png`), videos, packaged builds, and Xbox signing certificates are intentionally kept out of git. The README stills in `stills/` are in git.

---
By Matthew "Frog" Finley. All rights reserved.
