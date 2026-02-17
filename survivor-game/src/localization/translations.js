// src/localization/translations.js
/**
 * Game Translations
 * Multi-language support for SURVIVOR game
 */

const TRANSLATIONS = {
    en: {
        common: {
            ok: 'OK',
            cancel: 'Cancel',
            reset: 'Reset',
            back: 'Back',
            play: 'Play',
            settings: 'Settings',
            language: 'Language',
            difficulty: 'Difficulty',
            easy: 'Easy',
            hard: 'Hard',
            hell: 'Hell',
            yes: 'YES',
            no: 'NO',
            exit: 'EXIT'
        },
        menu: {
            title: 'SURVIVOR',
            subtitle: 'SURVIVE AS LONG AS YOU CAN',
            playButton: 'PLAY NOW',
            statsButton: 'STATS',
            howToPlayButton: 'HOW TO PLAY',
            creditsButton: 'CREDITS',
            settingsButton: 'SETTINGS',
            resetButton: 'RESET',
            exitConfirmation: 'Are you sure you want to exit?',
            totalGold: 'GOLD: {{value}}',
            bestWave: 'WAVE: {{value}}',
            totalKills: 'KILLS: {{value}}',
            gamesPlayed: 'GAMES: {{value}}',
            footer: 'Endless action | Pixel Art Roguelite'
        },
        characterSelect: {
            title: 'CHOOSE YOUR WARRIOR',
            warrior: 'Warrior',
            mage: 'Mage',
            assassin: 'Assassin'
        },
        gameplay: {
            hp: 'HP: {{current}}/{{max}}',
            gold: 'GOLD: {{value}}',
            wave: 'WAVE {{number}}',
            time: 'TIME: {{time}}',
            chooseUpgrade: 'CHOOSE AN UPGRADE',
            gameOver: 'GAME OVER',
            wavesSurvived: 'Waves Survived: {{value}}',
            goldCollected: 'Gold Collected: {{value}}',
            timeSurvived: 'Time Survived: {{value}}',
            character: 'Character: {{name}}'
        },
        howToPlay: {
            title: 'HOW TO PLAY',
            controls: 'CONTROLS',
            moveWasd: 'WASD/ARROWS - Move',
            moveTouch: 'TOUCH - Move (Mobile)',
            attack: 'SPACE - Attack',
            attackMobile: 'TAP BUTTON - Attack (Mobile)',
            objective: 'OBJECTIVE',
            objectiveText: 'Defeat enemies to gain gold and experience. Each wave gets harder. Choose upgrades to become stronger!',
            tips: 'TIPS',
            tip1: 'Attack automatically when enemies are close',
            tip2: 'Choose upgrades wisely each wave',
            tip3: 'Different difficulties affect wave difficulty',
            tip4: 'Survive as long as possible!'
        },
        stats: {
            title: 'STATISTICS',
            gamesPlayed: 'Games Played: {{value}}',
            bestWave: 'Best Wave: {{value}}',
            totalKills: 'Enemies Defeated: {{value}}',
            totalGold: 'Gold Collected: {{value}}',
            totalTime: 'Total Playtime: {{value}}'
        },
        settings: {
            title: 'SETTINGS',
            language: 'Language',
            difficulty: 'Default Difficulty',
            soundEnabled: 'Sound: {{state}}',
            on: 'ON',
            off: 'OFF',
            resetData: 'Reset All Data',
            resetConfirm: 'Are you sure? This cannot be undone!'
        },
        difficulty: {
            easy: 'EASY',
            hard: 'HARD',
            hell: 'HELL',
            easyDesc: 'Relaxed gameplay, low enemy scaling',
            hardDesc: 'Standard difficulty, normal progression',
            hellDesc: 'Extreme difficulty, high enemy scaling'
        },
        upgrades: {
            health: '+20% Health',
            healthDesc: 'Increase maximum HP',
            damage: '+15% Damage',
            damageDesc: 'Increase attack power',
            speed: '+25% Speed',
            speedDesc: 'Move and attack faster',
            critical: '20% Critical Hit',
            criticalDesc: 'Chance for double damage',
            lifesteal: '+10% Lifesteal',
            lifestealDesc: 'Heal when attacking enemies'
        },
        characters: {
            warrior: {
                name: 'Warrior',
                description: 'High HP, medium damage'
            },
            mage: {
                name: 'Mage',
                description: 'Low HP, high damage'
            },
            assassin: {
                name: 'Assassin',
                description: 'Medium HP, extreme speed'
            }
        }
    },
    'pt-br': {
        common: {
            ok: 'OK',
            cancel: 'Cancelar',
            reset: 'Resetar',
            back: 'Voltar',
            play: 'Jogar',
            settings: 'Configurações',
            language: 'Idioma',
            difficulty: 'Dificuldade',
            easy: 'Fácil',
            hard: 'Difícil',
            hell: 'Inferno',
            yes: 'SIM',
            no: 'NÃO',
            exit: 'SAIR'
        },
        menu: {
            title: 'SURVIVOR',
            subtitle: 'SOBREVIVA O MÁXIMO QUE CONSEGUIR',
            playButton: 'JOGAR AGORA',
            statsButton: 'ESTATÍSTICAS',
            howToPlayButton: 'COMO JOGAR',
            creditsButton: 'CRÉDITOS',
            settingsButton: 'CONFIGURAÇÕES',
            resetButton: 'RESETAR',
            exitConfirmation: 'Tem certeza que deseja sair?',
            totalGold: 'OURO: {{value}}',
            bestWave: 'ONDA: {{value}}',
            totalKills: 'KILLS: {{value}}',
            gamesPlayed: 'JOGOS: {{value}}',
            footer: 'Ação infinita | Pixel Art Roguelite'
        },
        characterSelect: {
            title: 'ESCOLHA SEU GUERREIRO'
        },
        gameplay: {
            hp: 'HP: {{current}}/{{max}}',
            gold: 'OURO: {{value}}',
            wave: 'ONDA {{number}}',
            time: 'TEMPO: {{time}}',
            chooseUpgrade: 'ESCOLHA UM UPGRADE',
            gameOver: 'FIM DE JOGO',
            wavesSurvived: 'Ondas Sobrevividas: {{value}}',
            goldCollected: 'Ouro Coletado: {{value}}',
            timeSurvived: 'Tempo de Sobrevivência: {{value}}',
            character: 'Personagem: {{name}}'
        },
        howToPlay: {
            title: 'COMO JOGAR',
            controls: 'CONTROLES',
            moveWasd: 'WASD/SETAS - Mover',
            moveTouch: 'TOQUE - Mover (Mobile)',
            attack: 'ESPAÇO - Atacar',
            attackMobile: 'BOTÃO - Atacar (Mobile)',
            objective: 'OBJETIVO',
            objectiveText: 'Derrote inimigos para ganhar ouro e experiência. Cada onda fica mais difícil. Escolha upgrades para ficar mais forte!',
            tips: 'DICAS',
            tip1: 'Ataque automático quando inimigos estão perto',
            tip2: 'Escolha upgrades sabiamente a cada onda',
            tip3: 'Dificuldades diferentes afetam a progressão',
            tip4: 'Sobreviva o máximo possível!'
        },
        stats: {
            title: 'ESTATÍSTICAS',
            gamesPlayed: 'Jogos Jogados: {{value}}',
            bestWave: 'Melhor Onda: {{value}}',
            totalKills: 'Inimigos Derrotados: {{value}}',
            totalGold: 'Ouro Coletado: {{value}}',
            totalTime: 'Tempo Total: {{value}}'
        },
        settings: {
            title: 'CONFIGURAÇÕES',
            language: 'Idioma',
            difficulty: 'Dificuldade Padrão',
            soundEnabled: 'Som: {{state}}',
            on: 'ATIVADO',
            off: 'DESATIVADO',
            resetData: 'Resetar Todos os Dados',
            resetConfirm: 'Tem certeza? Isto não pode ser desfeito!'
        },
        difficulty: {
            easy: 'FÁCIL',
            hard: 'DIFÍCIL',
            hell: 'INFERNO',
            easyDesc: 'Gameplay relaxado, inimigos fracos',
            hardDesc: 'Dificuldade padrão, progressão normal',
            hellDesc: 'Dificuldade extrema, inimigos muito fortes'
        },
        upgrades: {
            health: '+20% Vida',
            healthDesc: 'Aumenta HP máximo',
            damage: '+15% Dano',
            damageDesc: 'Aumenta poder de ataque',
            speed: '+25% Velocidade',
            speedDesc: 'Se move e ataca mais rápido',
            critical: '20% Crítico',
            criticalDesc: 'Chance de dano dobrado',
            lifesteal: '+10% Roubo de Vida',
            lifestealDesc: 'Cura ao atacar inimigos'
        },
        characters: {
            warrior: {
                name: 'Guerreiro',
                description: 'Alta vida, dano médio'
            },
            mage: {
                name: 'Mago',
                description: 'Baixa vida, dano alto'
            },
            assassin: {
                name: 'Assassino',
                description: 'Vida média, velocidade extrema'
            }
        }
    },
    es: {
        common: {
            ok: 'Aceptar',
            cancel: 'Cancelar',
            reset: 'Reiniciar',
            back: 'Atrás',
            play: 'Jugar',
            settings: 'Configuración',
            language: 'Idioma',
            difficulty: 'Dificultad',
            easy: 'Fácil',
            hard: 'Difícil',
            hell: 'Infierno'
        },
        menu: {
            title: 'SURVIVOR',
            subtitle: 'SOBREVIVE EL MÁXIMO QUE PUEDAS',
            playButton: 'JUGAR AHORA',
            statsButton: 'ESTADÍSTICAS',
            howToPlayButton: 'CÓMO JUGAR',
            settingsButton: 'CONFIGURACIÓN',
            resetButton: 'REINICIAR',
            totalGold: 'ORO: {{value}}',
            bestWave: 'ONDA: {{value}}',
            totalKills: 'MUERTES: {{value}}',
            gamesPlayed: 'JUEGOS: {{value}}',
            footer: 'Acción infinita | Pixel Art Roguelite'
        },
        characterSelect: {
            title: 'ELIGE TU GUERRERO'
        },
        gameplay: {
            hp: 'PS: {{current}}/{{max}}',
            gold: 'ORO: {{value}}',
            wave: 'ONDA {{number}}',
            time: 'TIEMPO: {{time}}',
            chooseUpgrade: 'ELIGE UNA MEJORA',
            gameOver: 'FIN DEL JUEGO',
            wavesSurvived: 'Ondas Sobrevividas: {{value}}',
            goldCollected: 'Oro Recolectado: {{value}}',
            timeSurvived: 'Tiempo de Supervivencia: {{value}}',
            character: 'Personaje: {{name}}'
        },
        howToPlay: {
            title: 'CÓMO JUGAR',
            controls: 'CONTROLES',
            moveWasd: 'WASD/FLECHAS - Mover',
            moveTouch: 'TOQUE - Mover (Móvil)',
            attack: 'ESPACIO - Atacar',
            attackMobile: 'BOTÓN - Atacar (Móvil)',
            objective: 'OBJETIVO',
            objectiveText: '¡Derrota enemigos para ganar oro y experiencia! Cada onda se vuelve más difícil. ¡Elige mejoras para hacerte más fuerte!',
            tips: 'CONSEJOS',
            tip1: 'Ataque automático cuando los enemigos están cerca',
            tip2: 'Elige mejoras sabiamente cada onda',
            tip3: 'Las dificultades diferentes afectan la progresión',
            tip4: '¡Sobrevive el máximo tiempo posible!'
        },
        stats: {
            title: 'ESTADÍSTICAS',
            gamesPlayed: 'Juegos Jugados: {{value}}',
            bestWave: 'Mejor Onda: {{value}}',
            totalKills: 'Enemigos Derrotados: {{value}}',
            totalGold: 'Oro Recolectado: {{value}}',
            totalTime: 'Tiempo Total: {{value}}'
        },
        settings: {
            title: 'CONFIGURACIÓN',
            language: 'Idioma',
            difficulty: 'Dificultad Predeterminada',
            soundEnabled: 'Sonido: {{state}}',
            on: 'ACTIVADO',
            off: 'DESACTIVADO',
            resetData: 'Reiniciar Todos los Datos',
            resetConfirm: '¿Estás seguro? ¡Esto no se puede deshacer!'
        },
        difficulty: {
            easy: 'FÁCIL',
            hard: 'DIFÍCIL',
            hell: 'INFIERNO',
            easyDesc: 'Gameplay relajado, enemigos débiles',
            hardDesc: 'Dificultad estándar, progresión normal',
            hellDesc: 'Dificultad extrema, enemigos muy fuertes'
        },
        upgrades: {
            health: '+20% Salud',
            healthDesc: 'Aumenta la vida máxima',
            damage: '+15% Daño',
            damageDesc: 'Aumenta el poder de ataque',
            speed: '+25% Velocidad',
            speedDesc: 'Muévete y ataca más rápido',
            critical: '20% Golpe Crítico',
            criticalDesc: 'Posibilidad de daño doble',
            lifesteal: '+10% Robo de Vida',
            lifestealDesc: 'Cúrate al atacar enemigos'
        },
        characters: {
            warrior: {
                name: 'Guerrero',
                description: 'Salud alta, daño medio'
            },
            mage: {
                name: 'Mago',
                description: 'Salud baja, daño alto'
            },
            assassin: {
                name: 'Asesino',
                description: 'Salud media, velocidad extrema'
            }
        }
    },
    fr: {
        common: {
            ok: 'OK',
            cancel: 'Annuler',
            reset: 'Réinitialiser',
            back: 'Retour',
            play: 'Jouer',
            settings: 'Paramètres',
            language: 'Langue',
            difficulty: 'Difficulté',
            easy: 'Facile',
            hard: 'Difficile',
            hell: 'Enfer'
        },
        menu: {
            title: 'SURVIVOR',
            subtitle: 'SURVIVEZ AUSSI LONGTEMPS QUE POSSIBLE',
            playButton: 'JOUER',
            statsButton: 'STATISTIQUES',
            howToPlayButton: 'COMMENT JOUER',
            settingsButton: 'PARAMÈTRES',
            resetButton: 'RÉINITIALISER',
            totalGold: 'OR: {{value}}',
            bestWave: 'VAGUE: {{value}}',
            totalKills: 'TUÉS: {{value}}',
            gamesPlayed: 'JEUX: {{value}}',
            footer: 'Action infinie | Pixel Art Roguelite'
        },
        characterSelect: {
            title: 'CHOISISSEZ VOTRE GUERRIER'
        },
        gameplay: {
            hp: 'PV: {{current}}/{{max}}',
            gold: 'OR: {{value}}',
            wave: 'VAGUE {{number}}',
            time: 'TEMPS: {{time}}',
            chooseUpgrade: 'CHOISISSEZ UNE AMÉLIORATION',
            gameOver: 'FIN DU JEU',
            wavesSurvived: 'Vagues Survivies: {{value}}',
            goldCollected: 'Or Récolté: {{value}}',
            timeSurvived: 'Temps de Survie: {{value}}',
            character: 'Personnage: {{name}}'
        },
        howToPlay: {
            title: 'COMMENT JOUER',
            controls: 'COMMANDES',
            moveWasd: 'WASD/FLÈCHES - Déplacer',
            moveTouch: 'TOUCHER - Déplacer (Mobile)',
            attack: 'ESPACE - Attaquer',
            attackMobile: 'BOUTON - Attaquer (Mobile)',
            objective: 'OBJECTIF',
            objectiveText: 'Vainquez les ennemis pour gagner de l\'or et de l\'expérience. Chaque vague devient plus difficile. Choisissez des améliorations pour devenir plus fort!',
            tips: 'CONSEILS',
            tip1: 'Attaque automatique lorsque les ennemis sont à proximité',
            tip2: 'Choisissez judicieusement les améliorations à chaque vague',
            tip3: 'Les difficultés différentes affectent la progression',
            tip4: 'Survivez aussi longtemps que possible!'
        },
        stats: {
            title: 'STATISTIQUES',
            gamesPlayed: 'Jeux Joués: {{value}}',
            bestWave: 'Meilleure Vague: {{value}}',
            totalKills: 'Ennemis Vaincus: {{value}}',
            totalGold: 'Or Récolté: {{value}}',
            totalTime: 'Temps Total: {{value}}'
        },
        settings: {
            title: 'PARAMÈTRES',
            language: 'Langue',
            difficulty: 'Difficulté Par Défaut',
            soundEnabled: 'Son: {{state}}',
            on: 'ACTIVÉ',
            off: 'DÉSACTIVÉ',
            resetData: 'Réinitialiser Toutes les Données',
            resetConfirm: 'Êtes-vous sûr? Cela ne peut pas être annulé!'
        },
        difficulty: {
            easy: 'FACILE',
            hard: 'DIFFICILE',
            hell: 'ENFER',
            easyDesc: 'Gameplay relaxant, ennemis faibles',
            hardDesc: 'Difficulté standard, progression normale',
            hellDesc: 'Difficulté extrême, ennemis très forts'
        },
        upgrades: {
            health: '+20% Santé',
            healthDesc: 'Augmente PV maximal',
            damage: '+15% Dégâts',
            damageDesc: 'Augmente la puissance d\'attaque',
            speed: '+25% Vitesse',
            speedDesc: 'Se déplace et attaque plus vite',
            critical: '20% Coup Critique',
            criticalDesc: 'Chance de dégâts doublés',
            lifesteal: '+10% Vol de Vie',
            lifestealDesc: 'Guérir en attaquant les ennemis'
        },
        characters: {
            warrior: {
                name: 'Guerrier',
                description: 'Santé élevée, dégâts moyens'
            },
            mage: {
                name: 'Mage',
                description: 'Santé basse, dégâts élevés'
            },
            assassin: {
                name: 'Assassin',
                description: 'Santé moyenne, vitesse extrême'
            }
        }
    }
};

// Initialize i18n with translations
i18n.initialize(TRANSLATIONS);
