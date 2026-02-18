# GUIA DE IMPLEMENTAÇÃO - PHASER 3 ROGUELITE

---

## 1. SETUP INICIAL

### 1.1 Estrutura de Projeto

```
roguelite-phaser/
├─ index.html           # Arquivo principal
├─ css/
│  └─ style.css         # Estilos globais
├─ src/
│  ├─ main.js           # Arquivo de entrada
│  ├─ scenes/
│  │  ├─ BootScene.js
│  │  ├─ MenuScene.js
│  │  ├─ GameScene.js
│  │  ├─ GameOverScene.js
│  │  └─ UpgradeScene.js
│  ├─ sprites/
│  │  ├─ Player.js
│  │  ├─ Enemy.js
│  │  └─ Boss.js
│  ├─ managers/
│  │  ├─ WaveManager.js
│  │  ├─ UpgradeManager.js
│  │  ├─ SaveManager.js
│  │  └─ AudioManager.js
│  └─ utils/
│     ├─ Constants.js
│     └─ Helpers.js
├─ assets/
│  ├─ images/
│  │  ├─ characters/
│  │  ├─ enemies/
│  │  ├─ tiles/
│  │  └─ ui/
│  ├─ audio/
│  │  ├─ music/
│  │  └─ sfx/
│  └─ data/
│     ├─ characters.json
│     ├─ enemies.json
│     ├─ upgrades.json
│     └─ levels.json
└─ package.json         # (Opcional, se usar npm)
```

### 1.2 HTML Template Básico

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Roguelite - Phaser 3</title>
    <link rel="stylesheet" href="css/style.css">
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.55.2/dist/phaser.js"></script>
</head>
<body>
    <div id="game"></div>
    
    <!-- Scripts -->
    <script src="src/utils/Constants.js"></script>
    <script src="src/managers/SaveManager.js"></script>
    <script src="src/managers/AudioManager.js"></script>
    <script src="src/managers/WaveManager.js"></script>
    <script src="src/managers/UpgradeManager.js"></script>
    <script src="src/sprites/Player.js"></script>
    <script src="src/sprites/Enemy.js"></script>
    <script src="src/sprites/Boss.js"></script>
    <script src="src/scenes/BootScene.js"></script>
    <script src="src/scenes/MenuScene.js"></script>
    <script src="src/scenes/GameScene.js"></script>
    <script src="src/scenes/UpgradeScene.js"></script>
    <script src="src/scenes/GameOverScene.js"></script>
    <script src="src/main.js"></script>
</body>
</html>
```

### 1.3 CSS Básico

```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background-color: #1a1a2e;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

#game {
    display: flex;
    justify-content: center;
    align-items: center;
}

canvas {
    border: 2px solid #00ff88;
    display: block;
    image-rendering: pixelated;
    image-rendering: crisp-edges;
}
```

---

## 2. CONFIGURAÇÃO DO PHASER

### 2.1 main.js - Configuração do Game

```javascript
// main.js
const config = {
    type: Phaser.AUTO,
    width: 512,
    height: 512,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        parent: 'game',
        width: 512,
        height: 512,
        expandParent: true,
        orientation: Phaser.Scale.Portrait
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    render: {
        pixelArt: true,
        antialias: false,
        roundPixels: true
    },
    scene: [
        BootScene,
        MenuScene,
        GameScene,
        UpgradeScene,
        GameOverScene
    ]
};

const game = new Phaser.Game(config);

// Salvar referência global para acesso entre cenas
window.gameInstance = game;
```

### 2.2 Constants.js

```javascript
// src/utils/Constants.js
const CHARACTERS = {
    WARRIOR: {
        name: 'Guerreiro',
        health: 100,
        attack: 10,
        speed: 2,
        color: 0xc9b037,
        description: 'Alta vida, dano médio'
    },
    MAGE: {
        name: 'Mago',
        health: 60,
        attack: 15,
        speed: 2.5,
        color: 0x3498db,
        description: 'Baixa vida, alto dano'
    },
    ASSASSIN: {
        name: 'Assassino',
        health: 75,
        attack: 18,
        speed: 3,
        color: 0xe94560,
        description: 'Velocidade extrema'
    }
};

