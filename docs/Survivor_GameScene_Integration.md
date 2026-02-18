# GUIA - INTEGRAÇÃO SURVIVOR COM GAMESCENE

---

## 📋 O que foi criado

### Menu Principal (Survivor Style)
✅ Título grande e minimalista  
✅ Display de stats: Ouro, Onda, Kills, Jogos  
✅ Botão "JOGAR AGORA" grande e destacado  
✅ Botões secundários: STATS, COMO JOGAR, RESET  
✅ Sem distrações visuais - foco em ação  

### Tela de Seleção (Rápida)
✅ 3 personagens em cards lado a lado  
✅ Stats compactos (HP, ATK, SPD)  
✅ Click direto para jogar  

### Telas de Suporte
✅ STATS - Mostra histórico do jogador  
✅ COMO JOGAR - Instruções básicas  
✅ RESET - Limpa dados (com confirmação)  

---

## 🎮 Integrando com GameScene Completa

O arquivo atual tem um GameScene placeholder. Aqui está como integrar com o jogo real:

### Passo 1: Criar PlayerController

```javascript
class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, character) {
        super(scene, x, y);
        
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.character = character;
        this.characterData = CHARACTERS[character];
        
        // Stats baseados no personagem
        this.maxHealth = this.characterData.health;
        this.health = this.maxHealth;
        this.attack = this.characterData.attack;
        this.speed = this.characterData.speed;
        
        this.isDead = false;
        this.lastAttackTime = 0;
        this.attackCooldown = 500;
        this.moveVector = { x: 0, y: 0 };

        this.setDisplaySize(40, 40);
        this.setCollideWorldBounds(true);
        this.setBounce(0.1);
        this.body.setDrag(1);
        this.setTexture(`player_${character}`);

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
        
        this.scene.input.keyboard.on('keydown-SPACE', () => {
            if (!this.isDead) this.attack();
        });
    }

    update() {
        if (this.isDead) return;

        const speed = this.speed * 80;
        this.setVelocity(
            this.moveVector.x * speed,
            this.moveVector.y * speed
        );
    }

    attack() {
        if (!this.canAttack()) return;

        this.lastAttackTime = this.scene.time.now;

        // Danificar inimigos próximos
        this.scene.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                const dist = Phaser.Math.Distance.Between(
                    this.x, this.y, enemy.x, enemy.y
                );
                if (dist < 80) {
                    let damage = this.attack;
                    // Crítico 15%
                    if (Math.random() < 0.15) {
                        damage *= 1.5;
                    }
                    enemy.takeDamage(damage);
                }
            }
        });

        this.setTint(0xffff00);
        this.scene.time.delayedCall(100, () => this.clearTint());
    }

    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }

    takeDamage(damage) {
        this.health -= damage;

        this.setTint(0xff0000);
        this.scene.time.delayedCall(100, () => this.clearTint());

        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.isDead = true;
        this.setActive(false);
        this.scene.time.delayedCall(500, () => this.scene.endGame());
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
        }
    }
}
```

### Passo 2: Criar EnemyController

```javascript
class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, type, data) {
        super(scene, x, y);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.type = type;
        this.enemyData = data;
        this.health = data.health;
        this.maxHealth = data.health;
        this.attack = data.attack;
        this.speed = data.speed;
        this.goldDrop = data.gold;

        this.setDisplaySize(32, 32);
        this.setCollideWorldBounds(true);
        this.setBounce(0.3);
        this.body.setDrag(1);
        this.setTexture(`enemy_${type}`);

        this.lastAttackTime = 0;
        this.attackCooldown = 800;
    }

    update() {
        if (!this.active) return;

        const player = this.scene.player;
        if (player && player.active) {
            const dx = player.x - this.x;
            const dy = player.y - this.y;
            const distance = Phaser.Math.Distance.Between(
                this.x, this.y, player.x, player.y
            );

            if (distance < 200) {
                if (distance < 40) {
                    this.attack();
                    this.setVelocity(0, 0);
                } else {
                    const vx = (dx / distance) * this.speed * 80;
                    const vy = (dy / distance) * this.speed * 80;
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
            player.takeDamage(this.attack);
        }
    }

    takeDamage(damage) {
        this.health -= damage;

        this.setTint(0xffff00);
        this.scene.time.delayedCall(100, () => this.clearTint());

        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.scene.currentGold += this.goldDrop;
        SaveManager.addKill();
        this.scene.updateGoldDisplay();
        this.scene.enemies.remove(this);
        this.destroy();
        
        if (this.scene.enemies.children.entries.length === 0) {
            this.scene.completeWave();
        }
    }
}
```

### Passo 3: GameScene Completa

