// src/services/gameConfigManager.js
/**
 * Game Config Manager
 * Manages customizable game settings and configurations
 * Singleton pattern
 */

class GameConfigManager {
    static instance = null;

    constructor() {
        if (GameConfigManager.instance) {
            return GameConfigManager.instance;
        }

        this.initializeDefaults();
        GameConfigManager.instance = this;
    }

    /**
     * Initialize default configurations
     * @private
     */
    initializeDefaults() {
        // Available power-ups (all by default)
        this.availablePowerUps = this.loadOrDefault('survivor_available_powerups', [
            'HEALTH_RESTORE',
            'HEALTH_REGEN',
            'COLLECTION_AREA',
            'ATTACK_SPEED',
            'PROJECTILE_REAR',
            'PROTECTIVE_SPHERE',
            'DAMAGE_BOOST',
            'SECONDARY_ATTACK',
            'TEMPORARY_SHIELD',
            'PROJECTILE_SIDES',
            'REVIVE'
        ]);

        // Available enemies (all by default)
        this.availableEnemies = this.loadOrDefault('survivor_available_enemies', [
            'GOBLIN',
            'WOLF',
            'ORC',
            'SKELETON',
            'KNIGHT',
            'GOLEM',
            'IMP',
            'DEMON',
            'ELEMENTAL'
        ]);

        // Coin drop randomness (0-100, where 100 is high randomness)
        this.coinDropRandomness = this.loadOrDefault('survivor_coin_randomness', 50);

        // Map size preference
        this.mapSizePreference = this.loadOrDefault('survivor_map_size', 'medium');

        // Game mode preference
        this.gameModePreference = this.loadOrDefault('survivor_game_mode', 'waves');

        // Difficulty preference
        this.difficultyPreference = this.loadOrDefault('survivor_difficulty_preference', 'hard');
    }

