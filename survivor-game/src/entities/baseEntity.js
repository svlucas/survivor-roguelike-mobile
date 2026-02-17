// src/entities/baseEntity.js
/**
 * Base Entity Class
 * Abstract base class for all game entities (Player, Enemy)
 * Implements common functionality and defines interface
 */

class BaseEntity extends Phaser.Physics.Arcade.Sprite {
    /**
     * Constructor
     * @param {Phaser.Scene} scene - Phaser scene
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} textureKey - Texture key
     * @param {Object} entityConfig - Entity configuration
     */
    constructor(scene, x, y, textureKey, entityConfig) {
        super(scene, x, y);

        // Initialize with Phaser
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Entity properties
        this.entityConfig = entityConfig;
        this.#maxHealth = entityConfig.maxHealth || 100;
        this.#health = this.#maxHealth;
        this.#attack = entityConfig.attack || 10;
        this.#speed = entityConfig.speed || 1;

        // Entity state
        this.#isAlive = true;
        this.#isDamageDealt = false;

        // Display
        this.setTexture(textureKey);
        this.setDisplaySize(entityConfig.displaySize || 40);
        this.setCollideWorldBounds(true);
        this.setBounce(0.2);
    }

    // ========== Properties ==========

    #maxHealth;
    #health;
    #attack;
    #speed;
    #isAlive;
    #isDamageDealt;

    // ========== Getters ==========

    /**
     * Get current health value
     * @returns {number}
     */
    getHealth() {
        return this.#health;
    }

    /**
     * Get maximum health value
     * @returns {number}
     */
    getMaxHealth() {
        return this.#maxHealth;
    }

    /**
     * Get health percentage (0-100)
     * @returns {number}
     */
    getHealthPercentage() {
        return (this.#health / this.#maxHealth) * 100;
    }

    /**
     * Get attack damage value
     * @returns {number}
     */
    getAttack() {
        return this.#attack;
    }

    /**
     * Get movement speed
     * @returns {number}
     */
    getSpeed() {
        return this.#speed;
    }

    /**
     * Check if entity is alive
     * @returns {boolean}
     */
    isAlive() {
        return this.#isAlive;
    }

    /**
     * Check if entity is dead
     * @returns {boolean}
     */
    isDead() {
        return !this.#isAlive;
    }

    // ========== Setters ==========

    /**
     * Set maximum health value
     * @param {number} value - New maximum health
     */
    setMaxHealth(value) {
        this.#maxHealth = Math.max(1, value);
        // Clamp current health to new max
        this.#health = Math.min(this.#health, this.#maxHealth);
    }

    /**
     * Set health value
     * @param {number} value - New health value
     */
    setHealth(value) {
        this.#health = Phaser.Math.Clamp(value, 0, this.#maxHealth);
    }

    /**
     * Set attack damage value
     * @param {number} value - New attack damage
     */
    setAttack(value) {
        this.#attack = Math.max(0, value);
    }

    /**
     * Set movement speed
     * @param {number} value - New speed multiplier
     */
    setSpeed(value) {
        this.#speed = Math.max(0.1, value);
    }

    // ========== Core Methods ==========

    /**
     * Take damage
     * @param {number} damage - Damage amount
     * @returns {boolean} Whether entity died
     */
    takeDamage(damage) {
        if (!this.#isAlive || damage <= 0) {
            return false;
        }

        const actualDamage = Math.max(1, damage);
        this.#health = Math.max(0, this.#health - actualDamage);

        // Visual feedback
        this.createDamageEffect();

        // Check if dead
        if (this.#health <= 0) {
            this.die();
            return true;
        }

        return false;
    }

    /**
     * Heal entity
     * @param {number} amount - Healing amount
     * @returns {number} Actual healing applied
     */
    heal(amount) {
        if (!this.#isAlive || amount <= 0) {
            return 0;
        }

        const oldHealth = this.#health;
        this.#health = Math.min(this.#maxHealth, this.#health + amount);
        const actualHealing = this.#health - oldHealth;

        if (actualHealing > 0) {
            this.createHealEffect();
        }

        return actualHealing;
    }

    /**
     * Apply upgrade multiplier
     * @param {string} upgradeType - Type of upgrade
     * @param {number} multiplier - Multiplier value
     */
    applyUpgrade(upgradeType, multiplier) {
        switch (upgradeType) {
            case UPGRADE_DEFINITIONS.HEALTH.type:
                this.#maxHealth *= multiplier;
                this.#health = this.#maxHealth;
                break;
            case UPGRADE_DEFINITIONS.DAMAGE.type:
                this.#attack *= multiplier;
                break;
            case UPGRADE_DEFINITIONS.SPEED.type:
                this.#speed *= multiplier;
                break;
            default:
                logger.warn(`Unknown upgrade type: ${upgradeType}`);
        }
    }

    /**
     * Move towards target position
     * @param {number} targetX - Target X coordinate
     * @param {number} targetY - Target Y coordinate
     */
    moveTowards(targetX, targetY) {
        if (!this.#isAlive) {
            return;
        }

        const dx = targetX - this.x;
        const dy = targetY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance === 0) {
            this.setVelocity(0, 0);
            return;
        }

        const normalizedX = (dx / distance) * this.#speed * GAME_CONFIG.WORLD_WIDTH;
        const normalizedY = (dy / distance) * this.#speed * GAME_CONFIG.WORLD_HEIGHT;

        this.setVelocity(normalizedX, normalizedY);
    }

    /**
     * Stop all movement
     */
    stopMovement() {
        this.setVelocity(0, 0);
    }

    /**
     * Die
     */
    die() {
        this.#isAlive = false;
        this.setActive(false);
        this.createDeathEffect();
        this.disableBody(true, true);

        eventBus.emit(GAME_EVENTS.ENTITY_DIED, { entity: this });
    }

    /**
     * Reset entity to initial state
     */
    reset() {
        this.#health = this.#maxHealth;
        this.#isAlive = true;
        this.setActive(true);
        this.enableBody(true, 0, 0, true, true);
    }

    // ========== Visual Effects ==========

    /**
     * Create damage visual effect
     * @protected
     */
    createDamageEffect() {
        // Flash white
        this.setTint(COLORS.YELLOW);
        this.scene.time.delayedCall(100, () => {
            if (this.active) {
                this.clearTint();
            }
        });
    }

    /**
     * Create healing visual effect
     * @protected
     */
    createHealEffect() {
        // Flash green
        this.setTint(COLORS.ACCENT_GREEN);
        this.scene.time.delayedCall(100, () => {
            if (this.active) {
                this.clearTint();
            }
        });
    }

    /**
     * Create death visual effect
     * @protected
     */
    createDeathEffect() {
        // Fade out
        this.scene.tweens.add({
            targets: this,
            alpha: 0,
            duration: 300,
            ease: 'Power2'
        });
    }

    // ========== Lifecycle ==========

    /**
     * Update entity (called every frame)
     * @abstract
     */
    update() {
        if (!this.#isAlive) {
            return;
        }

        // Override in subclasses
    }

    /**
     * Clean up resources
     */
    destroy() {
        this.die();
        super.destroy();
    }
}
