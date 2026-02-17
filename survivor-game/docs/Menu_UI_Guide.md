# GUIA DO MENU UI - ROGUELITE PHASER 3

---

## 📱 O que foi criado

### Menu Principal
- ✅ Título animado com efeito de piscar
- ✅ Estatísticas (Ouro Total, Melhor Onda)
- ✅ Botões interativos com hover effects
- ✅ Fundo com estrelas procedurais
- ✅ Design em pixel art style
- ✅ Layout responsivo para mobile

### Tela de Seleção de Personagem
- ✅ Exibição dos 3 personagens em cards
- ✅ Stats de cada personagem (HP, ATK, SPD)
- ✅ Descrição em pixel art style
- ✅ Efeito hover com animação
- ✅ Transição para GameScene ao selecionar

### Elementos Visuais
- ✅ Geração procedural de texturas (sem assets externos)
- ✅ Cores consistentes em pixel art
- ✅ Animações suaves com tweens
- ✅ Borda retro em todos os elementos

---

## 🎨 Estrutura Visual

### Paleta de Cores
```javascript
COLORS = {
    BACKGROUND: 0x1a1a2e,              // Roxo escuro (fundo)
    BACKGROUND_DARK: 0x0a0e27,         // Muito escuro (overlay)
    TEXT: 0xeaeaea,                    // Branco (texto principal)
    TEXT_DARK: 0x888888,               // Cinza (texto secundário)
    ACCENT_GREEN: 0x00ff88,            // Verde neon (destaque)
    ACCENT_MAGENTA: 0xff006e,          // Magenta (botões)
    ACCENT_CYAN: 0x00d4ff,             // Ciano (seleção)
    RED: 0xd62828,                     // Vermelho (dano)
    GOLD: 0xdaa520,                    // Dourado (moeda)
    PURPLE: 0x9b59b6,                  // Roxo (mágica)
    BLUE: 0x2e75b6                     // Azul (info)
}
```

### Fontes
Todas as fontes usam `'Courier New'` monospace para efeito retro pixel art.

---

## 🛠️ Como Customizar

### 1. Mudar Cores do Menu

**Título:**
```javascript
// MenuScene.create() - linha ~150
const title = this.add.text(width / 2, 60, 'ROGUELITE', {
    fill: '#00ff88'    // ← Mudar aqui (em hex)
});
```

**Botões:**
```javascript
// MenuScene.createMenuButton() - linha ~200
this.createMenuButton(
    width / 2,
    240,
    'NOVO JOGO',
    COLORS.ACCENT_CYAN,    // ← Mudar cor aqui
    () => this.scene.start('CharacterSelect')
);
```

### 2. Adicionar Novos Botões

```javascript
// No MenuScene.create(), após os botões existentes:

this.createMenuButton(
    width / 2,
    450,
    'SAIR',
    COLORS.ACCENT_MAGENTA,
    () => {
        console.log('Fechando jogo...');
        // Ou abrir tela de confirmação
    }
);
```

### 3. Mudar Título

```javascript
// MenuScene.create() - linha ~120
const title = this.add.text(width / 2, 60, 'MEU JOGO', {  // ← Mudar aqui
    fontSize: '56px',
    // ...
});
```

### 4. Adicionar Som ao Menu

```javascript
// Em BootScene.create(), após gerar assets:
// (Você pode usar Web Audio API ou Phaser Audio)

this.sound.add('menu_music');  // Se tiver arquivo
// OU gerar som proceduralmente (Web Audio)

createSimpleBeep(frequency = 440, duration = 100) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'square';  // Retro sound
    
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
}

// Ao clicar em botão:
this.createMenuButton(width / 2, 240, 'NOVO JOGO', COLORS.ACCENT_CYAN, () => {
    this.createSimpleBeep(440, 100);
    this.scene.start('CharacterSelect');
});
```

### 5. Customizar Cards de Personagem

