// src/scenes/statsScene.js
/**
 * Stats Scene
 * Displays player statistics and achievements
 */

class StatsScene extends BaseScene {
    constructor() {
        super('Stats');
    }

    initialize() {
        this.renderStats();
        this.setupNavigationButtons();
        this.log('Stats scene initialized');
    }

    /**
     * Render statistics display
     * @private
     */
    renderStats() {
        const { width, height } = this.getScreenDimensions();

        // Title
        this.addLocalizedText(width / 2, 40, 'stats.title', {
            fontSize: '32px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_GREEN
        }).setOrigin(0.5);

        // Decorative line
        this.add.rectangle(width / 2, 60, 300, 2, COLORS.ACCENT_CYAN);

        // Get statistics
        const stats = storageManager.getGameStats();

        // Statistics display with categories
        this.renderStatisticsPanel(width, height, stats);
    }

    /**
     * Render statistics panel with formatted data
     * @param {number} width - Screen width
     * @param {number} height - Screen height
     * @param {Object} stats - Game statistics
     * @private
     */
    renderStatisticsPanel(width, height, stats) {
        const panelStartY = 100;
        const panelSpacing = 40;
        const contentStartX = width / 2;

        // Convert total playtime seconds to readable format
        const playtimeFormatted = this.formatPlaytime(stats.totalPlaytime);

        // GAMEPLAY STATISTICS
        this.addStatCategory(contentStartX, panelStartY, 'stats.gameplayStats');

        this.addStatLine(
            contentStartX,
            panelStartY + 30,
            'stats.gamesPlayed',
            stats.gamesPlayed.toString()
        );

        this.addStatLine(
            contentStartX,
            panelStartY + 55,
            'stats.bestWave',
            stats.bestWave.toString()
        );

        // COMBAT STATISTICS
        this.addStatCategory(contentStartX, panelStartY + 100, 'stats.combatStats');

        this.addStatLine(
            contentStartX,
            panelStartY + 130,
            'stats.totalKills',
            stats.totalKills.toString()
        );

        this.addStatLine(
            contentStartX,
            panelStartY + 155,
            'stats.totalGold',
            stats.totalGold.toString()
        );

        // TIME STATISTICS
        this.addStatCategory(contentStartX, panelStartY + 200, 'stats.timeStats');

        this.addStatLine(
            contentStartX,
            panelStartY + 230,
            'stats.totalTime',
            playtimeFormatted
        );

        // AVERAGES
        this.renderAverageStats(contentStartX, panelStartY + 280, stats);

        // MILESTONES
        this.renderMilestones(contentStartX, panelStartY + 340, stats);
    }

    /**
     * Add stat category header
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key
     * @private
     */
    addStatCategory(x, y, labelKey) {
        this.addLocalizedText(x, y, labelKey, {
            fontSize: '14px',
            fontStyle: 'bold',
            fill: COLORS.ACCENT_MAGENTA
        }).setOrigin(0.5);

        // Underline
        this.add.rectangle(x, y + 12, 200, 1, COLORS.ACCENT_MAGENTA);
    }

    /**
     * Add single stat line
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {string} labelKey - i18n key for label
     * @param {string} value - Stat value
     * @private
     */
    addStatLine(x, y, labelKey, value) {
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
            fill: COLORS.GOLD,
            align: 'right'
        }).setOrigin(1, 0.5);
    }

    /**
     * Render average statistics
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {Object} stats - Game statistics
     * @private
     */
    renderAverageStats(x, y, stats) {
        if (stats.gamesPlayed === 0) {
            return;
        }

        this.addStatCategory(x, y, 'stats.averages');

        const avgWave = (stats.bestWave / stats.gamesPlayed).toFixed(1);
        const avgKills = Math.floor(stats.totalKills / stats.gamesPlayed);
        const avgGold = Math.floor(stats.totalGold / stats.gamesPlayed);

        this.addStatLine(x, y + 30, 'stats.avgWave', avgWave);
        this.addStatLine(x, y + 55, 'stats.avgKills', avgKills.toString());
        this.addStatLine(x, y + 80, 'stats.avgGold', avgGold.toString());
    }

    /**
     * Render achievement milestones
     * @param {number} x - X position
     * @param {number} y - Y position
     * @param {Object} stats - Game statistics
     * @private
     */
    renderMilestones(x, y, stats) {
        this.addStatCategory(x, y, 'stats.milestones');

        const milestones = this.calculateMilestones(stats);
        let offsetY = y + 30;

        milestones.forEach((milestone) => {
            const progress = milestone.current >= milestone.target ? '✓' : '○';
            const progressColor = milestone.current >= milestone.target ? 
                COLORS.ACCENT_GREEN : COLORS.TEXT_SECONDARY;

            this.add.text(x - 100, offsetY, progress, {
                fontSize: '12px',
                fontFamily: 'Courier New',
                fontStyle: 'bold',
                fill: progressColor
            }).setOrigin(0, 0.5);

            this.addLocalizedText(x - 80, offsetY, milestone.labelKey, {
                fontSize: '10px',
                fill: COLORS.TEXT_PRIMARY
            }).setOrigin(0, 0.5);

            this.add.text(x + 100, offsetY, `${milestone.current}/${milestone.target}`, {
                fontSize: '10px',
                fontFamily: 'Courier New',
                fill: COLORS.GOLD,
                align: 'right'
            }).setOrigin(1, 0.5);

            offsetY += 22;
        });
    }

    /**
     * Calculate milestone progress
     * @param {Object} stats - Game statistics
     * @returns {Array} Array of milestone objects
     * @private
     */
    calculateMilestones(stats) {
        return [
            {
                labelKey: 'stats.milestone10Games',
                current: stats.gamesPlayed,
                target: 10
            },
            {
                labelKey: 'stats.milestone100Kills',
                current: stats.totalKills,
                target: 100
            },
            {
                labelKey: 'stats.milestone1000Kills',
                current: stats.totalKills,
                target: 1000
            },
            {
                labelKey: 'stats.milestoneWave20',
                current: stats.bestWave,
                target: 20
            },
            {
                labelKey: 'stats.milestoneWave50',
                current: stats.bestWave,
                target: 50
            }
        ];
    }

    /**
     * Format playtime seconds to readable string
     * @param {number} seconds - Total seconds
     * @returns {string} Formatted time
     * @private
     */
    formatPlaytime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        if (hours > 0) {
            return `${hours}h ${minutes}m ${secs}s`;
        } else if (minutes > 0) {
            return `${minutes}m ${secs}s`;
        } else {
            return `${secs}s`;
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
