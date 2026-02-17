# SISTEMA DE PROGRESSÃO DE DIFICULDADE

## 📊 Resumo Executivo

O jogo aumenta de dificuldade gradualmente baseado em:
- **Tempo jogado** (modo Survival) ou **Fases** (modo Waves)
- **Dificuldade selecionada** (Easy, Hard, Hell)
- **Tamanho do mapa** (4 ou 8 pontos de spawn)

---

## 🗺️ CONFIGURAÇÃO DO MAPA

### Tamanho e Pontos de Spawn

```
SMALL (512x512)
├─ 0 pontos de spawn fixos
├─ Inimigos não surgem (futuro: spawn pelas bordas)
└─ Performance: Excelente

MEDIUM (768x768)
├─ 4 pontos de spawn
│  ├─ Top-left: (50, 50)
│  ├─ Top-right: (718, 50)
│  ├─ Bottom-left: (50, 718)
│  └─ Bottom-right: (718, 718)
├─ Limite máximo: Personagem sempre pode fugir
└─ Performance: Boa

LARGE (1024x768)
├─ 8 pontos de spawn
│  ├─ Cantos (4 pontos)
│  └─ Meio dos lados (4 pontos)
├─ Mais estratégico
└─ Performance: Adequada
```

---

## 🐛 INIMIGOS - TIPOS COMPORTAMENTAIS

### Tipo 1: ADVANCE ONLY (Somente Avança)
```
Comportamento:
├─ Move em linha reta em direção ao jogador
├─ Não para por obstáculos
├─ Velocidade: 50% da velocidade inicial do jogador
└─ Ataque: Apenas contato físico

Exemplos:
├─ GOBLIN (Tier 1)
├─ ZOMBIE (Tier 1)
└─ KNIGHT (Tier 3)

Estatísticas:
├─ HP: Baixo a Médio
├─ Ataque: Médio
├─ Velocidade: 0.8 - 1.1
└─ Ouro: 10-35
```

### Tipo 2: RANGED ATTACK (Ataque à Distância)
```
Comportamento:
├─ Move em direção ao jogador
├─ A cada 5 segundos dispara projetil(is)
├─ Projetil: Linha reta em direção ao jogador
├─ Velocidade projetil: 2/3 da velocidade inicial (1.33)
└─ Ataque: Contato + Projetil

Exemplos:
├─ SKELETON (Tier 1) - 1 projetil
├─ GOBLIN_ARCHER (Tier 2) - 2 projeteis
├─ MAGE (Tier 3) - 3 projeteis
└─ ELEMENTAL (Tier 4) - 4 projeteis

Estatísticas:
├─ HP: Baixo
├─ Ataque: Médio a Alto
├─ Velocidade: 1.0 - 1.3
└─ Ouro: 12-45
```

### Tipo 3: RUSH ATTACK (Avanço Rápido)
```
Comportamento:
├─ Move normalmente em direção ao jogador
├─ A cada 7 segundos: avança em DOBRO DA VELOCIDADE por 2 segundos
├─ Velocidade normal: metade do jogador (1.0)
├─ Velocidade rush: Dobro da velocidade normal (2.0)
└─ Ataque: Contato

Exemplos:
├─ WOLF (Tier 2) - Rush 2.6
├─ ORC (Tier 2) - Rush 1.8
├─ DEMON (Tier 3) - Rush 2.8
└─ IMP (Tier 4) - Rush 3.2

Estatísticas:
├─ HP: Médio
├─ Ataque: Médio a Alto
├─ Velocidade: 0.8 - 1.6
└─ Ouro: 20-40
```

---

## 📈 PROGRESSÃO DE INIMIGOS

### Timeline de Desbloqueio

```
SURVIVAL MODE (Baseado em tempo decorrido)

0s - 50s (Tier 1)
├─ GOBLIN
├─ ZOMBIE
└─ SKELETON

50s - 100s (Tier 1 + 2)
├─ Tier 1
├─ WOLF
├─ GOBLIN_ARCHER
└─ ORC

100s - 150s (Tier 1 + 2 + 3)
├─ Tier 1 + 2
├─ KNIGHT
├─ MAGE
└─ DEMON

150s+ (Tier 1 + 2 + 3 + 4)
├─ Todos anteriores
├─ GOLEM
├─ IMP
└─ ELEMENTAL
```

### WAVES MODE (Baseado em fases)

