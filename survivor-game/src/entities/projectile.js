// src/entities/projectile.js
/**
 * Projectile Class
 * Handles projectiles fired by player and enemies
 */

class Projectile extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, targetX, targetY, config = {}) {
        // Create procedurally if no texture exists
        if (!scene.textures.exists('projectile_basic')) {
            const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
            graphics.fillStyle(0xffff00, 1);
            graphics.fillCircle(4, 4, 4);
            graphics.generateTexture('projectile_basic', 8, 8);
            graphics.destroy();
        }

        super(scene, x, y, 'projectile_basic');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.damage = config.damage || 10;
        this.speed = config.speed || 1.33;
        this.owner = config.owner || 'player';
        this.maxDistance = config.maxDistance || 2000;
        this.piercing = config.piercing || false;

        this.traveledDistance = 0;
        this.hasHit = false;

        this.setDisplaySize(8, 8);
        this.setCollideWorldBounds(false);

        // Calculate direction
        const dx = targetX - x;
        const dy = targetY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            const normalizedX = (dx / distance) * this.speed * 300;
            const normalizedY = (dy / distance) * this.speed * 300;
            this.body.setVelocity(normalizedX, normalizedY);

            this.rotation = Math.atan2(dy, dx);
        }

        console.log(`Projectile created: ${this.owner}`);
    }

    /**
     * Update projectile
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
            this.traveledDistance += speed * (1 / 60);
        }

        // Check if exceeded max distance
        if (this.traveledDistance > this.maxDistance) {
            this.destroy();
            return;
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

    /**
     * Handle hit on enemy
     * @param {Enemy} enemy
     * @returns {boolean} Whether projectile should be destroyed
     */
    onHitEnemy(enemy) {
        if (this.hasHit && !this.piercing) {
            return true;
        }

        // Apply damage
        const isDead = enemy.takeDamage(this.damage);

        // Lifesteal (if player projectile)
        if (this.owner === 'player' && this.scene.gameState && this.scene.gameState.player) {
            const player = this.scene.gameState.player;
            const lifestealAmount = this.damage * 0.1;
            if (lifestealAmount > 0) {
                player.heal(lifestealAmount);
            }
        }

        this.hasHit = true;

        if (!this.piercing) {
            return true;
        }

        return false;
    }

    // Getters
    getDamage() {
        return this.damage;
    }

    getOwner() {
        return this.owner;
    }

    isPlayerProjectile() {
        return this.owner === 'player';
    }

    isEnemyProjectile() {
        return this.owner === 'enemy';
    }
}
