# SURVIVOR - CLEAN CODE ARCHITECTURE

## 📋 Visão Geral da Arquitetura

O projeto segue princípios de **Clean Code**, **SOLID** e **Design Patterns** para facilitar manutenção e escalabilidade.

```
src/
├── core/
│   ├── gameEngine.js          # Orquestrador principal
│   └── sceneManager.js         # Gerenciamento de cenas
├── entities/
│   ├── player.js               # Classe do jogador
│   ├── enemy.js                # Classe do inimigo
│   └── baseEntity.js           # Classe base abstrata
├── scenes/
│   ├── baseScene.js            # Classe base para cenas
│   ├── menuScene.js
│   ├── characterSelectScene.js
│   ├── gameScene.js
│   ├── upgradeScene.js
│   ├── gameOverScene.js
│   ├── statsScene.js
│   ├── settingsScene.js
│   └── howToPlayScene.js
├── services/
│   ├── storageManager.js       # Persistência de dados (Singleton)
│   ├── audioManager.js         # Gerenciamento de áudio (Singleton)
│   ├── difficultyManager.js    # Gerenciamento de dificuldade
│   └── upgradeService.js       # Lógica de upgrades
├── localization/
│   ├── i18n.js                 # Engine de internacionalização
│   └── translations.js         # Dicionários de múltiplos idiomas
├── constants/
│   ├── gameConstants.js        # Constantes e enums globais
│   └── eventBus.js             # Sistema de eventos
├── utils/
│   ├── assetGenerator.js       # Geração procedural de assets
│   ├── textureFactory.js       # Factory para texturas
│   ├── mathUtils.js            # Utilitários matemáticos
│   └── logger.js               # Sistema de logging
├── styles/
│   └── main.css
└── index.html
```

---

## 🏗️ Design Patterns Utilizados

### 1. **Singleton Pattern**
Garante uma única instância de serviços críticos.

**Classes:**
- `StorageManager` - Gerencia dados persistentes
- `AudioManager` - Gerencia som e música
- `I18n` - Sistema de internacionalização

```javascript
// Exemplo
class StorageManager {
    static instance = null;

    constructor() {
        if (StorageManager.instance) {
            return StorageManager.instance;
        }
        StorageManager.instance = this;
    }

    static getInstance() {
        if (!StorageManager.instance) {
            StorageManager.instance = new StorageManager();
        }
        return StorageManager.instance;
    }
}

// Uso
const storage = StorageManager.getInstance();
```

### 2. **Observer Pattern (Event Bus)**
Desacoplamento entre entidades através de eventos.

```javascript
// Emitir evento
eventBus.emit(GAME_EVENTS.ENEMY_DIED, { enemyId: 123 });

// Escutar evento
eventBus.on(GAME_EVENTS.ENEMY_DIED, (data) => {
    console.log('Inimigo morreu:', data);
});
```

### 3. **Factory Pattern**
Criação de objetos complexos de forma consistente.

```javascript
class UpgradeFactory {
    static createUpgrade(upgradeType) {
        const definition = UPGRADE_DEFINITIONS[upgradeType];
        return new Upgrade(definition);
    }
}
```

### 4. **Strategy Pattern**
Diferentes estratégias para comportamentos (dificuldades, IA).

```javascript
class DifficultyStrategy {
    constructor(difficultyLevel) {
        this.config = DIFFICULTY_LEVELS[difficultyLevel];
    }

    getEnemyHealth(baseHealth) {
        return baseHealth * this.config.enemyHealthMultiplier;
    }
}
```

### 5. **Template Method Pattern**
Estrutura comum para cenas com pontos de extensão.

```javascript
class BaseScene extends Phaser.Scene {
    create() {
        this.setupBackground();
        this.setupUI();
        this.setupInput();
        this.initialize(); // Implementado por subclasses
    }

    initialize() {
        // Sobrescrito por subclasses
    }
}
```

---

## 📐 Princípios SOLID

