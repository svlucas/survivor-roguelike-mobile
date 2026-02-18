// src/entities/player.js
/**
 * Player Class
 * Handles player entity with movement, attacking, and upgrades
 */

class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, character, config) {
        // Create procedurally if no texture exists
        if (!scene.textures.exists(`player_${character.toLowerCase()}`)) {
            const charData = CHARACTER_STATS[character];
            const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
            graphics.fillStyle(charData.color, 1);
            graphics.fillCircle(20, 20, 18);
            graphics.lineStyle(2, 0xffffff, 1);
            graphics.strokeCircle(20, 20, 18);
            graphics.generateTexture(`player_${character.toLowerCase()}`, 40, 40);
            graphics.destroy();
        }

        super(scene, x, y, `player_${character.toLowerCase()}`);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.character = character;
        this.characterData = CHARACTER_STATS[character];

        // Stats
        this.setHealth(config.maxHealth || this.characterData.baseHealth);
        this.setMaxHealth(config.maxHealth || this.characterData.baseHealth);
        this.setAttack(config.attack || this.characterData.baseAttack);
        this.setSpeed(config.speed || this.characterData.baseSpeed);

        // Combat
        this.attackCooldown = 500;
        this.lastAttackTime = 0;
        this.autoAttackRange = 100;

        // Movement
        this.moveVector = { x: 0, y: 0 };
        this.inputEnabled = true;

        // Upgrades
        this.collectionAreaBonus = 0;
        this.baseCollectionRadius = 30;
        this.hasRearProjectile = false;
        this.hasSideProjectiles = false;
        this.secondaryAttackEnabled = false;
        this.hasTemporaryShield = false;
        this.shieldEndTime = 0;
        this.extraLives = 0;