```
Wave 1-4 (Tier 1)
├─ GOBLIN
├─ ZOMBIE
└─ SKELETON

Wave 5-9 (Tier 1 + 2)
├─ Tier 1
├─ WOLF
├─ GOBLIN_ARCHER
└─ ORC

Wave 10-14 (Tier 1 + 2 + 3)
├─ Tier 1 + 2
├─ KNIGHT
├─ MAGE
└─ DEMON

Wave 15+ (Tier 1 + 2 + 3 + 4)
├─ Todos anteriores
├─ GOLEM
├─ IMP
└─ ELEMENTAL
```

---

## 🐛 CONTAGEM DE INIMIGOS

### Fórmula por Dificuldade

```
EASY:
├─ Base: 2 inimigos
└─ Incremento: +1.2 por fase/minuto

HARD:
├─ Base: 3 inimigos
└─ Incremento: +1.5 por fase/minuto

HELL:
├─ Base: 4 inimigos
└─ Incremento: +1.8 por fase/minuto

Exemplo (Waves Mode):
├─ Wave 1 (Hard): 3 inimigos
├─ Wave 5 (Hard): 3 + (5-1)*1.5 = 9 inimigos
├─ Wave 10 (Hard): 3 + (10-1)*1.5 = 16 inimigos
└─ Wave 15 (Hard): 3 + (15-1)*1.5 = 24 inimigos

Exemplo (Survival Mode):
├─ 0-60s (Hard): 3 inimigos
├─ 60-120s (Hard): 3 + 1*1.5 = 4-5 inimigos
├─ 120-180s (Hard): 3 + 2*1.5 = 6 inimigos
└─ 300s+ (Hard): 3 + 5*1.5 = 10+ inimigos
```

---

## 👑 CHEFES (BOSSES)

### Aparição

```
WAVES MODE:
├─ A cada 6 ondas
│  ├─ Wave 6 → Forest Guardian
│  ├─ Wave 12 → Stone Titan
│  ├─ Wave 18 → Infernal Lord
│  ├─ Wave 24 → Forest Guardian (ciclo)
│  └─ Wave 30 → Stone Titan
└─ 3 bosses em rotação

SURVIVAL MODE:
├─ A cada 60 segundos
│  ├─ 60s → Forest Guardian
│  ├─ 120s → Stone Titan
│  ├─ 180s → Infernal Lord
│  ├─ 240s → Forest Guardian (ciclo)
│  └─ 300s → Stone Titan
└─ 3 bosses em rotação
```

### Cálculo de Vida

```
WAVES MODE:
├─ Fórmula: Phase * 100% * baseMultiplier
├─ Wave 6: 6 * 100% = 600 HP
├─ Wave 12: 12 * 100% = 1200 HP
└─ Wave 18: 18 * 100% = 1800 HP

SURVIVAL MODE:
├─ Fórmula: Time (segundos) * 10% * baseMultiplier
├─ 60s: 60 * 10% = 600 HP
├─ 120s: 120 * 10% = 1200 HP
└─ 180s: 180 * 10% = 1800 HP

Boss Health Multipliers:
├─ Forest Guardian: 1.0x
├─ Stone Titan: 1.2x (20% mais vida)
└─ Infernal Lord: 1.5x (50% mais vida)
```

### Habilidades Especiais

```
4 Habilidades Possíveis (2 ou 3 selecionadas aleatoriamente):

1. DOUBLE HEALTH (Dobro de Vida)
   └─ Multiplica vida máxima por 2

2. RANGED TRIPLE (3 Projéteis Paralelos)
   ├─ A cada 5 segundos
   ├─ 3 projéteis em paralelo (espaçados por 20px)
   └─ Velocidade: 1.33 (2/3 velocidade jogador)

3. TRIPLE RUSH (Avanço Triplo)
   ├─ A cada 7 segundos
   ├─ Avança com TRIPLO de velocidade por 2 segundos
   └─ Velocidade: velocidadeBase * 3

4. DOUBLE SPEED (Dobro de Velocidade)
   └─ Velocidade de movimento multiplicada por 2
```

### Exemplo de Boss

```
Forest Guardian em Wave 6 (Hard):
├─ HP Calculado: 6 * 100% * 1.0 = 600 HP
├─ Habilidades Selecionadas: 2 aleatórias
│  ├─ Opção A: RANGED_TRIPLE + TRIPLE_RUSH
│  ├─ Opção B: DOUBLE_HEALTH + DOUBLE_SPEED
│  └─ Opção C: RANGED_TRIPLE + DOUBLE_SPEED
├─ Velocidade: 1.0 (metade do jogador)
├─ Ataque: 20
└─ Ouro: 100
```

---

## 📊 ESCALONAMENTO DE STATS