### S - Single Responsibility Principle
Cada classe tem uma única responsabilidade:

```javascript
// ✅ BOM: Cada classe tem um propósito claro
class Player extends BaseEntity {
    // Apenas responsável por lógica do jogador
}

class StorageManager {
    // Apenas responsável por persistência
}

// ❌ RUIM: Múltiplas responsabilidades
class GameManager {
    handlePlayerLogic() { }
    handleStorage() { }
    handleAudio() { }
}
```

### O - Open/Closed Principle
Aberto para extensão, fechado para modificação:

```javascript
// ✅ Extensível através de herança
class BaseEntity extends Phaser.Physics.Arcade.Sprite {
    takeDamage(damage) { }
}

class Player extends BaseEntity {
    takeDamage(damage) {
        super.takeDamage(damage);
        this.updateHealthBar();
    }
}
```

### L - Liskov Substitution Principle
Subclasses podem substituir classes base sem quebrar código:

```javascript
// ✅ Player e Enemy implementam mesma interface
class Player extends BaseEntity { }
class Enemy extends BaseEntity { }

// Podem ser usados intercambiavelmente em certos contextos
```

### I - Interface Segregation Principle
Interfaces específicas ao invés de genéricas:

```javascript
// ✅ Interfaces específicas
interface IDamageable {
    takeDamage(damage: number): void;
}

interface IMovable {
    move(x: number, y: number): void;
}

// Em vez de uma interface genérica
interface IEntity {
    takeDamage() { }
    move() { }
    attack() { }
    // ... muitos outros métodos
}
```

### D - Dependency Injection
Injetar dependências ao invés de criar internamente:

```javascript
// ✅ Injeção de dependência
class GameScene extends BaseScene {
    constructor(difficultyManager, upgradeService) {
        this.difficultyManager = difficultyManager;
        this.upgradeService = upgradeService;
    }
}

// ❌ Criação interna (acoplamento)
class GameScene extends BaseScene {
    constructor() {
        this.difficultyManager = new DifficultyManager();
    }
}
```

---

## 🎯 Convenções de Nomenclatura

### Arquivos e Pastas
```
src/
├── services/            # Serviços (camelCase)
├── constants/           # Constantes (snake_case para CONSTANTES)
├── entities/            # Entidades (PascalCase)
└── utils/               # Utilitários (camelCase)
```

### Classes
```javascript
// PascalCase para classes
class PlayerController { }
class UpgradeFactory { }
class StorageManager { }
```

### Métodos e Variáveis
```javascript
// camelCase para métodos e variáveis
class Player {
    takeDamage() { }
    getCurrentHealth() { }
    isAlive = true;
}
```

### Constantes
```javascript
// UPPER_SNAKE_CASE para constantes globais
const MAX_WAVE_NUMBER = 999;
const DEFAULT_PLAYER_SPEED = 100;
const STORAGE_KEYS = { /* ... */ };
```

### Eventos
```javascript
// Nomes descritivos com 'on' para handlers
eventBus.on(GAME_EVENTS.PLAYER_DIED, onPlayerDied);
eventBus.on(GAME_EVENTS.ENEMY_SPAWNED, onEnemySpawned);
```

---

## 📝 Documentação de Código

### JSDoc para todos os métodos públicos

```javascript
/**
 * Calculate damage considering difficulty
 * @param {number} baseDamage - Base damage value
 * @param {string} difficulty - Difficulty level key
 * @returns {number} Adjusted damage value
 * @throws {Error} If difficulty is invalid
 */
function calculateDamage(baseDamage, difficulty) {
    // Implementation
}
```

### Comentários inline apenas para lógica complexa

```javascript
// ✅ BOM: Apenas onde necessário
// Apply difficulty multiplier while preserving minimum values
const adjustedDamage = baseDamage * multiplier;

// ❌ RUIM: Comentários óbvios
let x = 10; // Set x to 10
```

---

