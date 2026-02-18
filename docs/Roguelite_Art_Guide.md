# GUIA DE ARTE E VISUAL - ROGUELITE MOBILE

---

## 1. DIREÇÃO VISUAL GERAL

### 1.1 Estilo Escolhido: Pixel Art 2D / Sprite-Based

**Justificativa**:
- Rápido de produzir em quantidade
- Escalável para diferentes resoluções mobile
- Apelo visual atemporal
- Fácil de animar
- Menor tamanho de arquivo (importante para mobile)

### 1.2 Referências Visuais
- **Hades** (arte isométrica, cores vibrantes)
- **Nuclear Throne** (pixel art rápido, action-forward)
- **Vampire Survivors** (clarity em combate, sprites grandes)
- **Enter the Gungeon** (design de inimigos únicos)

### 1.3 Paleta de Cores Geral

**Cores Primárias**:
```
Fundo Neutral: #1a1a2e (azul escuro profundo)
Texto Principal: #eaeaea (branco quase puro)
Acentos: #00ff88 (neon verde), #ff006e (magenta), #00d4ff (ciano)
```

**Gradação por Fase**:
- **Fase 1 (Floresta)**: Verdes (#2d6a4f, #40916c, #52b788), Marrons (#6f4e37)
- **Fase 2 (Pedra)**: Cinzas (#6c757d, #495057), Azuis frios (#4a90e2)
- **Fase 3 (Lava)**: Vermelhos (#d62828, #f77f00), Laranjas (#fcbf49)

---

## 2. DESIGN DOS PERSONAGENS

### 2.1 Dimensões e Proporções

**Tamanho Base**:
- Altura em-game: 100x100 pixels (sprite sheet)
- Pixel Size no jogo: 1-2x (depende da resolução)
- Proporção: 4 direções (Up, Down, Left, Right) ou 8 (+ diagonais)

### 2.2 GUERREIRO (Braço Pesado)

**Características Visuais**:
- Armadura pesada (prata/ouro)
- Escudo grande nas costas
- Espada longa
- Capa vermelha / marrom
- Silhueta larga e resistente

**Paleta de Cores**:
- Corpo: #c9b037 (ouro)
- Armadura: #a9a9a9 (prata)
- Capa: #8b0000 (vermelho escuro)
- Detalhes: #daa520 (goldenrod)

**Animações Necessárias**:
- Idle (respiração leve, 2-3 frames)
- Walk (4 direções, 4-6 frames cada)
- Attack (swing da espada, 3-5 frames)
- Hit (piscar vermelho, 2-3 frames)
- Death (colapso lento, 5 frames)
- Special (grito de guerra, efeito visual)

### 2.3 MAGO (Dano Mágico)

**Características Visuais**:
- Robes longos e flutuantes
- Cristal brilhante no peito (fonte de magia)
- Cajado elegante
- Olhos brilhantes / aura mágica
- Silhueta esbelta e graciosa

**Paleta de Cores**:
- Corpo: #2c3e50 (azul escuro)
- Robes: #3498db (azul brilhante)
- Cristal: #9b59b6 (roxo)
- Detalhes: #ecf0f1 (brilho)

**Animações**: Mesmas do Guerreiro + efeito de flutuação leve no Idle

### 2.4 ASSASSINO (Velocidade Alta)

**Características Visuais**:
- Roupa aderente e escura
- Capuz/Máscara parcial
- Adagas nas mãos
- Corpo magro e ágil
- Efeito de "sombra" ao se mover

**Paleta de Cores**:
- Corpo: #1a1a2e (preto azulado)
- Roupa: #16213e (cinza muito escuro)
- Detalhes: #0f3460 (azul noite)
- Armas: #e94560 (vermelho sangue)

**Animações**: Mesmas dos outros + movimento mais rápido, trail efeito

---

## 3. DESIGN DE INIMIGOS

### 3.1 Tabela de Inimigos por Fase

**FASE 1: FLORESTA ANTIGA**

| Nome | Tamanho | Cor | Características | HP | ATK |
|------|---------|-----|-----------------|----|----|
| Goblin | 60px | Verde (#52b788) | Pequeno, rápido, adaga | 15 | 3 |
| Lobo | 80px | Marrom (#6f4e37) | Rápido, móvel | 25 | 5 |
| Orc | 90px | Verde (#2d6a4f) | Grande, lento, taco | 40 | 8 |
| Druida | 100px | Branco/Verde (#d4efdf) | Chefe, magia, cura | 120 | 12 |

**FASE 2: TORRE DE PEDRA**

| Nome | Tamanho | Cor | Características | HP | ATK |
|------|---------|-----|-----------------|----|----|
| Esqueleto | 75px | Branco (#f8f9fa) | Médio, frágil | 20 | 6 |
| Cavaleiro | 95px | Prata (#a9a9a9) | Grande, lento, forte | 50 | 10 |
| Golem | 110px | Cinza (#495057) | Muito grande, muito lento, muito forte | 80 | 14 |
| Guardião | 100px | Ouro (#daa520) | Chefe, balanceado, 2 fases | 150 | 15 |

**FASE 3: CÂMARAS DE LAVA**

| Nome | Tamanho | Cor | Características | HP | ATK |
|------|---------|-----|-----------------|----|----|
| Imp | 70px | Vermelho (#d62828) | Pequeno, muito rápido, voa | 18 | 4 |
| Demônio | 100px | Laranja (#f77f00) | Grande, rápido, chifres | 60 | 12 |
| Elemental | 110px | Amarelo (#fcbf49) | Médio, explosivo, padrão | 55 | 11 |
| Titã de Fogo | 120px | Vermelho/Ouro (#8b0000/#daa520) | Chefe, 3 fases, emissão de calor | 180 | 18 |

### 3.2 Anatomia Básica de Inimigo

```
Tamanho Pequeno (60px):
┌──────┐
│ Pele │  Cabeça (40% altura)
├──────┤
│ Corpo│  Corpo (35% altura)
├─┬──┬─┤
│L│ P│R│  Pernas (25% altura)
└─┴──┴─┘

Tamanho Grande (100px+):
Proporções exageradas (cabeça maior, corpo menor)
para clareza visual
```

### 3.3 Detalhes de Personalidade

Cada inimigo deve ter:
1. **Cor Única**: Identificação imediata
2. **Silhueta Distintiva**: Reconhecível mesmo pequeno
3. **Arma/Acessório**: Define seu tipo de ataque
4. **Expressão**: Comportamento visual (agressivo, assustado, etc)

---

## 4. DESIGN DE AMBIENTES / TILESET

### 4.1 Fase 1: Floresta Antiga

**Elementos Principais**:
- Grama verde (#52b788)
- Árvores (copa #2d6a4f, tronco #6f4e37)
- Rochas (cinza #6c757d)
- Arbustos (roxo escuro #40916c)
- Água (azul #4a90e2)

**Tamanho de Tile**: 32x32 pixels (16 tiles = 512x512px de área de jogo)

**Tiles Necessários**:
- Grama (vários tipos para variedade)
- Árvore (inteira + meia)
- Rocha (1x1, 2x1, 2x2)
- Água (straight, corner)
- Estrutura (ponte, tronco caído)

**Decoração**:
- Flores aleatórias
- Raízes visíveis
- Luz ambiente verde

### 4.2 Fase 2: Torre de Pedra

**Elementos Principais**:
- Pedra (cinza #6c757d, mais escura #495057)
- Blocos de construção
- Pilares
- Tochas (fogo animado #f77f00)
- Masmorra (muito escuro, apenas luz de tochas)

**Tamanho de Tile**: 32x32 pixels

**Tiles Necessários**:
- Pedra comum (vários padrões)
- Blocos de construção (tijolos)
- Pilares (1x2 tall)
- Chão de masmorra (mais escuro)
- Paredes (normal, corner, damage)

**Decoração**:
- Correntes penduradas
- Esqueletos empilhados
- Tochas com movimento
- Sombras dinâmicas

### 4.3 Fase 3: Câmaras de Lava

**Elementos Principais**:
- Lava animada (vermelho #d62828, laranja #f77f00)
- Rocha vulcânica (cinza escuro, com rachaduras vermelhas)
- Plataformas flutuantes
- Fumarola (partículas)

**Tamanho de Tile**: 32x32 pixels

**Tiles Necessários**:
- Rocha vulcânica
- Lava (animação 4 frames)
- Plataforma flutuante
- Cristal de obsidiana
- Rachaduras (com brilho vermelho)

**Decoração**:
- Fumaça animada
- Efeito de calor (distorção visual)
- Partículas flutuantes
- Luz vermelha dinâmica

---

## 5. EFEITOS VISUAIS

### 5.1 Partículas de Ação

**Ataque do Jogador**:
- Slash de espada (branco/amarelo, direcional)
- Explosão mágica (roxo/azul, radial)
- Efeito de velocidade (traços rápidos, verde)

**Damage para Inimigo**:
- Números flutuantes (vermelho, -X HP)
- Flash branco (piscar inimigo)
- Partículas de impacto (pequenas explosões)

**Coleta de Item**:
- Partículas de ouro (espiraling up)
- Flash amarelo no item
- Som + efeito visual sincronizado

### 5.2 Transições

**Entre Telas**:
- Fade to black (1-2 segundos)
- Dissolve effect (pixelização)
- Wipe effect (cortina visual)

**Durante Gameplay**:
- Flash quando onda completa
- Transição suave ao novo cenário
- Câmera zoom no chefe ao aparecer

### 5.3 Feedback Visual de Status

**Invulnerabilidade**: 
- Piscar em dourado
- Aura brilhante ao redor

**Envenenado/Debuff**:
- Aura roxa/verde
- Números flutuantes em cor diferente

**Buffado/Upgrade**:
- Aura verde brilhante
- Tamanho ligeiramente aumentado
- Trails de partículas ao se mover

---

## 6. UI / INTERFACE GRÁFICA

### 6.1 Elementos de HUD In-Game

**Barra de HP** (canto superior esquerdo):
- Fundo preto (#1a1a2e)
- Preenchimento vermelho (#d62828)
- Borda dourada (#daa520)
- Mostra: Números (50/100)

**Contador de Ouro** (canto superior direito):
- Ícone de moeda (dourado)
- Número em branco
- Mostra: "💰 1250"

**Indicador de Onda** (centro superior):
- "WAVE 5" em texto grande
- Número em amarelo brilhante
- Fundo semi-transparente

**Botões de Ação** (parte inferior da tela):
- Tamanho: 80x80 pixels
- Ícones claros e grandes
- Feedback visual ao tocar (escurece/cresce)

### 6.2 Design de Menu

**Menu Principal**:
- Título grande (degradê de cores)
- Botões grandes (toque fácil)
- Fundo com animação sutil
- Créditos pequenos no canto

**Seleção de Personagem**:
- Visualização do personagem (grande sprite animado)
- Stats em tabela
- Descrição de habilidade
- Cores distintivas para cada um

**Tela de Upgrade**:
- 3 cards lado a lado
- Ícone do upgrade (grande)
- Nome e descrição
- Efeito visual (brilho ao selecionar)

### 6.3 Fontes Sugeridas

**Títulos**: Pixel Font (Minecraftia, Coda Caption)
**Texto Normal**: Verdana, Arial (sem serifa para clareza)
**Números**: Monospace (clareza em HP/Ouro)

---

## 7. ANIMAÇÕES ESSENCIAIS

### 7.1 Ciclo de Movimento (Walk)

**4 Frames por Direção**:
```
Frame 1: Posição neutra
Frame 2: Perna frente em cima, braço frente em cima
Frame 3: Posição neutra novamente
Frame 4: Perna trás em cima, braço trás em cima
Duração total: ~600ms (fluido em 60fps)
```

### 7.2 Ataque (Attack)

**3-5 Frames**:
```
Frame 1: Pose preparação (recuo)
Frame 2-3: Movimento de ataque (aceleração)
Frame 4-5: Recuperação / volta à neutral
Duração: ~300ms (rápido, impactante)
```

### 7.3 Morte (Death)

**5-8 Frames**:
```
Frame 1-2: Sprite começa a desaparecer (fade)
Frame 3-4: Tamanho reduz
Frame 5+: Puff de fumaça no final
Duração: ~800-1000ms
```

### 7.4 Idle

**2-4 Frames**:
```
Frame 1-2: Posição normal
Frame 2-3: Respiração (subir 2-3px)
Duração: ~2000ms (muito lento, natural)
```

---

## 8. ÁUDIO (Breve Overview)

### 8.1 Música

**Menu**: Atmosfera calma, loops de 2-4 minutos
**Fase 1**: Ritmo médio, instrumentos naturais
**Fase 2**: Ritmo aumentado, som medieval/épico
**Fase 3**: Ritmo rápido, sons de fogo e drama
**Boss**: Versão intensificada da fase + tema único

Duração recomendada: 2-3 minutos (loopa naturalmente)

### 8.2 SFX (Sound Effects)

| Ação | Tipo de Som | Duração |
|------|-----------|---------|
| Ataque | Sharp, impactante | 100-200ms |
| Magia | Whoosh + chime | 200-400ms |
| Dano | Thump baixo | 100-150ms |
| Morte | Descending pitch | 300-500ms |
| Coleta | Bell/coin sound | 150-300ms |
| UI Click | Pop suave | 80-120ms |

---

## 9. PIPELINE DE PRODUÇÃO DE ARTE

### 9.1 Ordem de Prioridade

**Prioritário (Semana 1-2)**:
1. Guerreiro completo (4 animações)
2. Goblin + Lobo (inimigos simples)
3. Tileset básico Fase 1
4. Menu UI buttons
5. HUD elements

**Importante (Semana 3-4)**:
1. Mago e Assassino
2. 6 inimigos adicionais
3. Tileset Fases 2-3
4. Upgrade cards e screens
5. Efeitos de partículas básicos

**Polimento (Semana 5+)**:
1. Chefes únicos
2. Mais variação visual
3. Efeitos avançados
4. Animações de transição
5. Otimização de assets

### 9.2 Ferramentas Sugeridas

- **Aseprite** (payware, melhor para pixel art)
- **Krita** (grátis, versátil)
- **GDQuest Pixel Art Tool** (grátis, open source)
- **Piskel App** (grátis, online)

### 9.3 Estrutura de Pastas de Assets

```
Assets/
├─ Art/
│  ├─ Characters/
│  │  ├─ Warrior/
│  │  │  ├─ idle.png
│  │  │  ├─ walk.png
│  │  │  ├─ attack.png
│  │  │  └─ death.png
│  │  ├─ Mage/
│  │  └─ Assassin/
│  ├─ Enemies/
│  │  ├─ Phase1/
│  │  │  ├─ Goblin.png
│  │  │  ├─ Wolf.png
│  │  │  └─ Orc.png
│  │  ├─ Phase2/
│  │  └─ Phase3/
│  ├─ Tilesets/
│  │  ├─ Forest.png
│  │  ├─ Stone.png
│  │  └─ Lava.png
│  ├─ Effects/
│  │  ├─ Particles/
│  │  ├─ Transitions/
│  │  └─ StatusEffects/
│  └─ UI/
│     ├─ Buttons/
│     ├─ HUD/
│     └─ MenuScreens/
└─ Audio/
   ├─ Music/
   └─ SFX/
```

---

## 10. ESPECIFICAÇÕES TÉCNICAS FINAIS

### Resolução de Trabalho
- **Canvas**: 1920x1080 (escala depois para mobile)
- **Viewport de Jogo**: 512x512px (in-game world)
- **UI**: Escala responsiva (4:3, 16:9, 20:9 suportados)

### Paleta de Cores Consolidada
```
Preto/Fundo: #1a1a2e
Branco: #eaeaea
Cinza: #6c757d
Verde: #52b788
Marrom: #6f4e37
Azul: #4a90e2
Roxo: #9b59b6
Vermelho: #d62828
Laranja: #f77f00
Amarelo: #fcbf49
Ouro: #daa520
```

### Tamanhos de Sprite
- Personagens: 100x100px
- Inimigos pequenos: 60x60px
- Inimigos médios: 80-90px
- Inimigos grandes: 100-110px
- Chefes: 120-150px
- Tiles: 32x32px
- UI Buttons: 80x80px

### Formato de Exportação
- Sprites: PNG (transparência, sem compressão lossy)
- Paleta: PNG indexed color (reduz tamanho)
- Tilesets: PNG sheet compilado
- Animações: PNG sprite sheet (não Atlas)

---

**Próximos Passos**:
1. Criar personagem piloto (Guerreiro)
2. Testar animações in-engine
3. Validar tamanhos e escalas
4. Iterar baseado em feedback
5. Produzir conteúdo em massa com pipeline estabelecido

---

**Última Atualização**: Fevereiro 2026  
**Versão**: 1.0
