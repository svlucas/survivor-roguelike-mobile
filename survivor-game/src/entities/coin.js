// src/entities/coin.js
/**
 * Coin Class
 * Represents coins dropped by enemies for player collection
 */

class Coin extends Phaser.Physics.Arcade.Sprite {
    /**
     * Constructor
     * @param {Phaser.Scene} scene - Scene
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {Object} config - Coin configuration
     */
    constructor(scene, x, y, config = {}) {
        // Get asset with fallback
        const assetKey = assetManager.getAssetOrFallback(
            scene,
            'coin',
            (s, key) => assetManager.generateCoinSprite(s, key)
        );

        super(scene, x, y, assetKey);

        // Add to scene
        scene.add.existing(this);
        scene.physics.add.existing(this);

        // Configuration
        this.#goldValue = config.goldValue || 10;
        this.#collectible = true;
        this.#floatDuration = config.floatDuration || 30000; // 30 seconds before disappear

        // Physics
        this.setDisplaySize(12, 12);
        this.setCollideWorldBounds(true);
        this.setBounce(0.4);
        this.body.setDrag(0.99);

        // Initial velocity (random direction)
        const angle = Phaser.Math.Between(0, 360);
        const speed = Phaser.Math.Between(50, 150);
        const vx = Math.cos(Phaser.Math.DegToRad(angle)) * speed;
        const vy = Math.sin(Phaser.Math.DegToRad(angle)) * speed;
        this.body.setVelocity(vx, vy);

        // Setup animation
        this.setupAnimation();

        // Disappear timer
        this.scene.time.delayedCall(this.#floatDuration, () => {
            if (this.active) {
                this.disappear();
            }
        });

        logger.info(`Coin created at (${x}, ${y}) value=${this.#goldValue}`);
    }

    // ========== PRIVATE FIELDS ==========

    #goldValue;
    #collectible;
    #floatDuration;
    #float AnimationInProgress;

    // ========== SETUP ==========

    /**
     * Setup floating animation
     * @private
     */
    setupAnimation() {
        // Float up and down slightly
        this.scene.tweens.add({
            targets: this,
            y: this.y - 10,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.inout'
        });

        // Rotate
        this.scene.tweens.add({
            targets: this,
            rotation: Math.PI * 2,
            duration: 2000,
            repeat: -1
        });
    }

    // ========== UPDATE ==========

    /**
     * Update coin (called every frame)
     */
    update() {
        if (!this.active) {
            return;
        }

        // Apply slight friction
        this.body.velocity.x *= 0.98;
        this.body.velocity.y *= 0.98;

        // Check if off-screen (despawn)
        const { width, height } = this.scene.cameras.main;
        if (
            this.x < -100 || this.x > width + 100 ||
            this.y < -100 || this.y > height + 100
        ) {
            this.destroy();
        }
    }

    // ========== COLLECTION ==========

    /**
     * Collect coin
     * @param {Player} player - Player collecting coin
     */
    collect(player) {
        if (!this.#collectible) {
            return;
        }

        // Add gold to player
        this.scene.gameState.currentGold += this.#goldValue;

        // Visual feedback
        this.createCollectionEffect();

        // Destroy
        this.destroy();

        logger.info(`Coin collected: +${this.#goldValue} gold`);
    }

    /**
     * Create collection visual effect
     * @private
     */
    createCollectionEffect() {
        // Create floating text showing gold gained
        const text = this.scene.add.text(
            this.x,
            this.y,
            `+${this.#goldValue}`,
            {
                fontSize: '12px',
                fontFamily: 'Courier New',
                fontStyle: 'bold',
                fill: COLORS.GOLD
            }
        ).setOrigin(0.5);

        // Float up and fade
        this.scene.tweens.add({
            targets: text,
            y: this.y - 30,
            alpha: 0,
            duration: 800,
            ease: 'Power2.out',
            onComplete: () => text.destroy()
        });

        // Particle effect
        const graphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
        graphics.fillStyle(COLORS.GOLD, 1);
        graphics.fillCircle(4, 4, 3);
        graphics.generateTexture('coin_particle', 8, 8);
        graphics.destroy();

        for (let i = 0; i < 5; i++) {
            const angle = (i / 5) * Math.PI * 2;
            const particle = this.scene.add.image(this.x, this.y, 'coin_particle');
            const speed = 100;

            this.scene.tweens.add({
                targets: particle,
                x: this.x + Math.cos(angle) * 50,
                y: this.y + Math.sin(angle) * 50,
                alpha: 0,
                duration: 600,
                ease: 'Power2.out',
                onComplete: () => particle.destroy()
            });
        }
    }

    /**
     * Disappear after time
     * @private
     */
    disappear() {
        // Fade out
        this.scene.tweens.add({
            targets: this,
            alpha: 0,
            duration: 300,
            onComplete: () => this.destroy()
        });
    }

    // ========== GETTERS ==========

    /**
     * Get gold value
     * @returns {number}
     */
    getGoldValue() {
        return this.#goldValue;
    }

    /**
     * Check if collectible
     * @returns {boolean}
     */
    isCollectible() {
        return this.#collectible;
    }

    // ========== SETTERS ==========

    /**
     * Set gold value
     * @param {number} value - Gold value
     */
    setGoldValue(value) {
        this.#goldValue = Math.max(1, value);
    }

    /**
     * Set collectible
     * @param {boolean} collectible - Whether can be collected
     */
    setCollectible(collectible) {
        this.#collectible = collectible;
    }

    // ========== CLEANUP ==========

    /**
     * Destroy coin
     */
    destroy() {
        if (this.active) {
            // Stop tweens
            this.scene.tweens.killTweensOf(this);
            super.destroy();
        }
    }
}
