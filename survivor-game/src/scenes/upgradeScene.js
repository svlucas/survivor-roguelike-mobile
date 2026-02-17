// src/scenes/upgradeScene.js
/**
 * Upgrade Scene
 * Triggered when player collects enough coins to afford an upgrade
 * Cost progression: 4, 8, 16, 32, 64, 128...
 * Formula: 4 * 2^(upgrades_selected)
 */

class UpgradeScene extends BaseScene {
    constructor() {
        super('Upgrade');
    }

    /**
     * Initialize scene with game data
     * @param {Object} data - Data from GameScene
     */
    init(data) {
        this.gameScene = data.gameScene;
        this.currentGold = data.currentGold || 0;
        this.upgradesSelected = data.upgradesSelected || 0;

        // Calculate current upgrade cost
        this.upgradeCost = this.calculateUpgradeCost();

        this.log(`UpgradeScene initialized - Gold: ${this.currentGold}, Cost: ${this.upgradeCost}, Upgrades: ${this.upgradesSelected}`);
    }

    /**
     * Initialize scene
     */
    initialize() {
        this.renderBackground();
        this.renderTitle();
        this.renderCostInfo();
        this.renderAvailablePowerUps();
        this.setupKeyboardShortcuts();

        this.log('Upgrade scene ready');
    }

    /**
     * Calculate upgrade cost based on upgrades selected
     * Formula: 4 * 2^(upgrades_selected)
     * 0 upgrades: 4 coins
     * 1 upgrade: 8 coins
     * 2 upgrades: 16 coins
     * 3 upgrades: 32 coins
     * etc
     * @returns {number} Cost in gold
     * @private
     */
    calculateUpgradeCost() {
        return 4 * Math.pow(2, this.upgradesSelected);
    }

    /**
     * Render semi-transparent background
     * @private
     */
    renderBackground() {
        const { width, height } = this.getScreenDimensions();

        // Semi-transparent overlay
        this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.85)
            .setOrigin(0.5);

        // Decoration border
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(3, COLORS.ACCENT_CYAN, 1);
        graphics.strokeRect(40, 40, width - 80, height - 80);
        graphics.destroy();

