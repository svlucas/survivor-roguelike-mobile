# SURVIVOR - SISTEMA DE GAMEPLAY COMPLETO

## 🎮 Fluxo Principal de Jogo

```
MENU
  ↓
[NEW GAME]
  ↓
[1] SETTINGS/CUSTOMIZATION
  ├─ Difficulty (Easy, Hard, Hell)
  ├─ Game Mode (Waves or Survival)
  ├─ Map Size (Small, Medium, Large)
  └─ Confirm
  ↓
[2] CHARACTER SELECT
  ├─ Warrior
  ├─ Mage
  └─ Assassin
  ↓
[3] GAME START
  ├─ Generate Map (with optional obstacles)
  ├─ Spawn Player
  ├─ Spawn Enemies (Wave 1 or Survival Mode)
  └─ Loop:
     ├─ Player Movement
     ├─ Auto-attacks Closest Enemy
     ├─ Coin Collection
     ├─ Enemy Spawning (Waves or Continuous)
     ├─ Upgrade Selection (Waves Mode only)
     └─ Game Over / Continue
  ↓
GAME OVER
  ├─ Display Stats
  ├─ Save Progress
  └─ Return to Menu
```

---

## 🏗️ Arquitetura de Jogo

### Scenes Necessárias:

```
MenuScene ✓
├─ CharacterSelectScene ✓
├─ SettingsScene ✓
├─ StatsScene ✓
├─ HowToPlayScene ✓
├─ CreditsScene ✓
├─ AchievementsScene ✓
│
├─ GameStartScene (NEW)
│  └─ Dificuldade, Modo, Tamanho Mapa
│
└─ GameScene (NEW)
   ├─ Gameplay Core
   ├─ Wave Manager / Survival Timer
   ├─ Upgrade Selection (Waves Only)
   └─ Game Over
```

---

## 📊 Detalhes do Sistema

### 1. PRÉ-JOGO: GameStartScene

Antes de entrar no gameplay, o jogador configura:

#### A) Dificuldade (Obrigatório)
```
EASY
├─ Inimigos 30% mais fracos (HP x0.7, ATK x0.6)
├─ Spawn delay: 400ms
├─ Recompensas: 0.8x ouro
└─ Inimigos por onda: 3 + (wave - 1) * 1.3

HARD (Default)
├─ Inimigos normais (HP x1.0, ATK x1.0)
├─ Spawn delay: 300ms
├─ Recompensas: 1.0x ouro
└─ Inimigos por onda: 3 + (wave - 1) * 1.5

HELL
├─ Inimigos 50% mais fortes (HP x1.5, ATK x1.4)
├─ Spawn delay: 250ms
├─ Recompensas: 1.5x ouro
└─ Inimigos por onda: 4 + (wave - 1) * 1.8
```

#### B) Modo de Jogo (Obrigatório)
```
WAVES
├─ Ondas definidas de inimigos
├─ Seleção de upgrades entre ondas
├─ Meta: Sobreviver o máximo de ondas
└─ Contador de onda (1, 2, 3...)

SURVIVAL
├─ Fluxo contínuo de inimigos
├─ SEM seleção de upgrades
├─ Meta: Sobreviver o máximo de tempo
└─ Timer: 0:00, 1:23, 5:45...
```

#### C) Tamanho do Mapa (Obrigatório)
```
SMALL
├─ Tamanho: 512x512
├─ Obstáculos: Nenhum
├─ Ideal para: Ação rápida, mobile
└─ Performance: Excelente

MEDIUM
├─ Tamanho: 768x768
├─ Obstáculos: ~8% do mapa (randômicos)
├─ Ideal para: Equilíbrio
└─ Performance: Boa

LARGE
├─ Tamanho: 1024x768
├─ Obstáculos: ~15% do mapa (randômicos)
├─ Ideal para: Estratégia
└─ Performance: Adequada
```

---

### 2. GAMEPLAY: GameScene

#### Movimento do Jogador
```
Input:
├─ Desktop: WASD / Arrow Keys
├─ Mobile: Touch screen (drag)
└─ Controller: D-Pad / Analog Stick

Mecânica:
├─ Movimento contínuo na direção pressionada
├─ Sem aceleração/desaceleração (movimento imediato)
├─ Colisão com obstáculos (bounce ou stop)
├─ Colisão com bordas do mapa (bounce)
└─ Velocidade = Stats.speed * 80 (pixels/segundo)
```

#### Ataque Automático
```
Regra:
├─ Encontra inimigo vivo mais próximo
├─ Se distância < 100px AND cooldown recarregado
├─ Dispara projetil em linha reta
└─ Coloca cooldown (base 500ms)

Projetil:
├─ Origem: Centro do personagem
├─ Direção: Direta do jogador ao inimigo
├─ Velocidade: 300 pixels/segundo
├─ Dano: Stats.attack
├─ Colisão: Primeira colisão destrói projetil
└─ Efeito: Inimigo leva dano
```

