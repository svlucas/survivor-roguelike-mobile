// src/scenes/gameScene.js
/**
 * Game Scene
 * Core gameplay loop for SURVIVOR roguelite
 */

class GameScene extends BaseScene {
    constructor() {
        super('Game');
    }

    /**
     * Initialize scene with game configuration
     * @param {Object} data - Data from previous scene
     */
    init(data) {
        // Game configuration
        this.selectedCharacter = data.character || 'WARRIOR';
        this.difficulty = gameConfig.getDifficulty();
        this.gameMode = gameConfig.getGameMode();
        this.mapSize = gameConfig.getMapSize();

        // Game state
        this.gameState = {
            isRunning: true,
            isPaused: false,
            
            // Progression
            currentWave: 1,
            currentTime: 0,
            totalTime: 0,
            
            // Resources
            currentGold: 0,
            totalGoldEarned: 0,
            
            // Entities
            player: null,
            enemies: null,
            projectiles: null,
            coins: null,
            obstacles: null,
            
            // Stats
            totalEnemiesKilled: 0,
            currentEnemiesAlive: 0
        };

        // Boss management
        this.bossManager = {
            currentBoss: null,
            nextBossSpawn: this.getNextBossSpawnTime(),
            bossPhaseDone: false
        };

        // Difficulty progression
        this.difficultyProgression = difficultyProgression;

        // Spawn management
        this.spawnManager = {
            nextSpawnTime: 0,
            spawnInterval: this.getInitialSpawnInterval(),
            spawnPoints: this.difficultyProgression.getSpawnPoints(this.mapSize)
        };

        // Game timing
        this.waveTimer = 0;
        this.survivalTimer = 0;

        this.log(`Game initialized: ${this.selectedCharacter} - ${this.difficulty} - ${this.gameMode}`);
    }

    /**
     * Create scene
     */
    create() {
        // Setup map
        this.setupMap();

        // Setup groups
        this.gameState.enemies = this.physics.add.group();
        this.gameState.projectiles = this.physics.add.group();
        this.gameState.coins = this.physics.add.group();
        this.gameState.obstacles = this.physics.add.group();

        // Create player
        this.createPlayer();

        // Setup collision
        this.setupCollisions();

        // Create UI
        this.createUI();

        // Setup event listeners
        this.setupEventListeners();

        // Start waves or survival timer
        if (this.gameMode === 'waves') {
            this.startWave();
        }

        // Game loop timer
        this.gameLoopTimer = this.time.addEvent({
            delay: 100,
            callback: this.gameLoop,
            callbackScope: this,
            loop: true
        });

        this.log('GameScene created successfully');
    }

    /**
     * Setup map with obstacles
     * @private
     */
    setupMap() {
        const { width, height } = this.cameras.main;
        const mapDimensions = this.difficultyProgression.getMapDimensions(this.mapSize);

        // Create background
        this.add.rectangle(
            mapDimensions.width / 2,
            mapDimensions.height / 2,
            mapDimensions.width,
            mapDimensions.height,
            COLORS.BACKGROUND
        ).setOrigin(0);

        // Add grid background (visual)
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        graphics.lineStyle(1, COLORS.ACCENT_GREEN, 0.05);
        for (let i = 0; i <= mapDimensions.width; i += 32) {
            graphics.lineBetween(i, 0, i, mapDimensions.height);
        }
        for (let i = 0; i <= mapDimensions.height; i += 32) {
            graphics.lineBetween(0, i, mapDimensions.width, i);
        }
        graphics.generateTexture('game_grid', mapDimensions.width, mapDimensions.height);
        graphics.destroy();
        this.add.image(0, 0, 'game_grid').setOrigin(0);

        // Generate obstacles if needed
        if (this.difficultyProgression.shouldGenerateObstacles(this.mapSize)) {
            this.generateObstacles(mapDimensions);
        }

        // Set camera bounds
        this.cameras.main.setBounds(0, 0, mapDimensions.width, mapDimensions.height);
        this.physics.world.setBounds(0, 0, mapDimensions.width, mapDimensions.height);
    }

    /**
     * Generate random obstacles on map
     * @param {Object} dimensions - Map dimensions
     * @private
     */
    generateObstacles(dimensions) {
        const density = this.difficultyProgression.getObstacleDensity(this.mapSize);
        const obstacleCount = Math.floor((dimensions.width * dimensions.height * density) / 10000);

        for (let i = 0; i < obstacleCount; i++) {
            const x = Phaser.Math.Between(100, dimensions.width - 100);
            const y = Phaser.Math.Between(100, dimensions.height - 100);
            const size = Phaser.Math.Between(30, 60);

            const obstacle = this.add.rectangle(x, y, size, size, COLORS.ACCENT_MAGENTA, 0.7);
            this.physics.add.existing(obstacle);
            obstacle.body.setImmovable(true);
            this.gameState.obstacles.add(obstacle);
        }
    }

