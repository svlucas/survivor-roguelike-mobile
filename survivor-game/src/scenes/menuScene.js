// src/scenes/menuScene.js
/**
 * Menu Scene
 * Main menu of SURVIVOR with navigation options
 */

class MenuScene extends BaseScene {
    constructor() {
        super('Menu');
    }

    initialize() {
        this.setupAnimations();
        this.renderMenuContent();
        this.setupButtons();
        this.setupEventListeners();
        
        logger.info('Menu scene initialized');
    }

    /**
     * Setup scene animations
     * @private
     */
    setupAnimations() {
        // Title breathing animation
        this.tweens.add({
            targets: [],
            alpha: { from: 1, to: 0.7 },
            duration: 1200,
            yoyo: true,
            repeat: -1
        });
    }

    /**
     * Render menu visual content
     * @private
     */
    renderMenuContent() {
        const { width, height } = this.cameras.main;

        // Background grid pattern
        this.createGridBackground();

        // Main title with pulsing animation
        const title = this.createTitle(width, height);
        this.animateTitle(title);

        // Subtitle
        this.addLocalizedText(width / 2, 145, 'menu.subtitle', {
            fontSize: '14px',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center'
        }).setOrigin(0.5);

        // Decorative line
        this.add.rectangle(width / 2, 165, 300, 2, COLORS.ACCENT_CYAN);

        // Player statistics (optional, can be toggled)
        if (this.shouldShowStats()) {
            this.renderPlayerStats(width, height);
        }

        // Decorative line
        this.add.rectangle(width / 2, 215, 300, 2, COLORS.ACCENT_MAGENTA);
    }

    /**
     * Create background grid pattern
     * @private
     */
    createGridBackground() {
        const { width, height } = this.cameras.main;
        const gridSize = 32;
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        graphics.lineStyle(1, COLORS.ACCENT_GREEN, 0.08);
        for (let x = 0; x < width; x += gridSize) {
            graphics.lineBetween(x, 0, x, height);
        }
        for (let y = 0; y < height; y += gridSize) {
            graphics.lineBetween(0, y, width, y);
        }

        graphics.generateTexture('menu_grid', width, height);
        graphics.destroy();

        this.add.image(width / 2, height / 2, 'menu_grid').setOrigin(0.5);
    }

    /**
     * Create animated title
     * @param {number} width - Scene width
     * @param {number} height - Scene height
     * @returns {Phaser.GameObjects.Text}
     * @private
     */
    createTitle(width, height) {
        const title = this.add.text(width / 2, 80, i18n.t('menu.title'), {
            fontSize: '72px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN,
            stroke: COLORS.BACKGROUND_DARK,
            strokeThickness: 4
        }).setOrigin(0.5);

        title.setDepth(10);
        return title;
    }

    /**
     * Animate title with pulsing effect
     * @param {Phaser.GameObjects.Text} title - Title text object
     * @private
     */
    animateTitle(title) {
        this.tweens.add({
            targets: title,
            scale: { from: 1, to: 1.02 },
            duration: 1000,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.inOut'
        });
    }

    /**
     * Check if stats should be displayed
     * @returns {boolean}
     * @private
     */
    shouldShowStats() {
        return storageManager.getGamesPlayed() > 0;
    }

    /**
     * Render player statistics on menu
     * @param {number} width - Scene width
     * @param {number} height - Scene height
     * @private
     */
    renderPlayerStats(width, height) {
        const stats = storageManager.getGameStats();

        const statsY = 185;
        const statsXOffset = 90;

        // Gold stat
        this.addLocalizedText(width / 2 - statsXOffset, statsY, 'menu.totalGold', {
            fontSize: '11px',
            fill: COLORS.GOLD
        }, { value: stats.totalGold }).setOrigin(0.5);

        // Best wave stat
        this.addLocalizedText(width / 2, statsY, 'menu.bestWave', {
            fontSize: '11px',
            fill: COLORS.ACCENT_GREEN
        }, { value: stats.bestWave }).setOrigin(0.5);

        // Total kills stat
        this.addLocalizedText(width / 2 + statsXOffset, statsY, 'menu.totalKills', {
            fontSize: '11px',
            fill: COLORS.ACCENT_CYAN
        }, { value: stats.totalKills }).setOrigin(0.5);
    }

