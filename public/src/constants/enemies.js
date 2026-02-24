// src/constants/enemies.js

(function() {
    const ENEMIES_DATA = {
        WALKER: {
            type: 'walker',
            health: 20,
            attack: 5,
            speed: 80,
            gold: 10,
            color: 0x52b788,
            size: 32
        },
        SHOOTER: {
            type: 'shooter',
            health: 15,
            attack: 8,
            speed: 100,
            gold: 15,
            attackSpeed: 2000,
            color: 0x3498db,
            size: 32
        },
        CHARGER: {
            type: 'charger',
            health: 30,
            attack: 12,
            speed: 120,
            gold: 20,
            chargeSpeed: 250,
            color: 0xe94560,
            size: 32
        }
    };

    const BOSSES_DATA = {
        TITAN: {
            type: 'titan',
            health: 150,
            attack: 20,
            speed: 60,
            gold: 100,
            size: 48,
            color: 0x8b4513,
            spawnWave: 5,
            behavior: 'heavy_attack' // Ataca em área
        },
        SPECTER: {
            type: 'specter',
            health: 100,
            attack: 15,
            speed: 140,
            gold: 80,
            size: 40,
            color: 0x9d4edd,
            spawnWave: 10,
            behavior: 'teleport' // Se teletransporta
        },
        INFERNAL: {
            type: 'infernal',
            health: 200,
            attack: 25,
            speed: 80,
            gold: 150,
            size: 52,
            color: 0xff6b35,
            spawnWave: 15,
            behavior: 'summon' // Invoca inimigos
        }
    };

    if (typeof window.ENEMIES === 'undefined') {
        window.ENEMIES = ENEMIES_DATA;
    }
    if (typeof window.BOSSES === 'undefined') {
        window.BOSSES = BOSSES_DATA;
    }
})();
