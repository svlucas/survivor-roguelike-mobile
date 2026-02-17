# INTEGRAÇÃO - SETTINGS E GAME SYSTEM

## 📋 Arquivos Criados

### Core Services:
1. **gameConfigManager.js** - Gerenciador centralizado de configurações (Singleton)
2. **powerUpDefinitions.js** - Definições de todos os 11 power-ups

### Scenes:
3. **settingsScene.js** - Menu de configurações com 6 opções

---

## 🔗 Integração no index.html

### Ordem de Carregamento (CRÍTICO):

```html
<!-- CONFIGURAÇÃO NO COMEÇO -->
<script src="src/constants/gameConstants.js"></script>
<script src="src/constants/powerUpDefinitions.js"></script>

<!-- SERVICES (Singletons) -->
<script src="src/services/storageManager.js"></script>
<script src="src/services/gameConfigManager.js"></script>
<script src="src/services/achievementManager.js"></script>
<script src="src/services/audioManager.js"></script>

<!-- LOCALIZATION -->
<script src="src/localization/i18n.js"></script>
<script src="src/localization/translations.js"></script>
<script src="src/localization/sceneTranslations.js"></script>

<!-- SCENES (Herdam de BaseScene) -->
<script src="src/scenes/baseScene.js"></script>
<script src="src/scenes/menuScene.js"></script>
<script src="src/scenes/settingsScene.js"></script>
<script src="src/scenes/characterSelectScene.js"></script>
<!-- Próximas: gameStartScene.js, gameScene.js, etc -->
```

---

## ⚙️ Config do Phaser Game

```javascript
const config = {
    type: Phaser.AUTO,
    width: 512,
    height: 512,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        parent: 'game'
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        BootScene,
        MenuScene,
        SettingsScene,           // ← NOVO
        CharacterSelectScene,
        // GameStartScene,       // ← Em breve
        // GameScene,            // ← Em breve
        // UpgradeScene,         // ← Em breve
        // GameOverScene,        // ← Em breve
        StatsScene,
        HowToPlayScene,
        CreditsScene,
        AchievementsScene
    ]
};
```

---

## 📊 SETTINGS SCENE - Detalhes

### Layout (Ordem de Conforto):

```
SETTINGS

1. SOUND TOGGLE (⭐⭐⭐ IMPORTANTE)
   ├─ Status visual (●)
   ├─ Toggle button
   └─ Salva em storageManager

2. LANGUAGE SELECTION (⭐⭐⭐ IMPORTANTE)
   ├─ [English] [Português] [Español] [Français]
   └─ Destaca idioma atual

3. DIFFICULTY PREFERENCE (⭐⭐ MÉDIO)
   ├─ [Easy] [Hard] [Hell]
   └─ Padrão para novo jogo

4. CUSTOMIZE POWER-UPS (⭐⭐ MÉDIO)
   ├─ Descrição
   └─ [EDIT] → Abre PowerUpsEditorScene

5. CUSTOMIZE ENEMIES (⭐⭐ MÉDIO)
   ├─ Descrição
   └─ [EDIT] → Abre EnemiesEditorScene

6. COIN RANDOMNESS SLIDER (⭐ AVANÇADO)
   ├─ Slider interativo (0-100%)
   └─ Exibe porcentagem

7. CLEAR HISTORY (⚠️ DESTRUTIVO)
   ├─ Aviso em vermelho
   └─ [CLEAR] → Pede confirmação
```

### Implementação de Features:

#### 1. Sound Toggle
```javascript
// Get current state
const soundEnabled = storageManager.isSoundEnabled();

// Toggle
button.on('pointerdown', () => {
    storageManager.setSoundEnabled(!soundEnabled);
    eventBus.emit('sound-toggled', { enabled: !soundEnabled });
    this.scene.restart();
});
```

#### 2. Language Selection
```javascript
const languages = i18n.getSupportedLanguages();
// ['en', 'pt-br', 'es', 'fr']

languages.forEach(lang => {
    button.on('pointerdown', () => {
        i18n.setLanguage(lang);
        eventBus.emit('language-changed', { language: lang });
        this.scene.restart();
    });
});
```

#### 3. Difficulty Selection
```javascript
const difficulties = Object.values(DIFFICULTY_LEVELS);
// [EASY, HARD, HELL]

button.on('pointerdown', () => {
    storageManager.setPreferredDifficulty(difficulty.key);
    eventBus.emit('difficulty-changed', { difficulty: difficulty.key });
});
```

#### 4. Power-ups Editor
```javascript
// Launch PowerUpsEditorScene
button.on('pointerdown', () => {
    this.scene.launch('PowerUpsEditor', { returnScene: 'Settings' });
    this.scene.pause();
});

// PowerUpsEditorScene exibe checkboxes para cada power-up:
// ☑ Health Restore
// ☑ Health Regen
// ☑ Collection Area
// ☑ Attack Speed
// ☑ Projectile Rear
// etc...
```

