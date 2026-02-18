# INTEGRAÇÃO FINAL - ENTITY CLASSES

## 📦 Arquivos Criados

1. **assetManager.js** - Gerenciador de assets com fallback procedural
2. **player.js** - Classe Player (movimento, ataque, upgrades)
3. **projectile.js** - Classe Projectile (projéteis)
4. **coin.js** - Classe Coin (moedas)
5. **enemy.js** - Classe Enemy (3 tipos comportamentais)

---

## 🔗 Integração no index.html

### **Ordem de Carregamento (CRÍTICO):**

```html
<!-- CONFIGURAÇÕES -->
<script src="src/constants/gameConstants.js"></script>
<script src="src/constants/enemyDefinitions.js"></script>
<script src="src/constants/bossDefinitions.js"></script>
<script src="src/constants/powerUpDefinitions.js"></script>

<!-- SERVICES -->
<script src="src/services/storageManager.js"></script>
<script src="src/services/gameConfigManager.js"></script>
<script src="src/services/assetManager.js"></script>           <!-- ← NOVO
<script src="src/services/difficultyProgressionManager.js"></script>
<script src="src/services/achievementManager.js"></script>

<!-- I18N -->
<script src="src/localization/i18n.js"></script>
<script src="src/localization/translations.js"></script>
<script src="src/localization/sceneTranslations.js"></script>

<!-- ENTITIES -->
<script src="src/entities/baseEntity.js"></script>
<script src="src/entities/player.js"></script>           <!-- ← NOVO
<script src="src/entities/projectile.js"></script>      <!-- ← NOVO
<script src="src/entities/coin.js"></script>            <!-- ← NOVO
<script src="src/entities/enemy.js"></script>           <!-- ← NOVO

<!-- SCENES -->
<script src="src/scenes/baseScene.js"></script>
<script src="src/scenes/menuScene.js"></script>
<script src="src/scenes/settingsScene.js"></script>
<script src="src/scenes/gameStartScene.js"></script>
<script src="src/scenes/characterSelectScene.js"></script>
<script src="src/scenes/gameScene.js"></script>
<!-- <script src="src/scenes/upgradeScene.js"></script> -->
<!-- <script src="src/scenes/gameOverScene.js"></script> -->
<script src="src/scenes/statsScene.js"></script>
<script src="src/scenes/howToPlayScene.js"></script>
<script src="src/scenes/creditsScene.js"></script>
<script src="src/scenes/achievementsScene.js"></script>

<!-- APP -->
<script src="src/app.js"></script>
```

---

## 🎮 Estrutura do GameScene Atualizado

```javascript
// GameScene.js precisa ser atualizado para:

class GameScene extends BaseScene {
    create() {
        // ... setupMap(), createUI(), etc ...
        
        // Preload assets (NOVO)
        assetManager.preloadAssets(this);
        
        // Create player com asset
        this.createPlayer();  // Usa Player class
        
        // Setup groups (JÁ EXISTE)
        this.gameState.enemies = this.physics.add.group();
        this.gameState.projectiles = this.physics.add.group();
        this.gameState.coins = this.physics.add.group();
    }

    spawnEnemy() {
        // Usa Enemy class automaticamente
        const enemy = new Enemy(scene, x, y, enemyId, config);
        this.gameState.enemies.add(enemy);
    }

    // Collision handlers AUTOMÁTICOS:
    // Player.fireProjectile() → cria Projectile
    // Enemy.dropCoin() → cria Coin
    // Projectile.onHitEnemy() → aplica dano
    // Coin.collect() → coleta ouro
}
```

---

## 🎯 Classes - Funcionalidades

### **Player Class**

