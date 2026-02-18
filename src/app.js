// src/app.js
/**
 * SURVIVOR - Roguelite Game
 * Main application entry point
 */

// Game configuration
const config = {
    type: Phaser.AUTO,
    width: 512,
    height: 512,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        parent: 'game',
        expandParent: true
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false,
            debugShowBody: false,
            debugShowStaticBody: false
        }
    },
    scene: [
        MenuScene,
        SettingsScene,
        GameStartScene,
        CharacterSelectScene,
        GameScene,
        UpgradeScene,
        GameOverScene,
        StatsScene,
        HowToPlayScene,
        CreditsScene,
        AchievementsScene
    ],
    backgroundColor: '#1a1a1a'
};

// Create game instance
const game = new Phaser.Game(config);

// Initialize app
window.addEventListener('load', () => {
    console.log('=================================');
    console.log('SURVIVOR - Roguelite Game');
    console.log('Version: 1.0.0');
    console.log('Built with Phaser 3');
    console.log('=================================');

    // Start with menu
    game.scene.start('Menu');
});
