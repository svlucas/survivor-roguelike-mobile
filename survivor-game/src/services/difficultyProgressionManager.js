// src/services/difficultyProgressionManager.js
/**
 * Difficulty Progression Manager
 * Manages progressive difficulty scaling based on time or phase
 * Singleton pattern
 */

class DifficultyProgressionManager {
    static instance = null;

    constructor() {
        if (DifficultyProgressionManager.instance) {
            return DifficultyProgressionManager.instance;
        }

        DifficultyProgressionManager.instance = this;
    }

    /**
     * Calculate number of enemies to spawn
     * @param {string} gameMode - 'waves' or 'survival'
     * @param {number} phaseOrTime - Phase number (waves) or seconds elapsed (survival)
     * @param {string} difficulty - 'easy', 'hard', 'hell'
     * @returns {number} Number of enemies to spawn
     */
    calculateEnemyCount(gameMode, phaseOrTime, difficulty) {
        const baseCounts = {
            easy: { base: 2, scaling: 1.2 },
            hard: { base: 3, scaling: 1.5 },
            hell: { base: 4, scaling: 1.8 }
        };

        const config = baseCounts[difficulty] || baseCounts.hard;

        if (gameMode === 'waves') {
            // Waves mode: base + (phase - 1) * scaling
            return Math.floor(config.base + (phaseOrTime - 1) * config.scaling);
        } else {
            // Survival mode: base + (time / 60) * scaling
            // At 60s: base + 1 * scaling
            // At 120s: base + 2 * scaling
            const timeMinutes = Math.floor(phaseOrTime / 60);
            return Math.floor(config.base + timeMinutes * config.scaling);
        }
    }

    /**
     * Get spawn points based on map size
     * @param {string} mapSize - 'small', 'medium', 'large'
     * @returns {Array} Array of spawn point coordinates
     */
    getSpawnPoints(mapSize) {
        const dimensions = this.getMapDimensions(mapSize);
        const { width, height } = dimensions;

        if (mapSize === 'small') {
            // No spawning, only from edges
            return [];
        } else if (mapSize === 'medium') {
            // 4 spawn points
            const padding = 50;
            return [
                { x: padding, y: padding },              // Top-left
                { x: width - padding, y: padding },      // Top-right
                { x: padding, y: height - padding },     // Bottom-left
                { x: width - padding, y: height - padding } // Bottom-right
            ];
        } else {
            // large: 8 spawn points
            const padding = 60;
            const quarterW = width / 4;
            const quarterH = height / 4;
            return [
                { x: padding, y: padding },                      // Top-left corner
                { x: width - padding, y: padding },              // Top-right corner
                { x: padding, y: height - padding },             // Bottom-left corner
                { x: width - padding, y: height - padding },     // Bottom-right corner
                { x: quarterW, y: padding },                     // Top-middle-left
                { x: width - quarterW, y: padding },             // Top-middle-right
                { x: quarterW, y: height - padding },            // Bottom-middle-left
                { x: width - quarterW, y: height - padding }     // Bottom-middle-right
            ];
        }
    }

    /**
     * Get map dimensions based on size
     * @param {string} mapSize - 'small', 'medium', 'large'
     * @returns {Object} { width, height }
     */
    getMapDimensions(mapSize) {
        const dimensions = {
            small: { width: 512, height: 512 },
            medium: { width: 768, height: 768 },
            large: { width: 1024, height: 768 }
        };
        return dimensions[mapSize] || dimensions.medium;
    }

    /**
     * Calculate enemy stat multipliers based on difficulty
     * @param {string} difficulty - 'easy', 'hard', 'hell'
     * @returns {Object} { health, attack }
     */
    getDifficultyMultipliers(difficulty) {
        const multipliers = {
            easy: { health: 0.7, attack: 0.6 },
            hard: { health: 1.0, attack: 1.0 },
            hell: { health: 1.5, attack: 1.4 }
        };
        return multipliers[difficulty] || multipliers.hard;
    }

    /**
     * Calculate enemy spawn interval (how often to spawn new enemy)
     * @param {string} gameMode - 'waves' or 'survival'
     * @param {number} phaseOrTime - Phase or time
     * @param {string} difficulty - Difficulty level
     * @returns {number} Milliseconds between spawns
     */
    getEnemySpawnInterval(gameMode, phaseOrTime, difficulty) {
        const baseIntervals = {
            easy: 400,
            hard: 300,
            hell: 250
        };

        const baseInterval = baseIntervals[difficulty] || baseIntervals.hard;

        if (gameMode === 'waves') {
            // Spawns get closer together each wave
            // Wave 1: 300ms (hard)
            // Wave 5: 250ms
            // Wave 10: 200ms
            const reduction = Math.min(100, phaseOrTime * 10);
            return Math.max(100, baseInterval - reduction);
        } else {
            // Survival: gets harder every minute
            // 0-60s: base interval
            // 60-120s: -20ms
            // 120-180s: -40ms, etc.
            const timeMinutes = Math.floor(phaseOrTime / 60);
            const reduction = Math.min(150, timeMinutes * 20);
            return Math.max(100, baseInterval - reduction);
        }
    }

