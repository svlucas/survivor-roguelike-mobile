// src/entities/enemy.js
/**
 * Enemy Class
 * Handles enemy entities with 3 behavior types: Advance, Ranged, Rush
 */

class Enemy extends BaseEntity {
    /**
     * Constructor
     * @param {Phaser.Scene} scene - Scene
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} enemyId - Enemy ID
     * @param {Object} config - Enemy configuration
     */
    constructor(scene, x, y, enemyId, config) {
        // Get asset with fallback
        const assetKey = assetManager.getAssetOrFallback(
            scene,
            `enemy_${enemyId}`,
            (s, key) => assetManager.generateEnemySprite(s, key)
        );

        super(scene, x, y, assetKey, config);

        this.enemyId = enemyId;
        this.enemyDef = Object.values(ENEMY_DEFINITIONS)
            .find(e => e.id === enemyId);

        if (!this.enemyDef) {
            logger.error(`Enemy definition not found: ${enemyId}`);
            this.destroy();
            return;
        }

        // Behavior
        this.#behaviorType = this.enemyDef.behaviorType;
        this.#detectionRange = this.enemyDef.detectRange || 300;
        this.#contactKnockback = this.enemyDef.contactKnockback || 20;
        this.#contactDamageType = this.enemyDef.contactDamage || 'fixed';

        // Ranged attack
        this.#attackCooldown = this.enemyDef.attackCooldown || 5000;
        this.#lastAttackTime = 0;
        this.#projectileCount = this.enemyDef.projectileCount || 1;
        this.#projectileSpeed = this.enemyDef.projectileSpeed || 1.33;

        // Rush attack
        this.#rushCooldown = this.enemyDef.rushCooldown || 7000;
        this.#lastRushTime = 0;
        this.#rushSpeed = this.enemyDef.rushSpeed || 2.0;
        this.#rushDuration = this.enemyDef.rushDuration || 2000;
        this.#isRushing = false;
        this.#rushEndTime = 0;

        // Setup
        this.setDisplaySize(this.enemyDef.size || 32, this.enemyDef.size || 32);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);