const UPGRADE_TYPES = {
    HEALTH: 'health',
    DAMAGE: 'damage',
    SPEED: 'speed',
    CRITICAL: 'critical',
    LIFESTEAL: 'lifesteal'
};

const COLORS = {
    BACKGROUND: 0x1a1a2e,
    TEXT: 0xeaeaea,
    ACCENT_GREEN: 0x00ff88,
    ACCENT_MAGENTA: 0xff006e,
    ACCENT_CYAN: 0x00d4ff,
    RED: 0xd62828,
    GOLD: 0xdaa520
};

const ENEMY_TYPES = {
    GOBLIN: { name: 'Goblin', health: 15, attack: 3, speed: 2.5, color: 0x52b788, gold: 10 },
    WOLF: { name: 'Lobo', health: 25, attack: 5, speed: 2.8, color: 0x6f4e37, gold: 15 },
    ORC: { name: 'Orc', health: 40, attack: 8, speed: 1.8, color: 0x2d6a4f, gold: 25 },
    SKELETON: { name: 'Esqueleto', health: 20, attack: 6, speed: 2.2, color: 0xf8f9fa, gold: 18 },
    KNIGHT: { name: 'Cavaleiro', health: 50, attack: 10, speed: 1.5, color: 0xa9a9a9, gold: 35 },
    GOLEM: { name: 'Golem', health: 80, attack: 14, speed: 1, color: 0x495057, gold: 50 },
    IMP: { name: 'Imp', health: 18, attack: 4, speed: 3.2, color: 0xd62828, gold: 12 },
    DEMON: { name: 'Demônio', health: 60, attack: 12, speed: 2, color: 0xf77f00, gold: 40 },
    ELEMENTAL: { name: 'Elemental', health: 55, attack: 11, speed: 2.1, color: 0xfcbf49, gold: 38 }
};
```

---

## 3. CENAS

### 3.1 BootScene.js - Carregamento de Assets

```javascript
// src/scenes/BootScene.js
class BootScene extends Phaser.Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        // Espaço para carregar assets
        // Por enquanto, usando shapes genéricas
        this.load.setProgress(1);
    }

    create() {
        // Carregar dados do save
        SaveManager.init();
        AudioManager.init(this);
        
        this.scene.start('Menu');
    }
}
```

### 3.2 MenuScene.js

```javascript
// src/scenes/MenuScene.js
class MenuScene extends Phaser.Scene {
    constructor() {
        super('Menu');
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND);

        // Título
        this.add.text(width / 2, height / 4, 'ROGUELITE', {
            fontSize: '48px',
            fontStyle: 'bold',
            fill: '#00ff88'
        }).setOrigin(0.5);

        // Subtítulo
        this.add.text(width / 2, height / 4 + 60, 'Uma jornada sem volta...', {
            fontSize: '16px',
            fill: '#eaeaea'
        }).setOrigin(0.5);

        // Estatísticas
        const totalGold = SaveManager.getTotalGold();
        this.add.text(width / 2, height / 2 - 40, `Ouro Total: ${totalGold}`, {
            fontSize: '14px',
            fill: '#daa520'
        }).setOrigin(0.5);

        // Botão Novo Jogo
        const newGameBtn = this.add.rectangle(width / 2, height / 2 + 40, 150, 50, COLORS.ACCENT_CYAN);
        newGameBtn.setInteractive();
        newGameBtn.on('pointerdown', () => this.scene.start('Game'));

