// src/services/achievementManager.js
/**
 * Achievement Manager Service
 * Singleton pattern for managing game achievements/badges
 */

const ACHIEVEMENT_DEFINITIONS = {
    // PROGRESSION ACHIEVEMENTS
    FIRST_WAVE: {
        id: 'first_wave',
        labelKey: 'achievements.firstWave',
        descriptionKey: 'achievements.firstWaveDesc',
        icon: '🎮',
        category: 'progression',
        requirement: (stats) => stats.bestWave >= 1,
        reward: 50
    },
    TENTH_WAVE: {
        id: 'tenth_wave',
        labelKey: 'achievements.tenthWave',
        descriptionKey: 'achievements.tenthWaveDesc',
        icon: '🎯',
        category: 'progression',
        requirement: (stats) => stats.bestWave >= 10,
        reward: 100
    },
    TWENTIETH_WAVE: {
        id: 'twentieth_wave',
        labelKey: 'achievements.twentiethWave',
        descriptionKey: 'achievements.twentiethWaveDesc',
        icon: '⚔️',
        category: 'progression',
        requirement: (stats) => stats.bestWave >= 20,
        reward: 250
    },
    FIFTIETH_WAVE: {
        id: 'fiftieth_wave',
        labelKey: 'achievements.fiftieth_wave',
        descriptionKey: 'achievements.fiftieth_waveDesc',
        icon: '👑',
        category: 'progression',
        requirement: (stats) => stats.bestWave >= 50,
        reward: 500
    },

    // COMBAT ACHIEVEMENTS
    HUNDRED_KILLS: {
        id: 'hundred_kills',
        labelKey: 'achievements.hundredKills',
        descriptionKey: 'achievements.hundredKillsDesc',
        icon: '💀',
        category: 'combat',
        requirement: (stats) => stats.totalKills >= 100,
        reward: 100
    },
    THOUSAND_KILLS: {
        id: 'thousand_kills',
        labelKey: 'achievements.thousandKills',
        descriptionKey: 'achievements.thousandKillsDesc',
        icon: '💀💀',
        category: 'combat',
        requirement: (stats) => stats.totalKills >= 1000,
        reward: 300
    },
    FIVE_THOUSAND_KILLS: {
        id: 'five_thousand_kills',
        labelKey: 'achievements.fiveThousandKills',
        descriptionKey: 'achievements.fiveThousandKillsDesc',
        icon: '🔥',
        category: 'combat',
        requirement: (stats) => stats.totalKills >= 5000,
        reward: 750
    },

    // GOLD ACHIEVEMENTS
    THOUSAND_GOLD: {
        id: 'thousand_gold',
        labelKey: 'achievements.thousandGold',
        descriptionKey: 'achievements.thousandGoldDesc',
        icon: '💰',
        category: 'gold',
        requirement: (stats) => stats.totalGold >= 1000,
        reward: 100
    },
    TEN_THOUSAND_GOLD: {
        id: 'ten_thousand_gold',
        labelKey: 'achievements.tenThousandGold',
        descriptionKey: 'achievements.tenThousandGoldDesc',
        icon: '💎',
        category: 'gold',
        requirement: (stats) => stats.totalGold >= 10000,
        reward: 500
    },

    // GAMEPLAY ACHIEVEMENTS
    TEN_GAMES: {
        id: 'ten_games',
        labelKey: 'achievements.tenGames',
        descriptionKey: 'achievements.tenGamesDesc',
        icon: '🎲',
        category: 'gameplay',
        requirement: (stats) => stats.gamesPlayed >= 10,
        reward: 100
    },
    FIFTY_GAMES: {
        id: 'fifty_games',
        labelKey: 'achievements.fiftyGames',
        descriptionKey: 'achievements.fiftyGamesDesc',
        icon: '🎰',
        category: 'gameplay',
        requirement: (stats) => stats.gamesPlayed >= 50,
        reward: 250
    },
    HUNDRED_GAMES: {
        id: 'hundred_games',
        labelKey: 'achievements.hundredGames',
        descriptionKey: 'achievements.hundredGamesDesc',
        icon: '🏆',
        category: 'gameplay',
        requirement: (stats) => stats.gamesPlayed >= 100,
        reward: 500
    }
};

