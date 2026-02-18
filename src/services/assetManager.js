// src/services/assetManager.js
/**
 * Asset Manager
 * Handles loading and management of external sprites and visual assets
 * Fallback to procedural generation if assets not found
 * Singleton pattern
 */

class AssetManager {
    static instance = null;

    constructor() {
        if (AssetManager.instance) {
            return AssetManager.instance;
        }

        this.loadedAssets = new Set();
        this.assetPaths = {
            sprites: 'assets/sprites/',
            backgrounds: 'assets/backgrounds/',
            effects: 'assets/effects/',
            ui: 'assets/ui/'
        };

        AssetManager.instance = this;
    }

    /**
     * Preload all game assets
     * @param {Phaser.Scene} scene - Scene to preload into
     */
    preloadAssets(scene) {
        logger.info('Starting asset preload...');

        // Player sprites
        this.preloadPlayerSprites(scene);

        // Enemy sprites
        this.preloadEnemySprites(scene);

        // Projectile sprites
        this.preloadProjectileSprites(scene);

        // Effect sprites
        this.preloadEffectSprites(scene);

        // Background tiles
        this.preloadBackgroundTiles(scene);

        // UI sprites
        this.preloadUISprites(scene);

        logger.info('Asset preload complete');
    }

    /**
     * Preload player sprites
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadPlayerSprites(scene) {
        const characters = Object.keys(CHARACTER_STATS);

        characters.forEach(character => {
            const path = `${this.assetPaths.sprites}players/${character.toLowerCase()}.png`;
            
            scene.load.image(`player_${character.toLowerCase()}`, path);
            
            // Track asset
            this.loadedAssets.add(`player_${character.toLowerCase()}`);
        });
    }

    /**
     * Preload enemy sprites
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadEnemySprites(scene) {
        Object.values(ENEMY_DEFINITIONS).forEach(enemy => {
            const path = `${this.assetPaths.sprites}enemies/${enemy.id}.png`;
            
            scene.load.image(`enemy_${enemy.id}`, path);
            
            this.loadedAssets.add(`enemy_${enemy.id}`);
        });

        // Boss sprites
        Object.values(BOSS_DEFINITIONS).forEach(boss => {
            const path = `${this.assetPaths.sprites}bosses/${boss.id}.png`;
            
            scene.load.image(`boss_${boss.id}`, path);
            
            this.loadedAssets.add(`boss_${boss.id}`);
        });
    }

    /**
     * Preload projectile sprites
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadProjectileSprites(scene) {
        const projectiles = [
            'projectile_basic',
            'projectile_ranged',
            'projectile_boss'
        ];

        projectiles.forEach(proj => {
            const path = `${this.assetPaths.sprites}projectiles/${proj}.png`;
            
            scene.load.image(proj, path);
            
            this.loadedAssets.add(proj);
        });
    }

    /**
     * Preload effect/particle sprites
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadEffectSprites(scene) {
        const effects = [
            'effect_hit',
            'effect_death',
            'effect_heal',
            'effect_levelup',
            'particle_blood',
            'particle_magic',
            'particle_gold'
        ];

        effects.forEach(effect => {
            const path = `${this.assetPaths.effects}${effect}.png`;
            
            scene.load.image(effect, path);
            
            this.loadedAssets.add(effect);
        });
    }

    /**
     * Preload background tileset
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadBackgroundTiles(scene) {
        const backgrounds = [
            'tileset_grass',
            'tileset_stone',
            'tileset_lava'
        ];

        backgrounds.forEach(bg => {
            const path = `${this.assetPaths.backgrounds}${bg}.png`;
            
            scene.load.image(bg, path);
            
            this.loadedAssets.add(bg);
        });
    }

    /**
     * Preload UI sprites (buttons, icons, etc)
     * @param {Phaser.Scene} scene - Scene
     * @private
     */
    preloadUISprites(scene) {
        const ui = [
            'ui_heart',
            'ui_sword',
            'ui_shield',
            'ui_coin',
            'ui_upgrade_bg'
        ];

        ui.forEach(sprite => {
            const path = `${this.assetPaths.ui}${sprite}.png`;
            
            scene.load.image(sprite, path);
            
            this.loadedAssets.add(sprite);
        });
    }