        this.add.text(width / 2, height / 2 + 40, 'NOVO JOGO', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND
        }).setOrigin(0.5);

        // Botão Upgrades
        const upgradeBtn = this.add.rectangle(width / 2, height / 2 + 110, 150, 50, COLORS.ACCENT_MAGENTA);
        upgradeBtn.setInteractive();
        upgradeBtn.on('pointerdown', () => this.scene.start('Upgrade'));

        this.add.text(width / 2, height / 2 + 110, 'UPGRADES', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND
        }).setOrigin(0.5);
    }
}
```

### 3.3 GameScene.js - Cena Principal

```javascript
// src/scenes/GameScene.js
class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    init(data) {
        this.selectedCharacter = data.character || 'WARRIOR';
        this.currentWave = 1;
        this.currentGold = 0;
        this.waveManager = null;
        this.enemies = [];
        this.player = null;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND);

        // Criar Player
        this.player = new Player(this, width / 2, height / 2, this.selectedCharacter);

        // Grupo de inimigos
        this.enemies = this.physics.add.group();

        // UI
        this.setupUI();

        // Wave Manager
        this.waveManager = new WaveManager(this);
        this.waveManager.startWave();

        // Input
        this.setupInput();

        // Colisões
        this.physics.add.overlap(
            this.player,
            this.enemies,
            this.handleEnemyCollision,
            null,
            this
        );

        // Eventos
        this.events.on('wake', () => console.log('GameScene resumed'));
    }

    setupUI() {
        const width = this.cameras.main.width;
        
        // HP Bar
        this.hpText = this.add.text(10, 10, '', {
            fontSize: '14px',
            fill: '#ffffff'
        });
        this.updateHPDisplay();

        // Gold Display
        this.goldText = this.add.text(width - 10, 10, '', {
            fontSize: '14px',
            fill: '#daa520'
        }).setOrigin(1, 0);
        this.updateGoldDisplay();

        // Wave Display
        this.waveText = this.add.text(width / 2, 10, '', {
            fontSize: '16px',
            fill: '#00ff88',
            fontStyle: 'bold'
        }).setOrigin(0.5, 0);
        this.updateWaveDisplay();
    }

    setupInput() {
        // Teclado para testes
        this.input.keyboard.on('keydown-SPACE', () => {
            this.player.attack();
        });

        // Touch para mobile
        this.input.on('pointerdown', (pointer) => {
            // Mover para posição do toque
            this.player.moveToward(pointer.x, pointer.y);
        });

        this.input.on('pointermove', (pointer) => {
            if (pointer.isDown) {
                this.player.moveToward(pointer.x, pointer.y);
            }
        });
    }

    update() {
        if (!this.player || this.player.isDead) return;

        // Atualizar inimigos
        this.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                enemy.update();
            }
        });

        // Ataque automático contra inimigos próximos
        if (this.player.canAttack()) {
            const closestEnemy = this.getClosestEnemy();
            if (closestEnemy && closestEnemy.active) {
                const dist = Phaser.Math.Distance.Between(
                    this.player.x, this.player.y,
                    closestEnemy.x, closestEnemy.y
                );
                if (dist < 80) {
                    this.player.attack();
                }
            }
        }
    }

    handleEnemyCollision(player, enemy) {
        if (player.isDead || !enemy.active) return;

        player.takeDamage(enemy.data.values.attack);

        if (player.isDead) {
            this.endGame();
        }
    }

    getClosestEnemy() {
        let closest = null;
        let closestDist = 200;

        this.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                const dist = Phaser.Math.Distance.Between(
                    this.player.x, this.player.y,
                    enemy.x, enemy.y
                );
                if (dist < closestDist) {
                    closest = enemy;
                    closestDist = dist;
                }
            }
        });

        return closest;
    }

    spawnEnemy(type) {
        const x = Phaser.Math.Between(50, 462);
        const y = Phaser.Math.Between(50, 462);
        
        // Garantir que não spawneia perto do player
        const dist = Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y);
        if (dist < 100) {
            return this.spawnEnemy(type);
        }

        const enemyData = ENEMY_TYPES[type] || ENEMY_TYPES.GOBLIN;
        const enemy = new Enemy(this, x, y, type, enemyData);
        
        this.enemies.add(enemy);
        return enemy;
    }

    removeEnemy(enemy) {
        this.currentGold += enemy.data.values.goldDrop;
        this.updateGoldDisplay();
        this.enemies.remove(enemy);
        enemy.destroy();
    }

    updateHPDisplay() {
        if (!this.player) return;
        this.hpText.setText(`HP: ${Math.max(0, this.player.health)}/${this.player.maxHealth}`);
    }

    updateGoldDisplay() {
        this.goldText.setText(`💰 ${this.currentGold}`);
    }

    updateWaveDisplay() {
        this.waveText.setText(`ONDA ${this.currentWave}`);
    }

    completeWave() {
        this.currentWave++;
        this.scene.launch('Upgrade', { 
            currentWave: this.currentWave,
            currentGold: this.currentGold,
            playerStats: this.player.stats
        });
        this.scene.pause();
    }

    endGame() {
        SaveManager.addGold(this.currentGold);
        this.scene.start('GameOver', {
            wave: this.currentWave,
            gold: this.currentGold
        });
    }
}
```

### 3.4 UpgradeScene.js

```javascript
// src/scenes/UpgradeScene.js
class UpgradeScene extends Phaser.Scene {
    constructor() {
        super('Upgrade');
    }