```javascript
class GameScene extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    init(data) {
        this.selectedCharacter = data.character || 'WARRIOR';
        this.currentWave = 1;
        this.currentGold = 0;
        this.currentTime = 0;
        this.enemies = null;
        this.player = null;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fundo
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND).setOrigin(0.5);

        // Grid de fundo
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(1, COLORS.ACCENT_GREEN, 0.05);
        for (let i = 0; i < width; i += 32) {
            graphics.lineBetween(i, 0, i, height);
        }
        for (let i = 0; i < height; i += 32) {
            graphics.lineBetween(0, i, width, i);
        }
        graphics.generateTexture('game_grid', width, height);
        graphics.destroy();
        this.add.image(width / 2, height / 2, 'game_grid').setOrigin(0.5);

        // Criar player
        this.player = new Player(this, width / 2, height / 2, this.selectedCharacter);

        // Grupo de inimigos
        this.enemies = this.physics.add.group();

        // UI
        this.hpText = this.add.text(10, 10, '', {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fill: '#ffffff'
        });

        this.goldText = this.add.text(width - 10, 10, '', {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fill: COLORS.GOLD
        }).setOrigin(1, 0);

        this.waveText = this.add.text(width / 2, 10, '', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            fill: '#00ff88',
            fontStyle: 'bold'
        }).setOrigin(0.5, 0);

        this.timeText = this.add.text(10, 30, '', {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fill: COLORS.ACCENT_CYAN
        });

        this.updateHPDisplay();
        this.updateGoldDisplay();
        this.updateWaveDisplay();

        // Iniciar onda
        this.startWave();

        // Timer
        this.time.addEvent({
            delay: 1000,
            callback: () => {
                this.currentTime++;
                this.updateTimeDisplay();
            },
            loop: true
        });
    }

    update() {
        if (!this.player || this.player.isDead) return;

        this.player.update();

        // Atualizar inimigos
        this.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                enemy.update();
            }
        });

        // Auto-ataque contra inimigos próximos
        if (this.player.canAttack()) {
            const closestEnemy = this.getClosestEnemy();
            if (closestEnemy && closestEnemy.active) {
                const dist = Phaser.Math.Distance.Between(
                    this.player.x, this.player.y,
                    closestEnemy.x, closestEnemy.y
                );
                if (dist < 100) {
                    this.player.attack();
                }
            }
        }
    }

    startWave() {
        this.updateWaveDisplay();
        
        // Inimigos aumentam a cada onda
        const enemyCount = 3 + (this.currentWave - 1);
        
        for (let i = 0; i < enemyCount; i++) {
            this.time.delayedCall(i * 300, () => {
                this.spawnEnemy();
            });
        }
    }

    spawnEnemy() {
        let x = Phaser.Math.Between(50, 462);
        let y = Phaser.Math.Between(50, 462);
        
        // Não spawnar perto do player
        const dist = Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y);
        if (dist < 100) {
            return this.spawnEnemy();
        }

        // Escolher inimigo aleatório (adicionar mais por onda)
        const types = Object.keys(ENEMY_TYPES);
        const type = types[Phaser.Math.Between(0, types.length - 1)];
        const data = ENEMY_TYPES[type];
        
        const enemy = new Enemy(this, x, y, type, data);
        this.enemies.add(enemy);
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

    completeWave() {
        this.currentWave++;
        
        // Mostrar seletor de upgrades
        this.scene.launch('UpgradeScene', { 
            gameScene: this,
            currentWave: this.currentWave
        });
        this.scene.pause();
    }

    updateHPDisplay() {
        if (!this.player) return;
        const hp = Math.max(0, this.player.health.toFixed(0));
        const maxHp = this.player.maxHealth.toFixed(0);
        this.hpText.setText(`HP: ${hp}/${maxHp}`);
    }

    updateGoldDisplay() {
        this.goldText.setText(`OURO: ${this.currentGold}`);
    }

    updateWaveDisplay() {
        this.waveText.setText(`ONDA ${this.currentWave}`);
    }

    updateTimeDisplay() {
        const minutes = Math.floor(this.currentTime / 60);
        const seconds = this.currentTime % 60;
        const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        this.timeText.setText(`TEMPO: ${timeStr}`);
    }

    endGame() {
        SaveManager.addGold(this.currentGold);
        SaveManager.setBestWave(this.currentWave - 1);
        
        this.scene.start('GameOverScene', {
            wave: this.currentWave - 1,
            gold: this.currentGold,
            time: this.currentTime,
            character: this.selectedCharacter
        });
    }
}
```

### Passo 4: UpgradeScene (Pausa e Seleciona)

