# SURVIVOR - Roguelite Game

A Vampire Survivors-style roguelite game built with **Phaser 3** and vanilla JavaScript.

![Version](https://img.shields.io/badge/version-1.0.0-green)
![Phaser](https://img.shields.io/badge/phaser-3.55.2-blue)
![License](https://img.shields.io/badge/license-MIT-yellow)
![Languages](https://img.shields.io/badge/languages-4-brightgreen)

## 🎮 About

SURVIVOR is a fast-paced roguelite game where you fight endless waves of enemies, collect power-ups, and fight to reach new records. Choose from 3 unique characters, survive as long as you can, and unlock achievements!

### Features

✅ **Multiple Game Modes**
- **Waves Mode**: Fixed waves with strategic upgrades
- **Survival Mode**: Endless enemies with increasing difficulty

✅ **3 Unique Characters**
- Warrior (High HP, Balanced)
- Mage (High Intelligence, Fast Attacks)
- Assassin (Fast, High Damage)

✅ **11 Powerful Power-ups**
- Health Restore
- Health Regeneration
- Collection Area Expansion
- Attack Speed Boost
- Rear Projectiles
- Protective Spheres
- Damage Boost
- Secondary Attack
- Temporary Shield
- Side Projectiles
- Extra Life

✅ **9 Unique Enemies** (3 Behavioral Types)
- Advance Only: Pure melee attackers
- Ranged Attack: Projectile-based enemies
- Rush Attack: Fast charging enemies

✅ **3 Epic Bosses**
- Forest Guardian
- Stone Titan
- Infernal Lord

✅ **Full Internationalization**
- English
- Português Brasileiro
- Español
- Français

✅ **Achievement System**
- 13 unlockable achievements
- Progressive gold rewards

✅ **Flexible Difficulty Settings**
- Easy: 30% weaker enemies
- Hard: Balanced gameplay (default)
- Hell: 50% stronger enemies

---

## 🚀 Quick Start

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 (for local server) OR Node.js

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/survivor-game.git
cd survivor-game
```

2. **Run a local server**

```bash
# Using Python 3
python3 -m http.server 8000

# Or using Node.js (http-server)
npx http-server

# Or using Python 2
python -m SimpleHTTPServer 8000
```

3. **Open in browser**

```
http://localhost:8000
```

---

## 📁 Project Structure

```
survivor-game/
├── public/                          # Web assets
│   └── index.html                   # Main entry point
│
├── src/                             # Source code
│   ├── app.js                       # Main application
│   ├── constants/                   # Game constants
│   │   ├── gameConstants.js
│   │   ├── enemyDefinitions.js
│   │   ├── bossDefinitions.js
│   │   └── powerUpDefinitions.js
│   ├── services/                    # Singleton services
│   │   ├── storageManager.js
│   │   ├── gameConfigManager.js
│   │   ├── assetManager.js
│   │   ├── difficultyProgressionManager.js
│   │   └── achievementManager.js
│   ├── entities/                    # Game entities
│   │   ├── baseEntity.js
│   │   ├── player.js
│   │   ├── enemy.js
│   │   ├── projectile.js
│   │   └── coin.js
│   ├── scenes/                      # Game scenes
│   │   ├── baseScene.js             # Base class
│   │   ├── menuScene.js
│   │   ├── gameScene.js             # Main gameplay
│   │   ├── upgradeScene.js
│   │   ├── gameOverScene.js
│   │   ├── settingsScene.js
│   │   ├── statsScene.js
│   │   ├── howToPlayScene.js
│   │   ├── creditsScene.js
│   │   ├── achievementsScene.js
│   │   ├── gameStartScene.js
│   │   ├── characterSelectScene.js
│   │   └── ...
│   ├── localization/                # i18n translations
│   │   ├── i18n.js
│   │   ├── translations.js
│   │   └── sceneTranslations.js
│   └── utils/                       # Utilities
│
├── assets/                          # Game assets (placeholder)
│   ├── sprites/
│   │   ├── players/
│   │   ├── enemies/
│   │   ├── bosses/
│   │   ├── projectiles/
│   │   └── effects/
│   ├── backgrounds/
│   └── ui/
│
├── docs/                            # Documentation
│   └── ...
│
├── README.md                        # This file
├── package.json                     # Project metadata
└── .gitignore                       # Git ignore rules

```

---

## 🎮 How to Play

1. **Start Game**: Click "PLAY" on the main menu
2. **Configure**: Choose difficulty, game mode, and map size
3. **Select Character**: Pick your hero (Warrior, Mage, or Assassin)
4. **Fight**: Use WASD or Arrow keys to move
5. **Collect**: Walk over coins to collect them
6. **Upgrade**: When you have enough coins, select a power-up
7. **Survive**: Defeat enemies and reach new records!

### Controls

| Input | Action |
|-------|--------|
| **WASD / Arrow Keys** | Move |
| **Mouse / Touch** | Move (mobile) |
| **Space** | Manual attack (optional) |
| **1, 2, 3** | Select upgrade quickly |

---

## 🎨 Adding Custom Assets

### Sprites

Place your custom sprites in the `assets/` folder:

```
assets/
├── sprites/
│   ├── players/
│   │   ├── warrior.png (40x40)
│   │   ├── mage.png
│   │   └── assassin.png
│   ├── enemies/
│   │   ├── goblin.png (32x32)
│   │   ├── zombie.png
│   │   ├── skeleton.png
│   │   ├── wolf.png (40x40)
│   │   └── ...
│   ├── bosses/
│   │   ├── forest_guardian.png (64x64)
│   │   ├── stone_titan.png
│   │   └── infernal_lord.png
│   ├── projectiles/
│   │   ├── projectile_basic.png (8x8)
│   │   ├── projectile_ranged.png
│   │   └── projectile_boss.png
│   └── effects/
│       ├── effect_hit.png
│       ├── effect_death.png
│       └── particles/
└── backgrounds/
    ├── tileset_grass.png
    ├── tileset_stone.png
    └── tileset_lava.png
```

**Important**: If sprites aren't found, the game uses automatic procedural generation as fallback!

---

## 🔧 Configuration

### Game Constants (`src/constants/gameConstants.js`)

Customize gameplay parameters:

```javascript
DIFFICULTY_LEVELS = {
    EASY: { healthMult: 0.7, attackMult: 0.6, ... },
    HARD: { healthMult: 1.0, attackMult: 1.0, ... },
    HELL: { healthMult: 1.5, attackMult: 1.4, ... }
};

CHARACTER_STATS = {
    WARRIOR: { baseHealth: 100, baseAttack: 10, ... },
    MAGE: { baseHealth: 60, baseAttack: 15, ... },
    ASSASSIN: { baseHealth: 75, baseAttack: 18, ... }
};
```

### Difficulty

Each game mode has different difficulty progression:

- **Waves Mode**: Enemies per wave increases each wave
- **Survival Mode**: Enemies spawn continuously, difficulty increases every 60 seconds

---

## 📊 Game Statistics

The game tracks:

- Games played
- Best wave reached
- Total enemies defeated
- Total gold collected
- Total playtime
- Achievements unlocked

All stats are saved locally in the browser's localStorage.

---

## 🏗️ Architecture

### Design Patterns Used

- **Singleton**: StorageManager, GameConfigManager, AssetManager
- **Observer**: EventBus for decoupled communication
- **Factory**: Random enemy/power-up selection
- **Strategy**: Difficulty progression
- **Template Method**: BaseScene for scene lifecycle

### Code Quality

- Clean Code principles
- JSDoc documentation
- Private fields for encapsulation
- SOLID principles
- No hardcoded values (all in constants)

---

## 📦 Dependencies

- **Phaser 3.55.2**: Game framework (CDN)
- **Vanilla JavaScript**: No additional dependencies

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+
- Mobile browsers (iOS Safari 11+, Chrome Android)

---

## 🎯 Future Features

- [ ] Sound effects and music
- [ ] More enemies and bosses
- [ ] Leaderboard system
- [ ] Multiplayer mode
- [ ] More power-ups
- [ ] Cosmetic upgrades
- [ ] Story mode
- [ ] Daily challenges

---

## 🐛 Known Issues

- Sprites are procedurally generated if custom assets not provided
- Performance may vary on low-end devices

---

## 📝 Documentation

See `/docs` folder for detailed documentation:

- `CLEAN_CODE_ARCHITECTURE.md` - Architecture overview
- `GAMEPLAY_SYSTEM_COMPLETE.md` - Game mechanics
- `DIFFICULTY_PROGRESSION_COMPLETE.md` - Difficulty system
- `ASSET_SYSTEM_GUIDE.md` - Asset management
- And more...

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👤 Author

Created with ❤️ for roguelite game lovers.

---

## 🙏 Acknowledgments

- Inspired by Vampire Survivors, Nuclear Throne, and Enter the Gungeon
- Built with Phaser 3 framework
- Community feedback and contributions

---

## 📮 Feedback & Support

- 🐛 **Report bugs**: Open an GitHub issue
- 💡 **Suggest features**: Discussions tab
- 💬 **Questions**: GitHub Discussions

---

**Happy surviving!** 🎮

Last Updated: February 17, 2026  
Version: 1.0.0