    init(data) {
        this.gameScene = data;
        this.selectedUpgrades = [];
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background com semi-transparência
        this.add.rectangle(0, 0, width, height, 0x000000, 0.7).setOrigin(0);

        // Título
        this.add.text(width / 2, 40, 'ESCOLHA UM UPGRADE', {
            fontSize: '24px',
            fontStyle: 'bold',
            fill: '#00ff88'
        }).setOrigin(0.5);

        // Gerar upgrades aleatórios
        const upgrades = UpgradeManager.getRandomUpgrades(3);

        // Exibir cards
        upgrades.forEach((upgrade, index) => {
            this.createUpgradeCard(upgrade, index, upgrades.length);
        });
    }

    createUpgradeCard(upgrade, index, total) {
        const width = this.cameras.main.width;
        const cardWidth = 130;
        const spacing = 20;
        const totalWidth = (cardWidth * total) + (spacing * (total - 1));
        const startX = (width - totalWidth) / 2;
        const x = startX + (index * (cardWidth + spacing)) + cardWidth / 2;
        const y = this.cameras.main.height / 2;

        // Card background
        const card = this.add.rectangle(x, y, cardWidth, 180, COLORS.ACCENT_CYAN);
        card.setInteractive();
        card.on('pointerdown', () => this.selectUpgrade(upgrade));

        // Nome do upgrade
        this.add.text(x, y - 60, upgrade.name, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND,
            align: 'center',
            wordWrap: { width: cardWidth - 10 }
        }).setOrigin(0.5);

        // Descrição
        this.add.text(x, y + 20, upgrade.description, {
            fontSize: '10px',
            fill: COLORS.BACKGROUND,
            align: 'center',
            wordWrap: { width: cardWidth - 10 }
        }).setOrigin(0.5);

        // Hover effect
        card.on('pointerover', () => card.setFillStyle(COLORS.ACCENT_GREEN));
        card.on('pointerout', () => card.setFillStyle(COLORS.ACCENT_CYAN));
    }

    selectUpgrade(upgrade) {
        // Aplicar upgrade no game scene
        const gameScene = this.scene.get('Game');
        gameScene.player.applyUpgrade(upgrade);

        // Retomar jogo
        this.scene.resume('Game');
        this.scene.stop();
    }
}
```

### 3.5 GameOverScene.js

```javascript
// src/scenes/GameOverScene.js
class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOver');
    }

    init(data) {
        this.wavesSurvived = data.wave;
        this.goldEarned = data.gold;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND);

        // Game Over Text
        this.add.text(width / 2, height / 4, 'GAME OVER', {
            fontSize: '48px',
            fontStyle: 'bold',
            fill: '#d62828'
        }).setOrigin(0.5);

        // Stats
        this.add.text(width / 2, height / 2 - 40, `Ondas Sobrevividas: ${this.wavesSurvived}`, {
            fontSize: '18px',
            fill: '#eaeaea'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2 + 20, `Ouro Ganho: ${this.goldEarned}`, {
            fontSize: '18px',
            fill: '#daa520'
        }).setOrigin(0.5);

        // Botão Voltar
        const backBtn = this.add.rectangle(width / 2, height / 2 + 100, 150, 50, COLORS.ACCENT_CYAN);
        backBtn.setInteractive();
        backBtn.on('pointerdown', () => this.scene.start('Menu'));

        this.add.text(width / 2, height / 2 + 100, 'VOLTAR', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND
        }).setOrigin(0.5);
    }
}
```

---

## 4. SPRITES

### 4.1 Player.js

```javascript
// src/sprites/Player.js
class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, character) {
        super(scene, x, y);
        
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.character = character;
        this.characterData = CHARACTERS[character];
        
