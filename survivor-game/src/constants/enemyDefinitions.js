// src/constants/enemyDefinitions.js
/**
 * Enemy Definitions
 * All enemies with their types, stats, and behaviors
 */

const ENEMY_BEHAVIOR_TYPES = {
    ADVANCE_ONLY: 'advance_only',           // Type 1: Somente avança
    RANGED_ATTACK: 'ranged_attack',         // Type 2: Ataca a distância
    RUSH_ATTACK: 'rush_attack'              // Type 3: Avança em rajada
};

const ENEMY_DEFINITIONS = {
    // TIER 1 - BASIC (Available from start)
    GOBLIN: {
        id: 'goblin',
        tier: 1,
        labelKey: 'enemy.goblin',
        icon: '👹',
        
        // Stats
        baseHealth: 20,
        baseAttack: 5,
        baseSpeed: 1.0,     // metade da velocidade inicial (2.0/2)
        baseGold: 10,
        
        // Behavior
        behaviorType: ENEMY_BEHAVIOR_TYPES.ADVANCE_ONLY,
        attackRange: 0,     // Sem ataque à distância
        detectRange: 300,
        size: 32,
        
        // Contact damage
        contactDamage: 'current_health',  // Causa dano = sua vida restante
        contactKnockback: 20,             // Afasta após contato
    },

    ZOMBIE: {
        id: 'zombie',
        tier: 1,
        labelKey: 'enemy.zombie',
        icon: '🧟',
        
        baseHealth: 30,
        baseAttack: 0,      // Sem ataque à distância
        baseSpeed: 0.8,
        baseGold: 15,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.ADVANCE_ONLY,
        attackRange: 0,
        detectRange: 300,
        size: 32,
        contactDamage: 'current_health',
        contactKnockback: 25,
    },

    SKELETON: {
        id: 'skeleton',
        tier: 1,
        labelKey: 'enemy.skeleton',
        icon: '☠️',
        
        baseHealth: 25,
        baseAttack: 8,      // Tem ataque à distância
        baseSpeed: 1.1,
        baseGold: 12,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RANGED_ATTACK,
        attackCooldown: 5000,    // 5 segundos entre ataques
        attackRange: 300,        // Alcance de detecção para atirar
        detectRange: 300,
        projectileCount: 1,      // 1 projétil por ataque
        projectileSpeed: 1.33,   // 2/3 da velocidade inicial
        size: 32,
        contactDamage: 'current_health',
        contactKnockback: 20,
    },

    // TIER 2 - INTERMEDIATE (Available after 50s)
    WOLF: {
        id: 'wolf',
        tier: 2,
        labelKey: 'enemy.wolf',
        icon: '🐺',
        
        baseHealth: 40,
        baseAttack: 10,
        baseSpeed: 1.3,
        baseGold: 20,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RUSH_ATTACK,
        rushCooldown: 7000,      // 7 segundos entre rushs
        rushSpeed: 2.6,          // Dobro da velocidade (1.3 * 2)
        rushDuration: 2000,      // 2 segundos
        detectRange: 350,
        size: 40,
        contactDamage: 'current_health',
        contactKnockback: 30,
    },

    GOBLIN_ARCHER: {
        id: 'goblin_archer',
        tier: 2,
        labelKey: 'enemy.goblinArcher',
        icon: '🏹',
        
        baseHealth: 28,
        baseAttack: 12,
        baseSpeed: 1.0,
        baseGold: 18,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RANGED_ATTACK,
        attackCooldown: 5000,
        attackRange: 350,
        detectRange: 350,
        projectileCount: 2,      // 2 projéteis por ataque
        projectileSpeed: 1.33,
        size: 32,
        contactDamage: 'current_health',
        contactKnockback: 20,
    },

    ORC: {
        id: 'orc',
        tier: 2,
        labelKey: 'enemy.orc',
        icon: '👹',
        
        baseHealth: 50,
        baseAttack: 15,
        baseSpeed: 0.9,
        baseGold: 25,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RUSH_ATTACK,
        rushCooldown: 7000,
        rushSpeed: 1.8,          // 0.9 * 2
        rushDuration: 2000,
        detectRange: 300,
        size: 48,
        contactDamage: 'current_health',
        contactKnockback: 35,
    },

    // TIER 3 - ADVANCED (Available after 100s)
    KNIGHT: {
        id: 'knight',
        tier: 3,
        labelKey: 'enemy.knight',
        icon: '⚔️',
        
        baseHealth: 70,
        baseAttack: 20,
        baseSpeed: 0.8,
        baseGold: 35,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.ADVANCE_ONLY,
        attackRange: 0,
        detectRange: 400,
        size: 48,
        contactDamage: 'current_health',
        contactKnockback: 40,
        // Resistência (futuro): reduz dano recebido
    },

    MAGE: {
        id: 'mage',
        tier: 3,
        labelKey: 'enemy.mage',
        icon: '🧙',
        
        baseHealth: 35,
        baseAttack: 18,
        baseSpeed: 1.2,
        baseGold: 30,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RANGED_ATTACK,
        attackCooldown: 5000,
        attackRange: 400,
        detectRange: 400,
        projectileCount: 3,      // 3 projéteis por ataque
        projectileSpeed: 1.33,
        size: 40,
        contactDamage: 'current_health',
        contactKnockback: 25,
    },

    DEMON: {
        id: 'demon',
        tier: 3,
        labelKey: 'enemy.demon',
        icon: '😈',
        
        baseHealth: 60,
        baseAttack: 22,
        baseSpeed: 1.4,
        baseGold: 40,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RUSH_ATTACK,
        rushCooldown: 7000,
        rushSpeed: 2.8,          // 1.4 * 2
        rushDuration: 2000,
        detectRange: 350,
        size: 48,
        contactDamage: 'current_health',
        contactKnockback: 45,
    },

    // TIER 4 - ELITE (Available after 150s)
    GOLEM: {
        id: 'golem',
        tier: 4,
        labelKey: 'enemy.golem',
        icon: '🪨',
        
        baseHealth: 120,
        baseAttack: 25,
        baseSpeed: 0.5,
        baseGold: 50,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.ADVANCE_ONLY,
        attackRange: 0,
        detectRange: 400,
        size: 56,
        contactDamage: 'current_health',
        contactKnockback: 50,
        // Propriedade pesada (futuro): se move devagar mas não pode ser empurrado
    },

    IMP: {
        id: 'imp',
        tier: 4,
        labelKey: 'enemy.imp',
        icon: '👿',
        
        baseHealth: 45,
        baseAttack: 20,
        baseSpeed: 1.6,
        baseGold: 35,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RUSH_ATTACK,
        rushCooldown: 6000,      // Um pouco mais rápido
        rushSpeed: 3.2,          // 1.6 * 2
        rushDuration: 2000,
        detectRange: 400,
        size: 36,
        contactDamage: 'current_health',
        contactKnockback: 40,
    },

    ELEMENTAL: {
        id: 'elemental',
        tier: 4,
        labelKey: 'enemy.elemental',
        icon: '⚡',
        
        baseHealth: 55,
        baseAttack: 24,
        baseSpeed: 1.3,
        baseGold: 45,
        
        behaviorType: ENEMY_BEHAVIOR_TYPES.RANGED_ATTACK,
        attackCooldown: 4500,    // Um pouco mais rápido
        attackRange: 450,
        detectRange: 450,
        projectileCount: 4,      // 4 projéteis por ataque
        projectileSpeed: 1.33,
        size: 44,
        contactDamage: 'current_health',
        contactKnockback: 35,
    },
};

