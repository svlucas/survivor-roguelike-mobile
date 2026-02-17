// src/localization/sceneTranslations.js
/**
 * Scene Translations
 * Additional translations for Stats, HowToPlay, Credits, and Achievements scenes
 */

const SCENE_TRANSLATIONS = {
    en: {
        gameStart: {
            title: 'CONFIGURE GAME',
            configureGame: 'Customize your experience',
            gameMode: 'Game Mode',
            wavesMode: 'Waves',
            wavesModeDesc: 'Fixed waves with upgrades between them',
            survivalMode: 'Survival',
            survivalModeDesc: 'Endless enemies and continuous timer',
            mapSize: 'Map Size',
            smallMap: 'Small',
            smallMapDesc: '512x512 - No obstacles',
            mediumMap: 'Medium',
            mediumMapDesc: '768x768 - 4 spawn points',
            largeMap: 'Large',
            largeMapDesc: '1024x768 - 8 spawn points',
            confirmButton: 'START GAME'
        },
        gameScene: {
            enemiesAlive: 'Enemies: {{count}}'
        },
        upgrade: {
            title: 'CHOOSE AN UPGRADE',
            subtitle: 'Select a power-up to enhance your abilities',
            cost: 'Cost: {{cost}} Gold',
            currentGold: 'You have: {{amount}} Gold',
            notEnoughGold: 'Not enough gold!',
            noPowerUpsAvailable: 'No power-ups available',
            wavesMode: 'Waves',
            survivalMode: 'Survival'
        },
        gameOver: {
            title: 'GAME OVER',
            subtitle: 'Your adventure has ended',
            difficulty: 'Difficulty',
            mode: 'Mode',
            wavesSurvived: 'Waves Survived: {{value}}',
            timeSurvived: 'Time Survived: {{value}}',
            enemiesDefeated: 'Enemies Defeated',
            goldCollected: 'Gold Collected',
            character: 'Character Used',
            newGame: 'NEW GAME',
            backToMenu: 'MENU'
        },
        stats: {
            title: 'STATISTICS',
            gameplayStats: 'Gameplay',
            combatStats: 'Combat',
            timeStats: 'Time',
            gamesPlayed: 'Games Played',
            bestWave: 'Best Wave',
            totalKills: 'Enemies Defeated',
            totalGold: 'Gold Collected',
            totalTime: 'Total Playtime',
            averages: 'Averages',
            avgWave: 'Avg Wave',
            avgKills: 'Avg Kills/Game',
            avgGold: 'Avg Gold/Game',
            milestones: 'Milestones',
            milestone10Games: 'Play 10 Games',
            milestone100Kills: 'Defeat 100 Enemies',
            milestone1000Kills: 'Defeat 1,000 Enemies',
            milestoneWave20: 'Reach Wave 20',
            milestoneWave50: 'Reach Wave 50'
        },
        credits: {
            title: 'CREDITS',
            development: 'Development',
            gameDesign: 'Game Design & Programming',
            programming: 'Lead Programming',
            pixelArt: 'Pixel Art & Graphics',
            vfx: 'Visual Effects',
            yourName: 'Your Name',
            artistName: 'Artist Name',
            specialThanks: 'Special Thanks',
            phaserCommunity: 'Phaser 3 Community',
            inspirations: 'Inspired by: Vampire Survivors, Nuclear Throne, Enter the Gungeon',
            players: 'All players and testers',
            madeWith: 'Made with ❤️ for Pixel Art Gaming'
        },
        achievements: {
            title: 'ACHIEVEMENTS',
            categoryProgression: 'Progression',
            categoryCombat: 'Combat',
            categoryGold: 'Gold',
            categoryGameplay: 'Gameplay',
            // Progression achievements
            firstWave: 'First Step',
            firstWaveDesc: 'Reach Wave 1',
            tenthWave: 'Rising Hero',
            tenthWaveDesc: 'Reach Wave 10',
            twentiethWave: 'Legend Awakens',
            twentiethWaveDesc: 'Reach Wave 20',
            fiftieth_wave: 'Immortal',
            fiftieth_waveDesc: 'Reach Wave 50',
            // Combat achievements
            hundredKills: 'Slayer',
            hundredKillsDesc: 'Defeat 100 enemies',
            thousandKills: 'Reaper',
            thousandKillsDesc: 'Defeat 1,000 enemies',
            fiveThousandKills: 'Death\'s Messenger',
            fiveThousandKillsDesc: 'Defeat 5,000 enemies',
            // Gold achievements
            thousandGold: 'Treasure Hunter',
            thousandGoldDesc: 'Collect 1,000 gold',
            tenThousandGold: 'Hoarder',
            tenThousandGoldDesc: 'Collect 10,000 gold',
            // Gameplay achievements
            tenGames: 'Regular',
            tenGamesDesc: 'Play 10 games',
            fiftyGames: 'Dedicated',
            fiftyGamesDesc: 'Play 50 games',
            hundredGames: 'Obsessed',
            hundredGamesDesc: 'Play 100 games'
        }
    },
    'pt-br': {
        gameStart: {
            title: 'CONFIGURAR JOGO',
            configureGame: 'Customize sua experiência',
            gameMode: 'Modo de Jogo',
            wavesMode: 'Ondas',
            wavesModeDesc: 'Ondas fixas com upgrades entre elas',
            survivalMode: 'Sobrevivência',
            survivalModeDesc: 'Inimigos infinitos e timer contínuo',
            mapSize: 'Tamanho do Mapa',
            smallMap: 'Pequeno',
            smallMapDesc: '512x512 - Sem obstáculos',
            mediumMap: 'Médio',
            mediumMapDesc: '768x768 - 4 pontos de spawn',
            largeMap: 'Grande',
            largeMapDesc: '1024x768 - 8 pontos de spawn',
            confirmButton: 'INICIAR JOGO'
        },
        gameScene: {
            enemiesAlive: 'Inimigos: {{count}}'
        },
        upgrade: {
            title: 'ESCOLHA UM UPGRADE',
            subtitle: 'Selecione um power-up para melhorar suas habilidades',
            cost: 'Custo: {{cost}} Ouro',
            currentGold: 'Você tem: {{amount}} Ouro',
            notEnoughGold: 'Ouro insuficiente!',
            noPowerUpsAvailable: 'Nenhum power-up disponível',
            wavesMode: 'Ondas',
            survivalMode: 'Sobrevivência'
        },
        gameOver: {
            title: 'FIM DE JOGO',
            subtitle: 'Sua aventura acabou',
            difficulty: 'Dificuldade',
            mode: 'Modo',
            wavesSurvived: 'Ondas Sobrevividas: {{value}}',
            timeSurvived: 'Tempo de Sobrevivência: {{value}}',
            enemiesDefeated: 'Inimigos Derrotados',
            goldCollected: 'Ouro Coletado',
            character: 'Personagem Usado',
            newGame: 'NOVO JOGO',
            backToMenu: 'MENU'
        },
        stats: {
            title: 'ESTATÍSTICAS',
            gameplayStats: 'Gameplay',
            combatStats: 'Combate',
            timeStats: 'Tempo',
            gamesPlayed: 'Jogos Jogados',
            bestWave: 'Melhor Onda',
            totalKills: 'Inimigos Derrotados',
            totalGold: 'Ouro Coletado',
            totalTime: 'Tempo Total',
            averages: 'Médias',
            avgWave: 'Onda Média',
            avgKills: 'Kills Médios/Jogo',
            avgGold: 'Ouro Médio/Jogo',
            milestones: 'Marcos',
            milestone10Games: 'Jogue 10 Jogos',
            milestone100Kills: 'Derrote 100 Inimigos',
            milestone1000Kills: 'Derrote 1.000 Inimigos',
            milestoneWave20: 'Alcance Onda 20',
            milestoneWave50: 'Alcance Onda 50'
        },
        credits: {
            title: 'CRÉDITOS',
            development: 'Desenvolvimento',
            gameDesign: 'Design & Programação',
            programming: 'Programação',
            pixelArt: 'Pixel Art & Gráficos',
            vfx: 'Efeitos Visuais',
            yourName: 'Seu Nome',
            artistName: 'Nome do Artista',
            specialThanks: 'Agradecimentos Especiais',
            phaserCommunity: 'Comunidade Phaser 3',
            inspirations: 'Inspirado por: Vampire Survivors, Nuclear Throne, Enter the Gungeon',
            players: 'Todos os jogadores e testadores',
            madeWith: 'Feito com ❤️ para Pixel Art Gaming'
        },
        achievements: {
            title: 'CONQUISTAS',
            categoryProgression: 'Progressão',
            categoryCombat: 'Combate',
            categoryGold: 'Ouro',
            categoryGameplay: 'Gameplay',
            // Progression achievements
            firstWave: 'Primeiro Passo',
            firstWaveDesc: 'Alcance Onda 1',
            tenthWave: 'Herói Ascendente',
            tenthWaveDesc: 'Alcance Onda 10',
            twentiethWave: 'Lenda Desperta',
            twentiethWaveDesc: 'Alcance Onda 20',
            fiftieth_wave: 'Imortal',
            fiftieth_waveDesc: 'Alcance Onda 50',
            // Combat achievements
            hundredKills: 'Matador',
            hundredKillsDesc: 'Derrote 100 inimigos',
            thousandKills: 'Ceifador',
            thousandKillsDesc: 'Derrote 1.000 inimigos',
            fiveThousandKills: 'Mensageiro da Morte',
            fiveThousandKillsDesc: 'Derrote 5.000 inimigos',
            // Gold achievements
            thousandGold: 'Caçador de Tesouro',
            thousandGoldDesc: 'Colete 1.000 ouro',
            tenThousandGold: 'Acumulador',
            tenThousandGoldDesc: 'Colete 10.000 ouro',
            // Gameplay achievements
            tenGames: 'Regular',
            tenGamesDesc: 'Jogue 10 jogos',
            fiftyGames: 'Dedicado',
            fiftyGamesDesc: 'Jogue 50 jogos',
            hundredGames: 'Obcecado',
            hundredGamesDesc: 'Jogue 100 jogos'
        }
    },
    es: {
        stats: {
            title: 'ESTADÍSTICAS',
            gameplayStats: 'Gameplay',
            combatStats: 'Combate',
            timeStats: 'Tiempo',
            gamesPlayed: 'Juegos Jugados',
            bestWave: 'Mejor Onda',
            totalKills: 'Enemigos Derrotados',
            totalGold: 'Oro Recolectado',
            totalTime: 'Tiempo Total',
            averages: 'Promedios',
            avgWave: 'Onda Promedio',
            avgKills: 'Promedio de Muertes/Juego',
            avgGold: 'Oro Promedio/Juego',
            milestones: 'Hitos',
            milestone10Games: 'Juega 10 Juegos',
            milestone100Kills: 'Derrota 100 Enemigos',
            milestone1000Kills: 'Derrota 1.000 Enemigos',
            milestoneWave20: 'Alcanza Onda 20',
            milestoneWave50: 'Alcanza Onda 50'
        },
        credits: {
            title: 'CRÉDITOS',
            development: 'Desarrollo',
            gameDesign: 'Diseño y Programación',
            programming: 'Programación',
            pixelArt: 'Pixel Art y Gráficos',
            vfx: 'Efectos Visuales',
            yourName: 'Tu Nombre',
            artistName: 'Nombre del Artista',
            specialThanks: 'Agradecimientos Especiales',
            phaserCommunity: 'Comunidad Phaser 3',
            inspirations: 'Inspirado en: Vampire Survivors, Nuclear Throne, Enter the Gungeon',
            players: 'Todos los jugadores y probadores',
            madeWith: 'Hecho con ❤️ para Pixel Art Gaming'
        },
        achievements: {
            title: 'LOGROS',
            categoryProgression: 'Progresión',
            categoryCombat: 'Combate',
            categoryGold: 'Oro',
            categoryGameplay: 'Gameplay',
            // Progression achievements
            firstWave: 'Primer Paso',
            firstWaveDesc: 'Alcanza Onda 1',
            tenthWave: 'Héroe Ascendente',
            tenthWaveDesc: 'Alcanza Onda 10',
            twentiethWave: 'Leyenda Despierta',
            twentiethWaveDesc: 'Alcanza Onda 20',
            fiftieth_wave: 'Inmortal',
            fiftieth_waveDesc: 'Alcanza Onda 50',
            // Combat achievements
            hundredKills: 'Asesino',
            hundredKillsDesc: 'Derrota 100 enemigos',
            thousandKills: 'Segador',
            thousandKillsDesc: 'Derrota 1.000 enemigos',
            fiveThousandKills: 'Mensajero de la Muerte',
            fiveThousandKillsDesc: 'Derrota 5.000 enemigos',
            // Gold achievements
            thousandGold: 'Cazador de Tesoros',
            thousandGoldDesc: 'Recolecta 1.000 oro',
            tenThousandGold: 'Acumulador',
            tenThousandGoldDesc: 'Recolecta 10.000 oro',
            // Gameplay achievements
            tenGames: 'Regular',
            tenGamesDesc: 'Juega 10 juegos',
            fiftyGames: 'Dedicado',
            fiftyGamesDesc: 'Juega 50 juegos',
            hundredGames: 'Obsesionado',
            hundredGamesDesc: 'Juega 100 juegos'
        }
    },
    fr: {
        stats: {
            title: 'STATISTIQUES',
            gameplayStats: 'Gameplay',
            combatStats: 'Combat',
            timeStats: 'Temps',
            gamesPlayed: 'Jeux Joués',
            bestWave: 'Meilleure Vague',
            totalKills: 'Ennemis Vaincus',
            totalGold: 'Or Récolté',
            totalTime: 'Temps Total',
            averages: 'Moyennes',
            avgWave: 'Vague Moyenne',
            avgKills: 'Moyenne de Tués/Jeu',
            avgGold: 'Or Moyen/Jeu',
            milestones: 'Jalons',
            milestone10Games: 'Jouez 10 Jeux',
            milestone100Kills: 'Vaincre 100 Ennemis',
            milestone1000Kills: 'Vaincre 1.000 Ennemis',
            milestoneWave20: 'Atteindre Vague 20',
            milestoneWave50: 'Atteindre Vague 50'
        },
        credits: {
            title: 'CRÉDITS',
            development: 'Développement',
            gameDesign: 'Conception et Programmation',
            programming: 'Programmation',
            pixelArt: 'Pixel Art et Graphiques',
            vfx: 'Effets Visuels',
            yourName: 'Votre Nom',
            artistName: 'Nom de l\'Artiste',
            specialThanks: 'Remerciements Spéciaux',
            phaserCommunity: 'Communauté Phaser 3',
            inspirations: 'Inspiré par: Vampire Survivors, Nuclear Throne, Enter the Gungeon',
            players: 'Tous les joueurs et testeurs',
            madeWith: 'Fait avec ❤️ pour Pixel Art Gaming'
        },
        achievements: {
            title: 'RÉALISATIONS',
            categoryProgression: 'Progression',
            categoryCombat: 'Combat',
            categoryGold: 'Or',
            categoryGameplay: 'Gameplay',
            // Progression achievements
            firstWave: 'Premier Pas',
            firstWaveDesc: 'Atteindre Vague 1',
            tenthWave: 'Héros Ascendant',
            tenthWaveDesc: 'Atteindre Vague 10',
            twentiethWave: 'Légende Réveillée',
            twentiethWaveDesc: 'Atteindre Vague 20',
            fiftieth_wave: 'Immortel',
            fiftieth_waveDesc: 'Atteindre Vague 50',
            // Combat achievements
            hundredKills: 'Tueur',
            hundredKillsDesc: 'Vaincre 100 ennemis',
            thousandKills: 'Faucheur',
            thousandKillsDesc: 'Vaincre 1.000 ennemis',
            fiveThousandKills: 'Messager de la Mort',
            fiveThousandKillsDesc: 'Vaincre 5.000 ennemis',
            // Gold achievements
            thousandGold: 'Chasseur de Trésor',
            thousandGoldDesc: 'Récolter 1.000 or',
            tenThousandGold: 'Accumulateur',
            tenThousandGoldDesc: 'Récolter 10.000 or',
            // Gameplay achievements
            tenGames: 'Régulier',
            tenGamesDesc: 'Jouez 10 jeux',
            fiftyGames: 'Dédié',
            fiftyGamesDesc: 'Jouez 50 jeux',
            hundredGames: 'Obsédé',
            hundredGamesDesc: 'Jouez 100 jeux'
        }
    }
};

// Merge with existing translations
Object.keys(SCENE_TRANSLATIONS).forEach(lang => {
    if (TRANSLATIONS[lang]) {
        TRANSLATIONS[lang] = {
            ...TRANSLATIONS[lang],
            ...SCENE_TRANSLATIONS[lang]
        };
    }
});

// Re-initialize i18n with updated translations
i18n.initialize(TRANSLATIONS);
