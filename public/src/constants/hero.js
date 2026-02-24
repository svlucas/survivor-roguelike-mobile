// src/constants/hero.js

(function() {
    const HERO_DATA = {
        size: 40,
        speed: 150,
        health: 100,
        maxHealth: 100,
        attack: 10,
        attackSpeed: 500,
        attackRange: 200,
        color: 0xc9b037
    };

    if (typeof HERO === 'undefined') {
        window.HERO = HERO_DATA;
    }
})();


// src/constants/projectiles.js

const PROJECTILES = {
    BASIC: {
        type: 'basic',
        size: 8,
        speed: 300,
        damage: 10,
        color: 0xffff00,
        lifetime: 5000
    },
    PIERCING: {
        type: 'piercing',
        size: 10,
        speed: 250,
        damage: 12,
        color: 0xff00ff,
        lifetime: 5000,
        penetrating: true
    },
    EXPLOSIVE: {
        type: 'explosive',
        size: 12,
        speed: 200,
        damage: 20,
        color: 0xff6600,
        lifetime: 5000,
        explosive: true,
        explosionRadius: 50
    },
    SLOW: {
        type: 'slow',
        size: 8,
        speed: 280,
        damage: 5,
        color: 0x00ffff,
        lifetime: 5000,
        slowEffect: true
    }
};

// src/constants/obstacles.js

const OBSTACLES = {
    ROCK: {
        type: 'rock',
        size: 30,
        color: 0x8b7355,
        destructible: false
    },
    TREE: {
        type: 'tree',
        size: 35,
        color: 0x2d5a3d,
        destructible: false
    },
    CRYSTAL: {
        type: 'crystal',
        size: 25,
        color: 0x00ffff,
        destructible: true,
        health: 10,
        gold: 5
    },
    LAVA_POOL: {
        type: 'lava',
        size: 40,
        color: 0xff3300,
        destructible: false,
        damage: 5
    }
};
