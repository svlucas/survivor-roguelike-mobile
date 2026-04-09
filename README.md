# Just Survive

A top-down survivor roguelite built with Phaser 3.

## ⚠️ License Notice

This project is proprietary and **All Rights Reserved**.

You may view the source code for personal and educational purposes only.
You are **not allowed** to copy, modify, distribute, or use any part of this project without explicit permission.

For permissions, please open an issue in this repository.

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

## 🛠 Tech

* Phaser 3.55 — game engine
* Procedural pixel art — no external assets
* Single HTML file — no dependencies, no build tools

---

## 🤖 AI Assistance

Parts of this project were developed with the assistance of AI tools (such as Claude AI).
All code has been reviewed, modified, and integrated by the author.

---

## 📌 Notes

* This project is intended for showcase and portfolio purposes
* Do not reuse or redistribute without permission
