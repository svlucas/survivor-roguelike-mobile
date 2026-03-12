# Just Survive

A top-down survivor roguelite built with Phaser 3.

## Play

Open `index.html` in any modern browser — no build step required.

### Run locally
```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🎯 How to Play

- **WASD** or **Arrow keys** to move
- Your hero **shoots automatically** toward the nearest enemy
- Kill enemies to collect coins
- Spend coins on **power-ups** as you progress
- Reach waves 5, 10, 15, 20… to face bosses!

## 👾 Enemies

| Enemy | Behaviour |
|---|---|
| **Walker** | Steadily walks toward you |
| **Shooter** | Keeps distance and fires projectiles |
| **Charger** | Charges at you in sudden bursts of speed |

## 🔥 Bosses

| Boss | Wave | Ability |
|---|---|---|
| **Titan** | 5 | Radial projectile burst |
| **Specter** | 10 | Scaling fan projectiles |
| **Infernal** | 15 | Summons minions + rapid-fire attack |

## 🎮 Modes

| Mode | Description |
|---|---|
| **Waves** | Clear each wave before the next begins |
| **Timed** | Enemies spawn continuously — survive as long as you can |

## ⭐ Power-ups

Collect coins to unlock upgrades. Each power-up offer shows 3 random choices — the one you pick won't appear again in the next offer.

| Power-up | Effect |
|---|---|
| ❤️ Heal | Restore 30 HP |
| 💖 Max HP | +20 max HP and heal 10 |
| ⚡ Speed | +20% movement speed |
| 🔫 Fire Rate | −20% time between shots |
| 💥 Damage | +30% projectile damage |

## Tech

- [Phaser 3.55](https://phaser.io/) — game engine
- Pixel art sprites — fully procedural, no external assets
- Single HTML file — zero dependencies, zero build tools
