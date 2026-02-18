# SISTEMA DE ASSETS E SPRITES EXTERNOS

## 📁 Estrutura de Diretórios de Assets

```
projeto/
├── src/
│   └── ... (código)
│
└── assets/                          ← ADICIONAR SPRITES AQUI
    ├── sprites/
    │   ├── players/
    │   │   ├── warrior.png
    │   │   ├── mage.png
    │   │   └── assassin.png
    │   │
    │   ├── enemies/
    │   │   ├── goblin.png
    │   │   ├── zombie.png
    │   │   ├── skeleton.png
    │   │   ├── wolf.png
    │   │   ├── goblin_archer.png
    │   │   ├── orc.png
    │   │   ├── knight.png
    │   │   ├── mage.png
    │   │   ├── demon.png
    │   │   ├── golem.png
    │   │   ├── imp.png
    │   │   └── elemental.png
    │   │
    │   ├── bosses/
    │   │   ├── forest_guardian.png
    │   │   ├── stone_titan.png
    │   │   └── infernal_lord.png
    │   │
    │   ├── projectiles/
    │   │   ├── projectile_basic.png
    │   │   ├── projectile_ranged.png
    │   │   └── projectile_boss.png
    │   │
    │   └── effects/
    │       ├── effect_hit.png
    │       ├── effect_death.png
    │       ├── effect_heal.png
    │       ├── effect_levelup.png
    │       ├── particle_blood.png
    │       ├── particle_magic.png
    │       └── particle_gold.png
    │
    ├── backgrounds/
    │   ├── tileset_grass.png
    │   ├── tileset_stone.png
    │   └── tileset_lava.png
    │
    └── ui/
        ├── ui_heart.png
        ├── ui_sword.png
        ├── ui_shield.png
        ├── ui_coin.png
        └── ui_upgrade_bg.png
```

---

## 🎨 Especificações de Sprites

### **Players (Personagens)**
```
Nome arquivo: [warrior|mage|assassin].png
Tamanho recomendado: 40x40 pixels (GAME_CONFIG.PLAYER_SIZE)
Formato: PNG com transparência (RGBA)
Animação: Estática ou sprite sheet simples
Cores:
├─ Warrior: Dourado (0xc9b037)
├─ Mage: Azul (0x3498db)
└─ Assassin: Vermelho (0xe94560)
```

### **Enemies (Inimigos)**
```
Nome arquivo: [enemy_id].png
Tamanho recomendado: 32x48 pixels (ou conforme enemyDef.size)
Formato: PNG com transparência
Animação: Opcional (frame-based ou sprite sheet)
Exemplo:
├─ goblin.png: 32x32
├─ zombie.png: 32x32
├─ skeleton.png: 32x32
├─ wolf.png: 40x40
├─ orc.png: 48x48
├─ golem.png: 56x56
└─ etc...

Cores base (para fallback procedural):
├─ Goblin: Verde (0x52b788)
├─ Wolf: Marrom (0x6f4e37)
├─ ORC: Verde Escuro (0x2d6a4f)
├─ Skeleton: Branco (0xf8f9fa)
└─ ... (definidas em ENEMY_DEFINITIONS)
```

### **Bosses**
```
Nome arquivo: [boss_id].png
Tamanho recomendado: 64x64 pixels
Formato: PNG com transparência
Animação: Sprite sheet para múltiplas fases (opcional)
Bosses:
├─ forest_guardian.png
├─ stone_titan.png
└─ infernal_lord.png

Cor procedural: Magenta (0xff00ff)
```

### **Projectiles (Projéteis)**
```
Nome arquivo: projectile_[type].png
Tamanho recomendado: 8x8 pixels
Formato: PNG com transparência
Tipos:
├─ projectile_basic.png (amarelo 0xffff00)
├─ projectile_ranged.png (amarelo 0xffff00)
└─ projectile_boss.png (roxo 0xff00ff)

Forma: Circular ou quadrada pequena
```