class AchievementManager {
    static instance = null;

    constructor() {
        if (AchievementManager.instance) {
            return AchievementManager.instance;
        }

        this.unlockedAchievements = new Set();
        this.loadUnlockedAchievements();

        AchievementManager.instance = this;
    }

    /**
     * Load unlocked achievements from storage
     * @private
     */
    loadUnlockedAchievements() {
        const saved = localStorage.getItem('survivor_achievements');
        if (saved) {
            try {
                const achievements = JSON.parse(saved);
                this.unlockedAchievements = new Set(achievements);
            } catch (error) {
                logger.warn('Failed to load achievements', error);
                this.unlockedAchievements = new Set();
            }
        }
    }

    /**
     * Save unlocked achievements to storage
     * @private
     */
    saveUnlockedAchievements() {
        const achievements = Array.from(this.unlockedAchievements);
        localStorage.setItem('survivor_achievements', JSON.stringify(achievements));
    }

    /**
     * Check all achievements against current stats
     * @param {Object} stats - Game statistics
     */
    checkAchievements(stats) {
        Object.entries(ACHIEVEMENT_DEFINITIONS).forEach(([key, achievement]) => {
            if (!this.unlockedAchievements.has(achievement.id)) {
                if (achievement.requirement(stats)) {
                    this.unlockAchievement(key, achievement);
                }
            }
        });
    }

    /**
     * Unlock achievement
     * @param {string} key - Achievement key
     * @param {Object} achievement - Achievement definition
     * @private
     */
    unlockAchievement(key, achievement) {
        this.unlockedAchievements.add(achievement.id);
        this.saveUnlockedAchievements();

        // Grant reward
        storageManager.addGold(achievement.reward);

        logger.info(`Achievement unlocked: ${achievement.id}`);
        eventBus.emit(GAME_EVENTS.ACHIEVEMENT_UNLOCKED, { 
            achievement,
            reward: achievement.reward
        });
    }

    /**
     * Get unlocked achievement count
     * @returns {number} Number of unlocked achievements
     */
    getUnlockedCount() {
        return this.unlockedAchievements.size;
    }

    /**
     * Get total achievement count
     * @returns {number} Total number of achievements
     */
    getTotalCount() {
        return Object.keys(ACHIEVEMENT_DEFINITIONS).length;
    }

    /**
     * Get unlock percentage
     * @returns {number} Percentage of achievements unlocked (0-100)
     */
    getUnlockPercentage() {
        const total = this.getTotalCount();
        if (total === 0) return 0;
        return Math.round((this.getUnlockedCount() / total) * 100);
    }

    /**
     * Check if achievement is unlocked
     * @param {string} achievementId - Achievement ID
     * @returns {boolean} Whether achievement is unlocked
     */
    isUnlocked(achievementId) {
        return this.unlockedAchievements.has(achievementId);
    }

    /**
     * Get all achievements grouped by category
     * @returns {Object} Achievements grouped by category
     */
    getAchievementsByCategory() {
        const grouped = {};

        Object.entries(ACHIEVEMENT_DEFINITIONS).forEach(([key, achievement]) => {
            const category = achievement.category;
            if (!grouped[category]) {
                grouped[category] = [];
            }

            grouped[category].push({
                ...achievement,
                unlocked: this.isUnlocked(achievement.id)
            });
        });

        return grouped;
    }

    /**
     * Get achievement by ID
     * @param {string} achievementId - Achievement ID
     * @returns {Object|null} Achievement definition or null
     */
    getAchievementById(achievementId) {
        return Object.values(ACHIEVEMENT_DEFINITIONS)
            .find(a => a.id === achievementId) || null;
    }

    /**
     * Get singleton instance
     * @returns {AchievementManager} AchievementManager instance
     */
    static getInstance() {
        if (!AchievementManager.instance) {
            AchievementManager.instance = new AchievementManager();
        }
        return AchievementManager.instance;
    }

    /**
     * Clear all achievements (for testing)
     */
    clearAll() {
        this.unlockedAchievements.clear();
        this.saveUnlockedAchievements();
        logger.info('All achievements cleared');
    }
}

// Create singleton instance
const achievementManager = AchievementManager.getInstance();