    /**
     * Setup button layout
     * @private
     */
    setupButtons() {
        const { width, height } = this.cameras.main;
        const buttonStartY = 260;
        const buttonSpacing = 80;

        // PLAY BUTTON (Primary action)
        this.createPrimaryButton(
            width / 2,
            buttonStartY,
            'menu.playButton',
            COLORS.ACCENT_GREEN,
            () => this.onPlayButtonPressed()
        );

        // SETTINGS BUTTON
        this.createSecondaryButton(
            width / 2,
            buttonStartY + buttonSpacing,
            'menu.settingsButton',
            COLORS.ACCENT_CYAN,
            () => this.onSettingsButtonPressed()
        );

        // EXIT BUTTON
        this.createSecondaryButton(
            width / 2,
            buttonStartY + (buttonSpacing * 2),
            'common.exit',
            COLORS.ACCENT_MAGENTA,
            () => this.onExitButtonPressed()
        );

        // Optional: Add secondary menu buttons in a smaller format at the bottom
        this.createSecondaryMenuButtons();
    }

    /**
     * Create primary button (larger, more prominent)
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @param {number} color - Button color
     * @param {Function} callback - Click handler
     * @private
     */
    createPrimaryButton(x, y, labelKey, color, callback) {
        const buttonWidth = 240;
        const buttonHeight = 70;

        const button = this.add.rectangle(x, y, buttonWidth, buttonHeight, color, 0.9);
        button.setInteractive();
        button.setData('callback', callback);

        // Border
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(3, COLORS.WHITE, 1);
        graphics.strokeRect(x - buttonWidth / 2, y - buttonHeight / 2, buttonWidth, buttonHeight);
        graphics.destroy();

        // Text
        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: '24px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Interactions
        this.setupButtonInteraction(button, text);
    }

    /**
     * Create secondary button (smaller)
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @param {number} color - Button color
     * @param {Function} callback - Click handler
     * @private
     */
    createSecondaryButton(x, y, labelKey, color, callback) {
        const buttonWidth = 180;
        const buttonHeight = 50;

        const button = this.add.rectangle(x, y, buttonWidth, buttonHeight, color, 0.85);
        button.setInteractive();
        button.setData('callback', callback);

        // Border
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(2, COLORS.WHITE, 0.8);
        graphics.strokeRect(x - buttonWidth / 2, y - buttonHeight / 2, buttonWidth, buttonHeight);
        graphics.destroy();

        // Text
        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Interactions
        this.setupButtonInteraction(button, text);
    }

    /**
     * Setup button interaction (hover, click)
     * @param {Phaser.GameObjects.Rectangle} button - Button object
     * @param {Phaser.GameObjects.Text} text - Button text
     * @private
     */
    setupButtonInteraction(button, text) {
        const originalColor = button.fillColor;
        const originalAlpha = button.alpha;

        button.on('pointerover', () => {
            button.setAlpha(1);
            this.tweens.add({
                targets: [button, text],
                scaleX: 1.08,
                scaleY: 1.08,
                duration: 150,
                ease: 'Power2'
            });
        });

        button.on('pointerout', () => {
            button.setAlpha(originalAlpha);
            this.tweens.add({
                targets: [button, text],
                scaleX: 1,
                scaleY: 1,
                duration: 150,
                ease: 'Power2'
            });
        });

        button.on('pointerdown', () => {
            this.tweens.add({
                targets: button,
                scaleX: 0.95,
                scaleY: 0.95,
                duration: 100,
                onComplete: () => {
                    const callback = button.getData('callback');
                    if (callback) {
                        callback();
                    }
                }
            });
        });
    }

    /**
     * Create secondary menu buttons at the bottom
     * SUGGESTIONS: Stats, How to Play, Credits, etc.
     * @private
     */
    createSecondaryMenuButtons() {
        const { width, height } = this.cameras.main;
        const buttonY = height - 40;
        const buttonSpacing = 95;
        const startX = width / 2 - buttonSpacing;

        // STATS button (optional)
        this.createSmallButton(
            startX,
            buttonY,
            'menu.statsButton',
            COLORS.ACCENT_GREEN,
            () => this.onStatsButtonPressed()
        );

        // HOW TO PLAY button (optional)
        this.createSmallButton(
            startX + buttonSpacing,
            buttonY,
            'menu.howToPlayButton',
            COLORS.ACCENT_CYAN,
            () => this.onHowToPlayButtonPressed()
        );

        // CREDITS button (suggestion)
        this.createSmallButton(
            startX + (buttonSpacing * 2),
            buttonY,
            'menu.creditsButton',
            COLORS.ACCENT_MAGENTA,
            () => this.onCreditsButtonPressed()
        );
    }

