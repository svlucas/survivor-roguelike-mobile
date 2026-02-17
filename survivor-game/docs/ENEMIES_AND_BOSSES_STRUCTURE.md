# INIMIGOS E CHEFES - SISTEMA COMPLETO

## 📋 Resumo de Inimigos

O jogo terá inimigos variados que aparecem conforme configuração do jogador. Você descreverá os detalhes de cada um em um próximo momento.

Para now, aqui está a **estrutura base** que será usada:

---

## 🏗️ Estrutura de Inimigo

```javascript
ENEMY_TYPE: {
    id: 'enemy_type',
    labelKey: 'enemy.enemyType',      // i18n
    baseHealth: 25,                    // HP base
    baseAttack: 5,                     // Dano por ataque
    baseSpeed: 2.5,                    // Velocidade
    baseGold: 15,                      // Ouro ao derrotar
    icon: '🐺',                        // Emoji visual
    
    // Comportamento
    attackCooldown: 800,               // ms entre ataques
    attackRange: 40,                   // px para atacar
    detectionRange: 200,               // px para notar jogador
    size: 32,                          // pixels (sprites)
    
    // Dificuldade (multiplicadores por dificuldade)
    difficultyScaling: {
        easy: {
            healthMult: 0.7,
            attackMult: 0.6
        },
        hard: {
            healthMult: 1.0,
            attackMult: 1.0
        },
        hell: {
            healthMult: 1.5,
            attackMult: 1.4
        }
    },
    
    // Comportamento de IA
    ai: 'basic_follow',                // Tipo de IA
    
    // Características especiais
    isBoss: false,                     // É chefe?
    canDropMultipleCoins: true,        // Afetado por coin randomness?
    specialAttacks: [],                // Ataques especiais
    immunities: []                     // Imunidades (futuro)
}
```

---

## 🐛 Inimigos Planejados

**Nota:** Detalhes completos virão depois. Por enquanto, aqui está a lista:

### Tier 1 - Básico (Aparece desde Wave 1)
```
1. GOBLIN 🟢
   └─ Pequeno, rápido, fraco
   
2. WOLF 🟤
   └─ Médio, ágil, ataque normal
   
3. SKELETON ☠️
   └─ Médio, lento, resistente
```

### Tier 2 - Intermediário (A partir de Wave ~5)
```
4. ORC 🟫
   └─ Grande, forte, ataque pesado
   
5. KNIGHT 🛡️
   └─ Muito resistente, protegido
   
6. GOLEM 🪨
   └─ Lentíssimo, extremamente tanque
```

### Tier 3 - Avançado (A partir de Wave ~10)
```
7. IMP 👹
   └─ Pequeno, muito rápido, ataque especial
   
8. DEMON 😈
   └─ Médio-grande, forte, ataque duplo
   
9. ELEMENTAL ⚡
   └─ Médio, rápido, ataque de área
```

### Bosses 👑 (Wave 5, 10, 15, 20...)
```
10. FOREST GUARDIAN (Boss - Wave 5)
    └─ Boss da floresta, ataque com múltiplos projéteis
    
11. STONE TITAN (Boss - Wave 10)
    └─ Boss de pedra, muito tanque, shockwave
    
12. FIRE DEMON LORD (Boss - Wave 15+)
    └─ Boss final, múltiplos ataques especiais
```

---

## 🎯 Sistema de Boss

### Características:
```
├─ HP significantemente maior
├─ Ataques mais poderosos
├─ Pode ter múltiplos ataques especiais
├─ Mais lento (menos rápido que normais)
├─ Muito mais ouro ao derrotar
├─ Pode ter minions/adds
└─ Partículas/efeitos especiais
```

### Exemplo de Boss Structure:
```javascript
FOREST_GUARDIAN: {
    id: 'forest_guardian',
    labelKey: 'boss.forestGuardian',
    icon: '👹',
    
    // Stats amplificados
    baseHealth: 500,                   // Muito maior
    baseAttack: 25,                    // Maior
    baseSpeed: 1.5,                    // Mais lento
    baseGold: 500,                     // Muito mais
    
    // Boss specifics
    isBoss: true,
    hasSpecialAttacks: true,
    specialAttacks: [
        'multi_projectile',            // Dispara múltiplos projéteis
        'shockwave',                   // Onda de choque
        'healing'                      // Se cura
    ],
    
    // Comportamento
    ai: 'boss_pattern',
    attackCooldown: 1000,
    attackRange: 80,
    
    // Fase 2 (opcional)
    hasPhases: true,
    phases: [
        {
            healthThreshold: 100,      // 100% HP
            behavior: 'normal'
        },
        {
            healthThreshold: 50,       // 50% HP
            behavior: 'aggressive',    // Mais agressivo
            increasedAttackSpeed: 1.5
        }
    ]
}
```

---

## 🎲 Spawning de Inimigos

### Waves Mode:

