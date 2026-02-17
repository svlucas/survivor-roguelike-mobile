// src/scenes/achievementsScene.js
/**
 * Achievements Scene
 * Display unlocked and locked achievements/badges
 */

class AchievementsScene extends BaseScene {
    constructor() {
        super('Achievements');
    }

    initialize() {
        this.renderAchievementsContent();
        this.setupNavigationButtons();
        this.log('Achievements scene initialized');
    }

    /**
     * Render achievements content
     * @private
     */
    renderAchievementsContent() {
        const { width, height } = this.getScreenDimensions();

        // Title
        this.addLocalizedText(width / 2, 20, 'achievements.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        // Progress bar
        this.renderProgressBar(width, height);

        // Achievement categories
        this.renderAchievementsList(width, height);
    }

    /**
     * Render progress/completion bar
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderProgressBar(width, height) {
        const progressX = width / 2;
        const progressY = 50;

        const unlockedCount = achievementManager.getUnlockedCount();
        const totalCount = achievementManager.getTotalCount();
        const percentage = achievementManager.getUnlockPercentage();

        // Progress bar background
        const barWidth = 250;
        const barHeight = 20;
        this.add.rectangle(progressX, progressY, barWidth, barHeight, COLORS.TEXT_SECONDARY, 0.2)
            .setOrigin(0.5);

        // Progress bar fill
        const fillWidth = (barWidth * percentage) / 100;
        this.add.rectangle(
            progressX - (barWidth / 2) + (fillWidth / 2),
            progressY,
            fillWidth,
            barHeight,
            COLORS.ACCENT_GREEN
        ).setOrigin(0.5);

        // Border
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(2, COLORS.ACCENT_GREEN, 1);
        graphics.strokeRect(progressX - barWidth / 2, progressY - barHeight / 2, barWidth, barHeight);
        graphics.destroy();

        // Progress text
        this.add.text(progressX, progressY, `${unlockedCount}/${totalCount}`, {
            fontSize: '10px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK,
            align: 'center'
        }).setOrigin(0.5);

        // Percentage text
        this.add.text(progressX, progressY + 30, `${percentage}%`, {
            fontSize: '12px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.GOLD,
            align: 'center'
        }).setOrigin(0.5);
    }

    /**
     * Render achievements list by category
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @private
     */
    renderAchievementsList(width, height) {
        const achievementsByCategory = achievementManager.getAchievementsByCategory();
        let currentY = 95;

        Object.entries(achievementsByCategory).forEach(([category, achievements]) => {
            // Category header
            this.renderCategoryHeader(width / 2, currentY, category);
            currentY += 25;

            // Achievements in category
            achievements.forEach((achievement) => {
                this.renderAchievementItem(width / 2, currentY, achievement);
                currentY += 30;
            });

            currentY += 10; // Extra spacing between categories
        });
    }

    /**
     * Render category header
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} category - Category name
     * @private
     */
    renderCategoryHeader(x, y, category) {
        const categoryKey = `achievements.category${category.charAt(0).toUpperCase() + category.slice(1)}`;

        this.addLocalizedText(x - 120, y, categoryKey, {
            fontSize: '12px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0, 0.5);

        // Line separator
        this.add.rectangle(x + 40, y, 140, 1, COLORS.ACCENT_MAGENTA);
    }

    /**
     * Render individual achievement item
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {Object} achievement - Achievement object
     * @private
     */
    renderAchievementItem(x, y, achievement) {
        const itemX = x - 110;

        // Achievement icon
        const iconColor = achievement.unlocked ? COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;
        const iconAlpha = achievement.unlocked ? 1 : 0.4;

        this.add.text(itemX, y, achievement.icon, {
            fontSize: '18px'
        }).setOrigin(0.5, 0.5)
            .setAlpha(iconAlpha);

        // Lock icon for locked achievements
        if (!achievement.unlocked) {
            this.add.text(itemX - 8, y - 8, '🔒', {
                fontSize: '10px'
            }).setOrigin(0.5, 0.5);
        }

        // Achievement name
        const nameColor = achievement.unlocked ? COLORS.TEXT_PRIMARY : COLORS.TEXT_SECONDARY;
        this.addLocalizedText(itemX + 35, y - 5, achievement.labelKey, {
            fontSize: '11px',
            fontStyle: 'bold',
            fill: nameColor
        }).setOrigin(0, 0.5);

        // Achievement description
        const descColor = achievement.unlocked ? COLORS.TEXT_SECONDARY : COLORS.TEXT_SECONDARY;
        const descAlpha = achievement.unlocked ? 1 : 0.6;

        const desc = this.addLocalizedText(itemX + 35, y + 8, achievement.descriptionKey, {
            fontSize: '9px',
            fill: descColor,
            wordWrap: { width: 150 }
        }).setOrigin(0, 0.5);
        desc.setAlpha(descAlpha);

        // Reward badge (if unlocked)
        if (achievement.unlocked) {
            this.add.text(x + 100, y, `+${achievement.reward}`, {
                fontSize: '10px',
                fontFamily: 'Courier New',
                fontStyle: 'bold',
                fill: COLORS.GOLD
            }).setOrigin(1, 0.5);

            this.add.text(x + 115, y, '⭐', {
                fontSize: '12px'
            }).setOrigin(0.5, 0.5);
        }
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