#### 5. Enemies Editor
```javascript
// Similar a Power-ups
button.on('pointerdown', () => {
    this.scene.launch('EnemiesEditor', { returnScene: 'Settings' });
    this.scene.pause();
});
```

#### 6. Coin Randomness Slider
```javascript
// Slider renderizado com track + knob
// Arrastar ou clicar para ajustar
renderSlider(x, y, width, 0, 100, initialValue, (value) => {
    gameConfig.setCoinDropRandomness(value);
});
```

#### 7. Clear History
```javascript
button.on('pointerdown', () => {
    this.showConfirmation(
        'settings.clearHistoryConfirm',
        () => {
            storageManager.clearAllData(true);
            achievementManager.clearAll();
            this.scene.restart();
        }
    );
});
```

---

## 🎮 GAME CONFIG MANAGER - API

### Métodos Disponíveis:

```javascript
// Power-ups
gameConfig.getAvailablePowerUps();        // Array de IDs
gameConfig.isPowerUpAvailable('health_restore');  // boolean
gameConfig.setAvailablePowerUps([...]);   // Salva
gameConfig.togglePowerUp('projectile_rear');  // Toggle

// Enemies
gameConfig.getAvailableEnemies();         // Array de IDs
gameConfig.isEnemyAvailable('goblin');    // boolean
gameConfig.setAvailableEnemies([...]);    // Salva
gameConfig.toggleEnemy('knight');         // Toggle

// Coin Randomness
gameConfig.getCoinDropRandomness();       // 0-100
gameConfig.setCoinDropRandomness(75);     // Salva
gameConfig.calculateCoinMultiplier();     // 1, 2, ou 3

// Map Configuration
gameConfig.getMapSize();                  // 'small', 'medium', 'large'
gameConfig.setMapSize('large');           // Salva
gameConfig.getMapDimensions();            // { width, height }
gameConfig.shouldGenerateObstacles();     // boolean
gameConfig.getObstacleDensity();          // 0-100%

// Game Mode
gameConfig.getGameMode();                 // 'waves' ou 'survival'
gameConfig.setGameMode('survival');       // Salva
gameConfig.isWavesMode();                 // boolean
gameConfig.isSurvivalMode();              // boolean

// Difficulty
gameConfig.getDifficulty();               // 'easy', 'hard', 'hell'
gameConfig.setDifficulty('hard');         // Salva
gameConfig.getDifficultyConfig();         // Objeto com configs

// Utility
gameConfig.resetToDefaults();             // Reset tudo
```

---

## 💡 POWER-UP DEFINITIONS - API

```javascript
// Get random power-ups para selection screen
getRandomPowerUps(3);                     // 3 aleatórios

// Get tudo
getAllPowerUpDefinitions();               // Objeto com todos

// Check se exclusivo
isPowerUpExclusive('projectile_rear');    // true
```

### Estrutura de um Power-up:

```javascript
HEALTH_RESTORE: {
    id: 'health_restore',                 // Identificador único
    labelKey: 'powerup.healthRestore',    // i18n
    descriptionKey: 'powerup.healthRestoreDesc',  // i18n
    icon: '❤️',                           // Emoji/Ícone
    category: 'health',                   // Para agrupamento
    canStackMultipleTimes: true,          // Pode pegar 2x?
    effect: (player) => {                 // O que acontece
        const healAmount = player.getMaxHealth() * 0.2;
        player.heal(healAmount);
    }
}
```

---

## 🚀 Próximas Scenes a Implementar

### 1. GameStartScene (CRÍTICA)
```
Input:
├─ Dificuldade (Easy/Hard/Hell)
├─ Modo (Waves/Survival)
└─ Mapa (Small/Medium/Large)

Output:
├─ gameConfig.setDifficulty(selected)
├─ gameConfig.setGameMode(selected)
└─ gameConfig.setMapSize(selected)

Então:
└─ this.scene.start('CharacterSelect')
```

**Arquivo:** `gameStartScene.js`

### 2. CharacterSelectScene (Já tem!)
```
Input:
├─ Warrior
├─ Mage
└─ Assassin

Output:
└─ this.scene.start('Game', { character: selected })
```

**Arquivo:** Atualizar `characterSelectScene.js`

### 3. GameScene (CORE)
```
Responsabilidades:
├─ Criar mapa (com obstáculos se necessário)
├─ Spawnar jogador
├─ Spawnar inimigos (waves ou survival)
├─ Game loop (movimento, ataque, colisão)
├─ Gerenciar ondas (Waves Mode)
├─ Gerenciar timer (Survival Mode)
├─ Coleta de moedas
└─ Game Over quando HP <= 0

Features:
├─ Wave Manager (Waves Mode)
├─ Survival Timer (Survival Mode)
├─ Upgrade Selection (Waves Mode)
├─ Auto-attack System
└─ Physics & Collision
```