```javascript
class UpgradeScene extends Phaser.Scene {
    constructor() {
        super('UpgradeScene');
    }

    init(data) {
        this.gameScene = data.gameScene;
        this.currentWave = data.currentWave;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Background semi-transparente
        this.add.rectangle(0, 0, width, height, 0x000000, 0.7).setOrigin(0);

        // Título
        this.add.text(width / 2, 40, `ONDA ${this.currentWave} - ESCOLHA UM UPGRADE`, {
            fontSize: '18px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: '#00ff88'
        }).setOrigin(0.5);

        // Upgrades disponíveis
        const upgrades = [
            { id: 1, name: '+20% Vida', type: UPGRADE_TYPES.HEALTH, description: 'Aumenta HP máximo' },
            { id: 2, name: '+15% Dano', type: UPGRADE_TYPES.DAMAGE, description: 'Aumenta ataque' },
            { id: 3, name: '+25% Velocidade', type: UPGRADE_TYPES.SPEED, description: 'Mais rápido' }
        ];

        // Embaralhar
        const selected = Phaser.Utils.Array.Shuffle(upgrades).slice(0, 3);

        selected.forEach((upgrade, index) => {
            this.createUpgradeCard(upgrade, index, selected.length);
        });
    }

    createUpgradeCard(upgrade, index, total) {
        const width = this.cameras.main.width;
        const cardWidth = 120;
        const spacing = 20;
        const totalWidth = (cardWidth * total) + (spacing * (total - 1));
        const startX = (width - totalWidth) / 2;
        const x = startX + (index * (cardWidth + spacing)) + cardWidth / 2;
        const y = this.cameras.main.height / 2;

        const card = this.add.rectangle(x, y, cardWidth, 160, COLORS.ACCENT_CYAN, 0.9);
        card.setInteractive();

        // Borda
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(2, 0xffffff, 1);
        graphics.strokeRect(x - cardWidth / 2, y - 80, cardWidth, 160);
        graphics.destroy();

        this.add.text(x, y - 50, upgrade.name, {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK,
            align: 'center',
            wordWrap: { width: cardWidth - 10 }
        }).setOrigin(0.5);

        this.add.text(x, y + 20, upgrade.description, {
            fontSize: '10px',
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_DARK,
            align: 'center',
            wordWrap: { width: cardWidth - 10 }
        }).setOrigin(0.5);

        // Hover
        card.on('pointerover', () => {
            card.setFillStyle(COLORS.ACCENT_GREEN, 0.9);
            this.tweens.add({
                targets: card,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 100
            });
        });

        card.on('pointerout', () => {
            card.setFillStyle(COLORS.ACCENT_CYAN, 0.9);
            this.tweens.add({
                targets: card,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        // Click
        card.on('pointerdown', () => {
            const gameScene = this.scene.get('Game');
            gameScene.player.applyUpgrade(upgrade);
            gameScene.scene.resume();
            this.scene.stop();
            gameScene.startWave();
        });
    }
}
```

### Passo 5: GameOverScene

```javascript
class GameOverScene extends Phaser.Scene {
    constructor() {
        super('GameOverScene');
    }

    init(data) {
        this.wavesSurvived = data.wave;
        this.goldEarned = data.gold;
        this.timeSurvived = data.time;
        this.character = data.character;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK).setOrigin(0.5);

        // Título
        this.add.text(width / 2, 50, 'GAME OVER', {
            fontSize: '40px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.RED
        }).setOrigin(0.5);

        // Stats
        const y = 130;
        const stats = [
            `Personagem: ${CHARACTERS[this.character].name}`,
            `Ondas Sobrevividas: ${this.wavesSurvived}`,
            `Tempo: ${Math.floor(this.timeSurvived / 60)}:${(this.timeSurvived % 60).toString().padStart(2, '0')}`,
            `Ouro Coletado: ${this.goldEarned}`
        ];

        stats.forEach((stat, index) => {
            this.add.text(width / 2, y + (index * 35), stat, {
                fontSize: '14px',
                fontFamily: 'Courier New',
                fill: COLORS.ACCENT_GREEN
            }).setOrigin(0.5);
        });

        // Botão voltar
        const backBtn = this.add.rectangle(width / 2, height - 50, 150, 50, COLORS.ACCENT_CYAN);
        backBtn.setInteractive();
        backBtn.on('pointerdown', () => this.scene.start('Menu'));

        this.add.text(width / 2, height - 50, 'VOLTAR', {
            fontSize: '16px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);
    }
}
```

---

## 🔌 Integrar Tudo

Substitua a GameScene do `survivor_menu.html` pelos códigos acima.

Ordem de cenas no config:
```javascript
scene: [
    BootScene, 
    MenuScene, 
    CharacterSelectScene, 
    StatsScene, 
    HowToPlayScene, 
    GameScene,           // ← Novo
    UpgradeScene,        // ← Novo
    GameOverScene        // ← Novo
]
```

---

## 📊 Fluxo Completo

```
Menu
  ↓
CharacterSelect
  ↓
Game (Ondas contínuas)
  ↓
Upgrade (Pausa entre ondas)
  ↓
Game (Continua)
  ↓
GameOver (Quando morre)
  ↓
Menu (Voltar)
```

---

## 🎮 Testar Localmente

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Depois acesse: http://localhost:8000
```

---

**Versão**: 1.0  
**Último Update**: Fevereiro 2026
