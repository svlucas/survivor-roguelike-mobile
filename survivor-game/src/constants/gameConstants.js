// src/constants/gameConstants.js
/**
 * Game Constants and Enums
 * Central configuration for game balance and settings
 */

const DIFFICULTY_LEVELS = {
    EASY: {
        key: 'easy',
        label: 'difficulty.easy',
        descriptionKey: 'difficulty.easyDesc',
        enemyHealthMultiplier: 0.7,
        enemyDamageMultiplier: 0.6,
        enemySpawnDelayMs: 400,
        initialEnemyCount: 2,
        waveEnemyScaling: 1.3,
        goldRewardMultiplier: 0.8
    },
    HARD: {
        key: 'hard',
        label: 'difficulty.hard',
        descriptionKey: 'difficulty.hardDesc',
        enemyHealthMultiplier: 1.0,
        enemyDamageMultiplier: 1.0,
        enemySpawnDelayMs: 300,
        initialEnemyCount: 3,
        waveEnemyScaling: 1.5,
        goldRewardMultiplier: 1.0
    },
    HELL: {
        key: 'hell',
        label: 'difficulty.hell',
        descriptionKey: 'difficulty.hellDesc',
        enemyHealthMultiplier: 1.5,
        enemyDamageMultiplier: 1.4,
        enemySpawnDelayMs: 250,
        initialEnemyCount: 4,
        waveEnemyScaling: 1.8,
        goldRewardMultiplier: 1.5
    }
};

const CHARACTER_STATS = {
    WARRIOR: {
        id: 'warrior',
        labelKey: 'characters.warrior.name',
        descriptionKey: 'characters.warrior.description',
        baseHealth: 100,
        baseAttack: 10,
        baseSpeed: 2.0,
        color: 0xc9b037
    },
    MAGE: {
        id: 'mage',
        labelKey: 'characters.mage.name',
        descriptionKey: 'characters.mage.description',
        baseHealth: 60,
        baseAttack: 15,
        baseSpeed: 2.5,
        color: 0x3498db
    },
    ASSASSIN: {
        id: 'assassin',
        labelKey: 'characters.assassin.name',
        descriptionKey: 'characters.assassin.description',
        baseHealth: 75,
        baseAttack: 18,
        baseSpeed: 3.0,
        color: 0xe94560
    }
};

const ENEMY_DEFINITIONS = {
    GOBLIN: {
        id: 'goblin',
        baseHealth: 15,
        baseAttack: 3,
        baseSpeed: 2.5,
        color: 0x52b788,
        baseGold: 10
    },
    WOLF: {
        id: 'wolf',
        baseHealth: 25,
        baseAttack: 5,
        baseSpeed: 2.8,
        color: 0x6f4e37,
        baseGold: 15
    },
    ORC: {
        id: 'orc',
        baseHealth: 40,
        baseAttack: 8,
        baseSpeed: 1.8,
        color: 0x2d6a4f,
        baseGold: 25
    },
    SKELETON: {
        id: 'skeleton',
        baseHealth: 20,
        baseAttack: 6,
        baseSpeed: 2.2,
        color: 0xf8f9fa,
        baseGold: 18
    }
};

const UPGRADE_DEFINITIONS = {
    HEALTH: {
        type: 'health',
        labelKey: 'upgrades.health',
        descriptionKey: 'upgrades.healthDesc',
        multiplier: 1.2
    },
    DAMAGE: {
        type: 'damage',
        labelKey: 'upgrades.damage',
        descriptionKey: 'upgrades.damageDesc',
        multiplier: 1.15
    },
    SPEED: {
        type: 'speed',
        labelKey: 'upgrades.speed',
        descriptionKey: 'upgrades.speedDesc',
        multiplier: 1.25
    },
    CRITICAL: {
        type: 'critical',
        labelKey: 'upgrades.critical',
        descriptionKey: 'upgrades.criticalDesc',
        multiplier: 0.1
    },
    LIFESTEAL: {
        type: 'lifesteal',
        labelKey: 'upgrades.lifesteal',
        descriptionKey: 'upgrades.lifestealDesc',
        multiplier: 0.1
    }
};

const GAME_CONFIG = {
    CANVAS_WIDTH: 512,
    CANVAS_HEIGHT: 512,
    WORLD_WIDTH: 512,
    WORLD_HEIGHT: 512,
    PLAYER_SIZE: 40,
    ENEMY_SIZE: 32,
    ATTACK_RANGE: 80,
    ATTACK_COOLDOWN_MS: 500,
    ENEMY_ATTACK_COOLDOWN_MS: 800,
    AUTO_ATTACK_RANGE: 100,
    MAX_UPGRADES_PER_WAVE: 3,
    UPGRADE_CARD_WIDTH: 120,
    UPGRADE_CARD_HEIGHT: 160
};

const COLORS = {
    BACKGROUND: 0x1a1a2e,
    BACKGROUND_DARK: 0x0a0e27,
    TEXT_PRIMARY: 0xeaeaea,
    TEXT_SECONDARY: 0x888888,
    ACCENT_GREEN: 0x00ff88,
    ACCENT_MAGENTA: 0xff006e,
    ACCENT_CYAN: 0x00d4ff,
    RED: 0xd62828,
    GOLD: 0xdaa520,
    PURPLE: 0x9b59b6,
    BLUE: 0x2e75b6,
    WHITE: 0xffffff,
    YELLOW: 0xffff00
};

const STORAGE_KEYS = {
    TOTAL_GOLD: 'survivor_gold',
    BEST_WAVE: 'survivor_best_wave',
    TOTAL_KILLS: 'survivor_total_kills',
    GAMES_PLAYED: 'survivor_games_played',
    PREFERRED_LANGUAGE: 'survivor_language',
    PREFERRED_DIFFICULTY: 'survivor_difficulty',
    SOUND_ENABLED: 'survivor_sound_enabled',
    TOTAL_PLAYTIME: 'survivor_total_playtime'
};

const GAME_EVENTS = {
    ENEMY_SPAWNED: 'enemy_spawned',
    ENEMY_DIED: 'enemy_died',
    PLAYER_DAMAGED: 'player_damaged',
    PLAYER_DIED: 'player_died',
    WAVE_COMPLETED: 'wave_completed',
    UPGRADE_SELECTED: 'upgrade_selected',
    GAME_STARTED: 'game_started',
    GAME_OVER: 'game_over',
    DIFFICULTY_CHANGED: 'difficulty_changed'
};

// Export all constants
Object.freeze(DIFFICULTY_LEVELS);
Object.freeze(CHARACTER_STATS);
Object.freeze(ENEMY_DEFINITIONS);
Object.freeze(UPGRADE_DEFINITIONS);
Object.freeze(GAME_CONFIG);
Object.freeze(COLORS);
Object.freeze(STORAGE_KEYS);
Object.freeze(GAME_EVENTS);
