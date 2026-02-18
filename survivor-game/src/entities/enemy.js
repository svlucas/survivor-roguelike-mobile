// src/entities/enemy.js
/**
 * Enemy Class
 * Handles enemy entities with simple AI
 */

class Enemy extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, enemyId, config) {
        // Create procedurally if no texture exists
        if (!scene.textures.exists(`enemy_${enemyId}`)) {
            const enemyDef = ENEMY_DEFINITIONS[enemyId];
            if (!enemyDef) {
                console.error(`Enemy definition not found: ${enemyId}`);
                return;
            }
            
            const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
            graphics.fillStyle(enemyDef.color || 0xff0000, 1);
            graphics.fillCircle(16, 16, 14);
            graphics.generateTexture(`enemy_${enemyId}`, 32, 32);
            graphics.destroy();
        }

        super(scene, x, y, `enemy_${enemyId}`);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.enemyId = enemyId;
        this.enemyDef = config;

        // Stats
        this.health = config.health || 20;
        this.maxHealth = config.health || 20;
        this.attack = config.attack || 5;
        this.speed = config.speed || 1;
        this.gold = config.gold || 10;

        // Setup
        this.setDisplaySize(32, 32);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);
        this.body.setDrag(1);

        console.log(`Enemy created: ${enemyId}`);
    }

    /**
     * Update enemy AI
     * @param {Player} player
     */
    update(player) {
        if (!this.active || !player) {
            return;
        }

        const distance = Phaser.Math.Distance.Between(
            this.x, this.y,
            player.x, player.y
        );

        // Simple AI: move towards player
        const detectionRange = 300;
        if (distance < detectionRange && distance > 0) {
            const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
            const speed = this.speed * 100;
            this.body.setVelocity(Math.cos(angle) * speed, Math.sin(angle) * speed);
        } else {
            this.body.setVelocity(0, 0);
        }
    }

    /**
     * Take damage
     * @param {number} damage
     * @returns {boolean} Whether died
     */
    takeDamage(damage) {
        this.health -= damage;

        if (this.health <= 0) {
            this.die();
            return true;
        }

        return false;
    }

    /**
     * Die
     */
    die() {
        // Drop coins
        this.dropCoin();
        
        // Emit event
        eventBus.emit(GAME_EVENTS.ENEMY_DIED, { enemy: this });

        this.destroy();
    }

    /**
     * Drop coin
     * @private
     */
    dropCoin() {
        const coin = new Coin(
            this.scene,
            this.x,
            this.y,
            {
                goldValue: this.gold
            }
        );

        if (this.scene.gameState && this.scene.gameState.coins) {
            this.scene.gameState.coins.add(coin);
        }
    }
}