    /**
     * Create player
     * @private
     */
    createPlayer() {
        const mapDimensions = this.difficultyProgression.getMapDimensions(this.mapSize);
        const startX = mapDimensions.width / 2;
        const startY = mapDimensions.height / 2;

        const characterDef = CHARACTER_STATS[this.selectedCharacter];

        // Create player (will implement Player class next)
        this.gameState.player = new Player(
            this,
            startX,
            startY,
            this.selectedCharacter,
            {
                maxHealth: characterDef.baseHealth,
                attack: characterDef.baseAttack,
                speed: characterDef.baseSpeed,
                displaySize: GAME_CONFIG.PLAYER_SIZE
            }
        );

        // Camera follow player
        this.cameras.main.startFollow(this.gameState.player);
    }

    /**
     * Setup collision handlers
     * @private
     */
    setupCollisions() {
        const player = this.gameState.player;

        // Player vs enemies
        this.physics.add.overlap(
            player,
            this.gameState.enemies,
            (p, e) => this.handlePlayerEnemyCollision(p, e),
            null,
            this
        );

        // Player vs coins
        this.physics.add.overlap(
            player,
            this.gameState.coins,
            (p, c) => this.handlePlayerCoinCollision(p, c),
            null,
            this
        );

        // Projectiles vs enemies
        this.physics.add.overlap(
            this.gameState.projectiles,
            this.gameState.enemies,
            (proj, enemy) => this.handleProjectileEnemyCollision(proj, enemy),
            null,
            this
        );

        // Player vs obstacles
        this.physics.add.collider(
            player,
            this.gameState.obstacles
        );

        // Enemies vs obstacles
        this.physics.add.collider(
            this.gameState.enemies,
            this.gameState.obstacles
        );
    }

    /**
     * Create UI elements
     * @private
     */
    createUI() {
        const { width, height } = this.cameras.main;

        // HP display
        this.uiText = {
            hp: this.add.text(10, 10, '', {
                fontSize: '12px',
                fontFamily: 'Courier New',
                fill: COLORS.TEXT_PRIMARY,
                fixedCamera: true
            }),
            gold: this.add.text(width - 10, 10, '', {
                fontSize: '12px',
                fontFamily: 'Courier New',
                fill: COLORS.GOLD,
                align: 'right',
                fixedCamera: true
            }).setOrigin(1, 0),
            waveOrTime: this.add.text(width / 2, 10, '', {
                fontSize: '14px',
                fontFamily: 'Courier New',
                fontStyle: 'bold',
                fill: COLORS.ACCENT_GREEN,
                align: 'center',
                fixedCamera: true
            }).setOrigin(0.5, 0),
            enemies: this.add.text(10, 30, '', {
                fontSize: '10px',
                fontFamily: 'Courier New',
                fill: COLORS.TEXT_SECONDARY,
                fixedCamera: true
            })
        };

        this.updateUI();
    }

    /**
     * Update UI text
     * @private
     */
    updateUI() {
        const player = this.gameState.player;

        if (player && player.isAlive()) {
            this.uiText.hp.setText(
                i18n.t('gameplay.hp', {
                    current: Math.max(0, Math.floor(player.getHealth())),
                    max: Math.floor(player.getMaxHealth())
                })
            );
        }

        this.uiText.gold.setText(
            i18n.t('gameplay.gold', { value: this.gameState.currentGold })
        );

        if (this.gameMode === 'waves') {
            this.uiText.waveOrTime.setText(
                i18n.t('gameplay.wave', { number: this.gameState.currentWave })
            );
        } else {
            const timeStr = this.formatTime(this.gameState.currentTime);
            this.uiText.waveOrTime.setText(`⏱️ ${timeStr}`);
        }

        this.uiText.enemies.setText(
            i18n.t('gameScene.enemiesAlive', { count: this.gameState.currentEnemiesAlive })
        );
    }

    /**
     * Format time as MM:SS
     * @param {number} seconds - Time in seconds
     * @returns {string} Formatted time
     * @private
     */
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * Setup event listeners
     * @private
     */
    setupEventListeners() {
        eventBus.on(GAME_EVENTS.PLAYER_DIED, () => this.handlePlayerDeath());
        eventBus.on(GAME_EVENTS.ENEMY_DIED, (data) => this.handleEnemyDeath(data));
    }