        // Setup
        this.setDisplaySize(config.displaySize || 40, config.displaySize || 40);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);
        this.body.setDrag(1);

        this.setupInput();

        console.log(`Player created: ${character}`);
    }

    /**
     * Setup input handlers
     * @private
     */
    setupInput() {
        // WASD
        this.scene.input.keyboard.on('keydown-W', () => { this.moveVector.y = -1; });
        this.scene.input.keyboard.on('keyup-W', () => { this.moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-S', () => { this.moveVector.y = 1; });
        this.scene.input.keyboard.on('keyup-S', () => { this.moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-A', () => { this.moveVector.x = -1; });
        this.scene.input.keyboard.on('keyup-A', () => { this.moveVector.x = 0; });
        this.scene.input.keyboard.on('keydown-D', () => { this.moveVector.x = 1; });
        this.scene.input.keyboard.on('keyup-D', () => { this.moveVector.x = 0; });

        // Arrow keys
        const cursors = this.scene.input.keyboard.createCursorKeys();
        cursors.up.on('down', () => { this.moveVector.y = -1; });
        cursors.up.on('up', () => { this.moveVector.y = 0; });
        cursors.down.on('down', () => { this.moveVector.y = 1; });
        cursors.down.on('up', () => { this.moveVector.y = 0; });
        cursors.left.on('down', () => { this.moveVector.x = -1; });
        cursors.left.on('up', () => { this.moveVector.x = 0; });
        cursors.right.on('down', () => { this.moveVector.x = 1; });
        cursors.right.on('up', () => { this.moveVector.x = 0; });
    }

    /**
     * Update player (called every frame)
     */
    update() {
        if (!this.isAlive()) {
            return;
        }

        this.updateMovement();
        this.updateAutoAttack();
    }

    /**
     * Update movement based on input
     * @private
     */
    updateMovement() {
        const speed = this.getSpeed() * 100;

        if (this.moveVector.x === 0 && this.moveVector.y === 0) {
            this.body.setAcceleration(0, 0);
        } else {
            let vx = this.moveVector.x;
            let vy = this.moveVector.y;
            const magnitude = Math.sqrt(vx * vx + vy * vy);

            if (magnitude > 0) {
                vx = (vx / magnitude) * speed;
                vy = (vy / magnitude) * speed;
            }

            this.body.setVelocity(vx, vy);
        }
    }

    /**
     * Update auto-attack
     * @private
     */
    updateAutoAttack() {
        const closestEnemy = this.getClosestEnemy();

        if (closestEnemy && this.canAttack()) {
            this.performAttack(closestEnemy);
        }
    }

    /**
     * Get closest enemy within range
     * @returns {Enemy|null}
     * @private
     */
    getClosestEnemy() {
        if (!this.scene.gameState || !this.scene.gameState.enemies) {
            return null;
        }

        const enemies = this.scene.gameState.enemies.children.entries;
        let closest = null;
        let closestDistance = this.autoAttackRange;

        enemies.forEach(enemy => {
            if (!enemy || !enemy.active) return;

            const distance = Phaser.Math.Distance.Between(
                this.x, this.y,
                enemy.x, enemy.y
            );

            if (distance < closestDistance) {
                closest = enemy;
                closestDistance = distance;
            }
        });

        return closest;
    }

    /**
     * Perform attack on target
     * @param {Enemy} target
     * @private
     */
    performAttack(target) {
        this.lastAttackTime = this.scene.time.now;

        this.fireProjectile(target.x, target.y);

        if (this.hasRearProjectile) {
            const angle = Phaser.Math.Angle.Between(this.x, this.y, target.x, target.y);
            const oppositeX = this.x + Math.cos(angle + Math.PI) * 100;
            const oppositeY = this.y + Math.sin(angle + Math.PI) * 100;
            this.fireProjectile(oppositeX, oppositeY);
        }

        if (this.hasSideProjectiles) {
            const angle = Phaser.Math.Angle.Between(this.x, this.y, target.x, target.y);
            const leftX = this.x + Math.cos(angle + Math.PI / 2) * 100;
            const leftY = this.y + Math.sin(angle + Math.PI / 2) * 100;
            const rightX = this.x + Math.cos(angle - Math.PI / 2) * 100;
            const rightY = this.y + Math.sin(angle - Math.PI / 2) * 100;

            this.fireProjectile(leftX, leftY);
            this.fireProjectile(rightX, rightY);
        }

        this.setTint(0xffff00);
        this.scene.time.delayedCall(50, () => {
            if (this.active) {
                this.clearTint();
            }
        });
    }

    /**
     * Fire projectile towards target
     * @param {number} targetX
     * @param {number} targetY
     * @private
     */
    fireProjectile(targetX, targetY) {
        const projectile = new Projectile(
            this.scene,
            this.x,
            this.y,
            targetX,
            targetY,
            {
                damage: this.getAttack(),
                speed: 2.0,
                owner: 'player'
            }
        );

        if (this.scene.gameState && this.scene.gameState.projectiles) {
            this.scene.gameState.projectiles.add(projectile);
        }
    }

    /**
     * Check if can attack
     * @returns {boolean}
     */
    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }

    /**
     * Take damage
     * @param {number} damage
     * @returns {boolean} Whether died
     */
    takeDamage(damage) {
        if (this.hasTemporaryShield) {
            console.log('Damage blocked by shield');
            return false;
        }

        const actualDamage = Math.max(1, damage);
        const newHealth = Math.max(0, this.getHealth() - actualDamage);

        this.setHealth(newHealth);

        console.log(`Player took ${actualDamage} damage. Health: ${newHealth}`);

        if (newHealth <= 0) {
            if (this.extraLives > 0) {
                console.log(`Revived! Extra lives remaining: ${this.extraLives - 1}`);
                this.extraLives--;
                this.setHealth(this.getMaxHealth() * 0.5);
                return false;
            }

            this.die();
            return true;
        }

        return false;
    }

    /**
     * Die
     */
    die() {
        this.setActive(false);
        this.setVisible(false);
        console.log('Player died');
    }

    /**
     * Apply power-up
     * @param {Object} powerUp
     */
    applyPowerUp(powerUp) {
        console.log(`Applying power-up: ${powerUp.id}`);

        switch (powerUp.type) {
            case 'health_restore':
                this.heal(this.getMaxHealth() * 0.2);
                break;
            case 'damage_boost':
                this.setAttack(this.getAttack() * 1.5);
                break;
            case 'collection_area':
                this.collectionAreaBonus = Math.min(5, this.collectionAreaBonus + 1);
                break;
            case 'attack_speed':
                this.attackCooldown = Math.max(333, this.attackCooldown - 50);
                break;
            case 'projectile_rear':
                this.hasRearProjectile = true;
                break;
            case 'projectile_sides':
                this.hasSideProjectiles = true;
                break;
            case 'secondary_attack':
                this.secondaryAttackEnabled = true;
                break;
            case 'temporary_shield':
                this.hasTemporaryShield = true;
                this.shieldEndTime = this.scene.time.now + 10000;
                break;
            case 'revive':
                this.extraLives++;
                break;
        }
    }

    /**
     * Heal
     * @param {number} amount
     */
    heal(amount) {
        const newHealth = Math.min(this.getMaxHealth(), this.getHealth() + amount);
        this.setHealth(newHealth);
    }

    // Getters
    isAlive() {
        return this.active && this.getHealth() > 0;
    }

    getCollectionRadius() {
        return this.baseCollectionRadius + (this.collectionAreaBonus * 10);
    }
}