```javascript
// Movimento
player.update()  // WASD/Arrows/Touch automático

// Ataque
player.performAttack(target)
player.fireProjectile(targetX, targetY)
player.canAttack()

// Coleta
player.getCollectionRadius()  // Base 30 + bonus*10

// Upgrades
player.applyPowerUp(powerUp)
  ├─ health_restore → heal 20%
  ├─ health_regen → heal 1% a cada 5s por 2min
  ├─ collection_area → +1 raio (max 5)
  ├─ attack_speed → -50ms cooldown (min 333ms)
  ├─ projectile_rear → double projectile
  ├─ protective_sphere → adiciona esfera
  ├─ damage_boost → *1.5 dano
  ├─ secondary_attack → atacar 2x
  ├─ temporary_shield → imune 10s
  ├─ projectile_sides → 2 projectiles laterais
  └─ revive → extra life

// Dano
player.takeDamage(damage)  // Reduz HP, revive se extra life

// Getters
player.getHealth()
player.getMaxHealth()
player.getAttack()
player.getSpeed()
player.getCollectionRadius()
player.getAttackCooldown()
player.hasRearProjectile()
player.hasSideProjectiles()
player.hasShield()
player.getExtraLives()
```

### **Enemy Class**

```javascript
// IA automática por tipo:
enemy.update(player)
  ├─ ADVANCE_ONLY → moveTowards(player)
  ├─ RANGED_ATTACK → moveTowards + fireProjectile a cada 5s
  └─ RUSH_ATTACK → moveTowards + rush (2x speed) a cada 7s por 2s

// Ataque
enemy.performRangedAttack(player)
enemy.fireProjectile(targetX, targetY)
enemy.startRush(player)
enemy.canAttack()
enemy.canRush()

// Movimento
enemy.moveTowards(x, y)  // Automático, com rush speed
enemy.stopMovement()

// Dano/Morte
enemy.takeDamage(damage)  // Retorna true se morreu
enemy.dropCoin()  // Moedas com coin randomness

// Getters
enemy.getEnemyId()
enemy.getBehaviorType()
enemy.isRushing()
enemy.getDetectionRange()
enemy.getContactKnockback()
```

### **Projectile Class**

```javascript
// Criação automática em Player e Enemy
new Projectile(scene, x, y, targetX, targetY, config)
  ├─ damage: number
  ├─ speed: number (default 1.33 = 2/3 player speed)
  ├─ owner: 'player' | 'enemy'
  ├─ maxDistance: number (2000)
  └─ piercing: boolean

// Colisão
projectile.onHitEnemy(enemy)  // Aplica dano, lifesteal se player
projectile.createHitEffect()

// Getters
projectile.getDamage()
projectile.getOwner()
projectile.isPlayerProjectile()
projectile.isEnemyProjectile()
```

### **Coin Class**

```javascript
// Criação automática ao Enemy morrer
new Coin(scene, x, y, config)
  ├─ goldValue: number (baseGold * coin randomness)
  └─ floatDuration: number (30s antes sumir)

// Coleta
coin.collect(player)  // Adiciona gold, efeito visual
coin.createCollectionEffect()

// Getters
coin.getGoldValue()
coin.isCollectible()

// Physics automático:
// - Bounce nas borders
// - Float animation
// - Spin animation
// - Disappear após 30s
```

---

## 🎨 Asset Loading Flow

```
GameScene.create()
    ↓
assetManager.preloadAssets(this)
    ├─ preloadPlayerSprites()      [warrior, mage, assassin]
    ├─ preloadEnemySprites()       [9 enemies]
    ├─ preloadProjectileSprites()  [3 projectile types]
    ├─ preloadEffectSprites()      [hit, death, heal, particles]
    ├─ preloadBackgroundTiles()    [grass, stone, lava]
    └─ preloadUISprites()          [heart, sword, shield, coin]
        ↓
Para cada asset:
├─ Tenta carregar from assets/
├─ Se existir: Armazena em loadedAssets
└─ Se não existir: Será gerado proceduralmente quando necessário
        ↓
Classes criam entidades:
├─ new Player() → usará warrior.png se existir, senão procedural
├─ new Enemy('goblin') → usará goblin.png se existir, senão procedural
├─ new Projectile() → usará projectile_basic.png se existir, senão procedural
└─ new Coin() → usará coin se existir, senão procedural gerado
```

---

## 🔄 Game Loop Completo

