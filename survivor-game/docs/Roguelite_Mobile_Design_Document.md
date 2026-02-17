# DESIGN DOCUMENT - ROGUELITE MOBILE

**Project Name:** [Seu Jogo]  
**Genre:** Roguelite / Action RPG  
**Platform:** Mobile (iOS/Android)  
**Target Audience:** Casual a Hardcore Gamers (13+)  
**Estimated Development Time:** 6-12 meses  

---

## 1. VISÃO GERAL DO PROJETO

### 1.1 Conceito Central
Um jogo roguelite de ação móvel onde o jogador enfrenta ondas de inimigos em arenas procedurais, coletando poder-ups e habilidades para se tornar cada vez mais poderoso. Cada morte é permanente, mas progresso e desbloqueáveis persistem entre as corridas.

### 1.2 Pilares de Design
- **Progressão em Loops**: Uma corrida pode durar 5-30 minutos
- **Variedade Aleatória**: Cada corrida é diferente graças à geração procedural
- **Poder Crescente**: Sensação de empoderamento com seleção estratégica de upgrades
- **Just One More Run**: Mecânica viciante que incentiva múltiplas tentativas
- **Acessível no Mobile**: Controles simples, sessões curtas, sem necessidade de internet

---

## 2. MECÂNICAS DE GAMEPLAY

### 2.1 Sistema de Combate
**Tipo**: Action em tempo real / Semi-automático  
**Controles Básicos**:
- Stick analógico ou toque para movimento
- Botão de ataque primário (auto-target ou direction-based)
- Botão de habilidade especial (cooldown)
- Movimento de toque para esquiva/evasão

**Inimigos**:
- Tipos variados: Básicos, Guerreiros, Mágos, Chefes
- IA simples com patterns previsíveis (para skill-based gameplay)
- Escalação de dificuldade conforme avança

### 2.2 Sistema de Progresso na Corrida
**Estrutura**:
1. Escolha um personagem inicial (3 opções com stats diferentes)
2. Enfrente 5-7 ondas de inimigos antes do chefe
3. A cada onda vencida, escolha 1 de 3 upgrades aleatórios
4. Derrote o chefe final da fase
5. Próximas fases aumentam dificuldade e recompensas

**Upgrades Disponíveis**:
- Aumento de vida (+20% HP)
- Aumento de dano (+15% ATK)
- Novas habilidades (desbloqueia movimento especial)
- Itens passivos (aumenta velocidade, regeneração, etc)
- Modificadores de dano (crítico, splash, ricochete)

### 2.3 Moedas e Progressão Permanente
**Recursos**:
- **Ouro**: Coletado durante corridas, gasto em meta-upgrades
- **Fragmentos de Cristal**: Drops raros, usados para desbloquear conteúdo premium

**Meta Upgrades** (entre corridas):
- Aumentar nível máximo de HP base
- Desbloquear novos personagens
- Aumentar velocidade de ataque base
- Novos inimigos / fases
- Novos ambientes / temas visuais

---

## 3. ESTRUTURA DE CONTEÚDO

### 3.1 Personagens Jogáveis
```
Guerreiro
├─ Alta vida, dano médio
├─ Habilidade: Grito de Guerra (aumenta dano por 5s)
└─ Vantagem: Melhor para iniciantes

Mago
├─ Baixa vida, alto dano mágico
├─ Habilidade: Explosão Mágica (raio de dano)
└─ Vantagem: Dano em área

Assassino
├─ Vida média, dano altíssimo, velocidade alta
├─ Habilidade: Invisibilidade (5s invulnerável)
└─ Vantagem: Para jogadores experientes
```

### 3.2 Fases / Mundos
**Fase 1: Floresta Antiga** (8-15 inimigos, 1 chefe)
- Ambientes com árvores, clareira
- Inimigos: Goblins, Lobos, Druida (chefe)

**Fase 2: Torre de Pedra** (12-20 inimigos, 1 chefe)
- Arquitetura medieval dentro de torre
- Inimigos: Esqueletos, Cavalieiros, Guardião (chefe)

**Fase 3: Câmaras de Lava** (15-25 inimigos, 1 chefe)
- Ambiente vulcânico com plataformas
- Inimigos: Elementais, Demônios, Titã de Fogo (chefe)