        // Stats
        this.maxHealth = this.characterData.health * SaveManager.getHealthMultiplier();
        this.health = this.maxHealth;
        this.attack = this.characterData.attack * SaveManager.getAttackMultiplier();
        this.speed = this.characterData.speed;
        
        // Estado
        this.isDead = false;
        this.lastAttackTime = 0;
        this.attackCooldown = 500;
        this.moveVector = { x: 0, y: 0 };

        // Rendering
        this.setDisplaySize(32, 32);
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        
        // Cor baseada no personagem
        const graphics = this.scene.make.graphics({x: 0, y: 0, add: false});
        graphics.fillStyle(this.characterData.color, 1);
        graphics.fillCircle(16, 16, 14);
        graphics.generateTexture('player', 32, 32);
        graphics.destroy();

        this.setTexture('player');

        // Input
        this.setupInput();
    }

    setupInput() {
        this.scene.input.keyboard.on('keydown-W', () => { this.moveVector.y = -1; });
        this.scene.input.keyboard.on('keyup-W', () => { this.moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-S', () => { this.moveVector.y = 1; });
        this.scene.input.keyboard.on('keyup-S', () => { this.moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-A', () => { this.moveVector.x = -1; });
        this.scene.input.keyboard.on('keyup-A', () => { this.moveVector.x = 0; });
        this.scene.input.keyboard.on('keydown-D', () => { this.moveVector.x = 1; });
        this.scene.input.keyboard.on('keyup-D', () => { this.moveVector.x = 0; });
    }

    moveToward(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        const distance = Phaser.Math.Distance.Between(this.x, this.y, x, y);

        if (distance > 0) {
            this.moveVector.x = dx / distance;
            this.moveVector.y = dy / distance;
        }
    }

    update() {
        // Aplicar movimento
        const speed = this.speed * 100;
        this.setVelocity(
            this.moveVector.x * speed,
            this.moveVector.y * speed
        );

        // Atualizar UI
        this.scene.updateHPDisplay();
    }

    attack() {
        if (!this.canAttack()) return;

        this.lastAttackTime = this.scene.time.now;

        // Encontrar inimigos próximos
        const gameScene = this.scene;
        const hitZone = this.scene.physics.overlap(
            this,
            gameScene.enemies,
            (player, enemy) => {
                const dist = Phaser.Math.Distance.Between(
                    player.x, player.y, enemy.x, enemy.y
                );
                if (dist < 80) {
                    enemy.takeDamage(this.attack);
                }
            }
        );

        // Efeito visual
        this.setTint(0xffff00);
        this.scene.time.delayedCall(100, () => this.clearTint());
    }

    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }

    takeDamage(damage) {
        this.health -= damage;

        // Flash vermelho
        this.setTint(0xff0000);
        this.scene.time.delayedCall(100, () => this.clearTint());

        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.isDead = true;
        this.setActive(false);
    }

    applyUpgrade(upgrade) {
        switch (upgrade.type) {
            case UPGRADE_TYPES.HEALTH:
                this.maxHealth *= 1.2;
                this.health = this.maxHealth;
                break;
            case UPGRADE_TYPES.DAMAGE:
                this.attack *= 1.15;
                break;
            case UPGRADE_TYPES.SPEED:
                this.speed *= 1.25;
                break;
            case UPGRADE_TYPES.CRITICAL:
                this.criticalChance = (this.criticalChance || 0.1) + 0.1;
                break;
            case UPGRADE_TYPES.LIFESTEAL:
                this.lifesteal = (this.lifesteal || 0) + 0.1;
                break;
        }
    }
}
```

### 4.2 Enemy.js

```javascript
// src/sprites/Enemy.js
class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, type, data) {
        super(scene, x, y);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.type = type;
        this.data.set({
            health: data.health,
            maxHealth: data.health,
            attack: data.attack,
            speed: data.speed,
            color: data.color,
            goldDrop: data.gold
        });

        this.setDisplaySize(28, 28);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);

        // Criar textura colorida
        const graphics = scene.make.graphics({x: 0, y: 0, add: false});
        graphics.fillStyle(data.color, 1);
        graphics.fillCircle(14, 14, 12);
        graphics.generateTexture(`enemy_${type}`, 28, 28);
        graphics.destroy();

        this.setTexture(`enemy_${type}`);

        this.lastAttackTime = 0;
        this.attackCooldown = 800;
    }

    update() {
        // Seguir player
        const player = this.scene.player;
        if (player && player.active) {
            const dx = player.x - this.x;
            const dy = player.y - this.y;
            const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);

            if (distance < 150) {
                // Se perto demais, atacar
                if (distance < 40) {
                    this.attack();
                } else {
                    // Senão, seguir
                    const vx = (dx / distance) * this.data.values.speed * 100;
                    const vy = (dy / distance) * this.data.values.speed * 100;
                    this.setVelocity(vx, vy);
                }
            } else {
                this.setVelocity(0, 0);
            }
        }
    }

    attack() {
        if (this.scene.time.now - this.lastAttackTime < this.attackCooldown) {
            return;
        }

        this.lastAttackTime = this.scene.time.now;

        const player = this.scene.player;
        if (player && player.active) {
            player.takeDamage(this.data.values.attack);
        }
    }

    takeDamage(damage) {
        this.data.values.health -= damage;

        // Flash
        this.setTint(0xffff00);
        this.scene.time.delayedCall(100, () => this.clearTint());

        if (this.data.values.health <= 0) {
            this.die();
        }
    }

    die() {
        this.scene.removeEnemy(this);
        
        // Verificar se onda completa
        if (this.scene.enemies.children.entries.length === 0) {
            this.scene.completeWave();
        }
    }
}
```

---

## 5. MANAGERS

### 5.1 WaveManager.js

```javascript
// src/managers/WaveManager.js
class WaveManager {
    constructor(scene) {
        this.scene = scene;
        this.currentWave = 1;
        this.enemyCount = 3;
    }