### **Effects (Efeitos)**
```
Nome arquivo: effect_[type].png ou particle_[type].png
Tamanho: Variável (12x12 até 32x32)
Formato: PNG com transparência
Tipos:
├─ effect_hit.png (explosão verde)
├─ effect_death.png (caveira/explosão)
├─ effect_heal.png (coração)
├─ effect_levelup.png (estrela)
├─ particle_blood.png (gota vermelha)
├─ particle_magic.png (raio/magia)
└─ particle_gold.png (moeda)

Animação: Podem ser sprite sheets para animação de morte, cura, etc.
```

---

## 🎯 Como Adicionar Sprites Externos

### **Opção 1: Adicionar Assets Existentes**

1. **Prepare os arquivos de imagem:**
   ```
   assets/sprites/players/warrior.png
   assets/sprites/enemies/goblin.png
   assets/sprites/bosses/forest_guardian.png
   ... etc
   ```

2. **AssetManager carregará automaticamente:**
   ```javascript
   // Em qualquer scene com preload:
   assetManager.preloadAssets(this); // Automaticamente carrega tudo
   ```

3. **Usar sprites no jogo:**
   ```javascript
   // Player criado automaticamente com sprite
   const player = new Player(scene, x, y, 'WARRIOR', config);
   
   // Enemy criado automaticamente com sprite
   const enemy = new Enemy(scene, x, y, 'goblin', config);
   
   // Projectile criado automaticamente
   const proj = new Projectile(scene, x, y, targetX, targetY, config);
   ```

### **Opção 2: Usar Fallback Procedural**

Se um sprite não existir, o AssetManager **gera automaticamente** um sprite procedural:

```javascript
// Se asset não encontrado:
const assetKey = assetManager.getAssetOrFallback(
    scene,
    'enemy_goblin',
    (s, key) => assetManager.generateEnemySprite(s, key)
);

// Resultado: Sprite gerado proceduralmente se arquivo não existir
```

### **Opção 3: Customizar Caminhos de Assets**

```javascript
// Mudar diretório padrão:
assetManager.setAssetPath('sprites', 'my_assets/sprites/');
assetManager.setAssetPath('backgrounds', 'my_assets/backgrounds/');

// AssetManager buscará em:
// my_assets/sprites/players/warrior.png
// my_assets/backgrounds/tileset_grass.png
```

---

## 🔄 Fluxo de Carregamento de Assets

```
Scene.create()
    ↓
assetManager.preloadAssets(scene)
    ├─ preloadPlayerSprites()
    ├─ preloadEnemySprites()
    ├─ preloadProjectileSprites()
    ├─ preloadEffectSprites()
    ├─ preloadBackgroundTiles()
    └─ preloadUISprites()
        ↓
Para cada sprite:
├─ Tenta carregar from assets/
├─ Se encontrado: Adiciona à loadedAssets
└─ Se não encontrado: Adiciona ao tracker
    ↓
Scene.create() completa
    ↓
Classes criam entidades:
├─ Player criada com sprite
├─ Enemies criadas com sprites
├─ Projectiles criadas com sprites
└─ Se sprite não existe: Fallback procedural gerado
```

---

## 📋 Checklist de Sprites Necessários

### **Mínimo Viável (MVP):**
```
✓ warrior.png
✓ mage.png
✓ assassin.png
✓ goblin.png
✓ wolf.png
✓ orc.png
✓ projectile_basic.png
✓ coin sprite (gerado proceduralmente está OK)
```

### **Completo:**
```
✓ Todos 3 personagens
✓ Todos 9 inimigos normais
✓ Todos 3 bosses
✓ 3 tipos de projectiles
✓ Efeitos (hit, death, heal)
✓ Partículas
✓ Tilesets (opcional - pode usar cores sólidas)
✓ UI sprites (opcional - pode usar texto)
```

---

## 🎨 Procedural Fallback (Se não tiver sprites)

O jogo SEMPRE funciona mesmo sem sprites externos:

