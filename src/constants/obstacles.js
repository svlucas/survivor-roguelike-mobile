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