        logger.info(`Enemy created: ${enemyId} at (${x}, ${y})`);
    }

    // ========== PRIVATE FIELDS ==========

    #behaviorType;
    #detectionRange;
    #contactKnockback;
    #contactDamageType;

    #attackCooldown;
    #lastAttackTime;
    #projectileCount;
    #projectileSpeed;

    #rushCooldown;
    #lastRushTime;
    #rushSpeed;
    #rushDuration;
    #isRushing;
    #rushEndTime;

    // ========== UPDATE ==========

    /**
     * Update enemy (called every frame)
     */
    update(player) {
        if (!this.isAlive() || !player || !player.isAlive()) {
            return;
        }

        // Calculate distance to player
        const distance = Phaser.Math.Distance.Between(
            this.x, this.y,
            player.x, player.y
        );

        // Check if can detect player
        if (distance > this.#detectionRange) {
            this.body.setVelocity(0, 0);
            return;
        }

        // Execute behavior based on type
        switch (this.#behaviorType) {
            case ENEMY_BEHAVIOR_TYPES.ADVANCE_ONLY:
                this.updateAdvanceOnly(player);
                break;

            case ENEMY_BEHAVIOR_TYPES.RANGED_ATTACK:
                this.updateRangedAttack(player);
                break;

            case ENEMY_BEHAVIOR_TYPES.RUSH_ATTACK:
                this.updateRushAttack(player);
                break;
        }
    }

    /**
     * Update Advance Only behavior
     * @param {Player} player - Player reference
     * @private
     */
    updateAdvanceOnly(player) {
        // Simply move towards player
        this.moveTowards(player.x, player.y);
    }

    /**
     * Update Ranged Attack behavior
     * @param {Player} player - Player reference
     * @private
     */
    updateRangedAttack(player) {
        // Move towards player
        this.moveTowards(player.x, player.y);

        // Check if can attack
        if (this.canAttack()) {
            this.performRangedAttack(player);
        }
    }

    /**
     * Update Rush Attack behavior
     * @param {Player} player - Player reference
     * @private
     */
    updateRushAttack(player) {
        // Check if currently rushing
        if (this.#isRushing) {
            if (this.scene.time.now > this.#rushEndTime) {
                this.#isRushing = false;
                // Return to normal speed
            }
        } else {
            // Move normally
            this.moveTowards(player.x, player.y);

            // Check if can start rush
            if (this.canRush()) {
                this.startRush(player);
            }
        }
    }

    // ========== ATTACK METHODS ==========

    /**
     * Perform ranged attack
     * @param {Player} player - Target player
     * @private
     */
    performRangedAttack(player) {
        this.#lastAttackTime = this.scene.time.now;

        // Fire projectiles
        for (let i = 0; i < this.#projectileCount; i++) {
            // Spread projectiles if multiple
            let targetX = player.x;
            let targetY = player.y;

            if (this.#projectileCount > 1) {
                const spread = 30;
                targetX += (i - (this.#projectileCount - 1) / 2) * spread;
            }

            this.fireProjectile(targetX, targetY);
        }

        logger.info(`Enemy ${this.enemyId} performed ranged attack`);
    }

    /**
     * Fire projectile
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
                speed: this.#projectileSpeed,
                owner: 'enemy'
            }
        );

        this.scene.gameState.projectiles.add(projectile);
    }

    /**
     * Start rush attack
     * @param {Player} player - Target player
     * @private
     */
    startRush(player) {
        this.#isRushing = true;
        this.#lastRushTime = this.scene.time.now;
        this.#rushEndTime = this.scene.time.now + this.#rushDuration;

        logger.info(`Enemy ${this.enemyId} started rush attack`);
    }

    // ========== MOVEMENT ==========

    /**
     * Override moveTowards to handle rush speed
     * @param {number} targetX - Target X
     * @param {number} targetY - Target Y
     */
    moveTowards(targetX, targetY) {
        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance === 0) {
            this.body.setVelocity(0, 0);
            return;
        }

        // Use rush speed if currently rushing
        let speed = this.getSpeed();
        if (this.#isRushing) {
            speed = this.#rushSpeed;
        }

        const normalizedX = (dx / distance) * speed * 100;
        const normalizedY = (dy / distance) * speed * 100;

        this.body.setVelocity(normalizedX, normalizedY);
    }

    // ========== CHECKS ==========

    /**
     * Check if can attack
     * @returns {boolean}
     */
    canAttack() {
        return this.scene.time.now - this.#lastAttackTime >= this.#attackCooldown;
    }

    /**
     * Check if can rush
     * @returns {boolean}
     */
    canRush() {
        return this.scene.time.now - this.#lastRushTime >= this.#rushCooldown;
    }

    // ========== DAMAGE & DEATH ==========

    /**
     * Take damage
     * @param {number} damage - Damage amount
     * @returns {boolean} Whether died
     */
    takeDamage(damage) {
        const result = super.takeDamage(damage);

        if (result) {
            // Enemy died
            this.dropCoin();
            eventBus.emit(GAME_EVENTS.ENEMY_DIED, { enemy: this });
        }

        return result;
    }

    /**
     * Drop coin
     * @private
     */
    dropCoin() {
        const coinMultiplier = gameConfig.calculateCoinMultiplier();

        for (let i = 0; i < coinMultiplier; i++) {
            const offsetX = Phaser.Math.Between(-20, 20);
            const offsetY = Phaser.Math.Between(-20, 20);

            const coin = new Coin(
                this.scene,
                this.x + offsetX,
                this.y + offsetY,
                {
                    goldValue: this.enemyDef.baseGold || 10
                }
            );

            this.scene.gameState.coins.add(coin);
        }
    }

    /**
     * Die
     */
    die() {
        super.die();
        logger.info(`Enemy ${this.enemyId} died`);
    }

    // ========== GETTERS ==========

    /**
     * Get enemy ID
     * @returns {string}
     */
    getEnemyId() {
        return this.enemyId;
    }

    /**
     * Get behavior type
     * @returns {string}
     */
    getBehaviorType() {
        return this.#behaviorType;
    }

    /**
     * Check if is rushing
     * @returns {boolean}
     */
    isRushing() {
        return this.#isRushing;
    }

    /**
     * Get detection range
     * @returns {number}
     */
    getDetectionRange() {
        return this.#detectionRange;
    }

    /**
     * Get contact knockback
     * @returns {number}
     */
    getContactKnockback() {
        return this.#contactKnockback;
    }
}