**Mudar tamanho:**
```javascript
// CharacterSelectScene.createCharacterCard() - linha ~280
const cardWidth = 140;      // ← Aumentar/diminuir
const cardHeight = 200;     // ← Ajustar altura
```

**Mudar layout:**
```javascript
// Para colocar em fileira horizontal:
const startX = (width - totalWidth) / 2 + cardWidth / 2;

// Para colocar em 2x2 grid:
const grid = characters.length > 2;
if (grid) {
    // Calcular posições em grid
    const cardsPerRow = 2;
    const col = index % cardsPerRow;
    const row = Math.floor(index / cardsPerRow);
    const x = (width - cardWidth * 2 - spacing) / 2 + (col * (cardWidth + spacing)) + cardWidth / 2;
    const y = (height / 2 - 50) + (row * (cardHeight + spacing));
}
```

---

## 🔧 Adicionar Novas Cenas

### Template de Nova Cena

```javascript
class NovaScene extends Phaser.Scene {
    constructor() {
        super('NomeDaCena');  // Use nomes únicos
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        // Fundo
        this.add.image(width / 2, height / 2, 'stars_bg');
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK, 0.8).setOrigin(0.5);

        // Seu conteúdo aqui

        // Botão voltar (padrão)
        const backBtn = this.add.rectangle(30, height - 20, 80, 30, COLORS.ACCENT_MAGENTA);
        backBtn.setInteractive();
        backBtn.on('pointerdown', () => this.scene.start('Menu'));
        this.add.text(30, height - 20, '← VOLTAR', {
            fontSize: '11px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);
    }
}

// Adicionar ao config.scene: [..., NovaScene]
```

### Exemplo: Tela de Configurações

```javascript
class SettingsScene extends Phaser.Scene {
    constructor() {
        super('Settings');
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.add.image(width / 2, height / 2, 'stars_bg');
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BACKGROUND_DARK, 0.8).setOrigin(0.5);

        // Título
        this.add.text(width / 2, 40, 'CONFIGURAÇÕES', {
            fontSize: '28px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: '#00ff88'
        }).setOrigin(0.5);

        // Toggle Som
        this.add.text(width / 2 - 80, 120, 'Som: ', {
            fontSize: '14px',
            fontFamily: 'Courier New',
            fill: '#eaeaea'
        });

        const soundToggle = this.add.rectangle(width / 2 + 20, 130, 40, 20, COLORS.ACCENT_GREEN);
        soundToggle.setInteractive();
        let soundEnabled = true;

        soundToggle.on('pointerdown', () => {
            soundEnabled = !soundEnabled;
            soundToggle.setFillStyle(soundEnabled ? COLORS.ACCENT_GREEN : COLORS.RED);
        });

        // Botão voltar
        const backBtn = this.add.rectangle(30, height - 20, 80, 30, COLORS.ACCENT_MAGENTA);
        backBtn.setInteractive();
        backBtn.on('pointerdown', () => this.scene.start('Menu'));
        this.add.text(30, height - 20, '← VOLTAR', {
            fontSize: '11px',
            fontFamily: 'Courier New',
            fontStyle: 'bold',
            fill: COLORS.BACKGROUND_DARK
        }).setOrigin(0.5);
    }
}
```

---

## 📊 Sistema de Animações

### Tipos de Animações Usadas

**1. Tween (Suave)**
```javascript
this.tweens.add({
    targets: object,
    x: finalX,
    y: finalY,
    duration: 300,      // ms
    ease: 'Power2'      // Tipo de easing
});
```

**2. Looping**
```javascript
this.tweens.add({
    targets: title,
    alpha: { from: 1, to: 0.7 },
    duration: 1000,
    yoyo: true,         // Volta ao estado original
    repeat: -1          // Loop infinito
});
```

**3. Sequência**
```javascript
this.tweens.chain({
    targets: sprite,
    tweens: [
        { x: 100, duration: 500 },
        { y: 100, duration: 500 },
        { rotation: Math.PI * 2, duration: 500 }
    ]
});
```

### Adicionar Animação ao Botão