        this.add.rectangle(width / 2, height / 2, width - 80, height - 80, COLORS.BACKGROUND, 0)
            .setOrigin(0.5)
            .setLineStyle(3, COLORS.ACCENT_CYAN);
    }

    /**
     * Render title
     * @private
     */
    renderTitle() {
        const { width } = this.getScreenDimensions();

        this.addLocalizedText(width / 2, 60, 'upgrade.title', {
            fontSize: '28px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        this.addLocalizedText(width / 2, 95, 'upgrade.subtitle', {
            fontSize: '12px',
            fill: COLORS.TEXT_SECONDARY
        }).setOrigin(0.5);

        this.add.rectangle(width / 2, 115, 300, 2, COLORS.ACCENT_CYAN);
    }

    /**
     * Render cost and gold display
     * @private
     */
    renderCostInfo() {
        const { width } = this.getScreenDimensions();
        const canAfford = this.currentGold >= this.upgradeCost;
        const costColor = canAfford ? COLORS.ACCENT_GREEN : COLORS.RED;
        const goldColor = canAfford ? COLORS.GOLD : COLORS.RED;

        // Cost display
        this.add.text(width / 2, 140, `💰 ${this.upgradeCost}`, {
            fontSize: '20px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: costColor,
            align: 'center'
        }).setOrigin(0.5);

        // Current gold display
        this.add.text(width / 2, 170, `You have: ${this.currentGold}`, {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fill: goldColor,
            align: 'center'
        }).setOrigin(0.5);

        // Status message
        if (!canAfford) {
            this.addLocalizedText(width / 2, 190, 'upgrade.collectMoreGold', {
                fontSize: '11px',
                fill: COLORS.RED,
                fontStyle: 'bold'
            }).setOrigin(0.5);
        }
    }

    /**
     * Render available power-ups for selection
     * @private
     */
    renderAvailablePowerUps() {
        const { width, height } = this.getScreenDimensions();

        // Get 3 random power-ups based on available config
        this.selectedPowerUps = getRandomPowerUps(3);

        if (this.selectedPowerUps.length === 0) {
            logger.warn('No power-ups available');
            this.addLocalizedText(width / 2, height / 2, 'upgrade.noPowerUpsAvailable', {
                fontSize: '14px',
                fill: COLORS.RED
            }).setOrigin(0.5);
            return;
        }

        const canAfford = this.currentGold >= this.upgradeCost;
        const cardStartY = 230;
        const availableHeight = height - cardStartY - 80;
        const cardHeight = 75;
        const spacing = (availableHeight - (cardHeight * 3)) / 2;

        this.selectedPowerUps.forEach((powerUp, index) => {
            const cardY = cardStartY + (index * (cardHeight + spacing));
            this.renderPowerUpCard(width / 2, cardY, powerUp, index, canAfford);
        });

        // Instructions
        this.add.text(width / 2, height - 30, 'Press 1, 2, or 3 to select | Click card to confirm', {
            fontSize: '9px',
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center'
        }).setOrigin(0.5);
    }

    /**
     * Render single power-up card
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {Object} powerUp - Power-up definition
     * @param {number} index - Index for keyboard shortcut
     * @param {boolean} canAfford - Whether player can afford upgrade
     * @private
     */
    renderPowerUpCard(x, y, powerUp, index, canAfford) {
        const cardWidth = 300;
        const cardHeight = 70;

        // Card background
        const bgColor = canAfford ? COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;
        const bgAlpha = canAfford ? 0.2 : 0.1;

        const card = this.add.rectangle(x, y, cardWidth, cardHeight, bgColor, bgAlpha);
        card.setInteractive({ useHandCursor: canAfford });
        card.setData('powerUp', powerUp);
        card.setData('affordable', canAfford);
        card.setData('index', index);

        // Card border
        const borderColor = canAfford ? COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(2, borderColor, canAfford ? 1 : 0.5);
        graphics.strokeRect(x - cardWidth / 2, y - cardHeight / 2, cardWidth, cardHeight);
        graphics.destroy();

        // Icon (large)
        this.add.text(x - 130, y, powerUp.icon, {
            fontSize: '40px'
        }).setOrigin(0.5);

        // Name
        this.addLocalizedText(x - 30, y - 15, powerUp.labelKey, {
            fontSize: '14px',
            fontStyle: 'bold',
            fill: COLORS.TEXT_PRIMARY
        }).setOrigin(0, 0.5);

        // Description
        this.addLocalizedText(x - 30, y + 10, powerUp.descriptionKey, {
            fontSize: '10px',
            fill: COLORS.TEXT_SECONDARY,
            wordWrap: { width: 200 }
        }).setOrigin(0, 0.5);

        // Keyboard shortcut hint
        const shortcutKey = String.fromCharCode(49 + index); // 1, 2, 3
        const hintColor = canAfford ? COLORS.ACCENT_CYAN : COLORS.TEXT_SECONDARY;
        this.add.text(x + 130, y, `[${shortcutKey}]`, {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: hintColor
        }).setOrigin(0.5);

        // Setup interactions
        this.setupCardInteraction(card, powerUp, canAfford);
    }

    /**
     * Setup card hover and click interactions
     * @param {Phaser.GameObjects.Rectangle} card - Card object
     * @param {Object} powerUp - Power-up definition
     * @param {boolean} canAfford - Whether player can afford
     * @private
     */
    setupCardInteraction(card, powerUp, canAfford) {
        if (!canAfford) {
            return;
        }

        card.on('pointerover', () => {
            this.tweens.add({
                targets: card,
                scaleX: 1.08,
                scaleY: 1.08,
                duration: 100,
                ease: 'Power2'
            });
            card.setAlpha(0.3);
        });

        card.on('pointerout', () => {
            this.tweens.add({
                targets: card,
                scaleX: 1,
                scaleY: 1,
                duration: 100,
                ease: 'Power2'
            });
            card.setAlpha(0.2);
        });

        card.on('pointerdown', () => {
            this.selectUpgrade(powerUp);
        });
    }

    /**
     * Setup keyboard shortcuts for power-up selection
     * @private
     */
    setupKeyboardShortcuts() {
        if (!this.selectedPowerUps) {
            return;
        }

        for (let i = 0; i < 3; i++) {
            const key = String.fromCharCode(49 + i); // '1', '2', '3'
            const powerUp = this.selectedPowerUps[i];

            if (powerUp) {
                this.scene.input.keyboard.on(`keydown-${key}`, () => {
                    if (this.currentGold >= this.upgradeCost) {
                        this.selectUpgrade(powerUp);
                    }
                });
            }
        }
    }

    /**
     * Select upgrade and apply effect immediately
     * @param {Object} powerUp - Power-up to select
     * @private
     */
    selectUpgrade(powerUp) {
        // Check gold
        if (this.currentGold < this.upgradeCost) {
            this.log('Not enough gold for upgrade');
            this.showErrorFeedback();
            return;
        }

        this.log(`Selected power-up: ${powerUp.id} - Cost: ${this.upgradeCost}`);

        // Deduct gold from game scene
        const newGold = this.currentGold - this.upgradeCost;

        if (this.gameScene && this.gameScene.gameState.player) {
            // Apply power-up to player immediately
            this.gameScene.gameState.player.applyPowerUp(powerUp);
            
            // Update game gold
            this.gameScene.gameState.currentGold = newGold;
            this.currentGold = newGold;

            // Emit event
            eventBus.emit(GAME_EVENTS.UPGRADE_SELECTED, {
                powerUp: powerUp,
                cost: this.upgradeCost,
                remainingGold: newGold
            });

            // Create success feedback
            this.createSuccessFeedback(powerUp);

            // Resume game after delay
            this.time.delayedCall(600, () => {
                this.resumeGame();
            });
        } else {
            logger.error('Cannot apply upgrade - GameScene or Player not found');
        }
    }

    /**
     * Create visual feedback on upgrade selection
     * @param {Object} powerUp - Selected power-up
     * @private
     */
    createSuccessFeedback(powerUp) {
        const { width, height } = this.getScreenDimensions();

        // Large animated icon
        const feedbackIcon = this.add.text(width / 2, height / 2, powerUp.icon, {
            fontSize: '80px'
        }).setOrigin(0.5);

        this.tweens.add({
            targets: feedbackIcon,
            scale: 1.2,
            y: height / 2 - 80,
            alpha: 0,
            duration: 600,
            ease: 'Back.easeOut',
            onComplete: () => feedbackIcon.destroy()
        });

        // Text confirmation
        const confirmText = this.addLocalizedText(width / 2, height / 2 + 60, 'upgrade.applied', {
            fontSize: '18px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        this.tweens.add({
            targets: confirmText,
            alpha: 0,
            duration: 600,
            delay: 300,
            onComplete: () => confirmText.destroy()
        });

        // Flash effect
        const flash = this.add.rectangle(width / 2, height / 2, width, height, COLORS.ACCENT_GREEN, 0.2);
        this.tweens.add({
            targets: flash,
            alpha: 0,
            duration: 400,
            onComplete: () => flash.destroy()
        });
    }

    /**
     * Create error feedback for not enough gold
     * @private
     */
    showErrorFeedback() {
        const { width, height } = this.getScreenDimensions();

        // Error text
        const errorText = this.add.text(width / 2, height - 100, '❌ Not enough gold!', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.RED
        }).setOrigin(0.5);

        this.tweens.add({
            targets: errorText,
            alpha: 0,
            duration: 1000,
            delay: 500,
            onComplete: () => errorText.destroy()
        });

        // Shake effect
        this.tweens.add({
            targets: errorText,
            x: errorText.x - 10,
            duration: 100,
            yoyo: true,
            repeat: 2
        });
    }

    /**
     * Resume game
     * @private
     */
    resumeGame() {
        if (this.gameScene) {
            // Update game scene state
            this.gameScene.gameState.isPaused = false;
            
            this.scene.stop();
            this.scene.resume('Game');
        } else {
            logger.warn('GameScene reference not found');
            this.scene.stop();
            this.scene.resume('Game');
        }
    }

    /**
     * Shutdown scene
     */
    shutdown() {
        super.shutdown();
    }
}
