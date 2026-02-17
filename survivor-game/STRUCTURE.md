# SURVIVOR - Project Structure

Complete file structure and organization of the SURVIVOR Roguelite game.

## 📂 Directory Tree

```
survivor-game/
│
├── 📄 README.md                    # Main project readme
├── 📄 SETUP.md                     # Setup & installation guide
├── 📄 STRUCTURE.md                 # This file
├── 📄 package.json                 # Project metadata
├── 📄 .gitignore                   # Git ignore rules
│
├── 📁 public/                      # Web entry point
│   └── 📄 index.html              # Main HTML file (OPEN THIS!)
│
├── 📁 src/                         # Source code (28 files)
│   ├── 📄 app.js                  # Main Phaser game config
│   │
│   ├── 📁 constants/               # Game definitions (4 files)
│   │   ├── gameConstants.js        # Colors, sizes, stats
│   │   ├── enemyDefinitions.js     # 9 enemy types
│   │   ├── bossDefinitions.js      # 3 boss types
│   │   └── powerUpDefinitions.js   # 11 power-ups
│   │
│   ├── 📁 services/                # Singleton services (5 files)
│   │   ├── storageManager.js       # Save/load game data
│   │   ├── gameConfigManager.js    # Game settings
│   │   ├── assetManager.js         # Asset loading + fallback
│   │   ├── difficultyProgressionManager.js  # Difficulty scaling
│   │   └── achievementManager.js   # Achievement system
│   │
│   ├── 📁 entities/                # Game objects (5 files)
│   │   ├── baseEntity.js           # Base class for all entities
│   │   ├── player.js               # Player character
│   │   ├── enemy.js                # Enemy AI (3 types)
│   │   ├── projectile.js           # Projectiles
│   │   └── coin.js                 # Collectible coins
│   │
│   ├── 📁 scenes/                  # Game scenes (12 files)
│   │   ├── baseScene.js            # Base class for all scenes
│   │   ├── menuScene.js            # Main menu
│   │   ├── settingsScene.js        # Settings menu
│   │   ├── gameStartScene.js       # Game configuration
│   │   ├── characterSelectScene.js # Character selection
│   │   ├── gameScene.js            # Main gameplay
│   │   ├── upgradeScene.js         # Power-up selection
│   │   ├── gameOverScene.js        # Game over screen
│   │   ├── statsScene.js           # Statistics display
│   │   ├── howToPlayScene.js       # Tutorial
│   │   ├── creditsScene.js         # Credits
│   │   └── achievementsScene.js    # Achievements
│   │
│   ├── 📁 localization/            # i18n translations (3 files)
│   │   ├── i18n.js                 # i18n engine
│   │   ├── translations.js         # 4 languages base
│   │   └── sceneTranslations.js    # Scene-specific translations
│   │
│   └── 📁 utils/                   # Utilities (empty, reserved)
│
├── 📁 assets/                      # Game assets (placeholder)
│   ├── 📁 sprites/
│   │   ├── 📁 players/             # Player sprites (40x40)
│   │   │   ├── warrior.png
│   │   │   ├── mage.png
│   │   │   └── assassin.png
│   │   │
│   │   ├── 📁 enemies/             # Enemy sprites (32-56x32-56)
│   │   │   ├── goblin.png
│   │   │   ├── zombie.png
│   │   │   ├── skeleton.png
│   │   │   ├── wolf.png
│   │   │   ├── goblin_archer.png
│   │   │   ├── orc.png
│   │   │   ├── knight.png
│   │   │   ├── mage.png
│   │   │   ├── demon.png
│   │   │   ├── golem.png
│   │   │   ├── imp.png
│   │   │   └── elemental.png
│   │   │
│   │   ├── 📁 bosses/              # Boss sprites (64x64)
│   │   │   ├── forest_guardian.png
│   │   │   ├── stone_titan.png
│   │   │   └── infernal_lord.png
│   │   │
│   │   ├── 📁 projectiles/         # Projectile sprites (8x8)
│   │   │   ├── projectile_basic.png
│   │   │   ├── projectile_ranged.png
│   │   │   └── projectile_boss.png
│   │   │
│   │   └── 📁 effects/             # Effect sprites
│   │       ├── effect_hit.png
│   │       ├── effect_death.png
│   │       ├── effect_heal.png
│   │       ├── effect_levelup.png
│   │       ├── particle_blood.png
│   │       ├── particle_magic.png
│   │       └── particle_gold.png
│   │
│   ├── 📁 backgrounds/             # Background tilesets
│   │   ├── tileset_grass.png
│   │   ├── tileset_stone.png
│   │   └── tileset_lava.png
│   │
│   └── 📁 ui/                      # UI sprites
│       ├── ui_heart.png
│       ├── ui_sword.png
│       ├── ui_shield.png
│       ├── ui_coin.png
│       └── ui_upgrade_bg.png
│
└── 📁 docs/                        # Documentation (21 files)
    ├── ASSET_SYSTEM_GUIDE.md
    ├── CLEAN_CODE_ARCHITECTURE.md
    ├── DIFFICULTY_PROGRESSION_COMPLETE.md
    ├── ENEMIES_AND_BOSSES_STRUCTURE.md
    ├── ENTITY_CLASSES_INTEGRATION.md
    ├── GAMEPLAY_SYSTEM_COMPLETE.md
    ├── GAMESCENE_INTEGRATION.md
    ├── IMPLEMENTATION_GUIDE.md
    ├── INTEGRATION_GUIDE_4_SCENES.md
    ├── MENU_FEATURES_SUGGESTIONS.md
    ├── Menu_UI_Guide.md
    ├── Phaser3_Implementation_Guide.md
    ├── README_Phaser.md
    ├── Roguelite_Art_Guide.md
    ├── Roguelite_Mobile_Design_Document.md
    ├── Roguelite_Technical_Guide.md
    ├── SETTINGS_AND_GAME_INTEGRATION.md
    ├── Survivor_GameScene_Integration.md
    ├── UPGRADE_GAMEOVER_INTEGRATION.md
    └── ... and more
```