### 3.3 Chefes
Cada chefe tem:
- 3x HP do inimigo comum mais forte
- 2-3 habilidades únicas
- Pattern de ataque telegrafado (dando tempo para esquiva)
- Recompensa especial ao vencer

**Exemplo - Druida (Fase 1)**:
- Ataque 1: Espinhos que crescem (aviso de 1s)
- Ataque 2: Invoca aliados pequenos
- Ataque 3: Cura-se (chance estratégica de interromper)
- Drops: Poção de Vitalidade, Fragmento de Cristal

---

## 4. INTERFACE E FLUXO

### 4.1 Telas Principais

**Tela de Menu**
- Novo Jogo / Continuar
- Configurações
- Estatísticas (runs totais, maior streak, etc)
- Créditos

**Tela de Seleção de Personagem**
- 3 personagens disponíveis
- Mostra stats: HP, ATK, SPD
- Descrição curta de cada um

**Tela de Jogo**
- Viewport do jogo (80% da tela)
- Barra de HP do jogador (topo)
- Botões de ação (fundo) - movimento, ataque, habilidade especial
- Contador de onda (esquerda)
- Ouro coletado (direita)

**Tela de Seleção de Upgrade**
- 3 cards com upgrade options
- Mostra efeito (ex: +20% HP)
- Ícone visual para cada tipo
- Botão para selecionar cada um

**Tela de Game Over**
- Resumo da corrida (waves vencidas, ouro, fragmentos)
- Botão "Voltar ao Menu"
- Botão "Jogar Novamente"
- Estatísticas da sessão

**Tela de Meta Upgrade**
- Lista de upgrades permanentes
- Custo em ouro de cada um
- Barra de progresso para desbloqueáveis
- Botão "Voltar"

### 4.2 Fluxo de Navegação
```
Menu Principal
├─ Novo Jogo → Seleção Personagem → Gameplay
├─ Continuar → Gameplay (último personagem)
├─ Meta Upgrades → Gastar Ouro
├─ Configurações
└─ Sair

Gameplay
├─ Vencer Onda → Seleção Upgrade → Próxima Onda
├─ Vencer Chefe → Próxima Fase
└─ Morrer → Game Over

Game Over
├─ Voltar → Menu
└─ Jogar Novamente → Seleção Personagem
```

---

## 5. ARTE E AUDIO

### 5.1 Estilo Visual
- **2D Sprite-based** ou **3D Low-Poly**
- **Paleta de Cores**: Cores vibrantes com bom contraste
- **Perspectiva**: Top-down isométrica para clareza de movimentação
- **Tamanho dos Assets**: Personagem ~100px, Inimigos 80-150px

### 5.2 Personagens
- 4 direções de movimento (ou 8 com sprite adicional)
- Animação idle (respiração leve)
- Animação de ataque (swing/cast)
- Animação de dano (piscar em vermelho)
- Animação de morte (fade out ou colapso)

### 5.3 Ambientes
- 3 tilesets (Floresta, Pedra, Lava)
- Elementos decorativos (árvores, pedras, fogo)
- Efeitos de partículas para ataques e upgrades

### 5.4 Audio
**Música**:
- 1 tema de menu (relaxante)
- 1 tema de fase 1 (médio)
- 1 tema de fase 2 (intenso)
- 1 tema de chefe (épico, último estágio)

**SFX**:
- Sons de ataque, magia, coletáveis
- Som de seleção de upgrade
- Som de morte / game over
- Som de vitória

---

## 6. BALANCEAMENTO E PROGRESSÃO

### 6.1 Curva de Dificuldade

**Onda 1-3**: Tutorial implícito
- Inimigos fracos, padrões simples
- Jogador ganha confiança

**Onda 4-6**: Desafio crescente
- Mais inimigos, padrões complexos
- Primeiras escolhas estratégicas

**Onda 7 (Chefe)**: Pico de dificuldade
- Requer skill + upgrades bem planejados
- Sensação épica ao vencer

**Fase 2+**: Exponencial
- Cada fase é ~30% mais difícil que anterior