### Inimigos Normais

```
Sem Escalas Adicionais:
├─ Dificuldade já aplica multiplier
└─ Exemplo (Hard): HP x1.0, ATK x1.0

Com Progressão Temporal:
├─ Waves: +2% HP a cada wave, +1% ATK a cada wave
├─ Survival: +3% HP a cada 30s, +1.5% ATK a cada 30s
│
├─ Exemplo (Wave 10, Hard):
│  ├─ Base GOBLIN: 20 HP, 5 ATK
│  ├─ Dificuldade: 20 * 1.0 = 20 HP
│  ├─ Progressão: 20 * 1.02^9 = 24 HP
│  └─ Final: 24 HP, 5.5 ATK
│
└─ Exemplo (120s, Hard):
   ├─ Base GOBLIN: 20 HP, 5 ATK
   ├─ Dificuldade: 20 * 1.0 = 20 HP
   ├─ Progressão (4 intervals): 20 * 1.03^4 = 23 HP
   └─ Final: 23 HP, 5.5 ATK
```

### Bosses

```
Não aplicam escalas de dificuldade (já configvrados)
├─ Apenas a fórmula de vida baseada em wave/tempo
└─ Multipliers de habilidade são aplicados selecionadas
```

---

## ⏱️ INTERVALO DE SPAWN

### Base por Dificuldade

```
EASY:    400ms entre spawns
HARD:    300ms entre spawns
HELL:    250ms entre spawns
```

### Ajuste por Progressão

```
WAVES MODE:
├─ A cada wave: -10ms (até máximo de -100ms)
├─ Wave 1 (Hard): 300ms
├─ Wave 5 (Hard): 250ms
└─ Wave 10+ (Hard): 200ms

SURVIVAL MODE:
├─ A cada minuto: -20ms (até máximo de -150ms)
├─ 0-60s (Hard): 300ms
├─ 60-120s (Hard): 280ms
├─ 120-180s (Hard): 260ms
└─ 300s+ (Hard): 200ms
```

---

## 🔧 MECÂNICAS ESPECIAIS

### Dano por Contato

```
Mecânica:
├─ Jogador toca inimigo → leva dano
├─ Dano = HP restante do inimigo
└─ Após contato: inimigo recua

Exemplo:
├─ GOBLIN com 15 HP restantes toca jogador
├─ Jogador leva 15 dano
└─ GOBLIN recua 20 pixels

Knockback por Inimigo:
├─ GOBLIN: 20px
├─ WOLF: 30px
├─ KNIGHT: 40px
├─ GOLEM: 50px
└─ INFERNAL_LORD: 80px
```

### Movimento em Obstáculos

```
Comportamento:
├─ Inimigos continuam tentando se mover
├─ Ficam "presos" em obstáculos
├─ Não conseguem passar através
└─ Continue tentando mover em direção ao jogador
   (útil para ranged, que podem atirar mesmo presos)
```

---

## 📱 OTIMIZAÇÕES PARA MOBILE

```
Limites de Entidades:
├─ Máximo 50-100 inimigos simultâneos
├─ Máximo 100 moedas no screen
└─ FPS target: 60 (fallback 30)

Spawn Management:
├─ Usar object pooling para inimigos
├─ Reusar projeteis
└─ Destruir entidades fora do viewport
```

---

## 🎯 INTEGRAÇÃO NO GAMESCENE

```javascript
// Iniciar game
const gameMode = gameConfig.getGameMode();           // 'waves' ou 'survival'
const difficulty = gameConfig.getDifficulty();       // 'easy', 'hard', 'hell'
const mapSize = gameConfig.getMapSize();             // 'small', 'medium', 'large'

// Spawn points
const spawnPoints = difficultyProgression.getSpawnPoints(mapSize);

// Enemies loop
const currentPhase = this.currentWave || this.currentTime;
const enemyCount = difficultyProgression.calculateEnemyCount(
    gameMode, 
    currentPhase, 
    difficulty
);

// For each enemy
const enemyDef = getRandomEnemyDefinition(currentTime, currentWave, gameMode);
const scaledStats = difficultyProgression.getScaledEnemyStats(
    enemyDef,
    gameMode,
    currentPhase,
    difficulty
);

// Boss check
if (shouldBossSpawn(gameMode, currentPhase)) {
    const bossDef = getActiveBoss(gameMode, currentPhase);
    // Spawn boss with calculated health and selected abilities
}
```

---

**Status:** ✅ Sistema Completo  
**Implementação:** Pronta para integração em GameScene  
**Próximo:** GameStartScene → GameScene
