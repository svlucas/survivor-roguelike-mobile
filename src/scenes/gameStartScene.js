// src/scenes/gameStartScene.js
/**
 * Game Start Scene
 * Screen where player configures game before starting
 * Allows selection of difficulty, game mode, and map size
 */

class GameStartScene extends BaseScene {
    constructor() {
        super('GameStart');
    }

    initialize() {
        // Game configuration state
        this.gameConfig = {
            difficulty: storageManager.getPreferredDifficulty(),
            gameMode: gameConfig.getGameMode(),
            mapSize: gameConfig.getMapSize()
        };

        this.renderTitle();
        this.renderDifficultySelector();
        this.renderGameModeSelector();
        this.renderMapSizeSelector();
        this.renderConfirmButton();
        this.renderBackButton();

        this.log('Game start scene initialized');
    }

    /**
     * Render title
     * @private
     */
    renderTitle() {
        const { width, height } = this.getScreenDimensions();

        this.addLocalizedText(width / 2, 30, 'gameStart.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        this.add.rectangle(width / 2, 50, 300, 2, COLORS.ACCENT_CYAN);

        this.addLocalizedText(width / 2, 70, 'gameStart.configureGame', {
            fontSize: '12px',
            fill: COLORS.TEXT_SECONDARY
        }).setOrigin(0.5);
    }

    /**
     * Render difficulty selector
     * @private
     */
    renderDifficultySelector() {
        const { width } = this.getScreenDimensions();
        const sectionY = 100;

        this.addSectionHeader(width / 2, sectionY, 'settings.difficulty');

        const difficulties = Object.values(DIFFICULTY_LEVELS);
        let buttonX = width / 2 - 100;

        difficulties.forEach((difficulty) => {
            this.createOptionButton(
                buttonX,
                sectionY + 35,
                difficulty.label,
                difficulty.key === this.gameConfig.difficulty,
                () => {
                    this.gameConfig.difficulty = difficulty.key;
                    this.scene.restart();
                }
            );
            buttonX += 65;
        });
    }

    /**
     * Render game mode selector
     * @private
     */
    renderGameModeSelector() {
        const { width } = this.getScreenDimensions();
        const sectionY = 190;

        this.addSectionHeader(width / 2, sectionY, 'gameStart.gameMode');

        const modes = [
            {
                key: 'waves',
                labelKey: 'gameStart.wavesMode',
                descKey: 'gameStart.wavesModeDesc'
            },
            {
                key: 'survival',
                labelKey: 'gameStart.survivalMode',
                descKey: 'gameStart.survivalModeDesc'
            }
        ];

        let buttonY = sectionY + 30;

        modes.forEach((mode) => {
            // Button
            const isSelected = mode.key === this.gameConfig.gameMode;
            const color = isSelected ? COLORS.ACCENT_GREEN : COLORS.TEXT_PRIMARY;
            const bgColor = isSelected ? COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;

            const btn = this.add.rectangle(width / 2, buttonY, 250, 40, bgColor, isSelected ? 0.8 : 0.3);
            btn.setInteractive();

            // Label
            const label = this.addLocalizedText(
                width / 2 - 110,
                buttonY - 8,
                mode.labelKey,
                {
                    fontSize: '12px',
                    fontStyle: 'bold',
                    fill: COLORS.BACKGROUND_DARK
                }
            ).setOrigin(0, 0.5);

            // Description
            const desc = this.addLocalizedText(
                width / 2 - 110,
                buttonY + 10,
                mode.descKey,
                {
                    fontSize: '9px',
                    fill: COLORS.TEXT_SECONDARY
                }
            ).setOrigin(0, 0.5);

            // Click handler
            btn.on('pointerdown', () => {
                this.gameConfig.gameMode = mode.key;
                gameConfig.setGameMode(mode.key);
                this.scene.restart();
            });

            // Hover effect
            btn.on('pointerover', () => {
                this.tweens.add({
                    targets: btn,
                    scaleX: 1.02,
                    scaleY: 1.02,
                    duration: 150
                });
            });

            btn.on('pointerout', () => {
                this.tweens.add({
                    targets: btn,
                    scaleX: 1,
                    scaleY: 1,
                    duration: 150
                });
            });

            buttonY += 60;
        });
    }

    /**
     * Render map size selector
     * @private
     */
    renderMapSizeSelector() {
        const { width } = this.getScreenDimensions();
        const sectionY = 330;

        this.addSectionHeader(width / 2, sectionY, 'gameStart.mapSize');

        const mapSizes = [
            {
                key: 'small',
                labelKey: 'gameStart.smallMap',
                descKey: 'gameStart.smallMapDesc',
                spawnPoints: 0
            },
            {
                key: 'medium',
                labelKey: 'gameStart.mediumMap',
                descKey: 'gameStart.mediumMapDesc',
                spawnPoints: 4
            },
            {
                key: 'large',
                labelKey: 'gameStart.largeMap',
                descKey: 'gameStart.largeMapDesc',
                spawnPoints: 8
            }
        ];

        let buttonX = width / 2 - 130;

        mapSizes.forEach((mapSize) => {
            const isSelected = mapSize.key === this.gameConfig.mapSize;
            const color = isSelected ? COLORS.ACCENT_CYAN : COLORS.TEXT_PRIMARY;

            // Card
            const card = this.add.rectangle(buttonX, sectionY + 35, 100, 70, color, isSelected ? 0.9 : 0.3);
            card.setInteractive();

            // Label
            this.addLocalizedText(buttonX, sectionY + 15, mapSize.labelKey, {
                fontSize: '11px',
                fontStyle: 'bold',
                fill: COLORS.BACKGROUND_DARK
            }).setOrigin(0.5);

            // Spawn points info
            this.add.text(buttonX, sectionY + 35, `${mapSize.spawnPoints} 🔄`, {
                fontSize: '10px',
                fontFamily: 'Courier New',
                fill: COLORS.GOLD,
                align: 'center'
            }).setOrigin(0.5);

            // Click handler
            card.on('pointerdown', () => {
                this.gameConfig.mapSize = mapSize.key;
                gameConfig.setMapSize(mapSize.key);
                this.scene.restart();
            });

            // Hover
            card.on('pointerover', () => {
                this.tweens.add({
                    targets: card,
                    scaleX: 1.05,
                    scaleY: 1.05,
                    duration: 150
                });
            });

            card.on('pointerout', () => {
                this.tweens.add({
                    targets: card,
                    scaleX: 1,
                    scaleY: 1,
                    duration: 150
                });
            });

            buttonX += 120;
        });
    }

    /**
     * Add section header
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @private
     */
    addSectionHeader(x, y, labelKey) {
        this.addLocalizedText(x - 130, y, labelKey, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0, 0.5);

        this.add.rectangle(x + 40, y, 100, 1, COLORS.ACCENT_MAGENTA);
    }

    /**
     * Create option button (for difficulty selection)
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @param {boolean} isSelected - Whether this option is selected
     * @param {Function} callback - On click callback
     * @private
     */
    createOptionButton(x, y, labelKey, isSelected, callback) {
        const color = isSelected ? COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;
        const bgColor = isSelected ? COLORS.ACCENT_GREEN : 0x000000;

        const btn = this.add.rectangle(x, y, 55, 25, bgColor, isSelected ? 0.9 : 0.2);
        btn.setInteractive();

        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: '10px',
            fontStyle: isSelected ? 'bold' : 'normal',
            fill: color
        }).setOrigin(0.5);

