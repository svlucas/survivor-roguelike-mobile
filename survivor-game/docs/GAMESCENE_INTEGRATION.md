# INTEGRAÇÃO - GAMESTART E GAMESCENE

## 📋 Arquivos Criados

1. **gameStartScene.js** - Seleção de dificuldade, modo e mapa
2. **gameScene.js** - Core gameplay com estrutura base

---

## 🔗 Integração no index.html

### Ordem de Carregamento:

```html
<!-- CONFIGURAÇÕES -->
<script src="src/constants/gameConstants.js"></script>
<script src="src/constants/enemyDefinitions.js"></script>
<script src="src/constants/bossDefinitions.js"></script>
<script src="src/constants/powerUpDefinitions.js"></script>

<!-- SERVICES -->
<script src="src/services/storageManager.js"></script>
<script src="src/services/gameConfigManager.js"></script>
<script src="src/services/difficultyProgressionManager.js"></script>
<script src="src/services/achievementManager.js"></script>

<!-- I18N -->
<script src="src/localization/i18n.js"></script>
<script src="src/localization/translations.js"></script>
<script src="src/localization/sceneTranslations.js"></script>

<!-- ENTITIES (Próximo passo) -->
<!-- <script src="src/entities/player.js"></script> -->
<!-- <script src="src/entities/enemy.js"></script> -->
<!-- <script src="src/entities/projectile.js"></script> -->

<!-- SCENES -->
<script src="src/scenes/baseScene.js"></script>
<script src="src/scenes/menuScene.js"></script>
<script src="src/scenes/gameStartScene.js"></script>
<script src="src/scenes/characterSelectScene.js"></script>
<script src="src/scenes/gameScene.js"></script>
<!-- <script src="src/scenes/upgradeScene.js"></script> -->
<!-- <script src="src/scenes/gameOverScene.js"></script> -->
<script src="src/scenes/settingsScene.js"></script>
<script src="src/scenes/statsScene.js"></script>
<script src="src/scenes/howToPlayScene.js"></script>
<script src="src/scenes/creditsScene.js"></script>
<script src="src/scenes/achievementsScene.js"></script>
```

---

## ⚙️ Config do Phaser

```javascript
const config = {
    // ... config anterior ...
    scene: [
        BootScene,
        MenuScene,
        GameStartScene,          // ← NOVO
        CharacterSelectScene,
        GameScene,               // ← NOVO
        // UpgradeScene,
        // GameOverScene,
        SettingsScene,
        StatsScene,
        HowToPlayScene,
        CreditsScene,
        AchievementsScene
    ]
};
```

---

## 🎮 GAMESTARTSENE - Fluxo

```
MenuScene
    ↓ [PLAY]
GameStartScene
    ├─ 1️⃣ Dificuldade: [Easy] [Hard] [Hell]
    ├─ 2️⃣ Modo: [Waves] [Survival]
    ├─ 3️⃣ Mapa: [Small] [Medium] [Large]
    └─ [START GAME]
        ↓
    CharacterSelectScene
        ↓
    GameScene 🎮
```

### Features:

✅ Seleção de dificuldade (Easy/Hard/Hell)
✅ Seleção de modo (Waves/Survival)
✅ Seleção de mapa (Small/Medium/Large)
✅ Exibição de spawn points
✅ Persistência de preferências
✅ Validação de configuração

---

## 🎮 GAMESCENE - Estrutura

### Inicialização:
```javascript
// Recebe do CharacterSelect:
init(data) {
    this.selectedCharacter = data.character;
}

// Inicializa estado:
├─ Game state (waves, time, gold)
├─ Boss manager
├─ Spawn manager
└─ Game configuration
```

### Create:
```javascript
create() {
    this.setupMap();        // Gera mapa com obstáculos
    this.createPlayer();    // Cria jogador
    this.setupCollisions(); // Define colisões
    this.createUI();        // UI do jogo
    this.gameLoop();        // Loop principal
}
```

### Game Loop:
```
A cada 100ms:
├─ Atualizar timers (time/waves)
├─ Atualizar player
├─ Atualizar enemies
├─ Spawn enemies (baseado em contagem)
├─ Check boss spawn
└─ Update UI
```

### Colisões:
```
Player vs Enemies  → takeDamage + knockback
Player vs Coins    → collectCoin
Projectiles vs Enemies  → dealDamage
Player vs Obstacles  → collide
Enemies vs Obstacles  → collide
```

---

## 📋 Próximas Classes (Próximo Passo)

### 1. Player Class
```javascript
class Player extends BaseEntity {
    // Movimento (WASD/Setas)
    // Auto-attack (ao inimigo próximo)
    // Coleta de moedas (com power-up de área)
    // Recebimento de dano
    // Aplicação de upgrades
    // Morte
}
```

### 2. Enemy Class
```javascript
class Enemy extends BaseEntity {
    // 3 tipos de comportamento (Advance, Ranged, Rush)
    // IA: seguir jogador
    // Ataque (baseado em tipo)
    // Projetis (para ranged)
    // Contato com jogador
}
```

### 3. Projectile Class
```javascript
class Projectile {
    // Movimento em linha reta
    // Colisão com inimigos
    // Dano ao atingir
    // Destruição ao sair do viewport
}
```

### 4. Coin Class
```javascript
class Coin {
    // Física e movimento
    // Coleta pelo jogador
    // Valor em ouro
}
```

