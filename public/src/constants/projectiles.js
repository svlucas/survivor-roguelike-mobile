// src/constants/projectiles.js

(function() {
    const PROJECTILES_DATA = {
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

    if (typeof window.PROJECTILES === 'undefined') {
        window.PROJECTILES = PROJECTILES_DATA;
    }
})();