```
Wave 1
├─ Apenas Tier 1 (GOBLIN, WOLF, SKELETON)
├─ Quantidade: 3 (EASY), 3 (HARD), 4 (HELL)
└─ Sem Boss

Wave 5
├─ Tier 1 + início de Tier 2
├─ Quantidade: ~7 (EASY), ~7 (HARD), ~9 (HELL)
└─ PRIMEIRO BOSS: Forest Guardian

Wave 10
├─ Tier 1 + Tier 2 + início Tier 3
├─ Quantidade: ~12 (EASY), ~15 (HARD), ~19 (HELL)
└─ SEGUNDO BOSS: Stone Titan

Wave 15
├─ Todos os Tier 1 + 2 + 3
├─ Quantidade: ~18 (EASY), ~23 (HARD), ~30 (HELL)
└─ TERCEIRO BOSS: Fire Demon Lord

Wave 20+
├─ Random de todos
├─ Quantidade: 3 + (wave-1) * scaling[dificulty]
└─ Boss a cada 5 ondas

Boss Pattern:
├─ Wave 5 → Forest Guardian
├─ Wave 10 → Stone Titan
├─ Wave 15 → Fire Demon Lord
├─ Wave 20 → Forest Guardian (novamente)
└─ etc... (ciclo)
```

### Survival Mode:

```
0-60s
├─ Apenas Tier 1
├─ Spawn lento
└─ Quantidade: 1-2 inimigos

60-300s (até 5min)
├─ Tier 1 + Tier 2
├─ Spawn moderado
└─ Quantidade aumenta gradualmente

300s+ (5min+)
├─ Todos os Tiers
├─ Spawn rápido
├─ Quantidade constante e alta
└─ Bosses aparecem raramente

Scaling:
├─ A cada 60s: +10% quantidade
├─ A cada 120s: +1 tipo de inimigo
└─ Sem limite máximo (fica impossível depois)
```

---

## 🎨 Implementação Base de Inimigo

Quando você descrever os detalhes, usaremos esta classe base:

```javascript
class Enemy extends BaseEntity {
    constructor(scene, x, y, type, enemyConfig) {
        super(scene, x, y, `enemy_${type}`, enemyConfig);
        
        this.type = type;
        this.enemyConfig = enemyConfig;
        this.isBoss = enemyConfig.isBoss || false;
        
        // AI
        this.detectionRange = enemyConfig.detectionRange;
        this.attackRange = enemyConfig.attackRange;
        this.attackCooldown = enemyConfig.attackCooldown;
        this.lastAttackTime = 0;
        
        // Special
        this.specialAttacks = enemyConfig.specialAttacks || [];
        this.currentPhase = 0;
        
        this.setupAI();
    }
    
    setupAI() {
        // Implementar baseado em enemyConfig.ai
    }
    
    update(player) {
        if (!this.active) return;
        
        // AI logic
        this.followPlayer(player);
        this.checkAttack(player);
    }
    
    followPlayer(player) {
        const dist = Phaser.Math.Distance.Between(
            this.x, this.y, player.x, player.y
        );
        
        if (dist < this.detectionRange) {
            this.moveTowards(player.x, player.y);
        }
    }
    
    checkAttack(player) {
        const dist = Phaser.Math.Distance.Between(
            this.x, this.y, player.x, player.y
        );
        
        if (dist < this.attackRange && this.canAttack()) {
            this.attack(player);
        }
    }
    
    canAttack() {
        return this.scene.time.now - this.lastAttackTime >= this.attackCooldown;
    }
    
    attack(player) {
        this.lastAttackTime = this.scene.time.now;
        player.takeDamage(this.getAttack());
    }
    
    // Boss specific
    executeSpecialAttack(attackType, player) {
        // Implementar ataques especiais
    }
    
    checkPhaseChange() {
        // Se boss, verificar se muda de fase
    }
}
```

---

## 📝 Próxima Tarefa

Você descreverá para cada inimigo (1-12):

```
INIMIGO_NOME:
├─ Descrição (estilo visual, comportamento)
├─ Stats Base (HP, ATK, SPD)
├─ Ataque (tipo, forma, dano)
├─ Movimento (padrão, evasão)
├─ Aparência (cor, tamanho, sprite hints)
├─ Detalhes Especiais
│  ├─ Ataques especiais (se boss)
│  ├─ Minions (se boss)
│  ├─ Fases (se boss)
│  └─ Comportamentos únicos
├─ Quando Aparece (wave mínima, configuração)
└─ Balanço (dificuldade vs reward)
```

---

## 🎯 Uso em GameScene

```javascript
// Instanciar inimigo aleatório
const availableEnemies = gameConfig.getAvailableEnemies();
const randomType = Phaser.Utils.Array.GetRandom(availableEnemies);
const enemyDef = ENEMY_DEFINITIONS[randomType];

const enemy = new Enemy(
    this,
    spawnX,
    spawnY,
    randomType,
    {
        maxHealth: enemyDef.baseHealth * difficultyMult.health,
        attack: enemyDef.baseAttack * difficultyMult.attack,
        speed: enemyDef.baseSpeed,
        // ... resto da config
    }
);

// No game loop
enemy.update(this.player);

// Ao morrer
enemy.die();  // Já existe em BaseEntity
// → Dropa moeda
// → Remove de lista
// → CheckAchievements
```

---

## 🗂️ Próximos Arquivos

Quando você descrever os inimigos:

1. **enemyDefinitions.js** - Todas as 12 definições
2. **Atualizar powerUpDefinitions.js** - Efeitos contra inimigos específicos
3. **Atualizar gameScene.js** - Spawning logic
4. **Atualizar gameConstants.js** - Adicionar ENEMY_DEFINITIONS

---

**Próximo Passo:** Você descreve os 12 inimigos e bosses  
**Timeline:** Quando você estiver pronto 👍