    startWave() {
        this.scene.updateWaveDisplay();
        
        // Calcular quantidade de inimigos
        const enemyCount = 3 + (this.currentWave - 1);
        
        // Spawn inimigos
        for (let i = 0; i < enemyCount; i++) {
            const enemyType = this.getRandomEnemyType();
            this.scene.time.delayedCall(i * 200, () => {
                this.scene.spawnEnemy(enemyType);
            });
        }
    }

    getRandomEnemyType() {
        const phase = Math.floor((this.currentWave - 1) / 5);
        
        let enemies = [];
        if (phase === 0) {
            enemies = ['GOBLIN', 'WOLF', 'ORC'];
        } else if (phase === 1) {
            enemies = ['SKELETON', 'KNIGHT', 'GOLEM'];
        } else {
            enemies = ['IMP', 'DEMON', 'ELEMENTAL'];
        }

        return enemies[Phaser.Math.Between(0, enemies.length - 1)];
    }
}
```

### 5.2 UpgradeManager.js

```javascript
// src/managers/UpgradeManager.js
class UpgradeManager {
    static UPGRADES = [
        {
            id: 1,
            name: '+20% Vida',
            type: UPGRADE_TYPES.HEALTH,
            description: 'Aumenta sua vida máxima'
        },
        {
            id: 2,
            name: '+15% Dano',
            type: UPGRADE_TYPES.DAMAGE,
            description: 'Aumenta seu ataque'
        },
        {
            id: 3,
            name: '+25% Velocidade',
            type: UPGRADE_TYPES.SPEED,
            description: 'Move e ataca mais rápido'
        },
        {
            id: 4,
            name: '20% Crítico',
            type: UPGRADE_TYPES.CRITICAL,
            description: 'Chance de dano crítico'
        },
        {
            id: 5,
            name: '+10% Roubo de Vida',
            type: UPGRADE_TYPES.LIFESTEAL,
            description: 'Cura ao atacar inimigos'
        }
    ];

    static getRandomUpgrades(count = 3) {
        const shuffled = Phaser.Utils.Array.Shuffle([...this.UPGRADES]);
        return shuffled.slice(0, count);
    }
}
```

### 5.3 SaveManager.js

```javascript
// src/managers/SaveManager.js
class SaveManager {
    static init() {
        if (!localStorage.getItem('roguelite_gold')) {
            localStorage.setItem('roguelite_gold', '0');
        }
        if (!localStorage.getItem('roguelite_health_mult')) {
            localStorage.setItem('roguelite_health_mult', '1');
        }
        if (!localStorage.getItem('roguelite_attack_mult')) {
            localStorage.setItem('roguelite_attack_mult', '1');
        }
    }

