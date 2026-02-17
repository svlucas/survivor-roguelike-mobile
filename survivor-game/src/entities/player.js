// src/entities/player.js
/**
 * Player Class
 * Handles player entity with movement, attacking, and upgrades
 */

class Player extends BaseEntity {
    /**
     * Constructor
     * @param {Phaser.Scene} scene - Scene
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} character - Character type (WARRIOR, MAGE, ASSASSIN)
     * @param {Object} config - Player configuration
     */
    constructor(scene, x, y, character, config) {
        super(scene, x, y, `player_${character.toLowerCase()}`, config);

        this.character = character;
        this.characterData = CHARACTER_STATS[character];

        // Combat
        this.#attackCooldown = 500;
        this.#lastAttackTime = 0;
        this.#autoAttackRange = 100;
        this.#criticalChance = 0.15;
        this.#lifestealAmount = 0;

        // Collection
        this.#collectionAreaBonus = 0;
        this.#baseCollectionRadius = 30;

        // Movement
        this.#moveVector = { x: 0, y: 0 };
        this.#inputEnabled = true;

        // Projectiles
        this.#hasRearProjectile = false;
        this.#hasSideProjectiles = false;
        this.#secondaryAttackEnabled = false;

        // Shield
        this.#hasTemporaryShield = false;
        this.#shieldEndTime = 0;

        // Extra life
        this.#extraLives = 0;

        // Setup
        this.setupInput();
        this.setupDisplaySize();

        logger.info(`Player created: ${character} at (${x}, ${y})`);
    }

    // ========== PRIVATE FIELDS ==========

    #attackCooldown;
    #lastAttackTime;
    #autoAttackRange;
    #criticalChance;
    #lifestealAmount;

    #collectionAreaBonus;
    #baseCollectionRadius;

    #moveVector;
    #inputEnabled;

    #hasRearProjectile;
    #hasSideProjectiles;
    #secondaryAttackEnabled;

    #hasTemporaryShield;
    #shieldEndTime;

    #extraLives;

    // ========== SETUP ==========

