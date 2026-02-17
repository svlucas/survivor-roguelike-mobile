// src/services/storageManager.js
/**
 * Storage Manager Service
 * Singleton pattern for managing persistent game data
 */

class StorageManager {
    static instance = null;

    constructor() {
        if (StorageManager.instance) {
            return StorageManager.instance;
        }

        this.initializeDefaultValues();
        StorageManager.instance = this;
    }

    /**
     * Initialize default storage values
     */
    initializeDefaultValues() {
        if (!localStorage.getItem(STORAGE_KEYS.TOTAL_GOLD)) {
            localStorage.setItem(STORAGE_KEYS.TOTAL_GOLD, '0');
        }
        if (!localStorage.getItem(STORAGE_KEYS.BEST_WAVE)) {
            localStorage.setItem(STORAGE_KEYS.BEST_WAVE, '0');
        }
        if (!localStorage.getItem(STORAGE_KEYS.TOTAL_KILLS)) {
            localStorage.setItem(STORAGE_KEYS.TOTAL_KILLS, '0');
        }
        if (!localStorage.getItem(STORAGE_KEYS.GAMES_PLAYED)) {
            localStorage.setItem(STORAGE_KEYS.GAMES_PLAYED, '0');
        }
        if (!localStorage.getItem(STORAGE_KEYS.PREFERRED_DIFFICULTY)) {
            localStorage.setItem(STORAGE_KEYS.PREFERRED_DIFFICULTY, 'hard');
        }
        if (!localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED)) {
            localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, 'true');
        }
        if (!localStorage.getItem(STORAGE_KEYS.TOTAL_PLAYTIME)) {
            localStorage.setItem(STORAGE_KEYS.TOTAL_PLAYTIME, '0');
        }
    }

    /**
     * Get total gold collected
     * @returns {number} Total gold
     */
    getTotalGold() {
        return parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_GOLD) || '0');
    }

    /**
     * Add gold to total
     * @param {number} amount - Gold amount to add
     */
    addGold(amount) {
        const current = this.getTotalGold();
        const newTotal = Math.max(0, current + amount);
        localStorage.setItem(STORAGE_KEYS.TOTAL_GOLD, newTotal.toString());
    }

    /**
     * Get best wave achieved
     * @returns {number} Best wave number
     */
    getBestWave() {
        return parseInt(localStorage.getItem(STORAGE_KEYS.BEST_WAVE) || '0');
    }

    /**
     * Set best wave if current is higher
     * @param {number} wave - Current wave number
     */
    setBestWave(wave) {
        const current = this.getBestWave();
        if (wave > current) {
            localStorage.setItem(STORAGE_KEYS.BEST_WAVE, wave.toString());
        }
    }

    /**
     * Get total enemies killed
     * @returns {number} Total kills
     */
    getTotalKills() {
        return parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_KILLS) || '0');
    }

    /**
     * Add to total kills
     * @param {number} amount - Number of kills to add (default 1)
     */
    addKills(amount = 1) {
        const current = this.getTotalKills();
        localStorage.setItem(STORAGE_KEYS.TOTAL_KILLS, (current + amount).toString());
    }

    /**
     * Get total games played
     * @returns {number} Total games
     */
    getGamesPlayed() {
        return parseInt(localStorage.getItem(STORAGE_KEYS.GAMES_PLAYED) || '0');
    }

    /**
     * Increment games played counter
     */
    addGame() {
        const current = this.getGamesPlayed();
        localStorage.setItem(STORAGE_KEYS.GAMES_PLAYED, (current + 1).toString());
    }

    /**
     * Get preferred difficulty
     * @returns {string} Difficulty key ('easy', 'hard', 'hell')
     */
    getPreferredDifficulty() {
        return localStorage.getItem(STORAGE_KEYS.PREFERRED_DIFFICULTY) || 'hard';
    }

    /**
     * Set preferred difficulty
     * @param {string} difficulty - Difficulty key
     */
    setPreferredDifficulty(difficulty) {
        if (Object.values(DIFFICULTY_LEVELS).some(d => d.key === difficulty)) {
            localStorage.setItem(STORAGE_KEYS.PREFERRED_DIFFICULTY, difficulty);
        }
    }

    /**
     * Check if sound is enabled
     * @returns {boolean} Sound enabled status
     */
    isSoundEnabled() {
        return localStorage.getItem(STORAGE_KEYS.SOUND_ENABLED) !== 'false';
    }

    /**
     * Set sound enabled state
     * @param {boolean} enabled - Sound enabled state
     */
    setSoundEnabled(enabled) {
        localStorage.setItem(STORAGE_KEYS.SOUND_ENABLED, enabled.toString());
    }

    /**
     * Get total playtime in seconds
     * @returns {number} Total playtime
     */
    getTotalPlaytime() {
        return parseInt(localStorage.getItem(STORAGE_KEYS.TOTAL_PLAYTIME) || '0');
    }

    /**
     * Add playtime in seconds
     * @param {number} seconds - Seconds to add
     */
    addPlaytime(seconds) {
        const current = this.getTotalPlaytime();
        localStorage.setItem(STORAGE_KEYS.TOTAL_PLAYTIME, (current + seconds).toString());
    }

    /**
     * Clear all game data (with optional confirmation)
     * @param {boolean} confirm - Skip confirmation dialog
     * @returns {boolean} Whether data was cleared
     */
    clearAllData(confirm = false) {
        if (!confirm && !window.confirm(i18n.t('settings.resetConfirm'))) {
            return false;
        }

        localStorage.clear();
        this.initializeDefaultValues();
        return true;
    }

    /**
     * Get complete game statistics object
     * @returns {Object} Game statistics
     */
    getGameStats() {
        return {
            totalGold: this.getTotalGold(),
            bestWave: this.getBestWave(),
            totalKills: this.getTotalKills(),
            gamesPlayed: this.getGamesPlayed(),
            totalPlaytime: this.getTotalPlaytime()
        };
    }

    /**
     * Get singleton instance
     * @returns {StorageManager} StorageManager instance
     */
    static getInstance() {
        if (!StorageManager.instance) {
            StorageManager.instance = new StorageManager();
        }
        return StorageManager.instance;
    }
}

// Create singleton instance
const storageManager = StorageManager.getInstance();