/**
 * Tier unlock schedule (in seconds for Survival, in waves for Waves mode)
 */
const ENEMY_TIER_SCHEDULE = {
    1: 0,      // Disponível desde o início
    2: 50,     // A partir de 50s ou onda 5
    3: 100,    // A partir de 100s ou onda 10
    4: 150     // A partir de 150s ou onda 15
};

/**
 * Get available enemies based on time/phase
 * @param {number} timeInSeconds - Elapsed time in seconds (Survival mode)
 * @param {number} phase - Current phase (Waves mode)
 * @param {string} gameMode - 'survival' or 'waves'
 * @returns {Array} Available enemy IDs
 */
function getAvailableEnemiesByTime(timeInSeconds = 0, phase = 1, gameMode = 'survival') {
    const available = [];
    const gameConfig = window.gameConfig;

    Object.values(ENEMY_DEFINITIONS).forEach(enemy => {
        if (!gameConfig.isEnemyAvailable(enemy.id)) {
            return; // Skip if disabled in settings
        }

        let isAvailable = false;

        if (gameMode === 'survival') {
            // In Survival: based on elapsed time
            isAvailable = timeInSeconds >= ENEMY_TIER_SCHEDULE[enemy.tier];
        } else {
            // In Waves: based on phase (approximate mapping)
            // Wave 1-4: Tier 1
            // Wave 5-9: Tier 1 + 2
            // Wave 10-14: Tier 1 + 2 + 3
            // Wave 15+: All tiers
            const maxTierAvailable = Math.min(
                4,
                Math.floor((phase - 1) / 5) + 1
            );
            isAvailable = enemy.tier <= maxTierAvailable;
        }

        if (isAvailable) {
            available.push(enemy.id);
        }
    });

    return available;
}

/**
 * Get enemy definition by ID
 * @param {string} enemyId - Enemy ID
 * @returns {Object} Enemy definition
 */
function getEnemyDefinition(enemyId) {
    return ENEMY_DEFINITIONS[
        Object.keys(ENEMY_DEFINITIONS).find(key => ENEMY_DEFINITIONS[key].id === enemyId)
    ];
}

/**
 * Get random available enemy
 * @param {number} timeInSeconds - Time elapsed
 * @param {number} phase - Current phase
 * @param {string} gameMode - Game mode
 * @returns {Object} Random enemy definition
 */
function getRandomEnemyDefinition(timeInSeconds = 0, phase = 1, gameMode = 'survival') {
    const available = getAvailableEnemiesByTime(timeInSeconds, phase, gameMode);
    const randomId = Phaser.Utils.Array.GetRandom(available);
    return getEnemyDefinition(randomId);
}
