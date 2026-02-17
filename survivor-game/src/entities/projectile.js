// src/entities/projectile.js
/**
 * Projectile Class
 * Handles projectiles fired by player and enemies
 */

class Projectile extends Phaser.Physics.Arcade.Sprite {
    /**
     * Constructor
     * @param {Phaser.Scene} scene - Scene
     * @param {number} x - Starting X position
     * @param {number} y - Starting Y position
     * @param {number} targetX - Target X position
     * @param {number} targetY - Target Y position
     * @param {Object} config - Projectile configuration
     */
    constructor(scene, x, y, targetX, targetY, config = {}) {
        // Get asset with fallback
        const assetKey = assetManager.getAssetOrFallback(
            scene,
            'projectile_basic',
            (s, key) => assetManager.generateProjectileSprite(s, key)
        );

        super(scene, x, y, assetKey);

        // Add to scene
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Configuration
        this.#damage = config.damage || 10;
        this.#speed = config.speed || 1.33; // 2/3 of player speed
        this.#owner = config.owner || 'player'; // 'player' or 'enemy'
        this.#maxDistance = config.maxDistance || 2000;
        this.#piercing = config.piercing || false;

        // State
        this.#traveledDistance = 0;
        this.#hasHit = false;

        // Setup physics
        this.setDisplaySize(8, 8);
        this.setCollideWorldBounds(false);

        // Calculate direction
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            const normalizedX = (dx / distance) * this.#speed * 300;
            const normalizedY = (dy / distance) * this.#speed * 300;
            this.body.setVelocity(normalizedX, normalizedY);

            // Rotate to face direction
            this.rotation = Math.atan2(dy, dx);
        }

        logger.info(`Projectile created: ${this.#owner} damage=${this.#damage}`);
    }

    // ========== PRIVATE FIELDS ==========

    #damage;
    #speed;
    #owner;
    #maxDistance;
    #piercing;
    #traveledDistance;
    #hasHit;

    // ========== UPDATE ==========

    /**
     * Update projectile (called every frame)
     */
    update() {
        if (!this.active) {
            return;
        }

        // Calculate distance traveled
        if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
            const speed = Math.sqrt(
                this.body.velocity.x ** 2 + this.body.velocity.y ** 2
            );
            this.#traveledDistance += speed * (1 / 60); // Approximate per frame
        }

        // Check if exceeded max distance
        if (this.#traveledDistance > this.#maxDistance) {
            this.destroy();
        }

        // Check if off-screen
        const { width, height } = this.scene.cameras.main;
        if (
            this.x < -50 || this.x > width + 50 ||
            this.y < -50 || this.y > height + 50
        ) {
            this.destroy();
        }
    }

    // ========== COLLISION ==========

    /**
     * Handle hit on enemy
     * @param {Enemy} enemy - Hit enemy
     * @returns {boolean} Whether projectile should be destroyed
     */
    onHitEnemy(enemy) {
        if (this.#hasHit && !this.#piercing) {
            return true;
        }

        // Apply damage
        const isDead = enemy.takeDamage(this.#damage);

        // Visual feedback
        this.createHitEffect();

        // Lifesteal (if player projectile)
        if (this.#owner === 'player') {
            const player = this.scene.gameState.player;
            const lifestealAmount = this.#damage * 0.1; // 10% lifesteal
            if (lifestealAmount > 0) {
                player.heal(lifestealAmount);
            }
        }

        this.#hasHit = true;

        if (!this.#piercing) {
            return true; // Destroy projectile
        }

        return false; // Keep projectile if piercing
    }

    /**
     * Create hit visual effect
     * @private
     */
    createHitEffect() {
        const graphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(COLORS.ACCENT_GREEN, 0.8);
        graphics.fillCircle(this.x, this.y, 12);

        graphics.generateTexture('hit_effect', 24, 24);
        graphics.destroy();

        const effect = this.scene.add.image(this.x, this.y, 'hit_effect');
        this.scene.tweens.add({
            targets: effect,
            scale: 0,
            alpha: 0,
            duration: 300,
            onComplete: () => effect.destroy()
        });
    }

    // ========== GETTERS ==========

    /**
     * Get damage
     * @returns {number}
     */
    getDamage() {
        return this.#damage;
    }

    /**
     * Get owner
     * @returns {string} 'player' or 'enemy'
     */
    getOwner() {
        return this.#owner;
    }

    /**
     * Check if is player projectile
     * @returns {boolean}
     */
    isPlayerProjectile() {
        return this.#owner === 'player';
    }

    /**
     * Check if is enemy projectile
     * @returns {boolean}
     */
    isEnemyProjectile() {
        return this.#owner === 'enemy';
    }

    // ========== SETTERS ==========

    /**
     * Set damage
     * @param {number} damage - New damage
     */
    setDamage(damage) {
        this.#damage = Math.max(1, damage);
    }

    /**
     * Set piercing
     * @param {boolean} piercing - Whether projectile pierces
     */
    setPiercing(piercing) {
        this.#piercing = piercing;
    }

    // ========== CLEANUP ==========

    /**
     * Destroy projectile
     */
    destroy() {
        if (this.active) {
            super.destroy();
        }
    }
}
