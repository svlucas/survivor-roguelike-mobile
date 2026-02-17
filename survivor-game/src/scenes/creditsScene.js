// src/scenes/creditsScene.js
/**
 * Credits Scene
 * Display game credits and attribution
 */

class CreditsScene extends BaseScene {
    constructor() {
        super('Credits');
    }

    initialize() {
        this.renderCreditsContent();
        this.setupNavigationButtons();
        this.log('Credits scene initialized');
    }

    /**
     * Render credits content
     * @private
     */
    renderCreditsContent() {
        const { width, height } = this.getScreenDimensions();

        // Title
        this.addLocalizedText(width / 2, 30, 'credits.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        // Decorative line
        this.add.rectangle(width / 2, 50, 300, 2, COLORS.ACCENT_CYAN);

        // Credits sections
        this.renderDevelopmentCredits(width, height);
        this.renderThanksCredits(width, height);
        this.renderVersionInfo(width, height);
    }

    /**
     * Render development credits
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderDevelopmentCredits(width, height) {
        const sectionX = width / 2;
        const sectionY = 85;

        // Section title
        this.addLocalizedText(sectionX, sectionY, 'credits.development', {
            fontSize: '14px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Line separator
        this.add.rectangle(sectionX, sectionY + 12, 180, 1, COLORS.ACCENT_MAGENTA);

        // Development roles
        const devCredits = [
            { roleKey: 'credits.gameDesign', nameKey: 'credits.yourName' },
            { roleKey: 'credits.programming', nameKey: 'credits.yourName' },
            { roleKey: 'credits.pixelArt', nameKey: 'credits.artistName' },
            { roleKey: 'credits.vfx', nameKey: 'credits.artistName' }
        ];

        let offsetY = sectionY + 30;
        devCredits.forEach((credit) => {
            // Role
            this.addLocalizedText(sectionX - 80, offsetY, credit.roleKey, {
                fontSize: '10px',
                fill: COLORS.TEXT_PRIMARY,
                align: 'left'
            }).setOrigin(0, 0.5);

            // Name
            this.addLocalizedText(sectionX + 80, offsetY, credit.nameKey, {
                fontSize: '10px',
                fontStyle: 'bold',
                fill: COLORS.GOLD,
                align: 'right'
            }).setOrigin(1, 0.5);

            offsetY += 20;
        });
    }

    /**
     * Render thanks/attribution section
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderThanksCredits(width, height) {
        const sectionX = width / 2;
        const sectionY = 195;

        // Section title
        this.addLocalizedText(sectionX, sectionY, 'credits.specialThanks', {
            fontSize: '14px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Line separator
        this.add.rectangle(sectionX, sectionY + 12, 180, 1, COLORS.ACCENT_MAGENTA);

        // Thanks items
        const thanks = [
            'credits.phaserCommunity',
            'credits.inspirations',
            'credits.players'
        ];

        let offsetY = sectionY + 30;
        thanks.forEach((thankKey) => {
            // Bullet point
            this.add.text(sectionX - 130, offsetY, '★', {
                fontSize: '12px',
                fill: COLORS.ACCENT_GREEN
            }).setOrigin(0.5);

            // Thank you text
            this.addLocalizedText(sectionX - 110, offsetY, thankKey, {
                fontSize: '10px',
                fill: COLORS.TEXT_PRIMARY,
                align: 'left',
                wordWrap: { width: 210 }
            }).setOrigin(0, 0.5);

            offsetY += 22;
        });
    }

    /**
     * Render version and build information
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderVersionInfo(width, height) {
        const sectionX = width / 2;
        const sectionY = 305;

        // Decorative line
        this.add.rectangle(sectionX, sectionY, 280, 1, COLORS.ACCENT_CYAN);

        // Version
        this.add.text(sectionX, sectionY + 20, 'SURVIVOR v1.0.0', {
            fontSize: '11px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.TEXT_PRIMARY,
            align: 'center'
        }).setOrigin(0.5);

        // Made with info
        this.addLocalizedText(sectionX, sectionY + 40, 'credits.madeWith', {
            fontSize: '10px',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center'
        }).setOrigin(0.5);

        // Engine info
        this.add.text(sectionX, sectionY + 58, 'Powered by Phaser 3', {
            fontSize: '9px',
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center'
        }).setOrigin(0.5);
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
