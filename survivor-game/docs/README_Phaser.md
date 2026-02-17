# ROGUELITE - PHASER 3

Um jogo roguelite minimalista e viciante feito com Phaser 3, pronto para rodar no navegador.

## 🚀 Quick Start

### Opção 1: Abrir Diretamente
1. Baixe o arquivo `index.html`
2. Abra em seu navegador (duplo clique ou arraste para o navegador)
3. Começe a jogar!

### Opção 2: Usar um Servidor Local
```bash
# Python 3
python -m http.server 8000

# Node.js com http-server
npx http-server

# Depois acesse: http://localhost:8000
```

## 🎮 Como Jogar

### Menu Principal
- **NOVO JOGO**: Inicia uma nova corrida
- Seu ouro total é exibido no topo

### Gameplay
- **WASD** ou **Mouse**: Movimento (seta ou arraste)
- **Espaço**: Ataque manual (automático contra inimigos próximos)
- Derrote inimigos para coletar ouro
- Complete as ondas para evoluir

### Upgrades
- A cada onda completa, escolha 1 de 3 upgrades aleatórios
- Aumente vida, dano ou velocidade
- Planejaexperiência para durar o máximo

### Game Over
- Quando morrer, receba seu ouro acumulado
- Ouro é salvo permanentemente e pode gastar em melhorias

## 📂 Estrutura do Projeto

```
roguelite/
├── index.html          # Jogo completo (tudo em um arquivo)
├── Phaser3_Implementation_Guide.md  # Guia técnico detalhado
└── README.md          # Este arquivo
```

## ⚙️ Configuração (Customização)

Para modificar o jogo, edite as constantes no `index.html`:

### Ajustar Dificuldade
```javascript
// Linha ~150 - ENEMY_TYPES
GOBLIN: { 
    name: 'Goblin', 
    health: 15,      // ← Aumentar para mais resistência
    attack: 3,       // ← Aumentar para mais dano
    speed: 2.5, 
    color: 0x52b788, 
    gold: 10 
}

// Linha ~215 - Player
this.maxHealth = this.characterData.health * SaveManager.getHealthMultiplier();
this.attack = this.characterData.attack * SaveManager.getAttackMultiplier();
this.speed = this.characterData.speed;  // ← Modificar multiplicador
```

### Adicionar Novos Inimigos
```javascript
// No ENEMY_TYPES
TROLL: { 
    name: 'Troll', 
    health: 60, 
    attack: 12, 
    speed: 1.5, 
    color: 0x4a7c59, 
    gold: 45 
}

// Na função spawnEnemy(), adicionar à lista de tipos disponíveis
```

### Adicionar Novos Upgrades
```javascript
// Na classe UpgradeManager, adicionar à array UPGRADES
{
    id: 4,
    name: '+50% Crítico',
    type: UPGRADE_TYPES.CRITICAL,
    description: 'Maior chance de dano duplicado'
}
```

## 🎨 Customizando Cores

As cores estão definidas em `COLORS`:
```javascript
COLORS = {
    BACKGROUND: 0x1a1a2e,      // Fundo escuro
    TEXT: 0xeaeaea,            // Texto branco
    ACCENT_GREEN: 0x00ff88,    // Verde neon
    ACCENT_MAGENTA: 0xff006e,  // Magenta
    ACCENT_CYAN: 0x00d4ff,     // Ciano
    RED: 0xd62828,             // Vermelho (dano)
    GOLD: 0xdaa520             // Ouro
}
```

## 💾 Save System

O jogo usa `localStorage` do navegador para salvar:
- **Ouro total** acumulado
- **Multiplicadores** de saúde/dano (para meta-upgrades futuros)

Limpar save (no console):
```javascript
localStorage.clear();
```

## 🔧 Expansões Possíveis

### 1. Múltiplos Personagens (Fácil)
```javascript
// Criar cena de seleção de personagem
// Passar escolha para GameScene via data.character
// Já está pronto! Basta criar a seleção UI
```

### 2. Mais Fases com Inimigos Diferentes
```javascript
// Modificar spawnEnemy() para escolher inimigos por onda
if (this.currentWave <= 5) {
    types = ['GOBLIN', 'WOLF'];  // Fase 1
} else if (this.currentWave <= 10) {
    types = ['SKELETON', 'KNIGHT']; // Fase 2
} else {
    types = ['DEMON', 'ELEMENTAL']; // Fase 3
}
```

### 3. Chefes
```javascript
class Boss extends Enemy {
    constructor(scene, x, y) {
        super(scene, x, y, 'BOSS', {
            name: 'Druida',
            health: 200,
            attack: 15,
            speed: 1.5,
            color: 0xd4efdf,
            gold: 500
        });
        this.phases = 3;
    }

    takeDamage(damage) {
        super.takeDamage(damage);
        
        // Ao atingir certos limites de HP
        if (this.health < this.maxHealth / 2) {
            this.specialAttack();
        }
    }

    specialAttack() {
        // Atacar múltiplos inimigos
        // Invocar aliados
        // Etc
    }
}

// Em GameScene.startWave()
if (this.currentWave % 5 === 0) {
    const boss = new Boss(this, 256, 256);
    this.enemies.add(boss);
}
```