#### Coleta de Moedas
```
Mecanismo:
├─ Inimigo derrotado deixa cair moeda
├─ Moeda no chão ativa física (simples círculo)
├─ Sobreposição com jogador = coleta automática
└─ Feedback: Som + animação de coleta

Drop Randomness (Configurável 0-100%):
├─ Base: 1 moeda por inimigo
├─ Chance extra = coinDropRandomness
│  ├─ 50% default
│  ├─ 0% = sempre 1 moeda
│  └─ 100% = até 3 moedas frequentemente
└─ Fórmula: random() * 100 < randomness%

Coleta com Power-ups:
├─ Collection Area (Max 5 stacks)
│  └─ Cada stack = +1 unidade de raio
├─ Raio padrão: 30px
└─ Raio máximo: 80px (padrão + 5 stacks * 10)
```

---

### 3. SISTEMA DE POWER-UPS

#### 11 Power-ups Disponíveis:

```
1. HEALTH RESTORE (❤️)
   └─ Recupera 20% da vida máxima
      └─ Empilhável

2. HEALTH REGEN (💚)
   └─ Recupera 1% de vida a cada 5 segundos por 2 minutos
      └─ Empilhável (múltiplas regen ativas)

3. COLLECTION AREA (🎯)
   └─ Aumenta área de coleta de moedas em 1 unidade
      └─ Máximo: 5 stacks
      └─ Empilhável

4. ATTACK SPEED (⚡)
   └─ Reduz cooldown de ataque em 50ms
      └─ Mínimo: 333ms (3 ataques/segundo)
      └─ Base: 500ms (2 ataques/segundo)
      └─ Empilhável

5. PROJECTILE REAR (🔄)
   └─ Segundo projetil disparado em direção oposta
      └─ Não empilhável (exclusivo)

6. PROTECTIVE SPHERE (🌀)
   └─ Esferas orbitando o jogador
      └─ Máximo: 8 esferas
      └─ Dano ao toque de inimigos
      └─ Empilhável

7. DAMAGE BOOST (💥)
   └─ Aumenta dano em 50%
      └─ Cap: Não pode ser > HP do inimigo mais forte
      └─ Empilhável

8. SECONDARY ATTACK (🎯)
   └─ Segundo ataque imediatamente após o principal
      └─ Não empilhável (exclusivo)

9. TEMPORARY SHIELD (🛡️)
   └─ Invulnerabilidade por 10 segundos
      └─ Empilhável (até 40 segundos)

10. PROJECTILE SIDES (↔️)
    └─ Dois projeteis laterais perpendiculares ao principal
       └─ Não empilhável (exclusivo)

11. REVIVE (🔃)
    └─ Uma vida extra (morre uma vez e continua)
       └─ Não empilhável (exclusivo)
```

#### Seleção de Power-ups

**Waves Mode (Entre ondas):**
```
Gatilho:
└─ Ao completar onda (todos inimigos derrotados)

Apresentação:
├─ Pausa o jogo
├─ 3 cards com power-ups aleatórios
└─ Jogador escolhe 1

Randomização:
├─ Seleciona 3 de N power-ups disponíveis
├─ Respeita configuração do jogador
│  └─ Se PROJECTILE_REAR desabilitado, não aparece
└─ Cada execução diferente
```

**Survival Mode:**
```
└─ SEM seleção de power-ups
   └─ Jogador não ganha poder-ups progressivos
   └─ Joga com stats base do personagem
```

---

### 4. GERENCIAMENTO DE ONDAS (Waves Mode)

#### Estrutura por Onda

```
Wave 1
├─ Inimigos: 3 (EASY), 3 (HARD), 4 (HELL)
├─ Tipos: Aleatório entre disponíveis
├─ Boss: Não
└─ Recompensa: 10-25 ouro por inimigo

Wave 5
├─ Inimigos: ~7 (EASY), ~7 (HARD), ~9 (HELL)
└─ Boss: Não

Wave 10
├─ Inimigos: ~12 (EASY), ~15 (HARD), ~19 (HELL)
└─ Boss: Sim (1 chefe)

Wave 20
├─ Inimigos: ~22 (EASY), ~28 (HARD), ~37 (HELL)
└─ Boss: Sim (2 chefes?)

Wave N
├─ Inimigos: 3 + (N-1) * scaling[difficulty]
└─ Boss: Cada 5 ondas (ondas 5, 10, 15, 20...)
```

#### Incremento por Dificuldade