    /**
     * Main game loop
     * @private
     */
    gameLoop() {
        if (!this.gameState.isRunning || this.gameState.isPaused) {
            return;
        }

        // Update timers
        if (this.gameMode === 'waves') {
            this.waveTimer += 0.1;
        } else {
            this.gameState.currentTime += 0.1;
        }

        // Update player
        if (this.gameState.player) {
            this.gameState.player.update();
        }

        // Update enemies
        this.gameState.enemies.children.entries.forEach(enemy => {
            if (enemy.active) {
                enemy.update(this.gameState.player);
            }
        });

        // Spawn enemies
        this.updateEnemySpawning();

        // Check boss spawn
        this.checkBossSpawn();

        // Update UI
        this.updateUI();
    }

    /**
     * Update enemy spawning
     * @private
     */
    updateEnemySpawning() {
        if (this.spawnManager.nextSpawnTime > this.time.now) {
            return;
        }

        // Calculate how many enemies should be alive
        const currentPhase = this.gameMode === 'waves' 
            ? this.gameState.currentWave 
            : Math.floor(this.gameState.currentTime);

        const targetEnemyCount = this.difficultyProgression.calculateEnemyCount(
            this.gameMode,
            currentPhase,
            this.difficulty
        );

        // Spawn if under target count
        if (this.gameState.currentEnemiesAlive < targetEnemyCount) {
            this.spawnEnemy();
        }

        // Set next spawn time
        this.spawnManager.nextSpawnTime = this.time.now + this.spawnManager.spawnInterval;
    }

    /**
     * Spawn a single enemy
     * @private
     */
    spawnEnemy() {
        const currentPhase = this.gameMode === 'waves' 
            ? this.gameState.currentWave 
            : Math.floor(this.gameState.currentTime);

        // Get random enemy definition
        const enemyDef = getRandomEnemyDefinition(
            currentPhase,
            currentPhase,
            this.gameMode
        );

        if (!enemyDef) {
            return;
        }

        // Get scaled stats
        const scaledStats = this.difficultyProgression.getScaledEnemyStats(
            enemyDef,
            this.gameMode,
            currentPhase,
            this.difficulty
        );

        // Random spawn point
        const spawnPoint = Phaser.Utils.Array.GetRandom(this.spawnManager.spawnPoints);

        // Create enemy (will implement Enemy class next)
        const enemy = new Enemy(
            this,
            spawnPoint.x,
            spawnPoint.y,
            enemyDef.id,
            {
                ...scaledStats,
                displaySize: enemyDef.size
            }
        );

        this.gameState.enemies.add(enemy);
        this.gameState.currentEnemiesAlive++;
    }

    /**
     * Start wave (Waves mode only)
     * @private
     */
    startWave() {
        this.log(`Wave ${this.gameState.currentWave} started`);
        
        // Spawn initial enemies for this wave
        for (let i = 0; i < 3; i++) {
            this.time.delayedCall(i * 300, () => this.spawnEnemy());
        }
    }

    /**
     * Complete wave and show upgrades (Waves mode only)
     * @private
     */
    completeWave() {
        this.gameState.currentWave++;
        this.log(`Wave ${this.gameState.currentWave - 1} completed!`);

        // Pause game and show upgrades
        this.gameState.isPaused = true;
        this.scene.launch('Upgrade', {
            gameScene: this,
            currentWave: this.gameState.currentWave
        });
        this.scene.pause();
    }

    /**
     * Check if boss should spawn
     * @private
     */
    checkBossSpawn() {
        const currentPhase = this.gameMode === 'waves'
            ? this.gameState.currentWave
            : Math.floor(this.gameState.currentTime);

        if (shouldBossSpawn(this.gameMode, currentPhase) && !this.bossManager.currentBoss) {
            this.spawnBoss(currentPhase);
        }
    }

    /**
     * Spawn boss
     * @param {number} phaseOrTime - Current phase or time
     * @private
     */
    spawnBoss(phaseOrTime) {
        const bossDef = getActiveBoss(this.gameMode, phaseOrTime);

        const mapDimensions = this.difficultyProgression.getMapDimensions(this.mapSize);
        const centerX = mapDimensions.width / 2;
        const centerY = mapDimensions.height / 2;

        this.log(`Boss spawning: ${bossDef.labelKey} with abilities: ${bossDef.selectedAbilities.join(', ')}`);

        // Create boss (will implement Boss class next)
        // For now, just log
        this.bossManager.currentBoss = {
            definition: bossDef,
            health: bossDef.calculatedHealth,
            position: { x: centerX, y: centerY }
        };
    }

