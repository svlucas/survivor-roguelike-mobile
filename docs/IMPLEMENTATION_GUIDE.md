# SURVIVOR - GUIA DE IMPLEMENTAÇÃO

## 🎯 Estrutura do Projeto Refatorado

Após as modificações, a estrutura será:

```
survivor/
├── src/
│   ├── index.html                    # Arquivo principal
│   ├── localization/
│   │   ├── i18n.js                  # Motor de i18n
│   │   └── translations.js          # Dicionários (en, pt-br, es, fr)
│   │
│   ├── constants/
│   │   ├── gameConstants.js         # Enums e constantes
│   │   └── eventBus.js              # Observer pattern
│   │
│   ├── services/
│   │   ├── storageManager.js        # Singleton - Persistência
│   │   ├── audioManager.js          # Singleton - Som
│   │   ├── difficultyManager.js     # Gerencia dificuldades
│   │   └── upgradeService.js        # Lógica de upgrades
│   │
│   ├── entities/
│   │   ├── baseEntity.js            # Classe abstrata
│   │   ├── player.js                # Estende BaseEntity
│   │   └── enemy.js                 # Estende BaseEntity
│   │
│   ├── scenes/
│   │   ├── baseScene.js             # Template method pattern
│   │   ├── menuScene.js
│   │   ├── characterSelectScene.js
│   │   ├── gameScene.js
│   │   ├── upgradeScene.js
│   │   ├── gameOverScene.js
│   │   ├── statsScene.js
│   │   ├── settingsScene.js
│   │   └── howToPlayScene.js
│   │
│   ├── utils/
│   │   ├── assetGenerator.js
│   │   ├── logger.js
│   │   └── mathUtils.js
│   │
│   ├── styles/
│   │   └── main.css
│   │
│   └── app.js                       # Inicialização do jogo
│
└── README.md
```

---

## 🚀 Fluxo de Inicialização

### 1. index.html

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SURVIVOR</title>
    <link rel="stylesheet" href="src/styles/main.css">
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.js"></script>
</head>
<body>
    <div id="game"></div>

    <!-- Core -->
    <script src="src/localization/i18n.js"></script>
    <script src="src/localization/translations.js"></script>
    <script src="src/constants/gameConstants.js"></script>
    
    <!-- Services (Singletons) -->
    <script src="src/services/storageManager.js"></script>
    <script src="src/services/audioManager.js"></script>
    <script src="src/services/difficultyManager.js"></script>
    <script src="src/services/upgradeService.js"></script>
    
    <!-- Utils -->
    <script src="src/utils/logger.js"></script>
    <script src="src/utils/assetGenerator.js"></script>
    <script src="src/utils/mathUtils.js"></script>
    
    <!-- Entities -->
    <script src="src/entities/baseEntity.js"></script>
    <script src="src/entities/player.js"></script>
    <script src="src/entities/enemy.js"></script>
    
    <!-- Scenes -->
    <script src="src/scenes/baseScene.js"></script>
    <script src="src/scenes/menuScene.js"></script>
    <script src="src/scenes/characterSelectScene.js"></script>
    <script src="src/scenes/gameScene.js"></script>
    <script src="src/scenes/upgradeScene.js"></script>
    <script src="src/scenes/gameOverScene.js"></script>
    <script src="src/scenes/statsScene.js"></script>
    <script src="src/scenes/settingsScene.js"></script>
    <script src="src/scenes/howToPlayScene.js"></script>
    
    <!-- App -->
    <script src="src/app.js"></script>
</body>
</html>
```

---

## 📝 Exemplos de Implementação

### BaseScene - Template Method Pattern

```javascript
// src/scenes/baseScene.js
class BaseScene extends Phaser.Scene {
    constructor(sceneName) {
        super(sceneName);
    }

    create() {
        // Template method - ordem fixa
        this.setupBackground();
        this.setupUI();
        this.setupInput();
        this.setupEventListeners();
        this.initialize();
    }

    setupBackground() {
        const { width, height } = this.cameras.main;
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK)
            .setOrigin(0.5);
    }

    setupUI() {
        // Sobrescrito por subclasses se necessário
    }

    setupInput() {
        // Sobrescrito por subclasses se necessário
    }

    setupEventListeners() {
        // Sobrescrito por subclasses se necessário
    }

    /**
     * Initialize scene - DEVE ser implementado por subclasses
     * @abstract
     */
    initialize() {
        throw new Error('initialize() must be implemented by subclass');
    }

    /**
     * Translate text using i18n
     * @param {string} key - Translation key
     * @param {Object} params - Interpolation parameters
     * @returns {string} Translated text
     */
    t(key, params = {}) {
        return i18n.t(key, params);
    }

    /**
     * Add localized text with auto-update capability
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} translationKey - i18n key
     * @param {Object} options - Text options
     * @returns {Phaser.GameObjects.Text}
     */
    addLocalizedText(x, y, translationKey, options = {}) {
        const text = this.add.text(x, y, this.t(translationKey), {
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_PRIMARY,
            ...options
        });

        // Armazenar chave para atualizações de idioma
        text.translationKey = translationKey;

        return text;
    }
}
```

### MenuScene - Implementação Real

```javascript
// src/scenes/menuScene.js
class MenuScene extends BaseScene {
    constructor() {
        super('Menu');
    }

