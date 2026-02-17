// src/constants/powerUpDefinitions.js
/**
 * Power-up Definitions
 * All available power-ups for the player
 */

const POWER_UP_DEFINITIONS = {
    // 1. HEALTH RESTORE
    HEALTH_RESTORE: {
        id: 'health_restore',
        labelKey: 'powerup.healthRestore',
        descriptionKey: 'powerup.healthRestoreDesc',
        icon: '❤️',
        category: 'health',
        canStackMultipleTimes: true,
        effect: (player) => {
            const healAmount = player.getMaxHealth() * 0.2; // 20% of max health
            player.heal(healAmount);
            logger.info(`Player healed for ${healAmount} HP`);
        }
    },

    // 2. HEALTH REGEN
    HEALTH_REGEN: {
        id: 'health_regen',
        labelKey: 'powerup.healthRegen',
        descriptionKey: 'powerup.healthRegenDesc',
        icon: '💚',
        category: 'health',
        canStackMultipleTimes: true,
        duration: 120000, // 2 minutes
        regenAmount: 0.01, // 1% of max health
        regenInterval: 5000, // Every 5 seconds
        effect: (player, duration, regenAmount, regenInterval) => {
            const maxHealth = player.getMaxHealth();
            const healPerTick = maxHealth * regenAmount;
            const ticks = duration / regenInterval;
            let currentTick = 0;

            const regenTimer = setInterval(() => {
                if (currentTick >= ticks || !player.isAlive()) {
                    clearInterval(regenTimer);
                    return;
                }
                player.heal(healPerTick);
                currentTick++;
            }, regenInterval);

            logger.info('Health regen started for 2 minutes');
        }
    },

    // 3. COLLECTION AREA
    COLLECTION_AREA: {
        id: 'collection_area',
        labelKey: 'powerup.collectionArea',
        descriptionKey: 'powerup.collectionAreaDesc',
        icon: '🎯',
        category: 'utility',
        canStackMultipleTimes: true,
        maxStacks: 5,
        areaIncrease: 1, // 1 unit per pickup
        effect: (player) => {
            player.addCollectionAreaBonus(1);
            logger.info('Collection area increased by 1 unit');
        }
    },

    // 4. ATTACK SPEED
    ATTACK_SPEED: {
        id: 'attack_speed',
        labelKey: 'powerup.attackSpeed',
        descriptionKey: 'powerup.attackSpeedDesc',
        icon: '⚡',
        category: 'combat',
        canStackMultipleTimes: true,
        minCooldown: 333, // 3 attacks per second (1000/3)
        baseCooldown: 500, // 2 attacks per second
        reductionPerStack: 50, // Reduce by 50ms per stack
        effect: (player) => {
            player.decreaseAttackCooldown(50);
            logger.info('Attack speed increased');
        }
    },

    // 5. PROJECTILE REAR
    PROJECTILE_REAR: {
        id: 'projectile_rear',
        labelKey: 'powerup.projectileRear',
        descriptionKey: 'powerup.projectileRearDesc',
        icon: '🔄',
        category: 'combat',
        canStackMultipleTimes: false,
        exclusive: true,
        effect: (player) => {
            player.enableRearProjectile();
            logger.info('Rear projectile enabled');
        }
    },

    // 6. PROTECTIVE SPHERE
    PROTECTIVE_SPHERE: {
        id: 'protective_sphere',
        labelKey: 'powerup.protectiveSphere',
        descriptionKey: 'powerup.protectiveSphereDesc',
        icon: '🌀',
        category: 'defense',
        canStackMultipleTimes: true,
        maxSpheres: 8,
        spheresPerStack: 1,
        sphereSpeed: 100,
        effect: (player) => {
            player.addProtectiveSphere();
            logger.info('Protective sphere added');
        }
    },

    // 7. DAMAGE BOOST
    DAMAGE_BOOST: {
        id: 'damage_boost',
        labelKey: 'powerup.damageBoost',
        descriptionKey: 'powerup.damageBoostDesc',
        icon: '💥',
        category: 'combat',
        canStackMultipleTimes: true,
        damageMultiplier: 1.5, // 50% increase
        effect: (player) => {
            player.multipleDamage(1.5);
            logger.info('Damage increased by 50%');
        }
    },

    // 8. SECONDARY ATTACK
    SECONDARY_ATTACK: {
        id: 'secondary_attack',
        labelKey: 'powerup.secondaryAttack',
        descriptionKey: 'powerup.secondaryAttackDesc',
        icon: '🎯',
        category: 'combat',
        canStackMultipleTimes: false,
        exclusive: true,
        effect: (player) => {
            player.enableSecondaryAttack();
            logger.info('Secondary attack enabled');
        }
    },

    // 9. TEMPORARY SHIELD
    TEMPORARY_SHIELD: {
        id: 'temporary_shield',
        labelKey: 'powerup.temporaryShield',
        descriptionKey: 'powerup.temporaryShieldDesc',
        icon: '🛡️',
        category: 'defense',
        canStackMultipleTimes: true,
        duration: 10000, // 10 seconds
        shieldEffect: (player, duration) => {
            player.setInvulnerable(true);
            setTimeout(() => {
                player.setInvulnerable(false);
            }, duration);
            logger.info('Shield active for 10 seconds');
        }
    },

    // 10. PROJECTILE SIDES
    PROJECTILE_SIDES: {
        id: 'projectile_sides',
        labelKey: 'powerup.projectileSides',
        descriptionKey: 'powerup.projectileSidesDesc',
        icon: '↔️',
        category: 'combat',
        canStackMultipleTimes: false,
        exclusive: true,
        effect: (player) => {
            player.enableSideProjectiles();
            logger.info('Side projectiles enabled');
        }
    },

    // 11. REVIVE
    REVIVE: {
        id: 'revive',
        labelKey: 'powerup.revive',
        descriptionKey: 'powerup.reviveDesc',
        icon: '🔃',
        category: 'special',
        canStackMultipleTimes: false,
        exclusive: true,
        effect: (player) => {
            player.addExtraLife();
            logger.info('Extra life granted');
        }
    }
};

/**
 * Get random power-ups for selection screen
 * @param {number} count - Number of power-ups to select
 * @returns {Array} Array of random power-up definitions
 */
function getRandomPowerUps(count = 3) {
    const available = gameConfig.getAvailablePowerUps()
        .map(key => POWER_UP_DEFINITIONS[key])
        .filter(pu => pu !== undefined);

    const shuffled = Phaser.Utils.Array.Shuffle([...available]);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get all power-up definitions
 * @returns {Object} All power-up definitions
 */
function getAllPowerUpDefinitions() {
    return { ...POWER_UP_DEFINITIONS };
}

/**
 * Check if power-up is exclusive (can't be stacked)
 * @param {string} powerUpId - Power-up ID
 * @returns {boolean} Whether power-up is exclusive
 */
function isPowerUpExclusive(powerUpId) {
    const powerUp = Object.values(POWER_UP_DEFINITIONS)
        .find(pu => pu.id === powerUpId);
    return powerUp && !powerUp.canStackMultipleTimes;
}
