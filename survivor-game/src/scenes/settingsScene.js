// src/scenes/settingsScene.js
/**
 * Settings Scene
 * Game configuration and preferences
 */

class SettingsScene extends BaseScene {
    constructor() {
        super('Settings');
    }

    initialize() {
        this.renderSettings();
        this.setupNavigationButtons();
        this.log('Settings scene initialized');
    }

    /**
     * Render all settings categories
     * @private
     */
    renderSettings() {
        const { width, height } = this.getScreenDimensions();

        // Title
        this.addLocalizedText(width / 2, 20, 'settings.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        // Decorative line
        this.add.rectangle(width / 2, 40, 300, 2, COLORS.ACCENT_CYAN);

        // Render settings in order (comfort for player)
        let currentY = 65;

        // 1. Sound Toggle (Most important - First)
        currentY = this.renderSoundSetting(width / 2, currentY);

        // 2. Language Selection
        currentY = this.renderLanguageSetting(width / 2, currentY);

        // 3. Game Difficulty (Default)
        currentY = this.renderDifficultySetting(width / 2, currentY);

        // 4. Available Power-ups (Customize)
        currentY = this.renderPowerUpsSetting(width / 2, currentY);

        // 5. Available Enemies (Customize)
        currentY = this.renderEnemiesSetting(width / 2, currentY);

        // 6. Coin Drop Randomness (Customize)
        currentY = this.renderCoinRandomnessSetting(width / 2, currentY);

        // 7. Clear History (Destructive - Last)
        currentY = this.renderClearHistorySetting(width / 2, currentY);
    }

    /**
     * Render sound toggle setting
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderSoundSetting(x, y) {
        this.addSettingCategory(x, y, 'settings.soundToggle');

        const soundEnabled = storageManager.isSoundEnabled();
        const statusKey = soundEnabled ? 'common.on' : 'common.off';
        const statusColor = soundEnabled ? COLORS.ACCENT_GREEN : COLORS.RED;

        // Status display
        this.add.text(x + 100, y, '●', {
            fontSize: '14px',
            fill: statusColor
        }).setOrigin(0.5);

        this.addLocalizedText(x + 120, y, statusKey, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: statusColor
        }).setOrigin(0, 0.5);

        // Toggle button
        this.createToggleButton(x - 60, y, 'sound-toggle', soundEnabled, (value) => {
            storageManager.setSoundEnabled(value);
            eventBus.emit('sound-toggled', { enabled: value });
            this.scene.restart();
        });

        return y + 35;
    }

    /**
     * Render language selection setting
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderLanguageSetting(x, y) {
        this.addSettingCategory(x, y, 'settings.language');

        const languages = i18n.getSupportedLanguages();
        const currentLang = i18n.getLanguage();

        const languageNames = {
            'en': 'English',
            'pt-br': 'Português (BR)',
            'es': 'Español',
            'fr': 'Français'
        };

        let offsetX = x - 100;
        languages.forEach((lang) => {
            const isSelected = lang === currentLang;
            const color = isSelected ? COLORS.ACCENT_GREEN : COLORS.TEXT_PRIMARY;
            const alpha = isSelected ? 1 : 0.6;

            const btn = this.add.text(offsetX, y, languageNames[lang], {
                fontSize: '11px',
                fontFamily: 'Courier New',
                fontStyle: isSelected ? 'bold' : 'normal',
                fill: color
            }).setOrigin(0.5)
                .setAlpha(alpha)
                .setInteractive();

            btn.on('pointerdown', () => {
                i18n.setLanguage(lang);
                eventBus.emit('language-changed', { language: lang });
                this.scene.restart();
            });

            offsetX += 55;
        });

        return y + 35;
    }

    /**
     * Render default difficulty setting
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderDifficultySetting(x, y) {
        this.addSettingCategory(x, y, 'settings.difficulty');

        const difficulties = Object.values(DIFFICULTY_LEVELS);
        const currentDifficulty = storageManager.getPreferredDifficulty();

        let offsetX = x - 95;
        difficulties.forEach((difficulty) => {
            const isSelected = difficulty.key === currentDifficulty;
            const color = isSelected ? COLORS.ACCENT_GREEN : COLORS.TEXT_PRIMARY;
            const alpha = isSelected ? 1 : 0.6;

            const btn = this.addLocalizedText(offsetX, y, difficulty.label, {
                fontSize: '11px',
                fontFamily: 'Courier New',
                fontStyle: isSelected ? 'bold' : 'normal',
                fill: color
            }).setOrigin(0.5)
                .setAlpha(alpha)
                .setInteractive();

            btn.on('pointerdown', () => {
                storageManager.setPreferredDifficulty(difficulty.key);
                eventBus.emit('difficulty-changed', { difficulty: difficulty.key });
                this.scene.restart();
            });

            offsetX += 60;
        });

        return y + 35;
    }

    /**
     * Render available power-ups customization
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderPowerUpsSetting(x, y) {
        this.addSettingCategory(x, y, 'settings.customizePowerUps');

        this.addLocalizedText(x, y + 15, 'settings.customizePowerUpsDesc', {
            fontSize: '9px',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center',
            wordWrap: { width: 240 }
        }).setOrigin(0.5, 0);

        // Button to open power-ups editor
        const editBtn = this.add.rectangle(x, y + 35, 140, 30, COLORS.ACCENT_CYAN, 0.9);
        editBtn.setInteractive();
        editBtn.on('pointerdown', () => {
            this.scene.launch('PowerUpsEditor', { returnScene: 'Settings' });
            this.scene.pause();
        });

        this.addLocalizedText(x, y + 35, 'settings.editButton', {
            fontSize: '11px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        return y + 80;
    }

    /**
     * Render available enemies customization
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderEnemiesSetting(x, y) {
        this.addSettingCategory(x, y, 'settings.customizeEnemies');

        this.addLocalizedText(x, y + 15, 'settings.customizeEnemiesDesc', {
            fontSize: '9px',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center',
            wordWrap: { width: 240 }
        }).setOrigin(0.5, 0);

        // Button to open enemies editor
        const editBtn = this.add.rectangle(x, y + 35, 140, 30, COLORS.ACCENT_CYAN, 0.9);
        editBtn.setInteractive();
        editBtn.on('pointerdown', () => {
            this.scene.launch('EnemiesEditor', { returnScene: 'Settings' });
            this.scene.pause();
        });

        this.addLocalizedText(x, y + 35, 'settings.editButton', {
            fontSize: '11px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        return y + 80;
    }

    /**
     * Render coin drop randomness slider
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderCoinRandomnessSetting(x, y) {
        this.addSettingCategory(x, y, 'settings.coinRandomness');

        // Get current randomness value
        const randomness = gameConfig.getCoinDropRandomness();

        // Slider
        this.renderSlider(x - 80, y, 160, 5, 100, randomness, (value) => {
            gameConfig.setCoinDropRandomness(value);
            percentageText.setText(`${value}%`);
        });

        // Percentage display
        const percentageText = this.add.text(x + 90, y, `${randomness}%`, {
            fontSize: '11px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.GOLD
        }).setOrigin(0.5);

        return y + 35;
    }

    /**
     * Render clear history destructive action
     * @param {number} x - X position
     * @param {number} y - Y position
     * @returns {number} Next Y position
     * @private
     */
    renderClearHistorySetting(x, y) {
        this.addSettingCategory(x, y, 'settings.clearHistory');

        this.addLocalizedText(x, y + 15, 'settings.clearHistoryWarning', {
            fontSize: '9px',
            fill: COLORS.RED,
            align: 'center',
            wordWrap: { width: 240 }
        }).setOrigin(0.5, 0);

        // Clear button (destructive - red color)
        const clearBtn = this.add.rectangle(x, y + 35, 140, 30, COLORS.RED, 0.9);
        clearBtn.setInteractive();
        clearBtn.on('pointerdown', () => {
            this.showClearHistoryConfirmation();
        });

        this.addLocalizedText(x, y + 35, 'settings.clearHistoryButton', {
            fontSize: '11px',
            fontStyle: 'bold',
            fill: COLORS.TEXT_PRIMARY
        }).setOrigin(0.5);

        return y + 80;
    }

    /**
     * Add setting category header
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @private
     */
    addSettingCategory(x, y, labelKey) {
        this.addLocalizedText(x - 100, y, labelKey, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0, 0.5);

        this.add.rectangle(x + 40, y, 100, 1, COLORS.ACCENT_MAGENTA);
    }

    /**
     * Create toggle button
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} key - Toggle key
     * @param {boolean} initialValue - Initial state
     * @param {Function} callback - On change callback
     * @private
     */
    createToggleButton(x, y, key, initialValue, callback) {
        const toggleWidth = 50;
        const toggleHeight = 20;

        // Background
        const bg = this.add.rectangle(x, y, toggleWidth, toggleHeight, COLORS.TEXT_SECONDARY, 0.3);
        bg.setInteractive();

        // Knob
        const knobX = initialValue ? x + 15 : x - 15;
        const knob = this.add.rectangle(knobX, y, 16, 16, COLORS.ACCENT_GREEN);

        // Toggle on click
        bg.on('pointerdown', () => {
            const newValue = !initialValue;
            initialValue = newValue;

            this.tweens.add({
                targets: knob,
                x: newValue ? x + 15 : x - 15,
                duration: 200,
                ease: 'Power2'
            });

            callback(newValue);
        });
    }

    /**
     * Render slider control
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {number} width - Slider width
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @param {number} initialValue - Initial value
     * @param {Function} callback - On change callback
     * @private
     */
    renderSlider(x, y, width, min, max, initialValue, callback) {
        // Background track
        const track = this.add.rectangle(x + width / 2, y, width, 4, COLORS.TEXT_SECONDARY, 0.3);

        // Calculate initial knob position
        const percentage = (initialValue - min) / (max - min);
        const knobX = x + (percentage * width);

        // Knob
        const knob = this.add.rectangle(knobX, y, 12, 20, COLORS.ACCENT_CYAN);
        knob.setInteractive();

        // Make draggable
        this.input.setDraggable(knob);
        knob.on('drag', (pointer) => {
            const newX = Phaser.Math.Clamp(pointer.x, x, x + width);
            knob.x = newX;

            // Calculate value
            const newPercentage = (newX - x) / width;
            const newValue = Math.round(min + (newPercentage * (max - min)));

            callback(newValue);
        });

        // Click on track to move slider
        track.setInteractive();
        track.on('pointerdown', (pointer) => {
            const newX = Phaser.Math.Clamp(pointer.x, x, x + width);
            knob.x = newX;

            const newPercentage = (newX - x) / width;
            const newValue = Math.round(min + (newPercentage * (max - min)));

            callback(newValue);
        });
    }

    /**
     * Show clear history confirmation dialog
     * @private
     */
    showClearHistoryConfirmation() {
        this.showConfirmation(
            'settings.clearHistoryConfirm',
            () => {
                storageManager.clearAllData(true);
                achievementManager.clearAll();
                this.log('History cleared successfully');
                this.scene.restart();
            },
            () => {
                this.log('Clear history cancelled');
            }
        );
    }

    /**
     * Setup navigation buttons
     * @private
     */
    setupNavigationButtons() {
        const { width, height } = this.getScreenDimensions();

        // Back button
        this.createButton(
            width / 2,
            height - 40,
            'common.back',
            COLORS.ACCENT_MAGENTA,
            100,
            40,
            () => this.goToScene('Menu')
        );
    }
}
