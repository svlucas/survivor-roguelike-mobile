// src/scenes/gameOverScene.js
/**
 * Game Over Scene
 * Display final stats and allow returning to menu
 */

class GameOverScene extends BaseScene {
    constructor() {
        super('GameOver');
    }

    /**
     * Initialize scene with game data
     * @param {Object} data - Data from GameScene
     */
    init(data) {
        this.gameMode = data.gameMode || 'waves';
        this.difficulty = data.difficulty || 'hard';
        this.character = data.character || 'WARRIOR';
        this.waveOrTime = data.wave || data.time || 1;
        this.enemiesKilled = data.kills || 0;
        this.goldCollected = data.gold || 0;

        // Format data for display
        if (this.gameMode === 'waves') {
            this.modeLabel = i18n.t('upgrade.wavesMode');
            this.progressValue = this.waveOrTime;
            this.progressLabel = i18n.t('gameOver.wavesSurvived', { value: this.waveOrTime });
        } else {
            this.modeLabel = i18n.t('upgrade.survivalMode');
            this.progressValue = this.waveOrTime;
            this.progressLabel = i18n.t('gameOver.timeSurvived', { value: this.formatTime(this.waveOrTime) });
        }

        this.log(`GameOverScene initialized - Mode: ${this.gameMode}, Progress: ${this.progressValue}`);
    }

    /**
     * Initialize scene
     */
    initialize() {
        this.renderBackground();
        this.renderGameOverTitle();
        this.renderGameStats();
        this.renderCharacterInfo();
        this.renderButtons();

        this.log('Game over scene ready');
    }

    /**
     * Render background
     * @private
     */
    renderBackground() {
        const { width, height } = this.getScreenDimensions();

        // Solid background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK)
            .setOrigin(0.5);

        // Grid pattern
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(1, COLORS.ACCENT_GREEN, 0.05);
        for (let i = 0; i <= width; i += 32) {
            graphics.lineBetween(i, 0, i, height);
        }
        for (let i = 0; i <= height; i += 32) {
            graphics.lineBetween(0, i, width, i);
        }
        graphics.generateTexture('gameover_grid', width, height);
        graphics.destroy();

        this.add.image(0, 0, 'gameover_grid').setOrigin(0);
    }

    /**
     * Render game over title
     * @private
     */
    renderGameOverTitle() {
        const { width } = this.getScreenDimensions();

        this.addLocalizedText(width / 2, 40, 'gameOver.title', {
            fontSize: '48px',
            fontStyle: 'bold',
            fill: COLORS.RED
        }).setOrigin(0.5);

        this.addLocalizedText(width / 2, 90, 'gameOver.subtitle', {
            fontSize: '14px',
            fill: COLORS.TEXT_SECONDARY
        }).setOrigin(0.5);

        this.add.rectangle(width / 2, 110, 300, 2, COLORS.RED);
    }

    /**
     * Render game statistics
     * @private
     */
    renderGameStats() {
        const { width } = this.getScreenDimensions();
        const statsStartY = 140;
        const statsSpacing = 28;
        let currentY = statsStartY;

        // Difficulty
        this.renderStatLine(width / 2, currentY, 'gameOver.difficulty', this.difficulty.toUpperCase(), COLORS.ACCENT_MAGENTA);
        currentY += statsSpacing;

        // Mode
        this.renderStatLine(width / 2, currentY, 'gameOver.mode', this.modeLabel, COLORS.ACCENT_CYAN);
        currentY += statsSpacing;

        // Progress (Wave or Time)
        const progressColor = this.gameMode === 'waves' ? COLORS.ACCENT_GREEN : COLORS.ACCENT_CYAN;
        if (this.gameMode === 'waves') {
            this.renderStatLine(width / 2, currentY, 'gameOver.wavesSurvived', this.waveOrTime.toString(), progressColor);
        } else {
            this.renderStatLine(width / 2, currentY, 'gameOver.timeSurvived', this.formatTime(this.waveOrTime), progressColor);
        }
        currentY += statsSpacing + 10; // Extra spacing

        // Enemies killed
        this.renderStatLine(width / 2, currentY, 'gameOver.enemiesDefeated', this.enemiesKilled.toString(), COLORS.ACCENT_GREEN);
        currentY += statsSpacing;

        // Gold collected
        this.renderStatLine(width / 2, currentY, 'gameOver.goldCollected', this.goldCollected.toString(), COLORS.GOLD);
    }

    /**
     * Render single stat line
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key for label
     * @param {string} value - Stat value
     * @param {number} color - Text color
     * @private
     */
    renderStatLine(x, y, labelKey, value, color) {
        // Label
        this.addLocalizedText(x - 100, y, labelKey, {
            fontSize: '12px',
            fill: COLORS.TEXT_PRIMARY,
            align: 'left'
        }).setOrigin(0, 0.5);

        // Value
        this.add.text(x + 100, y, value, {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: color,
            align: 'right'
        }).setOrigin(1, 0.5);
    }

    /**
     * Render character information
     * @private
     */
    renderCharacterInfo() {
        const { width, height } = this.getScreenDimensions();
        const charData = CHARACTER_STATS[this.character];

        // Character label
        this.addLocalizedText(width / 2, height - 180, 'gameOver.character', {
            fontSize: '12px',
            fill: COLORS.TEXT_SECONDARY
        }, { name: charData.labelKey }).setOrigin(0.5);

        // Character icon box
        const boxSize = 60;
        this.add.rectangle(width / 2, height - 130, boxSize, boxSize, charData.color, 0.6)
            .setOrigin(0.5)
            .setLineStyle(2, charData.color);

        // Character emoji/icon
        this.add.text(width / 2, height - 130, '🧙', {
            fontSize: '32px'
        }).setOrigin(0.5);
    }

    /**
     * Render buttons
     * @private
     */
    renderButtons() {
        const { width, height } = this.getScreenDimensions();

        // New Game button
        this.createButton(
            width / 2 - 80,
            height - 40,
            'gameOver.newGame',
            COLORS.ACCENT_GREEN,
            120,
            40,
            () => this.startNewGame()
        );

        // Menu button
        this.createButton(
            width / 2 + 80,
            height - 40,
            'gameOver.backToMenu',
            COLORS.ACCENT_MAGENTA,
            120,
            40,
            () => this.backToMenu()
        );
    }

    /**
     * Start new game
     * @private
     */
    startNewGame() {
        this.log('Starting new game');
        this.scene.start('GameStart');
    }

    /**
     * Back to menu
     * @private
     */
    backToMenu() {
        this.log('Returning to menu');
        this.scene.start('Menu');
    }

    /**
     * Format time in MM:SS format
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time
     * @private
     */
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Shutdown scene
     */
    shutdown() {
        super.shutdown();
    }
}