```javascript
// generatePlayerSprite() cria isto:
// ┌─────────────┐
// │ ██ ██ ██ ██ │  ← Head
// │ █     █   █ │  ← Eyes
// │ ██ █████ ██ │  ← Body + Arms
// │   ███████   │  ← Legs
// └─────────────┘

// generateEnemySprite() cria inimigos vermelhos similares

// generateProjectileSprite() cria círculo amarelo pequeno

// generateCoinSprite() cria círculo dourado com brilho
```

Todos com cores base definidas em `ENEMY_DEFINITIONS` e `CHARACTER_STATS`.

---

## 🖼️ Exemplo: Adicionar Sprite Custom

### **Passo 1: Preparar arquivo**
```
Salvar em: assets/sprites/enemies/goblin.png
Tamanho: 32x32 pixels
Formato: PNG RGBA
```

### **Passo 2: Nenhuma mudança no código necessária!**
```javascript
// AssetManager carregará automaticamente:
const enemy = new Enemy(scene, 100, 100, 'goblin', config);
// ↑ Usará goblin.png se existir, senão gera proceduralmente
```

### **Passo 3: Testar**
```
Enemy aparece no jogo:
├─ Com sprite: Custom PNG
├─ Sem sprite: Fallback procedural (quadrado vermelho)
└─ Ambos funcionam perfeitamente!
```

---

## 🔧 API do AssetManager

```javascript
// Preload all assets
assetManager.preloadAssets(scene);

// Check if asset exists
assetManager.hasAsset('enemy_goblin');  // true/false

// Get asset or fallback
const key = assetManager.getAssetOrFallback(
    scene,
    'enemy_goblin',
    (s, k) => assetManager.generateEnemySprite(s, k)
);

// Get asset path
assetManager.getAssetPath('sprites');  // 'assets/sprites/'

// Set custom path
assetManager.setAssetPath('sprites', 'my_assets/custom/');

// Get all loaded assets
assetManager.getLoadedAssets();  // ['enemy_goblin', 'player_warrior', ...]

// Clear assets (for scene transitions)
assetManager.clearAssets();

// Manual procedural generation
assetManager.generatePlayerSprite(scene, 'player_warrior');
assetManager.generateEnemySprite(scene, 'goblin');
assetManager.generateProjectileSprite(scene, 'projectile_basic');
assetManager.generateCoinSprite(scene, 'coin');
```

---

## 🚀 Integração no Projeto

### **1. Adicionar AssetManager ao index.html:**
```html
<script src="src/services/assetManager.js"></script>
```

### **2. Preload em BootScene ou GameScene:**
```javascript
preload() {
    assetManager.preloadAssets(this);
}

// Ou em create():
create() {
    assetManager.preloadAssets(this);
    // ... resto do código
}
```

### **3. Tudo mais é automático:**
```javascript
// Classes carregam assets automaticamente:
const player = new Player(scene, x, y, 'WARRIOR', config);
const enemy = new Enemy(scene, x, y, 'goblin', config);
const projectile = new Projectile(scene, x, y, tx, ty, config);
const coin = new Coin(scene, x, y, config);
```

---

## 📊 Estrutura Padrão de Sprite

### **Para Personagens (Player/Boss):**
```
40x40 pixels (players)
64x64 pixels (bosses)

Format:
┌─────────────┐
│     Head    │
├─────────────┤
│ L  Body  R  │
├─────────────┤
│  L Leg R   │
└─────────────┘

Recomendação: Centrar sprite na imagem
```

### **Para Inimigos:**
```
32-56x32-56 pixels (depende de enemyDef.size)

Mesmo layout acima
Recomendação: Centrar sprite
```

### **Para Projectiles:**
```
8x8 pixels (círculo ou quadrado)
Simples e pequeno
```

---

## ✅ Status

- ✅ AssetManager implementado
- ✅ Suporte a sprites externos
- ✅ Fallback procedural automático
- ✅ Sistema de caminhos customizável
- ✅ Todos as classes suportam assets externos

**Próximo:** Integrar no index.html e testar carregamento

---

**Dica:** Você pode começar desenvolver com sprites procedurais e adicionar visuais externos depois sem mudar nenhuma linha de código! 🎨