        btn.on('pointerdown', callback);

        btn.on('pointerover', () => {
            btn.setAlpha(1);
            this.tweens.add({
                targets: btn,
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 100
            });
        });

        btn.on('pointerout', () => {
            btn.setAlpha(isSelected ? 0.9 : 0.2);
            this.tweens.add({
                targets: btn,
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });
    }

    /**
     * Render confirm button
     * @private
     */
    renderConfirmButton() {
        const { width, height } = this.getScreenDimensions();

        this.createButton(
            width / 2,
            height - 80,
            'gameStart.confirmButton',
            COLORS.ACCENT_GREEN,
            180,
            50,
            () => this.startGame(),
            { fontSize: '16px' }
        );
    }

    /**
     * Render back button
     * @private
     */
    renderBackButton() {
        const { width, height } = this.getScreenDimensions();

        this.createButton(
            width / 2,
            height - 20,
            'common.back',
            COLORS.ACCENT_MAGENTA,
            100,
            40,
            () => this.goToScene('Menu')
        );
    }

    /**
     * Start game with selected configuration
     * @private
     */
    startGame() {
        // Save configuration
        storageManager.setPreferredDifficulty(this.gameConfig.difficulty);
        gameConfig.setGameMode(this.gameConfig.gameMode);
        gameConfig.setMapSize(this.gameConfig.mapSize);

        // Emit event
        eventBus.emit('game-start', {
            difficulty: this.gameConfig.difficulty,
            gameMode: this.gameConfig.gameMode,
            mapSize: this.gameConfig.mapSize
        });

        this.log('Starting game with config:', this.gameConfig);

        // Go to character select
        this.goToScene('CharacterSelect');
    }
}
