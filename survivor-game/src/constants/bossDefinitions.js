// src/constants/bossDefinitions.js
/**
 * Boss Definitions
 * Bosses with special abilities that are randomly selected
 */

const BOSS_ABILITY_TYPES = {
    DOUBLE_HEALTH: 'double_health',           // Habilidade 1: Dobro de vida
    RANGED_TRIPLE: 'ranged_triple',           // Habilidade 2: 3 projéteis paralelos a cada 5s
    TRIPLE_RUSH: 'triple_rush',               // Habilidade 3: Tripla velocidade por 2s a cada 7s
    DOUBLE_SPEED: 'double_speed'              // Habilidade 4: Dobro de velocidade inicial
};

const BOSS_DEFINITIONS = {
    // BOSS 1 (Appears every 6 waves / 60 seconds)
    FOREST_GUARDIAN: {
        id: 'forest_guardian',
        labelKey: 'boss.forestGuardian',
        icon: '👹',
        
        // Base stats (will be scaled)
        baseHealthMultiplier: 1.0,  // 100% per wave or 10% per second
        baseAttack: 20,
        baseSpeed: 1.0,
        baseGold: 100,
        
        // Boss specific
        isBoss: true,
        detectRange: 500,
        size: 64,
        contactDamage: 'current_health',
        contactKnockback: 60,
        
        // Possible abilities (2 random selected)
        possibleAbilities: [
            BOSS_ABILITY_TYPES.DOUBLE_HEALTH,
            BOSS_ABILITY_TYPES.RANGED_TRIPLE,
            BOSS_ABILITY_TYPES.TRIPLE_RUSH,
            BOSS_ABILITY_TYPES.DOUBLE_SPEED
        ],
        abilitiesCount: 2  // Seleciona 2 de 4
    },

    // BOSS 2 (Second boss encounter)
    STONE_TITAN: {
        id: 'stone_titan',
        labelKey: 'boss.stoneTitan',
        icon: '🪨',
        
        baseHealthMultiplier: 1.2,  // Começa com mais vida
        baseAttack: 25,
        baseSpeed: 0.7,             // Mais lento que o Forest Guardian
        baseGold: 150,
        
        isBoss: true,
        detectRange: 500,
        size: 72,
        contactDamage: 'current_health',
        contactKnockback: 70,
        
        possibleAbilities: [
            BOSS_ABILITY_TYPES.DOUBLE_HEALTH,
            BOSS_ABILITY_TYPES.RANGED_TRIPLE,
            BOSS_ABILITY_TYPES.TRIPLE_RUSH,
            BOSS_ABILITY_TYPES.DOUBLE_SPEED
        ],
        abilitiesCount: 2
    },

    // BOSS 3 (Third boss encounter)
    INFERNAL_LORD: {
        id: 'infernal_lord',
        labelKey: 'boss.infernalLord',
        icon: '😈',
        
        baseHealthMultiplier: 1.5,  // Muito mais vida
        baseAttack: 30,
        baseSpeed: 1.1,
        baseGold: 200,
        
        isBoss: true,
        detectRange: 600,
        size: 80,
        contactDamage: 'current_health',
        contactKnockback: 80,
        
        possibleAbilities: [
            BOSS_ABILITY_TYPES.DOUBLE_HEALTH,
            BOSS_ABILITY_TYPES.RANGED_TRIPLE,
            BOSS_ABILITY_TYPES.TRIPLE_RUSH,
            BOSS_ABILITY_TYPES.DOUBLE_SPEED
        ],
        abilitiesCount: 3  // 3 habilidades!
    }
};

/**
 * Boss appearance schedule
 * In Waves: every 6 waves (6, 12, 18, 24...)
 * In Survival: every 60 seconds
 */
const BOSS_APPEARANCE_INTERVAL = {
    waves: 6,           // Every 6 waves
    survival: 60000     // Every 60 seconds
};

/**
 * Boss rotation (which boss appears when)
 */
const BOSS_ROTATION = ['FOREST_GUARDIAN', 'STONE_TITAN', 'INFERNAL_LORD'];

/**
 * Calculate boss health based on game mode
 * @param {string} gameMode - 'waves' or 'survival'
 * @param {number} phaseOrTime - Phase number (waves) or time in seconds (survival)
 * @param {Object} bossDefinition - Boss definition object
 * @returns {number} Calculated health
 */