    /**
     * Handle player taking damage from enemy contact
     * @param {Player} player - Player object
     * @param {Enemy} enemy - Enemy object
     * @private
     */
    handlePlayerEnemyCollision(player, enemy) {
        if (!player.isAlive() || !enemy.active) {
            return;
        }

        const damage = this.difficultyProgression.calculateContactDamage(enemy.getHealth());
        player.takeDamage(damage);

        // Knockback enemy
        const knockback = enemy.contactKnockback || 20;
        const angle = Phaser.Math.Angle.Between(enemy.x, enemy.y, player.x, player.y);
        enemy.body.setVelocity(
            Math.cos(angle) * -knockback,
            Math.sin(angle) * -knockback
        );

        this.log(`Player hit! Damage: ${damage}`);
    }

    /**
     * Handle player collecting coin
     * @param {Player} player - Player object
     * @param {Coin} coin - Coin object
     * @private
     */
    handlePlayerCoinCollision(player, coin) {
        const goldAmount = coin.goldValue || 1;
        this.gameState.currentGold += goldAmount;
        this.gameState.totalGoldEarned += goldAmount;
        coin.destroy();
    }

    /**
     * Handle projectile hitting enemy
     * @param {Projectile} projectile - Projectile object
     * @param {Enemy} enemy - Enemy object
     * @private
     */
    handleProjectileEnemyCollision(projectile, enemy) {
        if (!enemy.active) {
            return;
        }

        // Deal damage
        const isDead = enemy.takeDamage(projectile.damage || 10);
        projectile.destroy();

        if (isDead) {
            // Enemy died
            // Drop coins and trigger events
        }
    }

    /**
     * Handle player death
     * @private
     */
    handlePlayerDeath() {
        this.gameState.isRunning = false;

        // Save stats
        const playTime = this.gameMode === 'waves'
            ? this.gameState.currentWave - 1
            : Math.floor(this.gameState.currentTime);

        storageManager.addGold(this.gameState.currentGold);
        storageManager.addKills(this.gameState.totalEnemiesKilled);
        storageManager.addGame();
        if (this.gameMode === 'waves') {
            storageManager.setBestWave(playTime);
        }

        // Check achievements
        achievementManager.checkAchievements(storageManager.getGameStats());

        // Go to game over
        this.time.delayedCall(500, () => {
            this.scene.start('GameOver', {
                gameMode: this.gameMode,
                difficulty: this.difficulty,
                character: this.selectedCharacter,
                wave: this.gameState.currentWave,
                time: Math.floor(this.gameState.currentTime),
                gold: this.gameState.currentGold,
                kills: this.gameState.totalEnemiesKilled
            });
        });
    }

    /**
     * Handle enemy death
     * @param {Object} data - Event data
     * @private
     */
    handleEnemyDeath(data) {
        this.gameState.totalEnemiesKilled++;
        this.gameState.currentEnemiesAlive--;

        // Drop coins
        const coinMultiplier = gameConfig.calculateCoinMultiplier();
        for (let i = 0; i < coinMultiplier; i++) {
            this.dropCoin(data.enemy.x, data.enemy.y);
        }

        // Check wave completion (Waves mode)
        if (this.gameMode === 'waves' && this.gameState.currentEnemiesAlive === 0) {
            this.completeWave();
        }
    }

    /**
     * Drop coin at position
     * @param {number} x - X position
     * @param {number} y - Y position
     * @private
     */
    dropCoin(x, y) {
        // Create coin (simplified for now)
        const coin = this.add.circle(x, y, 5, COLORS.GOLD);
        this.physics.add.existing(coin);
        coin.body.setVelocity(
            Phaser.Math.Between(-50, 50),
            Phaser.Math.Between(-50, 50)
        );
        coin.goldValue = 10;
        this.gameState.coins.add(coin);
    }

    /**
     * Get initial spawn interval
     * @returns {number} Milliseconds
     * @private
     */
    getInitialSpawnInterval() {
        return this.difficultyProgression.getEnemySpawnInterval(
            this.gameMode,
            0,
            this.difficulty
        );
    }

    /**
     * Get next boss spawn time
     * @returns {number} Time in seconds
     * @private
     */
    getNextBossSpawnTime() {
        if (this.gameMode === 'waves') {
            return 6; // Wave 6
        } else {
            return 60; // 60 seconds
        }
    }

    /**
     * Cleanup on scene shutdown
     */
    shutdown() {
        if (this.gameLoopTimer) {
            this.gameLoopTimer.destroy();
        }
        super.shutdown();
    }
}
