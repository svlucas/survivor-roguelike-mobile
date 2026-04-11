# Just Survive

A top-down survivor roguelite built with Phaser 3.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

---

## 🎮 Play

Open `index.html` in any modern browser — no build step required.

### Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## 🎯 How to Play

* **WASD** or **Arrow keys** to move
* On mobile, use the **virtual joystick** (bottom corner — side configurable in Settings)
* Your hero **shoots automatically** toward the nearest enemy
* Kill enemies to collect coins
* Spend coins on **power-ups** as you progress
* Reach waves 5, 10, 15, 20… to face bosses

---

## 👾 Enemies

| Enemy       | Behaviour                                |
| ----------- | ---------------------------------------- |
| **Walker**  | Steadily walks toward you                |
| **Shooter** | Keeps distance and fires projectiles     |
| **Charger** | Charges at you in sudden bursts of speed |

---

## 🔥 Bosses

| Boss         | Wave | Ability                             |
| ------------ | ---- | ----------------------------------- |
| **Titan**    | 5    | Radial projectile burst             |
| **Specter**  | 10   | Scaling fan projectiles             |
| **Infernal** | 15   | Summons minions + rapid-fire attack |

---

## 🎮 Modes

| Mode      | Description                                             |
| --------- | ------------------------------------------------------- |
| **Waves** | Clear each wave before the next begins                  |
| **Timed** | Enemies spawn continuously — survive as long as you can |

---

## ⭐ Power-ups

Collect coins to unlock upgrades. Each offer presents 3 random choices — the selected upgrade will not appear in the next offer.

| Power-up     | Effect                  |
| ------------ | ----------------------- |
| ❤️ Heal      | Restore 30 HP           |
| 💖 Max HP    | +20 max HP and heal 10  |
| ⚡ Speed      | +20% movement speed     |
| 🔫 Fire Rate | −20% time between shots |
| 💥 Damage    | +30% projectile damage  |

---

## ⚙️ Settings

| Option       | Description                                  |
| ------------ | -------------------------------------------- |
| **Language** | Português / English                          |
| **HUD**      | Show or hide the in-game heads-up display    |
| **Quality**  | Smooth (linear) or Sharp (nearest-neighbour) |
| **Font**     | Audiowide or Share Tech Mono                 |
| **Joystick** | Left or right side (mobile only)             |

---

## 🛠 Tech

* [Phaser 3.55](https://phaser.io/) — game engine
* Procedural pixel art — no external assets
* Single HTML file — no dependencies, no build tools

---

## 🤖 AI Assistance

Parts of this project were developed with the assistance of AI tools (Claude by Anthropic).
The code has been reviewed, and integrated by the author.

---

## 📜 License

Copyright (C) 2024 svlucas

This program is free software: you can redistribute it and/or modify it under the terms of the **GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version**.

This program is distributed in the hope that it will be useful, but **without any warranty**; without even the implied warranty of merchantability or fitness for a particular purpose. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see <https://www.gnu.org/licenses/>.