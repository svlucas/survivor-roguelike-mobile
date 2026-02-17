// src/scenes/baseScene.js
/**
 * Base Scene
 * Abstract base class for all game scenes
 * Implements Template Method Pattern
 */

class BaseScene extends Phaser.Scene {
    /**
     * Constructor
     * @param {string} sceneName - Name of the scene
     */
    constructor(sceneName) {
        super(sceneName);
        this.sceneName = sceneName;
    }

    /**
     * Create lifecycle - Template Method Pattern
     * Order is fixed, subclasses override specific methods
     */
    create() {
        // 1. Setup background
        this.setupBackground();

        // 2. Setup UI elements
        this.setupUI();

        // 3. Setup input handlers
        this.setupInput();

        // 4. Setup event listeners
        this.setupEventListeners();

        // 5. Initialize scene-specific logic
        this.initialize();

        logger.info(`Scene created: ${this.sceneName}`);
    }

    /**
     * Setup background - Override in subclasses if needed
     * @protected
     */
    setupBackground() {
        const { width, height } = this.cameras.main;
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK)
            .setOrigin(0.5);
    }

    /**
     * Setup UI elements - Override in subclasses if needed
     * @protected
     */
    setupUI() {
        // Implemented by subclasses
    }

    /**
     * Setup input handlers - Override in subclasses if needed
     * @protected
     */
    setupInput() {
        // Implemented by subclasses
    }

    /**
     * Setup event listeners - Override in subclasses if needed
     * @protected
     */
    setupEventListeners() {
        // Implemented by subclasses
    }

    /**
     * Initialize scene - MUST be implemented by subclass
     * @abstract
     */
    initialize() {
        throw new Error(`${this.sceneName}.initialize() must be implemented`);
    }

    // ========== I18n Helper Methods ==========

    /**
     * Translate text
     * @param {string} key - i18n key
     * @param {Object} params - Interpolation parameters
     * @returns {string} Translated text
     */
    t(key, params = {}) {
        return i18n.t(key, params);
    }

    /**
     * Add localized text to scene
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} translationKey - i18n key
     * @param {Object} options - Phaser text options
     * @param {Object} params - i18n parameters for interpolation
     * @returns {Phaser.GameObjects.Text} Text object
     */
    addLocalizedText(x, y, translationKey, options = {}, params = {}) {
        const defaultOptions = {
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_PRIMARY,
            fontSize: '14px'
        };

        const text = this.add.text(x, y, this.t(translationKey, params), {
            ...defaultOptions,
            ...options
        });

        // Store translation key for language change updates
        text.translationKey = translationKey;
        text.translationParams = params;

        return text;
    }

    /**
     * Update all localized texts in scene
     * Call this when language changes
     * @protected
     */
    updateLocalizedTexts() {
        this.children.list.forEach(child => {
            if (child instanceof Phaser.GameObjects.Text && child.translationKey) {
                child.setText(this.t(child.translationKey, child.translationParams || {}));
            }
        });
    }

    // ========== Button Helper Methods ==========

    /**
     * Create styled button
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key for label
     * @param {number} color - Button color
     * @param {number} width - Button width
     * @param {number} height - Button height
     * @param {Function} callback - Click handler
     * @param {Object} options - Additional options
     * @returns {Phaser.GameObjects.Rectangle} Button object
     */
    createButton(x, y, labelKey, color, width = 180, height = 50, callback = () => {}, options = {}) {
        const button = this.add.rectangle(x, y, width, height, color, 0.9);
        button.setInteractive();
        button.setData('callback', callback);

        // Add text
        const text = this.addLocalizedText(x, y, labelKey, {
            fontSize: options.fontSize || '16px',
            fontStyle: 'bold',
            fill: options.textColor || COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Setup interactions
        this.setupButtonInteraction(button, text, options);

        return button;
    }

    /**
     * Setup button hover and click interactions
     * @param {Phaser.GameObjects.Rectangle} button - Button object
     * @param {Phaser.GameObjects.Text} text - Button text
     * @param {Object} options - Configuration options
     * @private
     */
    setupButtonInteraction(button, text, options = {}) {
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
                    if (callback && typeof callback === 'function') {
                        callback();
                    }
                }
            });
        });
    }

    // ========== Navigation Methods ==========

    /**
     * Start scene with data
     * @param {string} sceneName - Target scene name
     * @param {Object} data - Data to pass to scene
     */
    goToScene(sceneName, data = {}) {
        this.scene.start(sceneName, data);
    }

    /**
     * Launch scene on top of current
     * @param {string} sceneName - Target scene name
     * @param {Object} data - Data to pass to scene
     */
    launchScene(sceneName, data = {}) {
        this.scene.launch(sceneName, data);
    }

    /**
     * Pause current scene
     */
    pauseScene() {
        this.scene.pause();
    }

    /**
     * Resume paused scene
     */
    resumeScene() {
        this.scene.resume();
    }

    // ========== Logging & Debug ==========

    /**
     * Log message with scene context
     * @param {string} message - Message to log
     * @param {*} data - Additional data
     */
    log(message, data = null) {
        logger.info(`[${this.sceneName}] ${message}`, data);
    }

    /**
     * Log warning with scene context
     * @param {string} message - Warning message
     * @param {*} data - Additional data
     */
    warn(message, data = null) {
        logger.warn(`[${this.sceneName}] ${message}`, data);
    }

    /**
     * Log error with scene context
     * @param {string} message - Error message
     * @param {*} data - Additional data
     */
    error(message, data = null) {
        logger.error(`[${this.sceneName}] ${message}`, data);
    }

    // ========== Utility Methods ==========

    /**
     * Create tween animation
     * @param {Object} config - Tween configuration
     */
    tween(config) {
        return this.tweens.add(config);
    }

    /**
     * Schedule delayed action
     * @param {number} delay - Delay in milliseconds
     * @param {Function} callback - Callback function
     */
    delay(delay, callback) {
        return this.time.delayedCall(delay, callback);
    }

    /**
     * Get screen center coordinates
     * @returns {Object} { x, y } center coordinates
     */
    getScreenCenter() {
        const { width, height } = this.cameras.main;
        return { x: width / 2, y: height / 2 };
    }

    /**
     * Get screen dimensions
     * @returns {Object} { width, height } screen dimensions
     */
    getScreenDimensions() {
        const { width, height } = this.cameras.main;
        return { width, height };
    }

    /**
     * Show confirmation dialog
     * @param {string} messageKey - i18n key for message
     * @param {Function} onConfirm - Callback on confirm
     * @param {Function} onCancel - Callback on cancel
     */
    showConfirmation(messageKey, onConfirm, onCancel) {
        const { width, height } = this.getScreenDimensions();
        const centerX = width / 2;
        const centerY = height / 2;

        // Overlay
        const overlay = this.add.rectangle(centerX, centerY, width, height, 0x000000, 0.7)
            .setOrigin(0.5);

        // Dialog box
        const dialogWidth = 280;
        const dialogHeight = 140;
        const dialog = this.add.rectangle(centerX, centerY, dialogWidth, dialogHeight, COLORS.BACKGROUND)
            .setOrigin(0.5);

        // Message
        this.addLocalizedText(centerX, centerY - 35, messageKey, {
            fontSize: '14px',
            align: 'center',
            wordWrap: { width: dialogWidth - 20 }
        }).setOrigin(0.5);

        // Confirm button
        const confirmBtn = this.add.rectangle(centerX - 70, centerY + 30, 60, 40, COLORS.ACCENT_CYAN, 0.9);
        confirmBtn.setInteractive();
        confirmBtn.on('pointerdown', () => {
            overlay.destroy();
            dialog.destroy();
            confirmBtn.destroy();
            cancelBtn.destroy();
            confirmText.destroy();
            cancelText.destroy();
            if (onConfirm) onConfirm();
        });
        const confirmText = this.addLocalizedText(centerX - 70, centerY + 30, 'common.ok', {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);

        // Cancel button
        const cancelBtn = this.add.rectangle(centerX + 70, centerY + 30, 60, 40, COLORS.RED, 0.9);
        cancelBtn.setInteractive();
        cancelBtn.on('pointerdown', () => {
            overlay.destroy();
            dialog.destroy();
            confirmBtn.destroy();
            cancelBtn.destroy();
            confirmText.destroy();
            cancelText.destroy();
            if (onCancel) onCancel();
        });
        const cancelText = this.addLocalizedText(centerX + 70, centerY + 30, 'common.cancel', {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);
    }

    /**
     * Clean up scene resources
     */
    shutdown() {
        this.events.emit('shutdown');
        logger.info(`Scene shutdown: ${this.sceneName}`);
    }
}