function calculateBossHealth(gameMode, phaseOrTime, bossDefinition) {
    if (gameMode === 'waves') {
        // Waves mode: phase * 100%
        // Phase 6 → 600 health
        // Phase 12 → 1200 health
        const baseHealth = 100;
        return phaseOrTime * baseHealth * bossDefinition.baseHealthMultiplier;
    } else {
        // Survival mode: time * 10%
        // 60s → 600 health
        // 120s → 1200 health
        const baseHealth = 10;
        return phaseOrTime * baseHealth * bossDefinition.baseHealthMultiplier;
    }
}

/**
 * Select random boss abilities
 * @param {Array} possibleAbilities - Available abilities for this boss
 * @param {number} count - How many abilities to select
 * @returns {Array} Selected ability types
 */
function selectRandomBossAbilities(possibleAbilities, count) {
    const shuffled = Phaser.Utils.Array.Shuffle([...possibleAbilities]);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get boss for current encounter
 * @param {string} gameMode - 'waves' or 'survival'
 * @param {number} phaseOrTime - Phase or time
 * @returns {Object} Boss definition with calculated health and selected abilities
 */
function getActiveBoss(gameMode, phaseOrTime) {
    // Calculate which boss in rotation
    let bossCount;
    if (gameMode === 'waves') {
        bossCount = Math.floor(phaseOrTime / BOSS_APPEARANCE_INTERVAL.waves);
    } else {
        bossCount = Math.floor(phaseOrTime / (BOSS_APPEARANCE_INTERVAL.survival / 1000));
    }

    const bossRotationIndex = bossCount % BOSS_ROTATION.length;
    const bossKey = BOSS_ROTATION[bossRotationIndex];
    const bossDefinition = BOSS_DEFINITIONS[bossKey];

    // Calculate health
    const calculatedHealth = calculateBossHealth(gameMode, phaseOrTime, bossDefinition);

    // Select random abilities
    const selectedAbilities = selectRandomBossAbilities(
        bossDefinition.possibleAbilities,
        bossDefinition.abilitiesCount
    );

    return {
        ...bossDefinition,
        calculatedHealth,
        selectedAbilities,
        bossKey
    };
}

/**
 * Get ability configuration
 * @param {string} abilityType - Ability type from BOSS_ABILITY_TYPES
 * @returns {Object} Ability configuration
 */
function getAbilityConfig(abilityType) {
    const configs = {
        [BOSS_ABILITY_TYPES.DOUBLE_HEALTH]: {
            name: 'Double Health',
            description: 'Boss has 2x health',
            effect: (boss) => {
                boss.maxHealth *= 2;
                boss.health = boss.maxHealth;
            }
        },
        [BOSS_ABILITY_TYPES.RANGED_TRIPLE]: {
            name: 'Triple Projectiles',
            description: 'Every 5s fires 3 parallel projectiles',
            attackCooldown: 5000,
            projectileCount: 3,
            projectileSpeed: 1.33,
            projectileSpread: 20  // Pixels between parallel projectiles
        },
        [BOSS_ABILITY_TYPES.TRIPLE_RUSH]: {
            name: 'Triple Rush',
            description: 'Every 7s rushes at 3x speed for 2s',
            rushCooldown: 7000,
            rushDuration: 2000,
            speedMultiplier: 3  // 3x current speed
        },
        [BOSS_ABILITY_TYPES.DOUBLE_SPEED]: {
            name: 'Double Speed',
            description: 'Boss moves at 2x speed',
            speedMultiplier: 2
        }
    };

    return configs[abilityType] || null;
}

/**
 * Check if boss should spawn
 * @param {string} gameMode - 'waves' or 'survival'
 * @param {number} phaseOrTime - Current phase or time
 * @returns {boolean} Should spawn boss
 */
function shouldBossSpawn(gameMode, phaseOrTime) {
    if (gameMode === 'waves') {
        // Every 6 waves
        return phaseOrTime > 0 && phaseOrTime % BOSS_APPEARANCE_INTERVAL.waves === 0;
    } else {
        // Every 60 seconds
        return phaseOrTime > 0 && phaseOrTime % (BOSS_APPEARANCE_INTERVAL.survival / 1000) === 0;
    }
}