### 4. Meta-Upgrades (Permanentes)
```javascript
// Criar cena de "Meta Shop"
class MetaUpgradeScene extends Phaser.Scene {
    create() {
        const healthCost = 100;
        const healthBtn = this.add.rectangle(100, 100, 100, 60, COLORS.ACCENT_GREEN);
        
        healthBtn.setInteractive();
        healthBtn.on('pointerdown', () => {
            if (SaveManager.spendGold(healthCost)) {
                SaveManager.upgradeHealth();  // Aumenta multiplicador
                // Feedback visual
            }
        });
    }
}
```

### 5. Áudio
```javascript
// Adicionar no BootScene
this.load.audio('music_menu', 'assets/audio/menu.mp3');
this.load.audio('sfx_attack', 'assets/audio/attack.wav');

// Em create()
this.sound.play('music_menu', { loop: true, volume: 0.5 });

// Ao atacar
this.sound.play('sfx_attack');
```

### 6. Particle Effects
```javascript
// Ao danificar inimigo
const particles = this.add.particles(0xff0000);
const emitter = particles.createEmitter({
    speed: 100,
    scale: { start: 1, end: 0 },
    lifespan: 500
});
emitter.emitParticleAt(enemy.x, enemy.y, 5);
```

## 📊 Estatísticas Padrão

**Personagens**:
- Guerreiro: 100 HP, 10 ATK, 2.0 SPD
- Mago: 60 HP, 15 ATK, 2.5 SPD
- Assassino: 75 HP, 18 ATK, 3.0 SPD

**Inimigos (Fase 1)**:
- Goblin: 15 HP, 3 ATK, 2.5 SPD, 10 ouro
- Lobo: 25 HP, 5 ATK, 2.8 SPD, 15 ouro
- Orc: 40 HP, 8 ATK, 1.8 SPD, 25 ouro

**Upgrades**:
- +20% Vida
- +15% Dano
- +25% Velocidade

**Progressão**:
- Onda 1-3: 3-5 inimigos (fácil)
- Onda 4-6: 6-8 inimigos (médio)
- Onda 7+: 9+ inimigos (difícil)

## 🐛 Troubleshooting

### Jogo não carrega
- Verifique se está usando HTTP (não file://)
- Tente limpar cache do navegador (Ctrl+F5)
- Verifique console do navegador (F12) para erros

### Performance baixa
- Reduzir quantidade de inimigos em startWave()
- Desativar physics debug
- Fechar outras abas

### Controles não funcionam
- Clique no jogo primeiro para dar foco
- Tente mouse em vez de teclado
- Verifique se JavaScript está ativado

## 📱 Mobile

O jogo funciona em mobile! Para testar:

1. Compartilhe o arquivo via servidor online
2. Acesse do celular
3. Use touch para movimento (arraste)
4. Espaço funciona com botão virtual (pode adicionar)

Para melhor experiência mobile, adicionar botões:
```html
<button id="attackBtn" style="position: fixed; bottom: 20px; right: 20px;">⚔️</button>

<script>
document.getElementById('attackBtn').addEventListener('click', () => {
    game.scene.scenes[0].player.attack();
});
</script>
```

## 🎯 Próximos Passos

1. **Testar Gameplay**: Jogue algumas rodadas, ajuste dificuldade
2. **Adicionar Inimigos**: Expanda com novos tipos
3. **Implementar Chefes**: Uma onda bônus com inimigo especial
4. **Meta-Upgrades**: Persistência permanente entre corridas
5. **Áudio**: Adicione música e efeitos sonoros
6. **Polimento Visual**: Animações, efeitos de partículas
7. **Deploy**: Publique online (itch.io, GitHub Pages, etc)

## 📚 Recursos Úteis

- [Documentação Phaser 3](https://photonstorm.github.io/phaser3-docs/)
- [Exemplos Phaser 3](https://phaser.io/examples)
- [Game Design Patterns](https://gameprogrammingpatterns.com/)

## 📄 Licença

Código disponível para uso educacional e comercial livremente. Desenvolva, customize, distribua!

## 💡 Dicas de Desenvolvimento

### Parar Rápido Após Morte
```javascript
// Em Player.die()
this.scene.time.delayedCall(300, () => {  // Reduzir de 500
    this.scene.endGame();
});
```

### Aumentar Dificuldade Progressiva
```javascript
// Em startWave()
const damageMultiplier = 1 + (this.currentWave * 0.05);
// Aplicar multiplicador aos inimigos
```

### Sistema de Combos
```javascript
class Player {
    constructor() {
        this.comboCounter = 0;
        this.comboTimeout = null;
    }

    attack() {
        // ... attack code ...
        this.comboCounter++;
        
        clearTimeout(this.comboTimeout);
        this.comboTimeout = setTimeout(() => {
            this.comboCounter = 0;
        }, 3000);

        // Dano aumenta com combo
        const damage = this.attack * (1 + this.comboCounter * 0.1);
        return damage;
    }
}
```

---

**Versão**: 1.0  
**Última atualização**: Fevereiro 2026  
**Desenvolvido com Phaser 3**

Divirta-se desenvolvendo! 🎮
