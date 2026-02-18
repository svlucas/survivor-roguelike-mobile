// src/entities/coin.js
/**
 * Coin Class
 * Represents coins dropped by enemies for player collection
 */

class Coin extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, config = {}) {
        // Create procedurally if no texture exists
        if (!scene.textures.exists('coin')) {
            const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
            graphics.fillStyle(0xdaa520, 1);
            graphics.fillCircle(6, 6, 6);
            graphics.fillStyle(0xffff00, 1);
            graphics.fillCircle(4, 4, 2);
            graphics.generateTexture('coin', 12, 12);
            graphics.destroy();
        }

        super(scene, x, y, 'coin');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.goldValue = config.goldValue || 10;
        this.collectible = true;
        this.floatDuration = config.floatDuration || 30000;

        // Physics
        this.setDisplaySize(12, 12);
        this.setCollideWorldBounds(true);
        this.setBounce(0.4);
        this.body.setDrag(0.99);

        // Initial velocity
        const angle = Phaser.Math.Between(0, 360);
        const speed = Phaser.Math.Between(50, 150);
        const vx = Math.cos(Phaser.Math.DegToRad(angle)) * speed;
        const vy = Math.sin(Phaser.Math.DegToRad(angle)) * speed;
        this.body.setVelocity(vx, vy);

        // Setup animation
        this.setupAnimation();

        // Disappear timer
        this.scene.time.delayedCall(this.floatDuration, () => {
            if (this.active) {
                this.disappear();
            }
        });

        console.log(`Coin created at (${x}, ${y})`);
    }

    /**
     * Setup animation
     * @private
     */
    setupAnimation() {
        // Float animation
        this.scene.tweens.add({
            targets: this,
            y: this.y - 10,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.inout'
        });

        // Rotation
        this.scene.tweens.add({
            targets: this,
            rotation: Math.PI * 2,
            duration: 2000,
            repeat: -1
        });
    }

    /**
     * Update coin
     */
    update() {
        if (!this.active) {
            return;
        }

        // Apply friction
        this.body.velocity.x *= 0.98;
        this.body.velocity.y *= 0.98;

        // Check if off-screen
        const { width, height } = this.scene.cameras.main;
        if (
            this.x < -100 || this.x > width + 100 ||
            this.y < -100 || this.y > height + 100
        ) {
            this.destroy();
        }
    }

    /**
     * Collect coin
     * @param {Player} player
     */
    collect(player) {
        if (!this.collectible) {
            return;
        }

        // Add gold to game state
        if (this.scene.gameState) {
            this.scene.gameState.currentGold += this.goldValue;
        }

        // Visual feedback
        const text = this.scene.add.text(
            this.x,
            this.y,
            `+${this.goldValue}`,
            {
                fontSize: '12px',
                fontFamily: 'Courier New',
                fontStyle: 'bold',
                fill: '#daa520'
            }
        ).setOrigin(0.5);

        this.scene.tweens.add({
            targets: text,
            y: this.y - 30,
            alpha: 0,
            duration: 800,
            ease: 'Power2.out',
            onComplete: () => text.destroy()
        });

        this.destroy();

        console.log(`Coin collected: +${this.goldValue} gold`);
    }

    /**
     * Disappear
     * @private
     */
    disappear() {
        this.scene.tweens.add({
            targets: this,
            alpha: 0,
            duration: 300,
            onComplete: () => this.destroy()
        });
    }

    // Getters
    getGoldValue() {
        return this.goldValue;
    }

    isCollectible() {
        return this.collectible;
    }
}