```javascript
card.on('pointerdown', () => {
    // Animar saída
    this.tweens.add({
        targets: card,
        alpha: 0,
        scaleX: 0.5,
        scaleY: 0.5,
        duration: 300,
        onComplete: () => {
            this.scene.start('Game', { character: characterKey });
        }
    });
});
```

---

## 🎮 Integrar com GameScene

### Receber Seleção do Personagem

```javascript
class GameScene extends Phaser.Scene {
    init(data) {
        this.selectedCharacter = data.character || 'WARRIOR';
    }

    create() {
        // Usar this.selectedCharacter para inicializar o jogador
        const charData = CHARACTERS[this.selectedCharacter];
        this.player = new Player(this, 256, 256, this.selectedCharacter);
    }
}
```

---

## 📱 Responsivo para Mobile

O jogo já é responsivo! Mas para melhorar:

```javascript
// No config:
scale: {
    mode: Phaser.Scale.RESIZE,  // Em vez de FIT
    autoCenter: Phaser.Scale.CENTER_BOTH,
    expandParent: true,
    orientation: Phaser.Scale.PORTRAIT
}
```

**Ajustar tamanhos baseado em resolução:**
```javascript
create() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Usar width e height para escalar elementos
    const fontSize = width > 400 ? '56px' : '40px';
    const buttonWidth = width > 400 ? 200 : 150;
}
```

---

## 🎨 Criar Botão com Ícone

```javascript
createButtonWithIcon(x, y, icon, text, color, callback) {
    const button = this.add.rectangle(x, y, 200, 50, color);
    button.setInteractive();
    button.on('pointerdown', callback);

    // Ícone (caractere ou símbolo)
    this.add.text(x - 40, y, icon, {
        fontSize: '20px',
        fill: COLORS.BACKGROUND_DARK
    }).setOrigin(0.5);

    // Texto
    this.add.text(x + 10, y, text, {
        fontSize: '16px',
        fontFamily: 'Courier New',
        fontStyle: 'bold',
        fill: COLORS.BACKGROUND_DARK
    }).setOrigin(0.5);
}

// Usar:
this.createButtonWithIcon(width / 2, 240, '⚔️', 'NOVO JOGO', COLORS.ACCENT_CYAN, () => {
    this.scene.start('CharacterSelect');
});
```

---

## 🎵 Adicionar Som Procedural

```javascript
class SoundGenerator {
    static playMenuClick(scene) {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.frequency.value = 600;
            osc.type = 'square';
            gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + 0.1);
        } catch (e) {
            console.log('Audio não disponível');
        }
    }

    static playMenuHover(scene) {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            
            osc.frequency.value = 800;
            osc.type = 'triangle';
            gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
            
            osc.start(audioCtx.currentTime);
            osc.stop(audioCtx.currentTime + 0.05);
        } catch (e) {
            console.log('Audio não disponível');
        }
    }
}

// Usar:
button.on('pointerdown', () => {
    SoundGenerator.playMenuClick(this);
    this.scene.start('CharacterSelect');
});

button.on('pointerover', () => {
    SoundGenerator.playMenuHover(this);
});
```

---

## 📋 Checklist de Implementação

- [x] Menu Principal com botões
- [x] Tela de Seleção de Personagem
- [x] Animações de hover
- [x] Sistema de cores
- [x] Responsivo para mobile
- [ ] Som procedural
- [ ] Tela de Configurações
- [ ] Tela de Créditos
- [ ] Tela de Game Over com stats
- [ ] Leaderboard

---

## 🚀 Próximos Passos

1. **Integrar GameScene**: Conectar seleção de personagem com gameplay
2. **Adicionar Sons**: Use `SoundGenerator` acima
3. **Tela de Configurações**: Mute, brilho, dificuldade
4. **Créditos**: Nomes de desenvolvedores, assets, inspiração
5. **Game Over Screen**: Mostrar stats da corrida
6. **Leaderboard**: Top 10 ondas

---

**Versão**: 1.0  
**Última Atualização**: Fevereiro 2026
