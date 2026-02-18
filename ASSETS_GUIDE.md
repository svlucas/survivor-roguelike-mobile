# 🎨 GUIA COMPLETO - ADICIONAR ASSETS AO SURVIVOR

## 📋 RESUMO DOS ASSETS NECESSÁRIOS

Total de assets a buscar: **17 itens**

Categorias:
- 3 Personagens
- 6 Inimigos
- 1 Tipo de Projectil
- 1 Moeda

---

## 🎯 COMO ADICIONAR ASSETS

### Passo 1: Preparar os Arquivos

1. **Crie as imagens** em qualquer editor (Aseprite, Photoshop, Piskel, etc)
2. **Formato**: PNG com transparência (RGBA)
3. **Resoluções**:
   - Personagens: 40x40 pixels
   - Inimigos: 32x32 pixels
   - Projectil: 8x8 pixels
   - Moeda: 12x12 pixels

### Passo 2: Colocar os Arquivos na Pasta Correta

```
survivor-game/
├── public/
│   ├── index.html
│   └── assets/          ← CRIE ESTA PASTA
│       ├── players/     ← Personagens aqui
│       ├── enemies/     ← Inimigos aqui
│       └── projectiles/ ← Projectis aqui
```

### Passo 3: O Jogo Carrega Automaticamente!

O `assetManager` carrega seus sprites automaticamente:

```javascript
// Procura por: public/assets/players/warrior.png
// Se encontrar, usa
// Se não encontrar, gera proceduralmente (cor sólida)
```

---

## 📦 LISTA COMPLETA DE ASSETS

### 1️⃣ PERSONAGENS (3 arquivos)

**Local**: `public/assets/players/`

```
├── warrior.png       (40x40) - Personagem Guerreiro
├── mage.png          (40x40) - Personagem Mago
└── assassin.png      (40x40) - Personagem Assassino
```

**Nome do arquivo DEVE ser exatamente como acima (lowercase)**