    /**
     * Create small button for secondary actions
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @param {number} color - Button color
     * @param {Function} callback - Click handler
     * @private
     */
    createSmallButton(x, y, labelKey, color, callback) {
        const button = this.add.rectangle(x, y, 75, 30, color, 0.7);
        button.setInteractive();

        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: '10px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        button.on('pointerover', () => {
            button.setAlpha(1);
            this.tweens.add({
                targets: [button, text],
                scaleX: 1.05,
                scaleY: 1.05,
                duration: 100
            });
        });

        button.on('pointerout', () => {
            button.setAlpha(0.7);
            this.tweens.add({
                targets: [button, text],
                scaleX: 1,
                scaleY: 1,
                duration: 100
            });
        });

        button.on('pointerdown', callback);
    }

    /**
     * Setup event listeners
     * @private
     */
    setupEventListeners() {
        // Listen for language changes
        eventBus.on('language-changed', () => {
            this.scene.restart();
        });

        // Listen for difficulty changes
        eventBus.on('difficulty-changed', () => {
            logger.info('Difficulty changed, updating menu');
        });
    }

    // ========== Button Handlers ==========

    /**
     * Handle play button press
     * @private
     */
    onPlayButtonPressed() {
        logger.info('Play button pressed');
        storageManager.addGame();
        this.scene.start('CharacterSelect');
    }

    /**
     * Handle settings button press
     * @private
     */
    onSettingsButtonPressed() {
        logger.info('Settings button pressed');
        this.scene.start('Settings');
    }

    /**
     * Handle exit button press
     * @private
     */
    onExitButtonPressed() {
        logger.info('Exit button pressed');
        this.showExitConfirmation();
    }

    /**
     * Handle stats button press (optional)
     * @private
     */
    onStatsButtonPressed() {
        logger.info('Stats button pressed');
        this.scene.start('Stats');
    }

    /**
     * Handle how to play button press (optional)
     * @private
     */
    onHowToPlayButtonPressed() {
        logger.info('How to play button pressed');
        this.scene.start('HowToPlay');
    }

    /**
     * Handle credits button press (optional)
     * @private
     */
    onCreditsButtonPressed() {
        logger.info('Credits button pressed');
        this.scene.start('Credits');
    }

    // ========== Dialogs ==========

    /**
     * Show exit confirmation dialog
     * @private
     */
    showExitConfirmation() {
        const { width, height } = this.cameras.main;

        // Create modal overlay
        const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7)
            .setOrigin(0.5);

        // Dialog box
        const dialogWidth = 280;
        const dialogHeight = 140;
        const dialogX = width / 2;
        const dialogY = height / 2;

        const dialog = this.add.rectangle(dialogX, dialogY, dialogWidth, dialogHeight, COLORS.BACKGROUND)
            .setOrigin(0.5);

        // Title
        this.add.text(dialogX, dialogY - 40, i18n.t('menu.exitConfirmation'), {
            fontSize: '16px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.TEXT_PRIMARY,
            align: 'center',
            wordWrap: { width: dialogWidth - 20 }
        }).setOrigin(0.5);

        // Confirm button
        const confirmBtn = this.add.rectangle(dialogX - 70, dialogY + 30, 60, 40, COLORS.RED, 0.9);
        confirmBtn.setInteractive();
        confirmBtn.on('pointerdown', () => {
            window.close();
        });
        this.add.text(dialogX - 70, dialogY + 30, i18n.t('common.yes'), {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Cancel button
        const cancelBtn = this.add.rectangle(dialogX + 70, dialogY + 30, 60, 40, COLORS.ACCENT_CYAN, 0.9);
        cancelBtn.setInteractive();
        cancelBtn.on('pointerdown', () => {
            overlay.destroy();
            dialog.destroy();
            confirmBtn.destroy();
            cancelBtn.destroy();
        });
        this.add.text(dialogX + 70, dialogY + 30, i18n.t('common.no'), {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);
    }
}