## 📊 File Statistics

```
Total Files:        54
- Source Code:      28 (.js)
- Documentation:    21 (.md)
- Config:           3 (.json, .html, .gitignore)
- Assets:           (placeholder - add your own)

Total Lines of Code: ~12,000+
Languages:          4 (EN, PT-BR, ES, FR)
```

## 🎯 Key Files & Their Purpose

### Entry Point
- **`public/index.html`** - Opens this to play the game

### Game Configuration
- **`src/app.js`** - Creates Phaser game instance
- **`package.json`** - Project metadata

### Game Core
- **`src/constants/`** - All game definitions
- **`src/entities/`** - Game objects
- **`src/scenes/`** - Game screens
- **`src/services/`** - Singleton managers
- **`src/localization/`** - Translations

### Documentation
- **`README.md`** - Start here
- **`SETUP.md`** - Installation guide
- **`docs/`** - Detailed documentation

## 🔗 Code Dependencies

```
index.html
    ↓ (loads via <script> tags)
app.js
    ├── Phaser 3 (from CDN)
    ├── Constants (gameConstants, enemyDefinitions, etc)
    ├── Services (storage, config, asset managers)
    ├── Entities (baseEntity, player, enemy, etc)
    ├── Scenes (baseScene, menuScene, gameScene, etc)
    └── Localization (i18n, translations)
```

## 📦 Module Relationships

```
App (Phaser Game)
├─ Services (Singletons)
│  ├─ StorageManager
│  ├─ GameConfigManager
│  ├─ AssetManager
│  ├─ DifficultyProgressionManager
│  └─ AchievementManager
│
├─ Scenes (Game Screens)
│  ├─ BaseScene (parent class)
│  ├─ MenuScene
│  ├─ GameScene
│  ├─ UpgradeScene
│  └─ ... 8 more scenes
│
├─ Entities (Game Objects)
│  ├─ BaseEntity (parent class)
│  ├─ Player
│  ├─ Enemy
│  ├─ Projectile
│  └─ Coin
│
└─ Constants (Data)
   ├─ gameConstants
   ├─ enemyDefinitions
   ├─ bossDefinitions
   └─ powerUpDefinitions
```

## 🚀 Quick Navigation

### For Game Development
- Start in: `src/scenes/gameScene.js`
- Change rules: `src/constants/`
- Add features: Create in `src/utils/`

### For Customization
- Change sprites: Add to `assets/sprites/`
- Change text: Edit `src/localization/`
- Change difficulty: Edit `src/constants/gameConstants.js`

### For Learning
- Architecture: Read `docs/CLEAN_CODE_ARCHITECTURE.md`
- Game mechanics: Read `docs/GAMEPLAY_SYSTEM_COMPLETE.md`
- Implementation: Read `docs/IMPLEMENTATION_GUIDE.md`

## 📝 Documentation Map

```
README.md
├── Features
├── Quick Start
├── Project Structure
├── How to Play
├── Configuration
└── Contributing

SETUP.md
├── Prerequisites
├── Quick Start (Python/Node.js)
├── Project Structure
├── Customization
├── Deploy Online
└── Troubleshooting

docs/CLEAN_CODE_ARCHITECTURE.md
├── Design Patterns
├── SOLID Principles
├── Naming Conventions
├── Code Standards
└── Best Practices

docs/GAMEPLAY_SYSTEM_COMPLETE.md
├── Game Flow
├── Difficulty Settings
├── Enemies & Bosses
├── Power-ups (11 types)
└── Game Modes (Waves/Survival)

... and 16+ more documentation files
```

## 💾 Storage & Persistence

Files stored in `localStorage`:

```
localStorage
├── survivor_gold
├── survivor_best_wave
├── survivor_total_kills
├── survivor_games_played
├── survivor_total_playtime
├── survivor_achievements
├── survivor_language
├── survivor_difficulty_preference
├── survivor_available_powerups
├── survivor_available_enemies
└── survivor_coin_randomness
```

## 🎨 Asset Placeholder Structure

Assets folder is a placeholder. Add your own sprites:

```
assets/sprites/
├── players/
│   └── Copy 40x40 PNG sprites here
├── enemies/
│   └── Copy 32-56x32-56 PNG sprites here
├── bosses/
│   └── Copy 64x64 PNG sprites here
├── projectiles/
│   └── Copy 8x8 PNG sprites here
└── effects/
    └── Copy effect sprites here
```

**Note**: Game has fallback procedural generation if sprites are missing!

## 🔄 Development Workflow

```
1. Clone repository
2. Edit files in src/
3. Save changes
4. Refresh browser
5. Test game
6. Commit changes
7. Push to GitHub
8. Deploy (GitHub Pages, Netlify, etc)
```

## 📚 Quick References

- **Add new scene**: Create file in `src/scenes/`, extend `BaseScene`
- **Add new enemy**: Add definition to `src/constants/enemyDefinitions.js`
- **Add new power-up**: Add definition to `src/constants/powerUpDefinitions.js`
- **Add translation**: Edit `src/localization/translations.js`
- **Change colors**: Edit `COLORS` in `src/constants/gameConstants.js`
- **Add sprite**: Place PNG in `assets/sprites/`

---

**Total Project Size**: ~1.5 MB (with Phaser)  
**Status**: ✅ Production Ready  
**Last Updated**: February 17, 2026  
**Version**: 1.0.0