---

## 🔄 Menu Flow Completo

```
MENU
├─ [PLAY] → GameStartScene
│          ├─ Dificuldade
│          ├─ Modo
│          ├─ Mapa
│          └─ [START GAME]
│             ↓
│         CharacterSelectScene
│             ↓
│         GameScene (Gameplay!)
│         ├─ Spawn Inimigos
│         ├─ Player se move
│         ├─ Player ataca
│         ├─ Coletar moedas
│         │  ├─ Waves: Select Upgrade
│         │  └─ Survival: Continuar
│         └─ Morte → GameOverScene
│             ↓
│         MENU (voltar)
│
├─ [SETTINGS] → SettingsScene
├─ [STATS] → StatsScene
├─ [HOW TO PLAY] → HowToPlayScene
├─ [ACHIEVEMENTS] → AchievementsScene
├─ [CREDITS] → CreditsScene
└─ [EXIT] → Sair
```

---

## 📊 GameScene - Estrutura de Estado

```javascript
gameState: {
    isRunning: boolean,
    isPaused: boolean,
    
    // Progression
    currentWave: number,
    currentTime: number,
    totalTime: number,
    
    // Resources
    currentGold: number,
    totalGoldEarned: number,
    
    // Entities
    player: Player,
    enemies: Group,
    projectiles: Group,
    coins: Group,
    obstacles: Group,
    
    // Stats
    totalEnemiesKilled: number,
    currentEnemiesAlive: number
}
```

---

## 🎯 Fluxo de Gameplay - Waves Mode

```
Wave 1 Começa
├─ Spawn 3 inimigos (EASY), 3 (HARD), 4 (HELL)
├─ Jogador mata todos
├─ Moedas caem → Jogador coleta
├─ Wave completa → UpgradeScene
│  └─ Escolhe 1 de 3 upgrades
├─ Wave 2 começa (mais inimigos)
└─ Repetir...
```

### Mudanças por Wave:
```
Wave 1: 3 inimigos, Tier 1
Wave 5: ~7-9 inimigos, Tier 1+2, 🔴 BOSS
Wave 10: ~15-16 inimigos, Tier 1+2+3, 🔴 BOSS
Wave 15: ~22-24 inimigos, Tier 1+2+3+4, 🔴 BOSS
```

---

## 🎯 Fluxo de Gameplay - Survival Mode

```
0s Começa
├─ Spawn 2-4 inimigos contínuos (EASY 2, HARD 3, HELL 4)
├─ Timer começa
├─ Sem seleção de upgrades
├─ Inimigos aumentam a cada 60s
│  ├─ Mais quantidade
│  ├─ Tiers desbloqueados
│  └─ Stats aumentam
└─ Morre → GameOverScene
   └─ Tempo = pontuação
```

### Progressão:
```
0-60s: Tier 1 apenas
60-120s: Tier 1 + 2
120-180s: Tier 1 + 2 + 3
180s+: Tier 1 + 2 + 3 + 4
```

---

## 📱 UI do Jogo

```
Top-Left: HP (VERDE quando normal, VERMELHO quando baixo)
Top-Right: GOLD (DOURADO)
Top-Center: WAVE 5 / TIME 1:23
Bottom-Left: Enemies: 12
```

---

## ⚡ Performance Considerations

```
Limites:
├─ Max 100 inimigos simultâneos
├─ Max 100 moedas
├─ Max 500 projéteis
└─ Target 60 FPS (fallback 30)

Otimizações:
├─ Object pooling para enemies
├─ Object pooling para projectiles
├─ Remover entities fora do viewport
└─ Spawn progressivo (não todos de uma vez)
```

---

## 🚀 Próximos Steps

### FASE 1: Implementar Classes de Entidades
1. **Player.js** - Movimento, ataque, coleta
2. **Enemy.js** - IA dos 3 tipos
3. **Projectile.js** - Projéteis
4. **Coin.js** - Moedas

**Tempo:** 2-3 dias

### FASE 2: Implementar Cenas Faltantes
1. **UpgradeScene.js** - Seleção de power-ups
2. **GameOverScene.js** - Tela de fim de jogo

**Tempo:** 1-2 dias

### FASE 3: Polish
1. Animações
2. Efeitos de som
3. Balanceamento
4. Performance

**Tempo:** 2-3 dias

---

## 📝 Checklist de Integração

- [ ] Adicionar gameStartScene.js ao index.html
- [ ] Adicionar gameScene.js ao index.html
- [ ] Adicionar GameStartScene ao config.scene[]
- [ ] Adicionar GameScene ao config.scene[]
- [ ] Testar navegação Menu → GameStart → CharacterSelect
- [ ] Testar seleção de dificuldade/modo/mapa
- [ ] Testar salvamento de preferências
- [ ] Testar i18n em GameStartScene
- [ ] Implementar Player.js
- [ ] Implementar Enemy.js
- [ ] Implementar Projectile.js
- [ ] Implementar Coin.js
- [ ] Testar GameScene básica
- [ ] Testar spawn de inimigos
- [ ] Testar colisões
- [ ] Implementar UpgradeScene
- [ ] Implementar GameOverScene

---

**Status:** ✅ GameStartScene + GameScene Estrutura Pronta  
**Próximo:** Implementar Entity Classes (Player, Enemy, Projectile, Coin)  
**ETA:** 2-3 dias para gameplay funcional
