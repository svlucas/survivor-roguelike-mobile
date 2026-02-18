# 🎮 SURVIVOR - Roguelite Minimalista

Um jogo roguelite ultra-simples mas com muitas funcionalidades!

## 🚀 Começar

```bash
cd survivor-game
python3 -m http.server 8000
```

Abra: `http://localhost:8000`

## 🎯 Como Jogar

- **WASD** ou **Setas** para mover
- **1-4** para mudar tipo de projectil
- Mate inimigos automaticamente
- Colete ouro
- Chegue à onda 5, 10 e 15 para enfrentar chefes!

## 👾 Inimigos

1. **Walker** (Verde) - Caminha em sua direção
2. **Shooter** (Azul) - Atira projectis
3. **Charger** (Vermelho) - Carrega você em alta velocidade

## 🔥 Chefes

1. **Titan** (Onda 5) - Ataca em área
2. **Specter** (Onda 10) - Se teletransporta
3. **Infernal** (Onda 15) - Invoca inimigos

## 🎯 Projectis

1. **Basic** (Amarelo) - Rápido e simples
2. **Piercing** (Magenta) - Penetra inimigos
3. **Explosive** (Laranja) - Explode ao impactar
4. **Slow** (Ciano) - Desacelera inimigos

## 🗻 Obstáculos

- **Pedra** - Não pode destruir
- **Árvore** - Não pode destruir
- **Cristal** - Pode destruir por ouro
- **Lava** - Causa dano ao tocar

## 🎨 Temas

- **Forest** (Verde) - Padrão
- **Cave** (Cinza) - Subterrâneo
- **Lava** (Vermelho) - Vulcânico
- **Ice** (Azul) - Congelado

## 📁 Estrutura

```
survivor-game/
├── public/
│   ├── index.html      ← Lógica do jogo
│   └── assets/         ← Seus visuais (opcional)
├── src/
│   └── constants/      ← Definições do jogo
│       ├── game.js     ← Temas e mapas
│       ├── hero.js     ← Stats do herói
│       ├── enemies.js  ← Inimigos e chefes
│       ├── projectiles.js
│       └── obstacles.js
└── README.md
```

## 🎨 Adicionar Visuais

Veja `ASSETS_GUIDE.md`

---

**Versão**: 1.0.1  
**Estrutura de pastas mas sem classes!**