    /**
     * Check if asset exists (loaded or can fall back to procedural)
     * @param {string} assetKey - Asset key
     * @returns {boolean} Whether asset exists or can be generated
     */
    hasAsset(assetKey) {
        return this.loadedAssets.has(assetKey);
    }

    /**
     * Get sprite for entity with fallback to procedural generation
     * @param {Phaser.Scene} scene - Scene
     * @param {string} assetKey - Asset key
     * @param {Function} fallbackGenerator - Fallback generation function
     * @returns {string} Final asset key to use
     */
    getAssetOrFallback(scene, assetKey, fallbackGenerator) {
        if (this.hasAsset(assetKey)) {
            return assetKey;
        }

        if (fallbackGenerator && typeof fallbackGenerator === 'function') {
            logger.warn(`Asset ${assetKey} not found, using procedural fallback`);
            fallbackGenerator(scene, assetKey);
            return assetKey;
        }

        logger.error(`Asset ${assetKey} not found and no fallback provided`);
        return null;
    }

    /**
     * Generate procedural player sprite (fallback)
     * @param {Phaser.Scene} scene - Scene
     * @param {string} characterKey - Character key
     */
    generatePlayerSprite(scene, characterKey) {
        const character = characterKey.replace('player_', '').toUpperCase();
        const charData = CHARACTER_STATS[character];

        if (!charData) {
            logger.error(`Character ${character} not found`);
            return;
        }

        const size = 40;
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

        graphics.fillStyle(charData.color, 1);

        // Body
        graphics.fillRect(size / 2 - 6, 6, 12, 14);
        // Arms
        graphics.fillRect(size / 2 - 8, 8, 3, 8);
        graphics.fillRect(size / 2 + 5, 8, 3, 8);
        // Legs
        graphics.fillRect(size / 2 - 4, 20, 3, 10);
        graphics.fillRect(size / 2 + 1, 20, 3, 10);
        // Head
        graphics.fillRect(size / 2 - 5, 2, 10, 6);

        // Eyes
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(size / 2 - 3, 3, 2, 2);
        graphics.fillRect(size / 2 + 1, 3, 2, 2);

        graphics.generateTexture(characterKey, size, size);
        graphics.destroy();

        this.loadedAssets.add(characterKey);
        logger.info(`Generated procedural sprite: ${characterKey}`);
    }

    /**
     * Generate procedural enemy sprite (fallback)
     * @param {Phaser.Scene} scene - Scene
     * @param {string} enemyId - Enemy ID
     */
    generateEnemySprite(scene, enemyId) {
        const enemyDef = Object.values(ENEMY_DEFINITIONS)
            .find(e => e.id === enemyId);

        if (!enemyDef) {
            logger.error(`Enemy ${enemyId} definition not found`);
            return;
        }

        const size = 32;
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

        graphics.fillStyle(enemyDef.color, 1);

        // Body
        graphics.fillRect(size / 2 - 6, 4, 12, 12);
        // Arms
        graphics.fillRect(size / 2 - 8, 6, 3, 6);
        graphics.fillRect(size / 2 + 5, 6, 3, 6);
        // Legs
        graphics.fillRect(size / 2 - 4, 16, 3, 8);
        graphics.fillRect(size / 2 + 1, 16, 3, 8);
        // Head
        graphics.fillRect(size / 2 - 5, 2, 10, 4);

        // Eyes (red)
        graphics.fillStyle(0xff0000, 1);
        graphics.fillRect(size / 2 - 3, 4, 2, 2);
        graphics.fillRect(size / 2 + 1, 4, 2, 2);

        graphics.generateTexture(`enemy_${enemyId}`, size, size);
        graphics.destroy();

        this.loadedAssets.add(`enemy_${enemyId}`);
        logger.info(`Generated procedural sprite: enemy_${enemyId}`);
    }