    /**
     * Calculate enemy stats with all scaling applied
     * @param {Object} enemyDefinition - Base enemy definition
     * @param {string} gameMode - 'waves' or 'survival'
     * @param {number} phaseOrTime - Phase or time
     * @param {string} difficulty - Difficulty level
     * @returns {Object} Scaled enemy stats
     */
    getScaledEnemyStats(enemyDefinition, gameMode, phaseOrTime, difficulty) {
        const diffMult = this.getDifficultyMultipliers(difficulty);

        // Base stats
        let health = enemyDefinition.baseHealth * diffMult.health;
        let attack = enemyDefinition.baseAttack * diffMult.attack;
        let speed = enemyDefinition.baseSpeed;

        // Progressive scaling over time/waves
        if (gameMode === 'waves') {
            // Every wave: +2% health, +1% attack
            const healthBonus = Math.pow(1.02, phaseOrTime - 1);
            const attackBonus = Math.pow(1.01, phaseOrTime - 1);
            health *= healthBonus;
            attack *= attackBonus;
        } else {
            // Every 30 seconds: +3% health, +1.5% attack
            const timeIntervals = Math.floor(phaseOrTime / 30);
            const healthBonus = Math.pow(1.03, timeIntervals);
            const attackBonus = Math.pow(1.015, timeIntervals);
            health *= healthBonus;
            attack *= attackBonus;
        }

        return {
            health: Math.round(health),
            attack: Math.round(attack),
            speed
        };
    }

    /**
     * Get projectile speed
     * Based on enemy type and any boss abilities
     * @param {Object} enemyDefinition - Enemy or boss definition
     * @returns {number} Projectile speed multiplier
     */
    getProjectileSpeed(enemyDefinition) {
        // Default: 2/3 of player initial speed (2.0 * 2/3 = 1.33)
        return enemyDefinition.projectileSpeed || 1.33;
    }

    /**
     * Calculate enemy contact damage
     * Contact damage = current health of enemy
     * @param {number} enemyCurrentHealth - Enemy's remaining health
     * @returns {number} Damage dealt
     */
    calculateContactDamage(enemyCurrentHealth) {
        return Math.max(1, Math.floor(enemyCurrentHealth));
    }

    /**
     * Determine if enemy should be available based on time
     * @param {Object} enemyDefinition - Enemy definition
     * @param {number} timeOrPhase - Time elapsed or phase
     * @param {string} gameMode - 'waves' or 'survival'
     * @returns {boolean} Whether enemy should be available
     */
    isEnemyAvailable(enemyDefinition, timeOrPhase, gameMode) {
        const tierUnlockSchedule = {
            1: 0,      // Always available
            2: 50,     // 50s or wave 5
            3: 100,    // 100s or wave 10
            4: 150     // 150s or wave 15
        };

        const unlockTime = tierUnlockSchedule[enemyDefinition.tier];

        if (gameMode === 'waves') {
            // Approximate: wave 5 ≈ 50 seconds
            const approximateWave = (timeOrPhase / 10) + 1;
            return approximateWave >= unlockTime;
        } else {
            return timeOrPhase >= unlockTime;
        }
    }

    /**
     * Get enemy spawn rate scaling over time
     * More enemies spawn as game progresses
     * @param {number} timeOrPhase - Time elapsed or phase
     * @param {string} gameMode - 'waves' or 'survival'
     * @returns {number} Spawn rate multiplier (1.0 = normal)
     */
    getSpawnRateMultiplier(timeOrPhase, gameMode) {
        if (gameMode === 'waves') {
            // Every 5 waves: +20% enemy count
            const waves = Math.floor(timeOrPhase / 5);
            return 1.0 + (waves * 0.2);
        } else {
            // Every 60 seconds: +10% enemy count
            const minutes = Math.floor(timeOrPhase / 60);
            return 1.0 + (minutes * 0.1);
        }
    }

    /**
     * Get singleton instance
     * @returns {DifficultyProgressionManager} Instance
     */
    static getInstance() {
        if (!DifficultyProgressionManager.instance) {
            DifficultyProgressionManager.instance = new DifficultyProgressionManager();
        }
        return DifficultyProgressionManager.instance;
    }
}

// Create singleton instance
const difficultyProgression = DifficultyProgressionManager.getInstance();