    initialize() {
        this.renderMenuContent();
        this.setupButtons();
        this.logAnalytics('menu_opened');
    }

    renderMenuContent() {
        const { width, height } = this.cameras.main;

        // Título
        this.addLocalizedText(width / 2, 80, 'menu.title', {
            fontSize: '72px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN,
            stroke: COLORS.BACKGROUND_DARK,
            strokeThickness: 4
        }).setOrigin(0.5);

        // Subtítulo
        this.addLocalizedText(width / 2, 140, 'menu.subtitle', {
            fontSize: '14px',
            fill: COLORS.TEXT_SECONDARY
        }).setOrigin(0.5);

        // Stats
        const stats = storageManager.getGameStats();
        this.addLocalizedText(width / 2, 190, 'menu.totalGold', {
            fontSize: '12px',
            fill: COLORS.GOLD
        }, { value: stats.totalGold }).setOrigin(0.5);

        this.addLocalizedText(width / 2, 210, 'menu.bestWave', {
            fontSize: '12px',
            fill: COLORS.ACCENT_GREEN
        }, { value: stats.bestWave }).setOrigin(0.5);
    }

    setupButtons() {
        const { width, height } = this.cameras.main;

        // Play button
        this.createButton(
            width / 2,
            280,
            'menu.playButton',
            COLORS.ACCENT_GREEN,
            240,
            70,
            () => this.startNewGame()
        );

        // Settings button
        this.createButton(
            width / 3,
            380,
            'menu.settingsButton',
            COLORS.ACCENT_CYAN,
            90,
            40,
            () => this.scene.start('Settings')
        );

        // Stats button
        this.createButton(
            width / 2,
            380,
            'menu.statsButton',
            COLORS.ACCENT_MAGENTA,
            90,
            40,
            () => this.scene.start('Stats')
        );

        // How to play button
        this.createButton(
            (width * 2) / 3,
            380,
            'menu.howToPlayButton',
            COLORS.ACCENT_CYAN,
            90,
            40,
            () => this.scene.start('HowToPlay')
        );
    }

    /**
     * Create interactive button
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key for label
     * @param {number} color - Button color
     * @param {number} width - Button width
     * @param {number} height - Button height
     * @param {Function} callback - Click handler
     */
    createButton(x, y, labelKey, color, width, height, callback) {
        const button = this.add.rectangle(x, y, width, height, color, 0.9);
        button.setInteractive();

        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Hover effects
        button.on('pointerover', () => {
            button.setFillStyle(color, 1);
            this.tweens.add({
                targets: button,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 150
            });
        });

        button.on('pointerout', () => {
            button.setFillStyle(color, 0.9);
            this.tweens.add({
                targets: button,
                scaleX: 1,
                scaleY: 1,
                duration: 150
            });
        });

        button.on('pointerdown', callback);
    }

    startNewGame() {
        storageManager.addGame();
        this.scene.start('CharacterSelect');
    }

    logAnalytics(event) {
        logger.info(`Analytics: ${event}`);
    }
}
```

### GameScene - Com Dificuldade

```javascript
// src/scenes/gameScene.js
class GameScene extends BaseScene {
    constructor() {
        super('Game');
    }

    init(data) {
        this.selectedCharacter = data.character;
        this.selectedDifficulty = data.difficulty || storageManager.getPreferredDifficulty();
        
        this.difficultyConfig = DIFFICULTY_LEVELS[
            Object.keys(DIFFICULTY_LEVELS).find(
                key => DIFFICULTY_LEVELS[key].key === this.selectedDifficulty
            )
        ];
        
        this.gameState = {
            currentWave: 1,
            currentGold: 0,
            currentTime: 0,
            player: null,
            enemies: []
        };
    }

    initialize() {
        this.createPlayer();
        this.setupEnemyPool();
        this.setupUI();
        this.startWave();
    }

    createPlayer() {
        const characterConfig = CHARACTER_STATS[this.selectedCharacter];
        const playerConfig = {
            ...characterConfig,
            maxHealth: characterConfig.baseHealth,
            attack: characterConfig.baseAttack,
            speed: characterConfig.baseSpeed,
            displaySize: GAME_CONFIG.PLAYER_SIZE
        };

        this.gameState.player = new Player(
            this,
            GAME_CONFIG.WORLD_WIDTH / 2,
            GAME_CONFIG.WORLD_HEIGHT / 2,
            `player_${this.selectedCharacter}`,
            playerConfig
        );
    }

    setupEnemyPool() {
        this.enemies = this.physics.add.group();
    }