    /**
     * Generate procedural boss sprite (fallback)
     * @param {Phaser.Scene} scene - Scene
     * @param {string} bossId - Boss ID
     */
    generateBossSprite(scene, bossId) {
        const bossDef = Object.values(BOSS_DEFINITIONS)
            .find(b => b.id === bossId);

        if (!bossDef) {
            logger.error(`Boss ${bossId} definition not found`);
            return;
        }

        const size = 64;
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

        graphics.fillStyle(0xff00ff, 1); // Magenta for boss

        // Large body
        graphics.fillRect(size / 2 - 12, 10, 24, 28);
        // Arms
        graphics.fillRect(size / 2 - 16, 12, 4, 14);
        graphics.fillRect(size / 2 + 12, 12, 4, 14);
        // Legs
        graphics.fillRect(size / 2 - 8, 38, 4, 14);
        graphics.fillRect(size / 2 + 4, 38, 4, 14);
        // Large head
        graphics.fillRect(size / 2 - 10, 2, 20, 10);

        // Eyes (yellow for boss)
        graphics.fillStyle(0xffff00, 1);
        graphics.fillRect(size / 2 - 6, 5, 3, 3);
        graphics.fillRect(size / 2 + 3, 5, 3, 3);

        graphics.generateTexture(`boss_${bossId}`, size, size);
        graphics.destroy();

        this.loadedAssets.add(`boss_${bossId}`);
        logger.info(`Generated procedural sprite: boss_${bossId}`);
    }

    /**
     * Generate procedural projectile sprite (fallback)
     * @param {Phaser.Scene} scene - Scene
     * @param {string} projectileKey - Projectile key
     */
    generateProjectileSprite(scene, projectileKey) {
        const size = 8;
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

        graphics.fillStyle(0xffff00, 1); // Yellow projectile
        graphics.fillCircle(size / 2, size / 2, size / 2);

        graphics.generateTexture(projectileKey, size, size);
        graphics.destroy();

        this.loadedAssets.add(projectileKey);
        logger.info(`Generated procedural sprite: ${projectileKey}`);
    }

    /**
     * Generate procedural coin sprite (fallback)
     * @param {Phaser.Scene} scene - Scene
     * @param {string} coinKey - Coin key
     */
    generateCoinSprite(scene, coinKey = 'coin') {
        const size = 12;
        const graphics = scene.make.graphics({ x: 0, y: 0, add: false });

        graphics.fillStyle(COLORS.GOLD, 1);
        graphics.fillCircle(size / 2, size / 2, size / 2);

        // Add shine
        graphics.fillStyle(0xffff00, 1);
        graphics.fillCircle(size / 2 - 2, size / 2 - 2, 2);

        graphics.generateTexture(coinKey, size, size);
        graphics.destroy();

        this.loadedAssets.add(coinKey);
        logger.info(`Generated procedural sprite: ${coinKey}`);
    }

    /**
     * Get asset path
     * @param {string} type - Asset type ('sprites', 'backgrounds', etc)
     * @returns {string} Asset path
     */
    getAssetPath(type) {
        return this.assetPaths[type] || this.assetPaths.sprites;
    }

    /**
     * Set custom asset path
     * @param {string} type - Asset type
     * @param {string} path - New path
     */
    setAssetPath(type, path) {
        if (this.assetPaths.hasOwnProperty(type)) {
            this.assetPaths[type] = path;
            logger.info(`Asset path set: ${type} → ${path}`);
        }
    }

    /**
     * Get all loaded assets
     * @returns {Array} Array of loaded asset keys
     */
    getLoadedAssets() {
        return Array.from(this.loadedAssets);
    }

    /**
     * Clear assets (for scene changes)
     */
    clearAssets() {
        this.loadedAssets.clear();
        logger.info('Assets cleared');
    }

    /**
     * Get singleton instance
     * @returns {AssetManager} Instance
     */
    static getInstance() {
        if (!AssetManager.instance) {
            AssetManager.instance = new AssetManager();
        }
        return AssetManager.instance;
    }
}

// Create singleton instance
const assetManager = AssetManager.getInstance();