    static getTotalGold() {
        return parseInt(localStorage.getItem('roguelite_gold') || '0');
    }

    static addGold(amount) {
        const current = this.getTotalGold();
        localStorage.setItem('roguelite_gold', (current + amount).toString());
    }

    static spendGold(amount) {
        const current = this.getTotalGold();
        if (current >= amount) {
            localStorage.setItem('roguelite_gold', (current - amount).toString());
            return true;
        }
        return false;
    }

    static getHealthMultiplier() {
        return parseFloat(localStorage.getItem('roguelite_health_mult') || '1');
    }

    static getAttackMultiplier() {
        return parseFloat(localStorage.getItem('roguelite_attack_mult') || '1');
    }

    static upgradeHealth() {
        const current = this.getHealthMultiplier();
        localStorage.setItem('roguelite_health_mult', (current * 1.1).toString());
    }

    static upgradeAttack() {
        const current = this.getAttackMultiplier();
        localStorage.setItem('roguelite_attack_mult', (current * 1.1).toString());
    }
}
```

### 5.4 AudioManager.js

```javascript
// src/managers/AudioManager.js
class AudioManager {
    static scene = null;

    static init(scene) {
        this.scene = scene;
        // Adicionar áudio conforme necessário
        // scene.sound.play('music_menu');
    }

    static playSFX(key) {
        // this.scene.sound.play(key);
    }

    static playBGM(key) {
        // this.scene.sound.play(key, { loop: true });
    }
}
```

---

## 6. DICAS DE OTIMIZAÇÃO PARA PHASER

### 6.1 Performance
```javascript
// Use object pooling para inimigos
class EnemyPool {
    constructor(scene, size = 20) {
        this.pool = [];
        this.scene = scene;
        
        for (let i = 0; i < size; i++) {
            const enemy = new Enemy(scene, 0, 0, 'GOBLIN', ENEMY_TYPES.GOBLIN);
            enemy.setActive(false);
            this.pool.push(enemy);
        }
    }

    get(x, y, type) {
        if (this.pool.length > 0) {
            const enemy = this.pool.pop();
            enemy.setPosition(x, y);
            enemy.setActive(true);
            return enemy;
        }
        return new Enemy(this.scene, x, y, type, ENEMY_TYPES[type]);
    }

    return(enemy) {
        enemy.setActive(false);
        this.pool.push(enemy);
    }
}
```

### 6.2 Responsive Design
```javascript
// Adaptar para mobile
const config = {
    scale: {
        mode: Phaser.Scale.RESIZE,
        orientation: Phaser.Scale.Portrait,
        expandParent: true
    }
};
```

### 6.3 Debug
```javascript
// Mostrar physics bodies
scene.physics.world.createDebugGraphic();

// Showfps
scene.time.delayedCall(0, () => {
    scene.sys.game.debug.setValue('FPS', this.game.loop.actualFps);
});
```

---

## 7. ESTRUTURA DE DADOS (JSON)

### characters.json
```json
{
    "characters": [
        {
            "id": "warrior",
            "name": "Guerreiro",
            "health": 100,
            "attack": 10,
            "speed": 2
        },
        {
            "id": "mage",
            "name": "Mago",
            "health": 60,
            "attack": 15,
            "speed": 2.5
        },
        {
            "id": "assassin",
            "name": "Assassino",
            "health": 75,
            "attack": 18,
            "speed": 3
        }
    ]
}
```

---

## 8. CHECKLIST DE IMPLEMENTAÇÃO PHASER

- [ ] Setup inicial com index.html
- [ ] BootScene e MenuScene
- [ ] GameScene com Player
- [ ] EnemyController básico
- [ ] WaveManager
- [ ] UpgradeScene
- [ ] GameOverScene
- [ ] SaveManager funcionando
- [ ] Audio (criar sons depois)
- [ ] Input mobile (touch)
- [ ] Balanceamento
- [ ] Deploy

---

**Próximo Passo**: Começar com o `index.html` e `main.js`, então construir cada scene incrementalmente testando no navegador!
