// src/constants/game.js

(function() {
    const DATA = {
        // Dimensões
        WIDTH: 512,
        HEIGHT: 512,
        
        // Temas
        THEMES: {
            FOREST: {
                name: 'Forest',
                bg: 0x1a3a2a,
                gridColor: 0x2d5a3d,
                obstacleColor: 0x3d4a2a,
                projectileColor: 0xffff00
            },
            CAVE: {
                name: 'Cave',
                bg: 0x2a2a2a,
                gridColor: 0x4a4a4a,
                obstacleColor: 0x5a5a5a,
                projectileColor: 0xff9900
            },
            LAVA: {
                name: 'Lava',
                bg: 0x3a1a0a,
                gridColor: 0x5a3a2a,
                obstacleColor: 0x6a4a3a,
                projectileColor: 0xff3300
            },
            ICE: {
                name: 'Ice',
                bg: 0x1a3a4a,
                gridColor: 0x2d5a7a,
                obstacleColor: 0x4a6a8a,
                projectileColor: 0x00ffff
            }
        },
        
        // Mapas
        MAPS: {
            SMALL: {
                size: 512,
                obstacleCount: 3,
                spawnPoints: 4
            },
            MEDIUM: {
                size: 768,
                obstacleCount: 8,
                spawnPoints: 6
            },
            LARGE: {
                size: 1024,
                obstacleCount: 15,
                spawnPoints: 8
            }
        }
    };

    if (typeof window.GAME_CONSTANTS === 'undefined') {
        window.GAME_CONSTANTS = DATA;
    }
})();
