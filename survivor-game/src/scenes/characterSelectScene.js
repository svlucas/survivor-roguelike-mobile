// src/scenes/characterSelectScene.js
/**
 * Character Select Scene
 * Allow player to choose their character
 */

class CharacterSelectScene extends BaseScene {
    constructor() {
        super('CharacterSelect');
    }

    initialize() {
        this.renderTitle();
        this.renderCharacterOptions();
        this.renderNavigationButtons();

        this.log('Character select scene initialized');
    }

    /**
     * Render title
     * @private
     */
    renderTitle() {
        const { width } = this.getScreenDimensions();

        this.addLocalizedText(width / 2, 40, 'characterSelect.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        this.addLocalizedText(width / 2, 70, 'characterSelect.subtitle', {
            fontSize: '12px',
            fill: COLORS.TEXT_SECONDARY
        }).setOrigin(0.5);

        this.add.rectangle(width / 2, 85, 300, 2, COLORS.ACCENT_CYAN);
    }

    /**
     * Render character options
     * @private
     */
    renderCharacterOptions() {
        const { width, height } = this.getScreenDimensions();
        const characters = Object.entries(CHARACTER_STATS);

        const startX = width / 2;
        const startY = 150;
        const spacing = 120;

        characters.forEach((entry, index) => {
            const [characterKey, characterData] = entry;
            const x = startX - ((characters.length - 1) * spacing) / 2 + (index * spacing);
            const y = startY;

            this.renderCharacterCard(x, y, characterKey, characterData);
        });
    }

    /**
     * Render character card
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} characterKey - Character key
     * @param {Object} characterData - Character data
     * @private
     */
    renderCharacterCard(x, y, characterKey, characterData) {
        const boxSize = 100;

        // Character box
        const box = this.add.rectangle(x, y, boxSize, boxSize, characterData.color, 0.8);
        box.setInteractive();

        // Border
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(2, characterData.color);
        graphics.strokeRect(x - boxSize / 2, y - boxSize / 2, boxSize, boxSize);
        graphics.destroy();

        // Character icon (simple emoji)
        const icons = {
            WARRIOR: '⚔️',
            MAGE: '🧙',
            ASSASSIN: '🗡️'
        };

        this.add.text(x, y - 10, icons[characterKey] || '👤', {
            fontSize: '48px'
        }).setOrigin(0.5);

        // Character name
        const { width } = this.getScreenDimensions();
        this.addLocalizedText(x, y + 60, `character.${characterKey.toLowerCase()}`, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: characterData.color
        }).setOrigin(0.5);

        // Stats
        this.add.text(x, y + 85, `❤️${characterData.baseHealth} ⚡${characterData.baseAttack} 🏃${characterData.baseSpeed}`, {
            fontSize: '10px',
            fontFamily: 'Courier New',
            fill: COLORS.TEXT_SECONDARY,
            align: 'center'
        }).setOrigin(0.5);

        // Click handler
        box.on('pointerdown', () => {
            this.selectCharacter(characterKey);
        });

        // Hover
        box.on('pointerover', () => {
            this.tweens.add({
                targets: box,
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 150
            });
        });

        box.on('pointerout', () => {
            this.tweens.add({
                targets: box,
                scaleX: 1,
                scaleY: 1,
                duration: 150
            });
        });
    }

    /**
     * Select character and start game
     * @param {string} characterKey - Selected character
     * @private
     */
    selectCharacter(characterKey) {
        this.log(`Character selected: ${characterKey}`);

        // Start game scene
        this.scene.start('Game', {
            character: characterKey
        });
    }

    /**
     * Render navigation buttons
     * @private
     */
    renderNavigationButtons() {
        const { width, height } = this.getScreenDimensions();

        // Back button
        this.createButton(
            width / 2,
            height - 40,
            'common.back',
            COLORS.ACCENT_MAGENTA,
            100,
            40,
            () => this.goToScene('GameStart')
        );
    }
}