| Personagem | Cor Padrão | Descrição |
|-----------|-----------|-----------|
| **warrior** | Dourado (#c9b037) | Alta vida, dano médio |
| **mage** | Azul (#3498db) | Baixa vida, alto dano |
| **assassin** | Vermelho (#e94560) | Velocidade máxima |

---

### 2️⃣ INIMIGOS (6 arquivos)

**Local**: `public/assets/enemies/`

```
├── goblin.png        (32x32) - Goblin
├── zombie.png        (32x32) - Zombie
├── skeleton.png      (32x32) - Skeleton
├── wolf.png          (32x32) - Wolf
├── goblin_archer.png (32x32) - Goblin Archer
└── orc.png           (32x32) - Orc
```

**Nome do arquivo DEVE ser exatamente como acima (lowercase com underscores)**

| Inimigo | Cor Padrão | HP | ATK | Descrição |
|---------|-----------|----|----|-----------|
| **goblin** | Verde (#52b788) | 20 | 5 | Fraco |
| **zombie** | Marrom (#6b5b4a) | 30 | 0 | Lento |
| **skeleton** | Branco (#f8f9fa) | 25 | 8 | Médio |
| **wolf** | Marrom (#6f4e37) | 40 | 10 | Rápido |
| **goblin_archer** | Verde (#52b788) | 28 | 12 | Médio |
| **orc** | Verde Escuro (#2d6a4f) | 50 | 15 | Forte |

---

### 3️⃣ PROJECTIL (1 arquivo)

**Local**: `public/assets/projectiles/`

```
└── projectile_basic.png (8x8) - Projectil padrão
```

| Projectil | Cor Padrão | Descrição |
|-----------|-----------|-----------|
| **projectile_basic** | Amarelo (#ffff00) | Projectil do jogador |

---

### 4️⃣ MOEDA (1 arquivo)

**Local**: `public/assets/` (raiz de assets)

```
└── coin.png (12x12) - Moeda de ouro
```

| Item | Cor Padrão | Descrição |
|------|-----------|-----------|
| **coin** | Dourado (#fbbf24) | Moeda coletável |

---

## 🎨 ESTRUTURA FINAL DE PASTAS

```
survivor-game/
└── public/
    ├── index.html
    └── assets/
        ├── players/
        │   ├── warrior.png       (40x40)
        │   ├── mage.png          (40x40)
        │   └── assassin.png      (40x40)
        ├── enemies/
        │   ├── goblin.png        (32x32)
        │   ├── zombie.png        (32x32)
        │   ├── skeleton.png      (32x32)
        │   ├── wolf.png          (32x32)
        │   ├── goblin_archer.png (32x32)
        │   └── orc.png           (32x32)
        ├── projectiles/
        │   └── projectile_basic.png (8x8)
        └── coin.png              (12x12)
```

---

## 🔧 REFERÊNCIA DE CÓDIGO

### Como o jogo carrega os sprites:

```javascript
// Em index.html (assetManager):

// Personagens
const key = assetManager.getPlayerTexture(scene, 'WARRIOR');
// Procura: public/assets/players/warrior.png
// Fallback: gera círculo dourado se não encontrar

// Inimigos
const key = assetManager.getEnemyTexture(scene, 'goblin');
// Procura: public/assets/enemies/goblin.png
// Fallback: gera círculo verde se não encontrar

// Projectil
const key = assetManager.getProjectileTexture(scene);
// Procura: public/assets/projectiles/projectile_basic.png
// Fallback: gera círculo amarelo se não encontrar

// Moeda
const key = assetManager.getCoinTexture(scene);
// Procura: public/assets/coin.png
// Fallback: gera círculo dourado se não encontrar
```

---

## ✅ CHECKLIST - ANTES DE PUBLICAR

```
✓ Criou pasta public/assets/
✓ Criou pasta public/assets/players/
✓ Criou pasta public/assets/enemies/
✓ Criou pasta public/assets/projectiles/

✓ warrior.png (40x40)
✓ mage.png (40x40)
✓ assassin.png (40x40)

✓ goblin.png (32x32)
✓ zombie.png (32x32)
✓ skeleton.png (32x32)
✓ wolf.png (32x32)
✓ goblin_archer.png (32x32)
✓ orc.png (32x32)

✓ projectile_basic.png (8x8)
✓ coin.png (12x12)

✓ Todos os nomes em LOWERCASE
✓ Todos os nomes com underscores (não hífens)
✓ Formato PNG com transparência (RGBA)
✓ Resoluções corretas
```

---

## 🎮 IMPORTANTE

### Sem Assets = Funciona Perfeitamente!

Se você NÃO colocar os arquivos de imagem, o jogo:
- ✅ Funciona 100% normal
- ✅ Gera cores sólidas no lugar dos sprites
- ✅ É totalmente jogável

Exemplo:
```
Sem assets          Com assets
Guerreiro = ●       Guerreiro = [imagem customizada]
(círculo dourado)
```

### O Jogo Nunca Trava!

Mesmo que os arquivos de imagem:
- Estejam no lugar errado
- Tenham nomes errados
- Não existam

O jogo **sempre funciona** com fallback procedural.

---

## 📚 DICAS DE DESIGN

### Cores Recomendadas (já no código):

```javascript
// Se quiser manter a paleta de cores:

Personagens:
- WARRIOR:  #c9b037 (Dourado)
- MAGE:     #3498db (Azul)
- ASSASSIN: #e94560 (Vermelho)

Inimigos:
- GOBLIN: #52b788 (Verde)
- ZOMBIE: #6b5b4a (Marrom escuro)
- SKELETON: #f8f9fa (Branco)
- WOLF: #6f4e37 (Marrom)
- GOBLIN_ARCHER: #52b788 (Verde)
- ORC: #2d6a4f (Verde escuro)

Objetos:
- PROJECTIL: #ffff00 (Amarelo)
- MOEDA: #fbbf24 (Dourado)
```

### Estilos Recomendados:

- **Guerreiro**: Humano/Knight com armadura
- **Mago**: Mago/Wizzy com varinha/orbe
- **Assassino**: Ninja/Rogue com adagas

- **Goblin**: Verde, baixo, com orelhas
- **Zombie**: Azulado/cinzento, lento
- **Skeleton**: Branco/cinza, caveira
- **Wolf**: Marrom, quadrúpede
- **Goblin Archer**: Verde com arco
- **Orc**: Verde escuro, robusto

---

## 🌐 RECURSOS PARA CRIAR ASSETS

### Free Sprite Editors:
- **Piskel App**: https://www.piskelapp.com/ (Online, pixel art)
- **Aseprite**: https://www.aseprite.org/ (Pago, melhor)
- **Krita**: https://krita.org/ (Free, poderoso)
- **Photoshop**: Pago

### Free Asset Repositories:
- **OpenGameArt**: https://opengameart.org/
- **Itch.io**: https://itch.io/game-assets/free
- **Freepik**: https://www.freepik.com/
- **Unsplash**: https://unsplash.com/ (Fotos)

### AI Image Generation:
- **Midjourney**: Pago
- **DALL-E**: Pago
- **Stable Diffusion**: Free
- **Leonardo AI**: Free com limite

---

## 🚀 RESUMO FINAL

### Você precisa de:
1. **3 sprites de personagens** (40x40)
2. **6 sprites de inimigos** (32x32)
3. **1 sprite de projectil** (8x8)
4. **1 sprite de moeda** (12x12)

### Total: **11 arquivos PNG**

### Pastas:
```
public/assets/players/
public/assets/enemies/
public/assets/projectiles/
public/assets/
```

### Nomes (EXATOS):
```
warrior.png, mage.png, assassin.png
goblin.png, zombie.png, skeleton.png, wolf.png, goblin_archer.png, orc.png
projectile_basic.png
coin.png
```

### Resultado:
✅ Jogo com visual customizado  
✅ Funciona perfeitamente  
✅ Fallback automático se faltar assets  

---

**Pronto! Você está 100% preparado para adicionar seus próprios visuais!** 🎨🎮