    setupUI() {
        const { width, height } = this.cameras.main;

        this.hpText = this.addLocalizedText(10, 10, 'gameplay.hp', {
            fontSize: '12px'
        });

        this.goldText = this.addLocalizedText(width - 10, 10, 'gameplay.gold', {
            fontSize: '12px',
            fill: COLORS.GOLD
        }).setOrigin(1, 0);

        this.waveText = this.addLocalizedText(width / 2, 10, 'gameplay.wave', {
            fontSize: '14px',
            fill: COLORS.ACCENT_GREEN,
            fontStyle: 'bold'
        }).setOrigin(0.5, 0);

        this.updateUIText();
    }

    startWave() {
        const waveData = this.calculateWaveData();
        
        for (let i = 0; i < waveData.enemyCount; i++) {
            this.time.delayedCall(
                i * this.difficultyConfig.enemySpawnDelayMs,
                () => this.spawnEnemy(waveData)
            );
        }
    }

    /**
     * Calculate wave difficulty based on difficulty level
     * @returns {Object} Wave configuration
     */
    calculateWaveData() {
        const baseCount = this.difficultyConfig.initialEnemyCount;
        const scaling = this.difficultyConfig.waveEnemyScaling;
        const enemyCount = Math.floor(baseCount + (this.gameState.currentWave - 1) * scaling);

        return {
            enemyCount,
            enemyHealthMultiplier: this.difficultyConfig.enemyHealthMultiplier,
            enemyDamageMultiplier: this.difficultyConfig.enemyDamageMultiplier,
            goldMultiplier: this.difficultyConfig.goldRewardMultiplier
        };
    }

    spawnEnemy(waveData) {
        const enemyType = this.selectRandomEnemyType();
        const enemyDef = ENEMY_DEFINITIONS[enemyType];

        const enemyConfig = {
            ...enemyDef,
            maxHealth: enemyDef.baseHealth * waveData.enemyHealthMultiplier,
            attack: enemyDef.baseAttack * waveData.enemyDamageMultiplier,
            speed: enemyDef.baseSpeed,
            gold: Math.floor(enemyDef.baseGold * waveData.goldMultiplier),
            displaySize: GAME_CONFIG.ENEMY_SIZE
        };

        const x = Phaser.Math.Between(50, GAME_CONFIG.WORLD_WIDTH - 50);
        const y = Phaser.Math.Between(50, GAME_CONFIG.WORLD_HEIGHT - 50);

        const enemy = new Enemy(
            this,
            x,
            y,
            `enemy_${enemyType}`,
            enemyConfig
        );

        this.enemies.add(enemy);
        eventBus.emit(GAME_EVENTS.ENEMY_SPAWNED, { enemy });
    }

    selectRandomEnemyType() {
        const types = Object.keys(ENEMY_DEFINITIONS);
        return types[Phaser.Math.Between(0, types.length - 1)];
    }

    updateUIText() {
        const player = this.gameState.player;
        
        this.hpText.setText(
            this.t('gameplay.hp', {
                current: Math.max(0, Math.floor(player.getHealth())),
                max: Math.floor(player.getMaxHealth())
            })
        );

        this.goldText.setText(
            this.t('gameplay.gold', { value: this.gameState.currentGold })
        );

        this.waveText.setText(
            this.t('gameplay.wave', { number: this.gameState.currentWave })
        );
    }

    update() {
        if (!this.gameState.player || this.gameState.player.isDead()) {
            return;
        }

        this.gameState.player.update();
        this.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                enemy.update();
            }
        });

        this.updateUIText();
    }
}
```

---

## 🌍 Mudando Idioma em Tempo de Execução

```javascript
// Em SettingsScene:
switchLanguage(languageCode) {
    i18n.setLanguage(languageCode);
    
    // Atualizar todos os textos de i18n na cena atual
    this.scene.restart();
    
    // Ou atualizar apenas os textos (mais eficiente):
    this.updateLocalizedTexts();
}

updateLocalizedTexts() {
    this.children.list.forEach(child => {
        if (child instanceof Phaser.GameObjects.Text && child.translationKey) {
            child.setText(i18n.t(child.translationKey));
        }
    });
}
```

---

## 📊 Resumo de Mudanças

✅ **Clean Code:**
- Nomenclatura consistente
- JSDoc em todos os métodos públicos
- Design Patterns (Singleton, Observer, Factory, Strategy, Template Method)
- SOLID principles

✅ **Internacionalização:**
- i18n engine com 4 idiomas (EN, PT-BR, ES, FR)
- Suporte a interpolação de parâmetros
- Fallback automático para idioma padrão
- Persistência de preferência de idioma

✅ **Dificuldades:**
- 3 níveis: Easy, Hard, Hell
- Multiplicadores para inimigos (HP, dano)
- Scaling diferente por dificuldade
- Recompensas ajustadas

✅ **Sem Monetização:**
- Nenhuma loja in-game
- Sem compras de moeda premium
- Venda única, atualizações grátis

---

**Próximo Passo:** Implementar as cenas e entities seguindo este padrão!