## 🔄 Fluxo de Dados

### Estrutura de Eventos

```
User Input
    ↓
Input Handler (Scene)
    ↓
Emitir Evento (EventBus)
    ↓
Listeners (Services, Entities)
    ↓
Atualizar Estado
    ↓
Perseverar Dados (StorageManager)
    ↓
Renderizar (Phaser)
```

### Estado da Aplicação

```javascript
// Cada scene mantém seu próprio estado
class GameScene {
    constructor() {
        this.gameState = {
            currentWave: 1,
            currentGold: 0,
            currentTime: 0,
            difficulty: 'hard',
            player: null,
            enemies: []
        };
    }

    updateState(key, value) {
        this.gameState[key] = value;
        this.render();
    }
}
```

---

## 🧪 Testabilidade

### Código preparado para testes unitários

```javascript
// ✅ Fácil de testar (sem dependências Phaser)
class DamageCalculator {
    calculateCriticalDamage(baseDamage, criticalChance) {
        return Math.random() < criticalChance ? baseDamage * 2 : baseDamage;
    }
}

// Teste
test('Critical damage doubles base damage', () => {
    const calculator = new DamageCalculator();
    const damage = calculator.calculateCriticalDamage(10, 1.0);
    expect(damage).toBe(20);
});
```

---

## 🔐 Privacidade e Encapsulamento

```javascript
class Player extends BaseEntity {
    #health = 100; // Private field
    #attackCooldown = 0;

    /**
     * Get current health (read-only)
     * @returns {number}
     */
    getHealth() {
        return this.#health;
    }

    /**
     * Take damage (controlled access)
     * @param {number} damage
     */
    takeDamage(damage) {
        this.#health = Math.max(0, this.#health - damage);
    }

    // Private methods
    #resetAttackCooldown() {
        this.#attackCooldown = 0;
    }
}
```

---

## 🚀 Otimizações de Performance

### Object Pooling

```javascript
class EnemyPool {
    constructor(initialSize = 20) {
        this.available = [];
        this.inUse = new Set();

        for (let i = 0; i < initialSize; i++) {
            this.available.push(new Enemy());
        }
    }

    acquire() {
        let enemy = this.available.pop();
        if (!enemy) {
            enemy = new Enemy();
        }
        this.inUse.add(enemy);
        return enemy;
    }

    release(enemy) {
        this.inUse.delete(enemy);
        enemy.reset();
        this.available.push(enemy);
    }
}
```

### Lazy Loading

```javascript
class GameScene {
    async preload() {
        // Apenas carregar assets necessários
        if (this.difficulty === 'HELL') {
            await this.loadHellThemeAssets();
        }
    }
}
```

---

## 📦 Versionamento

Siga **Semantic Versioning** (MAJOR.MINOR.PATCH):

```
1.0.0 - Release inicial
1.0.1 - Bugfix
1.1.0 - Nova feature (backwards compatible)
2.0.0 - Breaking changes
```

---

## 🔍 Checklist de Code Review

- [ ] Todos os métodos têm JSDoc
- [ ] Sem código comentado desnecessário
- [ ] Sem console.log em produção
- [ ] Seguir convenções de nomenclatura
- [ ] Sem magic numbers (usar constantes)
- [ ] Tratamento de erros apropriado
- [ ] Performance considerada
- [ ] Testes unitários para lógica complexa

---

## 📚 Padrões de Erro Handling

```javascript
class GameService {
    /**
     * Load game with error handling
     * @throws {GameLoadError} If game fails to load
     */
    async loadGame() {
        try {
            const data = storageManager.getGameStats();
            if (!this.validateGameData(data)) {
                throw new GameLoadError('Invalid game data');
            }
            return data;
        } catch (error) {
            logger.error('Failed to load game:', error);
            throw new GameLoadError(`Game load failed: ${error.message}`);
        }
    }
}
```

---

**Última Atualização**: Fevereiro 2026  
**Versão**: 1.0