    /**
     * Setup input handlers
     * @private
     */
    setupInput() {
        const cursors = this.scene.input.keyboard.createCursorKeys();

        // WASD
        this.scene.input.keyboard.on('keydown-W', () => { this.#moveVector.y = -1; });
        this.scene.input.keyboard.on('keyup-W', () => { this.#moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-S', () => { this.#moveVector.y = 1; });
        this.scene.input.keyboard.on('keyup-S', () => { this.#moveVector.y = 0; });
        this.scene.input.keyboard.on('keydown-A', () => { this.#moveVector.x = -1; });
        this.scene.input.keyboard.on('keyup-A', () => { this.#moveVector.x = 0; });
        this.scene.input.keyboard.on('keydown-D', () => { this.#moveVector.x = 1; });
        this.scene.input.keyboard.on('keyup-D', () => { this.#moveVector.x = 0; });

        // Arrow keys
        cursors.up.on('down', () => { this.#moveVector.y = -1; });
        cursors.up.on('up', () => { this.#moveVector.y = 0; });
        cursors.down.on('down', () => { this.#moveVector.y = 1; });
        cursors.down.on('up', () => { this.#moveVector.y = 0; });
        cursors.left.on('down', () => { this.#moveVector.x = -1; });
        cursors.left.on('up', () => { this.#moveVector.x = 0; });
        cursors.right.on('down', () => { this.#moveVector.x = 1; });
        cursors.right.on('up', () => { this.#moveVector.x = 0; });

        // Space for manual attack (optional)
        this.scene.input.keyboard.on('keydown-SPACE', () => {
            if (this.#inputEnabled && this.isAlive()) {
                this.manualAttack();
            }
        });

        // Touch input for mobile
        this.scene.input.on('pointerdown', (pointer) => {
            if (this.#inputEnabled && this.isAlive()) {
                const dx = pointer.x - this.x;
                const dy = pointer.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance > 0) {
                    this.#moveVector.x = Math.sign(dx);
                    this.#moveVector.y = Math.sign(dy);
                }
            }
        });

        this.scene.input.on('pointerup', () => {
            this.#moveVector.x = 0;
            this.#moveVector.y = 0;
        });
    }

    /**
     * Setup display size and physics
     * @private
     */
    setupDisplaySize() {
        this.setDisplaySize(GAME_CONFIG.PLAYER_SIZE, GAME_CONFIG.PLAYER_SIZE);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);
        this.body.setDrag(1);
    }

    // ========== UPDATE ==========

    /**
     * Update player (called every frame)
     */
    update() {
        if (!this.isAlive()) {
            return;
        }

        // Update movement
        this.updateMovement();

        // Update auto-attack
        this.updateAutoAttack();

        // Update shield
        this.updateShield();
    }

    /**
     * Update movement based on input
     * @private
     */
    updateMovement() {
        const speed = this.getSpeed() * GAME_CONFIG.WORLD_WIDTH * 0.15; // Adjust multiplier as needed

        if (this.#moveVector.x === 0 && this.#moveVector.y === 0) {
            this.body.setAcceleration(0, 0);
        } else {
            // Normalize diagonal movement
            let vx = this.#moveVector.x;
            let vy = this.#moveVector.y;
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
        // Find closest enemy within range
        const closestEnemy = this.getClosestEnemy();

        if (closestEnemy && this.canAttack()) {
            this.performAttack(closestEnemy);
        }
    }

    /**
     * Update temporary shield
     * @private
     */
    updateShield() {
        if (this.#hasTemporaryShield && this.scene.time.now > this.#shieldEndTime) {
            this.#hasTemporaryShield = false;
            logger.info('Shield expired');
        }
    }

    // ========== ATTACK SYSTEM ==========

    /**
     * Get closest enemy within range
     * @returns {Enemy|null} Closest enemy or null
     * @private
     */
    getClosestEnemy() {
        const enemies = this.scene.gameState.enemies.children.entries;
        let closest = null;
        let closestDistance = this.#autoAttackRange;

        enemies.forEach(enemy => {
            if (!enemy.active || !enemy.isAlive()) {
                return;
            }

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
     * @param {Enemy} target - Target enemy
     * @private
     */
    performAttack(target) {
        this.#lastAttackTime = this.scene.time.now;

        // Main projectile
        this.fireProjectile(target.x, target.y);

        // Secondary attacks
        if (this.#hasRearProjectile) {
            // Fire in opposite direction
            const angle = Phaser.Math.Angle.Between(this.x, this.y, target.x, target.y);
            const oppositeX = this.x + Math.cos(angle + Math.PI) * 100;
            const oppositeY = this.y + Math.sin(angle + Math.PI) * 100;
            this.fireProjectile(oppositeX, oppositeY);
        }

        if (this.#hasSideProjectiles) {
            // Fire perpendicular projectiles
            const angle = Phaser.Math.Angle.Between(this.x, this.y, target.x, target.y);
            const leftX = this.x + Math.cos(angle + Math.PI / 2) * 100;
            const leftY = this.y + Math.sin(angle + Math.PI / 2) * 100;
            const rightX = this.x + Math.cos(angle - Math.PI / 2) * 100;
            const rightY = this.y + Math.sin(angle - Math.PI / 2) * 100;

            this.fireProjectile(leftX, leftY);
            this.fireProjectile(rightX, rightY);
        }

        if (this.#secondaryAttackEnabled) {
            // Fire secondary attack immediately after
            this.scene.time.delayedCall(50, () => {
                this.fireProjectile(target.x, target.y);
            });
        }

        // Visual feedback
        this.createAttackEffect();
    }

    /**
     * Fire projectile towards target
     * @param {number} targetX - Target X
     * @param {number} targetY - Target Y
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

        this.scene.gameState.projectiles.add(projectile);
    }

    /**
     * Manual attack (space key)
     */
    manualAttack() {
        const closestEnemy = this.getClosestEnemy();
        if (closestEnemy && !this.canAttack()) {
            return;
        }

        const targetX = closestEnemy ? closestEnemy.x : (this.x + 100);
        const targetY = closestEnemy ? closestEnemy.y : this.y;

        this.fireProjectile(targetX, targetY);
        this.#lastAttackTime = this.scene.time.now;
    }

    /**
     * Check if can attack
     * @returns {boolean}
     */
    canAttack() {
        const cooldown = this.#attackCooldown;
        return this.scene.time.now - this.#lastAttackTime >= cooldown;
    }

    /**
     * Create attack visual effect
     * @private
     */
    createAttackEffect() {
        this.setTint(0xffff00);
        this.scene.time.delayedCall(50, () => {
            if (this.active) {
                this.clearTint();
            }
        });
    }

    // ========== DAMAGE & DEATH ==========

    /**
     * Take damage
     * @param {number} damage - Damage amount
     * @returns {boolean} Whether died
     */
    takeDamage(damage) {
        // Check shield
        if (this.#hasTemporaryShield) {
            logger.info('Damage blocked by shield');
            return false;
        }

        const actualDamage = Math.max(1, damage);
        const newHealth = Math.max(0, this.getHealth() - actualDamage);

        this.setHealth(newHealth);

        // Visual feedback
        this.createDamageEffect();

        logger.info(`Player took ${actualDamage} damage. Health: ${newHealth}`);

        // Check death
        if (newHealth <= 0) {
            if (this.#extraLives > 0) {
                logger.info(`Revived! Extra lives remaining: ${this.#extraLives - 1}`);
                this.#extraLives--;
                this.setHealth(this.getMaxHealth() * 0.5); // Revive with 50% health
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
        super.die();
        eventBus.emit(GAME_EVENTS.PLAYER_DIED, { player: this });
        logger.info('Player died');
    }

    // ========== UPGRADES ==========

    /**
     * Apply power-up effect
     * @param {Object} powerUp - Power-up definition
     */
    applyPowerUp(powerUp) {
        logger.info(`Applying power-up: ${powerUp.id}`);

        switch (powerUp.type) {
            case 'health_restore':
                this.heal(this.getMaxHealth() * 0.2);
                break;

            case 'health_regen':
                this.startHealthRegen();
                break;

            case 'collection_area':
                this.addCollectionAreaBonus(1);
                break;

            case 'attack_speed':
                this.decreaseAttackCooldown(50);
                break;

            case 'projectile_rear':
                this.#hasRearProjectile = true;
                break;

            case 'protective_sphere':
                this.addProtectiveSphere();
                break;

            case 'damage_boost':
                this.multipleDamage(1.5);
                break;

            case 'secondary_attack':
                this.#secondaryAttackEnabled = true;
                break;

            case 'temporary_shield':
                this.activateShield();
                break;

            case 'projectile_sides':
                this.#hasSideProjectiles = true;
                break;

            case 'revive':
                this.#extraLives++;
                logger.info(`Extra life granted. Total: ${this.#extraLives}`);
                break;

            default:
                logger.warn(`Unknown power-up type: ${powerUp.type}`);
        }
    }

    /**
     * Add collection area bonus
     * @param {number} amount - Area increase in units
     */
    addCollectionAreaBonus(amount) {
        this.#collectionAreaBonus = Math.min(5, this.#collectionAreaBonus + amount);
        logger.info(`Collection area increased. Bonus: ${this.#collectionAreaBonus}`);
    }

    /**
     * Get current collection radius
     * @returns {number} Collection radius in pixels
     */
    getCollectionRadius() {
        return this.#baseCollectionRadius + (this.#collectionAreaBonus * 10);
    }

    /**
     * Decrease attack cooldown
     * @param {number} amount - Cooldown reduction in ms
     */
    decreaseAttackCooldown(amount) {
        this.#attackCooldown = Math.max(333, this.#attackCooldown - amount);
        logger.info(`Attack cooldown reduced to ${this.#attackCooldown}ms`);
    }

    /**
     * Add protective sphere
     */
    addProtectiveSphere() {
        // Create protective sphere entity
        // This will be implemented with sphere class
        logger.info('Protective sphere added');
    }

    /**
     * Multiply damage
     * @param {number} multiplier - Damage multiplier
     */
    multipleDamage(multiplier) {
        const newDamage = this.getAttack() * multiplier;
        this.setAttack(newDamage);
        logger.info(`Damage multiplied to ${newDamage}`);
    }

    /**
     * Start health regeneration
     */
    startHealthRegen() {
        const maxHealth = this.getMaxHealth();
        const regenAmount = maxHealth * 0.01; // 1% per 5 seconds
        const duration = 120000; // 2 minutes
        const interval = 5000; // Every 5 seconds

        let currentTime = 0;
        const regenTimer = this.scene.time.addEvent({
            delay: interval,
            callback: () => {
                if (this.isAlive()) {
                    this.heal(regenAmount);
                    currentTime += interval;

                    if (currentTime >= duration) {
                        regenTimer.destroy();
                        logger.info('Health regen ended');
                    }
                }
            },
            loop: true
        });

        logger.info('Health regen started for 2 minutes');
    }

    /**
     * Activate temporary shield
     */
    activateShield() {
        this.#hasTemporaryShield = true;
        this.#shieldEndTime = this.scene.time.now + 10000; // 10 seconds
        logger.info('Shield activated for 10 seconds');
    }

    // ========== COLLECTION ==========

    /**
     * Collect coin
     * @param {Coin} coin - Coin to collect
     */
    collectCoin(coin) {
        // Handled by GameScene collision
        // This method is here for reference
    }

    // ========== GETTERS ==========

    /**
     * Get character type
     * @returns {string}
     */
    getCharacter() {
        return this.character;
    }

    /**
     * Get current attack cooldown
     * @returns {number}
     */
    getAttackCooldown() {
        return this.#attackCooldown;
    }

    /**
     * Get collection radius
     * @returns {number}
     */
    getCollectionRadius() {
        return this.#baseCollectionRadius + (this.#collectionAreaBonus * 10);
    }

    /**
     * Check if has rear projectile
     * @returns {boolean}
     */
    hasRearProjectile() {
        return this.#hasRearProjectile;
    }

    /**
     * Check if has side projectiles
     * @returns {boolean}
     */
    hasSideProjectiles() {
        return this.#hasSideProjectiles;
    }

    /**
     * Check if has shield
     * @returns {boolean}
     */
    hasShield() {
        return this.#hasTemporaryShield;
    }

    /**
     * Get extra lives
     * @returns {number}
     */
    getExtraLives() {
        return this.#extraLives;
    }
}