```
EASY:   +1.3 inimigos por onda
HARD:   +1.5 inimigos por onda
HELL:   +1.8 inimigos por onda
```

---

### 5. MODO SURVIVAL

#### Características

```
Fluxo:
├─ Inimigos surgem continuamente
├─ Sem ondas definidas
├─ Sem seleção de upgrades
├─ Timer de sobrevivência aumenta
└─ Dificuldade aumenta ao longo do tempo

Progressão:
├─ 0-60s: Inimigos básicos, quantidade baixa
├─ 60-300s: Inimigos mais fortes, mais quantidade
├─ 300s+: Onda constante, muito forte
└─ Cada minuto: +10% quantidade de inimigos

Objetivo:
└─ Sobreviver o máximo de tempo
   └─ Tempo = pontuação final
   └─ Tempo = recompensa ouro
```

---

### 6. DETECÇÃO DE COLISÃO & DANO

#### Jogador vs Inimigo
```
└─ Se distância < 40px por 0.8s
   └─ Inimigo ataca (causa dano)
   └─ Jogador leva dano
   └─ Feedback: Flash vermelho

Morte do Jogador:
├─ Se HP <= 0
├─ E não tem REVIVE ativo
└─ Game Over
```

#### Projetil vs Inimigo
```
Detecção:
└─ Se projetil toca inimigo

Efeito:
├─ Projetil desaparece
├─ Inimigo leva dano
├─ Criar feedback visual (splash)
└─ Drop moeda se inimigo morreu
```

#### Esfera Protetora vs Inimigo
```
Detecção:
└─ Se esfera toca inimigo

Efeito:
├─ Inimigo leva dano
├─ Esfera continua orbitando
└─ Cooldown antes de danificar novamente
```

---

### 7. GAME OVER

#### Condição
```
└─ Jogador HP <= 0 E sem revive disponível
```

#### Tela de Game Over
```
Exibir:
├─ Modo: Waves ou Survival
├─ Dificuldade: Easy/Hard/Hell
├─ Personagem: Warrior/Mage/Assassin
│
├─ Se Waves:
│  ├─ Ondas Alcançadas: 25
│  ├─ Inimigos Derrotados: 127
│  ├─ Ouro Coletado: 1,250
│  └─ Tempo: 12:34
│
└─ Se Survival:
   ├─ Tempo Sobrevivido: 5:47
   ├─ Inimigos Derrotados: 89
   ├─ Ouro Coletado: 856
   └─ Ranking: Posição no leaderboard (futuro)

Botões:
├─ Continue / New Game
└─ Back to Menu
```

#### Salvar Progresso
```
Atualizar:
├─ storageManager.addGold(collectedGold)
├─ storageManager.setBestWave(waveReached)
├─ storageManager.addKills(enemiesDefeated)
├─ storageManager.addGame()
├─ storageManager.addPlaytime(timePlayed)
└─ achievementManager.checkAchievements(stats)
```

---

## 🔧 Implementação - Order de Prioridade

### FASE 1: Core Gameplay (Essencial)
- [ ] GameStartScene (Dificuldade, Modo, Mapa)
- [ ] GameScene (Básico)
- [ ] Player Movement
- [ ] Auto-attack (projetil reto)
- [ ] Enemy Spawning
- [ ] Coin Drop & Collection
- [ ] Game Over

**Tempo:** 3-4 dias

### FASE 2: Power-ups System
- [ ] Power-up Definitions
- [ ] Power-up Selection UI
- [ ] 11 Power-ups Implementation
- [ ] Exclusive Power-up Logic

**Tempo:** 2-3 dias

### FASE 3: Wave System (Waves Mode)
- [ ] Wave Manager
- [ ] Progressive Difficulty
- [ ] Boss Spawning (Waves)

**Tempo:** 2 dias

### FASE 4: Survival Mode
- [ ] Survival Timer
- [ ] Continuous Spawning
- [ ] Difficulty Scaling Over Time

**Tempo:** 1-2 dias

### FASE 5: Polish & Balance
- [ ] Visual Feedback (animations, particles)
- [ ] Sound Effects
- [ ] Balancing stats
- [ ] Performance optimization

**Tempo:** 2-3 dias

---

## 📱 Mobile Optimization

```
UI Considerations:
├─ Botões grandes (mín 40x40px)
├─ Texto legível em telas pequenas
├─ Sem hover effects (mobile não tem hover)
└─ Touch-friendly (50px de padding entre elementos)

Performance:
├─ Max 50-100 inimigos simultâneos
├─ Max 100 moedas no screen
├─ 60 FPS target (30 FPS fallback)
└─ Draw call optimization
```

---

**Status:** ✅ Design Complete  
**Próximo:** Implementar GameStartScene