    /**
     * Load value from localStorage or return default
     * @param {string} key - Storage key
     * @param {*} defaultValue - Default value if not found
     * @returns {*} Stored value or default
     * @private
     */
    loadOrDefault(key, defaultValue) {
        const stored = localStorage.getItem(key);
        if (stored !== null) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                logger.warn(`Failed to parse ${key}`, error);
                return defaultValue;
            }
        }
        return defaultValue;
    }

    /**
     * Save value to localStorage
     * @param {string} key - Storage key
     * @param {*} value - Value to save
     * @private
     */
    saveToStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    // ========== Power-ups ==========

    /**
     * Get available power-ups
     * @returns {Array} Array of power-up keys
     */
    getAvailablePowerUps() {
        return [...this.availablePowerUps];
    }

    /**
     * Check if power-up is available
     * @param {string} powerUpKey - Power-up key
     * @returns {boolean} Whether power-up is available
     */
    isPowerUpAvailable(powerUpKey) {
        return this.availablePowerUps.includes(powerUpKey);
    }

    /**
     * Set available power-ups
     * @param {Array} powerUps - Array of power-up keys
     */
    setAvailablePowerUps(powerUps) {
        this.availablePowerUps = powerUps;
        this.saveToStorage('survivor_available_powerups', powerUps);
        eventBus.emit('powerups-changed', { powerups: powerUps });
    }

    /**
     * Toggle power-up availability
     * @param {string} powerUpKey - Power-up key
     */
    togglePowerUp(powerUpKey) {
        const index = this.availablePowerUps.indexOf(powerUpKey);
        if (index > -1) {
            this.availablePowerUps.splice(index, 1);
        } else {
            this.availablePowerUps.push(powerUpKey);
        }
        this.saveToStorage('survivor_available_powerups', this.availablePowerUps);
        eventBus.emit('powerups-changed', { powerups: this.availablePowerUps });
    }

    // ========== Enemies ==========

    /**
     * Get available enemies
     * @returns {Array} Array of enemy keys
     */
    getAvailableEnemies() {
        return [...this.availableEnemies];
    }

    /**
     * Check if enemy type is available
     * @param {string} enemyKey - Enemy key
     * @returns {boolean} Whether enemy is available
     */
    isEnemyAvailable(enemyKey) {
        return this.availableEnemies.includes(enemyKey);
    }

    /**
     * Set available enemies
     * @param {Array} enemies - Array of enemy keys
     */
    setAvailableEnemies(enemies) {
        this.availableEnemies = enemies;
        this.saveToStorage('survivor_available_enemies', enemies);
        eventBus.emit('enemies-changed', { enemies });
    }

    /**
     * Toggle enemy availability
     * @param {string} enemyKey - Enemy key
     */
    toggleEnemy(enemyKey) {
        const index = this.availableEnemies.indexOf(enemyKey);
        if (index > -1) {
            this.availableEnemies.splice(index, 1);
        } else {
            this.availableEnemies.push(enemyKey);
        }
        this.saveToStorage('survivor_available_enemies', this.availableEnemies);
        eventBus.emit('enemies-changed', { enemies: this.availableEnemies });
    }

    // ========== Coin Randomness ==========

    /**
     * Get coin drop randomness (0-100)
     * @returns {number} Randomness percentage
     */
    getCoinDropRandomness() {
        return this.coinDropRandomness;
    }

    /**
     * Set coin drop randomness
     * @param {number} value - Randomness percentage (0-100)
     */
    setCoinDropRandomness(value) {
        this.coinDropRandomness = Phaser.Math.Clamp(value, 0, 100);
        this.saveToStorage('survivor_coin_randomness', this.coinDropRandomness);
        eventBus.emit('coin-randomness-changed', { randomness: this.coinDropRandomness });
    }

    /**
     * Calculate coin drop chance
     * Higher randomness = higher chance of multiple coins
     * @returns {number} Multiplier for coin drop (1-3)
     */
    calculateCoinMultiplier() {
        const baseChance = Math.random() * 100;
        const randomness = this.coinDropRandomness;

        // Low randomness = mostly 1 coin
        // High randomness = more multiple coins
        if (baseChance < randomness * 0.01) {
            return 3; // 3 coins
        } else if (baseChance < randomness * 0.02) {
            return 2; // 2 coins
        }
        return 1; // 1 coin
    }

    // ========== Map Configuration ==========

    /**
     * Get map size preference
     * @returns {string} Map size ('small', 'medium', 'large')
     */
    getMapSize() {
        return this.mapSizePreference;
    }

    /**
     * Set map size preference
     * @param {string} size - Map size ('small', 'medium', 'large')
     */
    setMapSize(size) {
        if (['small', 'medium', 'large'].includes(size)) {
            this.mapSizePreference = size;
            this.saveToStorage('survivor_map_size', size);
        }
    }

    /**
     * Get map dimensions based on preference
     * @returns {Object} { width, height }
     */
    getMapDimensions() {
        const sizes = {
            small: { width: 512, height: 512 },
            medium: { width: 768, height: 768 },
            large: { width: 1024, height: 768 }
        };
        return sizes[this.mapSizePreference] || sizes.medium;
    }

    /**
     * Check if obstacles should be generated
     * @returns {boolean} Whether to generate obstacles
     */
    shouldGenerateObstacles() {
        // Medium and Large have obstacles, Small doesn't
        return this.mapSizePreference !== 'small';
    }

    /**
     * Get obstacle density (percentage of map)
     * @returns {number} Percentage (0-100)
     */
    getObstacleDensity() {
        const density = {
            small: 0,      // No obstacles
            medium: 8,     // 8% of map
            large: 15      // 15% of map (more space for obstacles)
        };
        return density[this.mapSizePreference] || 8;
    }

    // ========== Game Mode ==========

    /**
     * Get game mode preference
     * @returns {string} Game mode ('waves' or 'survival')
     */
    getGameMode() {
        return this.gameModePreference;
    }

    /**
     * Set game mode preference
     * @param {string} mode - Game mode ('waves' or 'survival')
     */
    setGameMode(mode) {
        if (['waves', 'survival'].includes(mode)) {
            this.gameModePreference = mode;
            this.saveToStorage('survivor_game_mode', mode);
        }
    }

    /**
     * Check if mode is waves
     * @returns {boolean} Whether mode is waves
     */
    isWavesMode() {
        return this.gameModePreference === 'waves';
    }

    /**
     * Check if mode is survival
     * @returns {boolean} Whether mode is survival
     */
    isSurvivalMode() {
        return this.gameModePreference === 'survival';
    }

    // ========== Game Difficulty ==========

    /**
     * Get difficulty preference
     * @returns {string} Difficulty key ('easy', 'hard', 'hell')
     */
    getDifficulty() {
        return this.difficultyPreference;
    }

    /**
     * Set difficulty preference
     * @param {string} difficulty - Difficulty key
     */
    setDifficulty(difficulty) {
        if (Object.values(DIFFICULTY_LEVELS).some(d => d.key === difficulty)) {
            this.difficultyPreference = difficulty;
            this.saveToStorage('survivor_difficulty_preference', difficulty);
        }
    }

    /**
     * Get difficulty config object
     * @returns {Object} Difficulty configuration
     */
    getDifficultyConfig() {
        const key = Object.keys(DIFFICULTY_LEVELS).find(
            k => DIFFICULTY_LEVELS[k].key === this.difficultyPreference
        );
        return DIFFICULTY_LEVELS[key] || DIFFICULTY_LEVELS.HARD;
    }

    // ========== Singleton ==========

    /**
     * Get singleton instance
     * @returns {GameConfigManager} Instance
     */
    static getInstance() {
        if (!GameConfigManager.instance) {
            GameConfigManager.instance = new GameConfigManager();
        }
        return GameConfigManager.instance;
    }

    /**
     * Reset all configurations to defaults
     */
    resetToDefaults() {
        localStorage.removeItem('survivor_available_powerups');
        localStorage.removeItem('survivor_available_enemies');
        localStorage.removeItem('survivor_coin_randomness');
        localStorage.removeItem('survivor_map_size');
        localStorage.removeItem('survivor_game_mode');
        localStorage.removeItem('survivor_difficulty_preference');
        this.initializeDefaults();
        logger.info('Game config reset to defaults');
    }
}

// Create singleton instance
const gameConfig = GameConfigManager.getInstance();
