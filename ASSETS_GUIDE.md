# 🎨 GUIA DE ASSETS - SURVIVOR v1.0.1

## 📋 ASSETS NECESSÁRIOS (15 arquivos)

### 1️⃣ PERSONAGEM (1 arquivo)

**Local**: `public/assets/hero.png`  
**Tamanho**: 40x40 pixels  
**Cor Padrão**: Dourado (#c9b037)  
**Descrição**: O herói que você controla

---

### 2️⃣ INIMIGOS (3 arquivos)

#### Walker
**Local**: `public/assets/walker.png`  
**Tamanho**: 32x32 pixels  
**Cor Padrão**: Verde (#52b788)  
**HP**: 20 | ATK: 5 | SPD: 80 | GOLD: 10  
**Comportamento**: Caminha em direção ao herói

#### Shooter
**Local**: `public/assets/shooter.png`  
**Tamanho**: 32x32 pixels  
**Cor Padrão**: Azul (#3498db)  
**HP**: 15 | ATK: 8 | SPD: 100 | GOLD: 15  
**Comportamento**: Caminha e atira a cada 2 segundos

#### Charger
**Local**: `public/assets/charger.png`  
**Tamanho**: 32x32 pixels  
**Cor Padrão**: Vermelho (#e94560)  
**HP**: 30 | ATK: 12 | SPD: 120 | GOLD: 20  
**Comportamento**: Caminha e carrega em alta velocidade

---

### 3️⃣ BOSSES (3 arquivos)

#### Titan
**Local**: `public/assets/titan.png`  
**Tamanho**: 48x48 pixels  
**Cor Padrão**: Marrom (#8b4513)  
**HP**: 150 | ATK: 20 | SPD: 60 | GOLD: 100  
**Onda**: 5  
**Comportamento**: Ataca em área

#### Specter
**Local**: `public/assets/specter.png`  
**Tamanho**: 40x40 pixels  
**Cor Padrão**: Roxo (#9d4edd)  
**HP**: 100 | ATK: 15 | SPD: 140 | GOLD: 80  
**Onda**: 10  
**Comportamento**: Se teletransporta

#### Infernal
**Local**: `public/assets/infernal.png`  
**Tamanho**: 52x52 pixels  
**Cor Padrão**: Laranja (#ff6b35)  
**HP**: 200 | ATK: 25 | SPD: 80 | GOLD: 150  
**Onda**: 15  
**Comportamento**: Invoca inimigos

---

### 4️⃣ PROJECTIS (4 arquivos)

#### Basic
**Local**: `public/assets/projectile_basic.png`  
**Tamanho**: 8x8 pixels  
**Cor Padrão**: Amarelo (#ffff00)  
**Speed**: 300 | DMG: 10  
**Tecla**: 1  
**Comportamento**: Simples, rápido

#### Piercing
**Local**: `public/assets/projectile_piercing.png`  
**Tamanho**: 10x10 pixels  
**Cor Padrão**: Magenta (#ff00ff)  
**Speed**: 250 | DMG: 12  
**Tecla**: 2  
**Comportamento**: Penetra inimigos

#### Explosive
**Local**: `public/assets/projectile_explosive.png`  
**Tamanho**: 12x12 pixels  
**Cor Padrão**: Laranja (#ff6600)  
**Speed**: 200 | DMG: 20  
**Tecla**: 3  
**Comportamento**: Explode ao impactar (raio 50px)

#### Slow
**Local**: `public/assets/projectile_slow.png`  
**Tamanho**: 8x8 pixels  
**Cor Padrão**: Ciano (#00ffff)  
**Speed**: 280 | DMG: 5  
**Tecla**: 4  
**Comportamento**: Desacelera inimigos

---

### 5️⃣ OBSTÁCULOS (4 arquivos)

#### Rock
**Local**: `public/assets/obstacle_rock.png`  
**Tamanho**: 30x30 pixels  
**Cor Padrão**: Marrom (#8b7355)  
**Destrutível**: NÃO  
**Comportamento**: Bloqueia movimento

#### Tree
**Local**: `public/assets/obstacle_tree.png`  
**Tamanho**: 35x35 pixels  
**Cor Padrão**: Verde Escuro (#2d5a3d)  
**Destrutível**: NÃO  
**Comportamento**: Bloqueia movimento

#### Crystal
**Local**: `public/assets/obstacle_crystal.png`  
**Tamanho**: 25x25 pixels  
**Cor Padrão**: Ciano (#00ffff)  
**Destrutível**: SIM (10 HP)  
**Gold ao Destruir**: 5  
**Comportamento**: Pode ser destruído para ganhar ouro

#### Lava Pool
**Local**: `public/assets/obstacle_lava.png`  
**Tamanho**: 40x40 pixels  
**Cor Padrão**: Vermelho (#ff3300)  
**Destrutível**: NÃO  
**Dano**: 5 por toque  
**Comportamento**: Causa dano ao aproximar

---

## 📁 ESTRUTURA DE PASTAS

```
survivor-replit/public/
├── index.html
└── assets/
    ├── hero.png                    (40x40)
    ├── walker.png                  (32x32)
    ├── shooter.png                 (32x32)
    ├── charger.png                 (32x32)
    ├── titan.png                   (48x48)
    ├── specter.png                 (40x40)
    ├── infernal.png                (52x52)
    ├── projectile_basic.png        (8x8)
    ├── projectile_piercing.png     (10x10)
    ├── projectile_explosive.png    (12x12)
    ├── projectile_slow.png         (8x8)
    ├── obstacle_rock.png           (30x30)
    ├── obstacle_tree.png           (35x35)
    ├── obstacle_crystal.png        (25x25)
    └── obstacle_lava.png           (40x40)
```

---

## 🎨 COMO ADICIONAR SEUS ASSETS

### Passo 1: Criar a Pasta

No Replit ou localmente:
```bash
public/assets/
```

### Passo 2: Criar as Imagens

Use qualquer editor:
- **Piskel App**: https://www.piskelapp.com/
- **Aseprite**: https://www.aseprite.org/
- **Krita**: https://krita.org/
- **Paint.NET**: https://www.getpaint.net/

**Requisitos**:
- Formato: PNG com transparência (RGBA)
- Resoluções exatas (veja acima)
- Nomes em lowercase com underscores

### Passo 3: Nomes EXATOS

```
✓ hero.png
✓ walker.png
✓ shooter.png
✓ charger.png
✓ titan.png
✓ specter.png
✓ infernal.png
✓ projectile_basic.png
✓ projectile_piercing.png
✓ projectile_explosive.png
✓ projectile_slow.png
✓ obstacle_rock.png
✓ obstacle_tree.png
✓ obstacle_crystal.png
✓ obstacle_lava.png
```

### Passo 4: Upload no Replit

1. No Replit, clique em `public/`
2. Clique no "+" para criar pasta `assets`
3. Faça upload dos PNGs ou arraste
4. Recarregue o jogo (F5)

**✅ Pronto! O jogo carrega automaticamente!**

---

## 🎨 PALETA DE CORES

### Personagens
```
Hero:    #c9b037 (Dourado)
```

### Inimigos
```
Walker:  #52b788 (Verde)
Shooter: #3498db (Azul)
Charger: #e94560 (Vermelho)
```

### Bosses
```
Titan:     #8b4513 (Marrom)
Specter:   #9d4edd (Roxo)
Infernal:  #ff6b35 (Laranja)
```

### Projectis
```
Basic:      #ffff00 (Amarelo)
Piercing:   #ff00ff (Magenta)
Explosive:  #ff6600 (Laranja)
Slow:       #00ffff (Ciano)
```

### Obstáculos
```
Rock:       #8b7355 (Marrom)
Tree:       #2d5a3d (Verde Escuro)
Crystal:    #00ffff (Ciano)
Lava Pool:  #ff3300 (Vermelho)
```

---

## 📊 RESUMO

| Item | Arquivo | Tamanho | Cor |
|------|---------|---------|-----|
| **Hero** | hero.png | 40x40 | #c9b037 |
| **Walker** | walker.png | 32x32 | #52b788 |
| **Shooter** | shooter.png | 32x32 | #3498db |
| **Charger** | charger.png | 32x32 | #e94560 |
| **Titan** | titan.png | 48x48 | #8b4513 |
| **Specter** | specter.png | 40x40 | #9d4edd |
| **Infernal** | infernal.png | 52x52 | #ff6b35 |
| **Projectile Basic** | projectile_basic.png | 8x8 | #ffff00 |
| **Projectile Piercing** | projectile_piercing.png | 10x10 | #ff00ff |
| **Projectile Explosive** | projectile_explosive.png | 12x12 | #ff6600 |
| **Projectile Slow** | projectile_slow.png | 8x8 | #00ffff |
| **Rock** | obstacle_rock.png | 30x30 | #8b7355 |
| **Tree** | obstacle_tree.png | 35x35 | #2d5a3d |
| **Crystal** | obstacle_crystal.png | 25x25 | #00ffff |
| **Lava Pool** | obstacle_lava.png | 40x40 | #ff3300 |

**Total**: 15 arquivos PNG

---

## ✅ CHECKLIST

### Antes de Adicionar Assets

- [ ] Criei pasta `public/assets/`
- [ ] Tenho 15 imagens PNG
- [ ] Todas têm transparência (RGBA)
- [ ] Nomes estão em lowercase
- [ ] Nomes usam underscores (não hífens)
- [ ] Resoluções estão corretas

### Depois de Adicionar Assets

- [ ] Coloquei os PNGs em `public/assets/`
- [ ] Nomes dos arquivos correspondem exatamente
- [ ] Recarreguei o jogo (F5)
- [ ] Os visuais aparecerem
- [ ] O jogo continua funcionando

---

## 💡 DICAS

### Sem Assets = Funciona Perfeitamente!

Se você não adicionar os PNGs:
- ✅ O jogo continua rodando
- ✅ Gera cores sólidas no lugar dos sprites
- ✅ É totalmente jogável

Exemplo:
```
Sem assets          Com assets
Herói = ●           Herói = [sua imagem]
(círculo dourado)
```

### Começar Simples

1. Comece com **herói.png** apenas
2. Teste no jogo
3. Vá adicionando os outros gradually
4. Não precisa adicionar tudo de uma vez

### Se Algo Não Aparecer

1. Verifique o nome do arquivo
2. Confirme o tamanho em pixels
3. Recarregue a página (F5)
4. Abra o console (F12) procure por erros
5. Se não encontrar o arquivo, gera proceduralmente (cor sólida)

---

## 🎨 RECURSOS PARA CRIAR ASSETS

### Ferramentas Gratuitas

- **Piskel**: https://www.piskelapp.com/ (Online, pixel art)
- **Aseprite**: https://www.aseprite.org/ (Pago, melhor)
- **Krita**: https://krita.org/ (Gratuito, poderoso)
- **Paint.NET**: https://www.getpaint.net/ (Gratuito)
- **GIMP**: https://www.gimp.org/ (Gratuito, complexo)

### Repositórios de Assets

- **OpenGameArt**: https://opengameart.org/
- **Itch.io**: https://itch.io/game-assets/free
- **Freepik**: https://www.freepik.com/
- **Pixabay**: https://pixabay.com/

### IA para Gerar Imagens

- **Stable Diffusion**: Gratuito
- **Leonardo AI**: Gratuito com limite
- **Midjourney**: Pago
- **DALL-E**: Pago

---

## 🚀 PRÓXIMOS PASSOS

1. ✅ Crie 15 imagens PNG
2. ✅ Coloque em `public/assets/`
3. ✅ Recarregue o jogo (F5)
4. ✅ Veja seus visuais funcionando!

---

**Versão**: 1.0.1  
**Total de Assets**: 15 arquivos  
**Tamanho Total**: ~100-200 KB (dependendo das imagens)  

**Boa criatividade! 🎨🎮**