**Arquivo:** `gameScene.js` (~1000+ linhas)

### 4. UpgradeScene
```
Trigger:
└─ Ao completar onda (Waves Mode apenas)

Display:
├─ 3 power-ups aleatórios
└─ Jogador escolhe 1

Respects:
├─ gameConfig.getAvailablePowerUps()
├─ Não mostrar power-ups já pegues (exclusivos)
└─ Randomização respeitando config

Action:
└─ Aplicar effect do power-up ao jogador
└─ Próxima onda começa
```

**Arquivo:** `upgradeScene.js`

### 5. GameOverScene
```
Display:
├─ Stats da partida
├─ Ouro coletado
├─ Inimigos derrotados
└─ Tempo/Ondas

Save:
├─ storageManager.addGold(gold)
├─ storageManager.setBestWave(wave)
├─ achievementManager.checkAchievements()
└─ storageManager.addPlaytime(time)

Buttons:
├─ [NEW GAME]
└─ [MENU]
```

**Arquivo:** `gameOverScene.js`

### 6. PowerUpsEditorScene
```
Display:
├─ Lista de power-ups
└─ Checkbox para cada um

Action:
├─ gameConfig.togglePowerUp(id)
└─ Ao voltar, SettingsScene muda

Return:
└─ this.scene.resume('Settings')
```

**Arquivo:** `powerUpsEditorScene.js`

### 7. EnemiesEditorScene
```
Display:
├─ Lista de inimigos
└─ Checkbox para cada um

Action:
├─ gameConfig.toggleEnemy(id)
└─ Ao voltar, SettingsScene muda

Return:
└─ this.scene.resume('Settings')
```

**Arquivo:** `enemiesEditorScene.js`

---

## 🔄 Fluxo Completo

```
MENU
 ├─ [PLAY] → CharacterSelect
 │         → GameStartScene (Dificuldade, Modo, Mapa)
 │         → CharacterSelect (Personagem)
 │         → GameScene (Gameplay!)
 │         → UpgradeScene (Entre ondas, Waves Mode)
 │         → GameOverScene (Fim de partida)
 │         → MENU (Loop)
 │
 ├─ [SETTINGS] → SettingsScene
 │             ├─ Sound Toggle
 │             ├─ Language
 │             ├─ Difficulty
 │             ├─ [Power-ups Editor] → PowerUpsEditorScene
 │             ├─ [Enemies Editor] → EnemiesEditorScene
 │             ├─ Coin Randomness
 │             └─ Clear History
 │
 ├─ [STATS] → StatsScene
 ├─ [HOW TO PLAY] → HowToPlayScene
 ├─ [ACHIEVEMENTS] → AchievementsScene
 ├─ [CREDITS] → CreditsScene
 └─ [EXIT] → Sair
```

---

## 📝 Traduções Necessárias

Adicionar em `sceneTranslations.js`:

```javascript
settings: {
    title: 'SETTINGS',
    soundToggle: 'Sound',
    customizePowerUps: 'Available Power-ups',
    customizePowerUpsDesc: 'Choose which power-ups appear in the game',
    editButton: 'EDIT',
    customizeEnemies: 'Available Enemies',
    customizeEnemiesDesc: 'Choose which enemies appear in the game',
    coinRandomness: 'Coin Drop Randomness',
    coinRandomnessDesc: 'Higher = more likely to get multiple coins',
    clearHistory: 'Clear Game History',
    clearHistoryWarning: 'This will delete all your stats and achievements!',
    clearHistoryButton: 'CLEAR DATA',
    clearHistoryConfirm: 'Are you sure? This cannot be undone!'
}
```

---

## ✅ Checklist de Integração

- [ ] Adicionar `gameConfigManager.js` ao index.html
- [ ] Adicionar `powerUpDefinitions.js` ao index.html
- [ ] Adicionar `settingsScene.js` ao index.html
- [ ] Adicionar SettingsScene ao config.scene[]
- [ ] Conectar botão Settings no MenuScene → SettingsScene
- [ ] Testar todas as opções de Settings
- [ ] Testar i18n em Settings
- [ ] Testar toggle de sound
- [ ] Testar slider de randomness
- [ ] Criar GameStartScene
- [ ] Criar PowerUpsEditorScene
- [ ] Criar EnemiesEditorScene
- [ ] Testar fluxo completo Menu → Game

---

## 🎯 Priority Order para Implementação

### Semana 1 (MVP):
1. GameStartScene ← PRÓXIMO
2. GameScene (Core Gameplay)
3. UpgradeScene
4. GameOverScene

### Semana 2 (Polish):
5. PowerUpsEditorScene
6. EnemiesEditorScene
7. Visual/Audio Polish
8. Balance Tweaking

### Semana 3+ (Features):
9. Enemies Definitions
10. Boss System
11. More Content
12. Optimization

---

**Status:** ✅ Settings System Completo  
**Próximo:** GameStartScene Design & Implementation
