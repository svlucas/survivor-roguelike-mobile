// src/scenes/howToPlayScene.js
/**
 * How To Play Scene
 * Tutorial for game controls and mechanics
 */

class HowToPlayScene extends BaseScene {
    constructor() {
        super('HowToPlay');
    }

    initialize() {
        this.renderTutorialContent();
        this.setupNavigationButtons();
        this.log('How to play scene initialized');
    }

    /**
     * Render tutorial content with sections
     * @private
     */
    renderTutorialContent() {
        const { width, height } = this.getScreenDimensions();

        // Title
        this.addLocalizedText(width / 2, 30, 'howToPlay.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        // Decorative line
        this.add.rectangle(width / 2, 50, 300, 2, COLORS.ACCENT_CYAN);

        // Tutorial sections
        this.renderControlsSection(width, height);
        this.renderObjectiveSection(width, height);
        this.renderTipsSection(width, height);
    }

    /**
     * Render controls section
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderControlsSection(width, height) {
        const sectionX = width / 2;
        const sectionY = 80;

        // Section title
        this.addLocalizedText(sectionX, sectionY, 'howToPlay.controls', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Line separator
        this.add.rectangle(sectionX, sectionY + 12, 200, 1, COLORS.ACCENT_MAGENTA);

        // Control items
        const controls = [
            { keyKey: 'howToPlay.moveWasd', iconKey: '⬆️' },
            { keyKey: 'howToPlay.moveTouch', iconKey: '👆' },
            { keyKey: 'howToPlay.attack', iconKey: '⚔️' },
            { keyKey: 'howToPlay.attackMobile', iconKey: '🎮' }
        ];

        let offsetY = sectionY + 35;
        controls.forEach((control) => {
            // Icon
            this.add.text(sectionX - 140, offsetY, control.iconKey, {
                fontSize: '16px'
            }).setOrigin(0.5);

            // Control description
            this.addLocalizedText(sectionX - 90, offsetY, control.keyKey, {
                fontSize: '11px',
                fill: COLORS.TEXT_PRIMARY,
                align: 'left',
                wordWrap: { width: 160 }
            }).setOrigin(0, 0.5);

            offsetY += 25;
        });
    }

    /**
     * Render objective section
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderObjectiveSection(width, height) {
        const sectionX = width / 2;
        const sectionY = 210;

        // Section title
        this.addLocalizedText(sectionX, sectionY, 'howToPlay.objective', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Line separator
        this.add.rectangle(sectionX, sectionY + 12, 200, 1, COLORS.ACCENT_MAGENTA);

        // Objective description
        this.addLocalizedText(sectionX, sectionY + 35, 'howToPlay.objectiveText', {
            fontSize: '11px',
            fill: COLORS.TEXT_PRIMARY,
            align: 'center',
            wordWrap: { width: 280 }
        }).setOrigin(0.5);
    }

    /**
     * Render tips section
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderTipsSection(width, height) {
        const sectionX = width / 2;
        const sectionY = 310;

        // Section title
        this.addLocalizedText(sectionX, sectionY, 'howToPlay.tips', {
            fontSize: '16px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Line separator
        this.add.rectangle(sectionX, sectionY + 12, 200, 1, COLORS.ACCENT_MAGENTA);

        // Tips items
        const tips = [
            'howToPlay.tip1',
            'howToPlay.tip2',
            'howToPlay.tip3',
            'howToPlay.tip4'
        ];

        let offsetY = sectionY + 35;
        tips.forEach((tipKey, index) => {
            // Bullet point
            this.add.text(sectionX - 135, offsetY, '•', {
                fontSize: '14px',
                fontStyle: 'bold',
                fill: COLORS.ACCENT_GREEN
            }).setOrigin(0.5);

            // Tip text
            this.addLocalizedText(sectionX - 115, offsetY, tipKey, {
                fontSize: '10px',
                fill: COLORS.TEXT_PRIMARY,
                align: 'left',
                wordWrap: { width: 220 }
            }).setOrigin(0, 0.5);

            offsetY += 22;
        });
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