```
GameScene.gameLoop() (a cada 100ms)
    ├─ this.gameState.player.update()
    │   ├─ updateMovement() → WASD/Arrows/Touch
    │   ├─ updateAutoAttack()
    │   │   ├─ getClosestEnemy()
    │   │   ├─ performAttack()
    │   │   │   ├─ fireProjectile() → Projectile criada
    │   │   │   ├─ fireRearProjectile() (se upgrade)
    │   │   │   ├─ fireSideProjectiles() (se upgrade)
    │   │   │   └─ fireSecondaryAttack() (se upgrade)
    │   │   └─ createAttackEffect()
    │   └─ updateShield()
    │
    ├─ this.gameState.enemies.forEach(enemy => enemy.update(player))
    │   ├─ updateAdvanceOnly() OR
    │   ├─ updateRangedAttack() → fireProjectile a cada 5s OR
    │   └─ updateRushAttack() → startRush() a cada 7s
    │
    ├─ this.gameState.projectiles.forEach(proj => proj.update())
    │   └─ Detecta off-screen, destroi
    │
    ├─ this.gameState.coins.forEach(coin => coin.update())
    │   └─ Detecta off-screen, destroi
    │
    └─ Colisões (automáticas via Phaser overlap/collider):
        ├─ Player vs Enemy → player.takeDamage()
        ├─ Player vs Coins → coin.collect(player)
        ├─ Projectile vs Enemy → enemy.takeDamage()
        ├─ Player vs Obstacles → collider automático
        └─ Enemy vs Obstacles → collider automático
```

---

## 📊 Eventos Emitidos

```javascript
// Player morre
eventBus.emit(GAME_EVENTS.PLAYER_DIED, { player })

// Enemy morre
eventBus.emit(GAME_EVENTS.ENEMY_DIED, { enemy })

// Achievement desbloqueado
eventBus.emit(GAME_EVENTS.ACHIEVEMENT_UNLOCKED, { achievement, reward })

// Sons (será adicionado depois)
eventBus.emit('play-sound', { name: 'attack', volume: 0.5 })
```

---

## ✅ Checklist de Integração

- [ ] Adicionar assetManager.js ao index.html
- [ ] Adicionar player.js ao index.html
- [ ] Adicionar projectile.js ao index.html
- [ ] Adicionar coin.js ao index.html
- [ ] Adicionar enemy.js ao index.html
- [ ] Criar pasta `assets/` com estrutura correta
- [ ] Adicionar pelo menos 3 sprites de player (ou deixar procedural)
- [ ] Adicionar pelo menos 3 sprites de enemy (ou deixar procedural)
- [ ] Testar GameScene.spawnEnemy()
- [ ] Testar player.update() (movimento)
- [ ] Testar player.performAttack()
- [ ] Testar enemy.update() (IA)
- [ ] Testar colisões
- [ ] Testar coin drop e coleta
- [ ] Testar upgrade system
- [ ] Testar player death

---

## 🚀 Próximos Steps

### **Imediato (Crítico):**
1. Implementar UpgradeScene
2. Implementar GameOverScene
3. Testar gameplay completo

**Tempo:** 1-2 dias

### **Depois (Polish):**
4. Adicionar sprites visuais (externos)
5. Implementar sons
6. Implementar animações
7. Balance tweaking

**Tempo:** 3-5 dias

---

## 🎮 Teste Rápido

Para verificar se tudo está funcionando:

```javascript
// No console do navegador:

// Testar Assets
assetManager.getLoadedAssets()

// Testar Player
const player = new Player(scene, 256, 256, 'WARRIOR', {
    maxHealth: 100,
    attack: 10,
    speed: 2.0
});

// Testar Enemy
const enemy = new Enemy(scene, 300, 300, 'goblin', {
    health: 20,
    attack: 5,
    speed: 1.0
});

// Testar Projectile
const proj = new Projectile(scene, 256, 256, 300, 300, {
    damage: 10,
    speed: 1.33,
    owner: 'player'
});

// Testar Coin
const coin = new Coin(scene, 300, 300, {
    goldValue: 10
});
```

---

**Status:** ✅ Todas as Entity Classes Implementadas  
**Próximo:** UpgradeScene e GameOverScene  
**Então:** Gameplay completo funcional!

Pronto para começar a jogar! 🎮🚀