### 6.2 Estatísticas Base

**Guerreiro**
- HP: 100
- ATK: 10
- SPD: 1.0x
- Cooldown Habilidade: 8s

**Mago**
- HP: 60
- ATK: 15
- SPD: 1.2x
- Cooldown Habilidade: 6s

**Assassino**
- HP: 75
- ATK: 18
- SPD: 1.4x
- Cooldown Habilidade: 10s

### 6.3 Economia de Ouro

**Drops por Inimigo**:
- Comum: 10 ouro
- Raro: 25 ouro
- Chefe: 100 ouro

**Corrida Típica**:
- 30-40 inimigos comuns = 300-400 ouro
- 1-2 inimigos raros = 25-50 ouro
- 1 chefe = 100 ouro
- **Total estimado: 425-550 ouro por corrida completa**

**Custo de Meta Upgrades**:
- Primeiros upgrades: 50-100 ouro
- Mid-game: 200-500 ouro
- Late-game: 1000+ ouro

---

## 7. TECNOLOGIA E IMPLEMENTAÇÃO

### 7.1 Engine / Framework
**Recomendados para Mobile**:
- **Unity** (C#) - mais suporte, maior comunidade
- **Godot** (GDScript) - open source, leve
- **Phaser 3** (JavaScript) - web-first, fácil deploy
- **Cocos2D** - otimizado para mobile

**Escolha sugerida**: Unity (melhor suporte)

### 7.2 Arquitetura

```
Assets/
├─ Scripts/
│  ├─ Player/
│  │  ├─ PlayerController.cs
│  │  ├─ PlayerStats.cs
│  │  └─ PlayerAnimator.cs
│  ├─ Enemy/
│  │  ├─ EnemyController.cs
│  │  ├─ EnemyAI.cs
│  │  └─ BossController.cs
│  ├─ UI/
│  │  ├─ MenuController.cs
│  │  ├─ GameplayUI.cs
│  │  ├─ UpgradeSelector.cs
│  │  └─ GameOverUI.cs
│  ├─ Systems/
│  │  ├─ WaveManager.cs
│  │  ├─ UpgradeSystem.cs
│  │  ├─ SaveManager.cs
│  │  └─ AudioManager.cs
│  └─ Utils/
│     ├─ ObjectPool.cs
│     └─ RandomHelper.cs
├─ Prefabs/
│  ├─ Player.prefab
│  ├─ Enemy.prefab
│  └─ Boss.prefab
├─ Scenes/
│  ├─ MainMenu.scene
│  ├─ Gameplay.scene
│  └─ GameOver.scene
└─ Resources/
   ├─ Audio/
   ├─ Sprites/
   └─ Data/
```

### 7.3 Principais Sistemas

**1. Player Input**
```
- Detectar touch/joystick
- Calcular movimento
- Validar ataques (range, cooldown)
- Executar habilidade especial
```

**2. Wave System**
```
- Gerar inimigos por onda
- Rastrear inimigos restantes
- Detectar vitória de onda
- Chamar seletor de upgrade
```

**3. Upgrade System**
```
- Pool de upgrades disponíveis
- Selecionar 3 aleatórios
- Aplicar upgrade ao jogador
- Salvar estado
```

**4. Save/Load**
```
- Guardar meta-upgrades
- Guardar ouro total
- Guardar personagens desbloqueados
- Usar PlayerPrefs (Unity) ou LocalStorage (Web)
```

### 7.4 Performance

**Otimizações para Mobile**:
- Object Pooling para inimigos/projéteis
- Limitar efeitos de partículas simultâneos
- Compactar assets (sprites otimizadas)
- Suportar diferentes resoluções (16:9, 18:9, etc)
- Frame rate alvo: 60fps (alguns podem usar 30fps em low-end)

---

## 8. MONETIZAÇÃO (OPCIONAL)

### 8.1 Free-to-Play Com Anúncios

**Opção 1: Ad-Supported**
- Anúncios de recompensa: Abrir cofre, reviver etc
- Anúncios intersticiais entre corridas (opcional)
- Versão paga remove ads

**Opção 2: Battle Pass / Season**
- Desafios semanais com recompensas
- Skins de personagem cosméticas
- Premium currency para cosméticas

**Opção 3: Freemium Puro**
- Grátis por completo
- Suporte com anúncios opcionais
- Doações voluntárias

### 8.2 Cosméticos (Não Pay-to-Win)
- Skins de personagem
- Efeitos de habilidade customizados
- Temas de interface
- Emotes / Reações

---

## 9. ROADMAP DE DESENVOLVIMENTO

### Fase 1: Protótipo (4-6 semanas)
- [ ] Criar personagem jogável básico
- [ ] Sistema de movimento e ataque
- [ ] 1-2 inimigos simples
- [ ] UI básica de jogo
- [ ] Sistema de ondas

### Fase 2: Mecânicas Essenciais (6-8 semanas)
- [ ] 3 personagens completos
- [ ] Sistema de upgrades funcional
- [ ] 5-7 tipos de inimigos
- [ ] Telas de menu e seleção
- [ ] System de save/load
- [ ] Ambientes múltiplos

### Fase 3: Conteúdo Expandido (4-6 semanas)
- [ ] Chefes únicos por fase
- [ ] Mais variação de upgrades
- [ ] Meta-upgrades permanentes
- [ ] Arte polida
- [ ] Áudio completo

### Fase 4: Otimização e Polimento (2-4 semanas)
- [ ] Testes de gameplay
- [ ] Balanceamento
- [ ] Otimização de performance
- [ ] Testes em múltiplos dispositivos
- [ ] Bug fixes

---

## 10. MÉTRICAS DE SUCESSO

### Gameplay
- Sessão média: 10-15 minutos
- Taxa de re-engagement: 30%+ 1 dia depois
- Jogadores completando fase 2+: 40%+
- Tempo até primeiro meta-upgrade: < 3 corridas

### Monetização (se aplicável)
- DAU (Daily Active Users)
- ARPU (Average Revenue Per User)
- LTV (Lifetime Value)
- Retenção em D1, D7, D30

---

## 11. REQUISITOS TÉCNICOS MINIMAIS

### Para Desenvolvimento
- Unity 2022.3+ ou equivalente
- Blender/Aseprite para assets
- VS Code/Rider para código
- Git para versionamento

### Para Publicação
- iOS: Mac com Xcode
- Android: Android Studio / APK build
- Accounts: App Store, Google Play
- Certificados de assinatura

---

## 12. CONSIDERAÇÕES FINAIS

Este design document fornece a base para um roguelite mobile sólido e viciante. Os pilares principais são:

1. **Simplificar para mobile**: Controles intuitivos, sessões curtas
2. **Loop viciante**: Progressão clara, sensação de avanço
3. **Replayabilidade**: Aleatoriedade no layout e upgrades
4. **Escalabilidade**: Fácil adicionar mais conteúdo

**Próximos Passos**:
- Validar mecânicas principais com protótipo
- Buscar feedback de testers iniciais
- Refinar balanceamento baseado em dados
- Preparar arte e som profissionais

---

## APÊNDICE: Checklist de Implementação

### Core Mechanics
- [ ] Movimento do jogador
- [ ] Sistema de ataque
- [ ] Habilidade especial com cooldown
- [ ] Inimigos básicos com IA
- [ ] Geração de ondas
- [ ] Sistema de coleta de ouro
- [ ] Seletor de upgrade

### UI
- [ ] Menu principal
- [ ] Seleção de personagem
- [ ] HUD em-game (HP, ouro, onda)
- [ ] Tela de seleção de upgrade
- [ ] Tela de game over
- [ ] Menu de configurações
- [ ] Tela de meta-upgrades

### Content
- [ ] 3 personagens jogáveis
- [ ] 3 fases/mundos
- [ ] 3 chefes únicos
- [ ] 15-20 upgrades variados
- [ ] 10+ tipos de inimigos
- [ ] Artisticamente consistente

### Polish
- [ ] Animações fluidas
- [ ] Efeitos de partículas
- [ ] Audio completo
- [ ] Feedback visual/audio de ações
- [ ] Transições suaves entre telas
- [ ] Balanceamento de dificuldade

---

**Última Atualização**: Fevereiro 2026  
**Versão**: 1.0
