# INTEGRAÇÃO - 4 NOVAS CENAS

## 📋 Arquivos Criados

1. **statsScene.js** - Exibição de estatísticas do jogador
2. **howToPlayScene.js** - Tutorial de controles e mecânicas
3. **creditsScene.js** - Créditos de desenvolvimento
4. **achievementsScene.js** - Exibição de badges/conquistas
5. **achievementManager.js** - Gerenciador de conquistas (Singleton)
6. **sceneTranslations.js** - Traduções para as 4 novas cenas (EN, PT-BR, ES, FR)

---

## 🔗 Integração no index.html

Adicionar os scripts na seguinte ordem:

```html
<!-- ... scripts anteriores ... -->

<!-- Achievement Manager (before scenes) -->
<script src="src/services/achievementManager.js"></script>

<!-- Scene Translations (after i18n, before scenes) -->
<script src="src/localization/sceneTranslations.js"></script>

<!-- New Scenes -->
<script src="src/scenes/statsScene.js"></script>
<script src="src/scenes/howToPlayScene.js"></script>
<script src="src/scenes/creditsScene.js"></script>
<script src="src/scenes/achievementsScene.js"></script>

<!-- ... resto dos scripts ... -->
```

---

## ⚙️ Configuração no Phaser Game Config

Adicionar as 4 novas cenas à configuração:

```javascript
const config = {
    // ... config anterior ...
    scene: [
        BootScene,
        MenuScene,
        CharacterSelectScene,
        GameScene,
        UpgradeScene,
        GameOverScene,
        
        // Novas cenas
        StatsScene,           // ← Adicionar
        HowToPlayScene,       // ← Adicionar
        CreditsScene,         // ← Adicionar
        AchievementsScene,    // ← Adicionar
        
        // ... outras cenas ...
    ]
};
```

---

## 🎮 Conexões no MenuScene

Adicionar botões no menu para as novas cenas:

```javascript
// Em MenuScene.createSecondaryMenuButtons():

// Stats button
this.createSmallButton(
    width / 3 - 50,
    height - 40,
    'menu.statsButton',
    COLORS.ACCENT_GREEN,
    () => this.scene.start('Stats')
);

// How to Play button
this.createSmallButton(
    width / 2,
    height - 40,
    'menu.howToPlayButton',
    COLORS.ACCENT_CYAN,
    () => this.scene.start('HowToPlay')
);

// Achievements button (novo)
this.createSmallButton(
    width / 2 + 65,
    height - 40,
    'menu.achievementsButton',  // Adicionar tradução
    COLORS.ACCENT_MAGENTA,
    () => this.scene.start('Achievements')
);

// Credits button
this.createSmallButton(
    width / 2 + 130,
    height - 40,
    'menu.creditsButton',
    COLORS.ACCENT_MAGENTA,
    () => this.scene.start('Credits')
);
```

---

## 📊 StatsScene - Detalhes

### O que exibe:
```
STATISTICS
├─ Gameplay
│  ├─ Games Played: 15
│  └─ Best Wave: 25
├─ Combat
│  ├─ Total Kills: 1,250
│  └─ Total Gold: 5,000
├─ Time
│  └─ Total Playtime: 5h 30m 45s
├─ Averages
│  ├─ Avg Wave: 1.7
│  ├─ Avg Kills: 83/game
│  └─ Avg Gold: 333/game
└─ Milestones
   ├─ Play 10 Games: 15/10 ✓
   ├─ Defeat 100 Enemies: 1,250/100 ✓
   ├─ Defeat 1,000 Enemies: 1,250/1,000 ✓
   ├─ Reach Wave 20: 25/20 ✓
   └─ Reach Wave 50: 25/50
```

---

## 📖 HowToPlayScene - Detalhes

### O que exibe:
```
HOW TO PLAY

CONTROLS
⬆️ WASD/ARROWS - Move
👆 TOUCH - Move (Mobile)
⚔️ SPACE - Attack
🎮 TAP BUTTON - Attack (Mobile)

OBJECTIVE
Defeat enemies to gain gold and experience.
Each wave gets harder. Choose upgrades wisely!

TIPS
• Attack automatically when close to enemy
• Higher difficulties = more rewards
• Upgrades are permanent within a run
• Beat personal records!
```

---

## 🏆 AchievementsScene - Detalhes

### Sistema de Conquistas (13 total):

**Progression (4):**
- First Step (Wave 1) - 50g
- Rising Hero (Wave 10) - 100g
- Legend Awakens (Wave 20) - 250g
- Immortal (Wave 50) - 500g

**Combat (3):**
- Slayer (100 kills) - 100g
- Reaper (1,000 kills) - 300g
- Death's Messenger (5,000 kills) - 750g

**Gold (2):**
- Treasure Hunter (1,000g) - 100g
- Hoarder (10,000g) - 500g

**Gameplay (4):**
- Regular (10 games) - 100g
- Dedicated (50 games) - 250g
- Obsessed (100 games) - 500g

### Progress Bar:
- Exibe X/13 conquistas desbloqueadas
- Percentual de conclusão
- Badges com ícones (🔒 = locked, ⭐ = unlocked)

---

## 💳 CreditsScene - Detalhes

### O que exibe:
```
CREDITS

DEVELOPMENT
Game Design & Programming: Your Name
Pixel Art & Graphics: Artist Name

SPECIAL THANKS
★ Phaser 3 Community
★ Inspired by: Vampire Survivors, Nuclear Throne
★ All players and testers

SURVIVOR v1.0.0
Made with ❤️ for Pixel Art Gaming
Powered by Phaser 3
```

---

## 🎯 AchievementManager - Como Usar

### Verificar conquistas (ao finalizar jogo):
```javascript
// Em GameScene.endGame():
const stats = storageManager.getGameStats();
achievementManager.checkAchievements(stats);
```

### Escutar eventos de conquista:
```javascript
// Em qualquer cena:
eventBus.on(GAME_EVENTS.ACHIEVEMENT_UNLOCKED, (data) => {
    console.log(`Achievement unlocked: ${data.achievement.id}`);
    console.log(`Reward: ${data.reward} gold`);
    // Mostrar notificação visual
});
```

### Gerenciar conquistas:
```javascript
// Obter informações
achievementManager.getUnlockedCount();      // 8
achievementManager.getTotalCount();         // 13
achievementManager.getUnlockPercentage();   // 62%
achievementManager.isUnlocked('first_wave'); // true

// Agrupar por categoria
const grouped = achievementManager.getAchievementsByCategory();
```

---

## 🌍 Traduções Adicionadas

Adicionadas em **sceneTranslations.js** para 4 idiomas:

| Chave | EN | PT-BR | ES | FR |
|-------|----|----|----|----|
| stats.title | STATISTICS | ESTATÍSTICAS | ESTADÍSTICAS | STATISTIQUES |
| achievements.title | ACHIEVEMENTS | CONQUISTAS | LOGROS | RÉALISATIONS |
| credits.title | CREDITS | CRÉDITOS | CRÉDITOS | CRÉDITS |

---

## 🚀 Fluxo Completo de Menu

```
MENU
├─ PLAY NOW → CharacterSelect → Game
├─ SETTINGS → Settings
├─ [STATS] → Stats Scene
├─ [HOW TO PLAY] → HowToPlay Scene
├─ [ACHIEVEMENTS] → Achievements Scene
├─ [CREDITS] → Credits Scene
└─ EXIT → Confirmar saída
```

---

## 📌 Checklist de Implementação

- [ ] Adicionar scripts ao index.html (ordem correta)
- [ ] Adicionar cenas ao Phaser config
- [ ] Adicionar botões no MenuScene
- [ ] Testar navegação entre cenas
- [ ] Testar i18n em todos os idiomas
- [ ] Configurar AchievementManager no GameScene
- [ ] Testar desbloqueio de conquistas
- [ ] Verificar se StatScenes exibe dados corretamente

---

## 🔧 Personalização Recomendada

### Mudar nomes de créditos:
Em **sceneTranslations.js**, trocar:
```javascript
yourName: 'Seu Nome',        // ← Adicionar seu nome
artistName: 'Nome do Artista' // ← Adicionar nome do artista
```

### Adicionar mais conquistas:
Em **achievementManager.js**, adicionar novo ACHIEVEMENT_DEFINITIONS:
```javascript
NEW_ACHIEVEMENT: {
    id: 'new_achievement',
    labelKey: 'achievements.newAchievement',
    descriptionKey: 'achievements.newAchievementDesc',
    icon: '🆕',
    category: 'gameplay',
    requirement: (stats) => stats.gamesPlayed >= 200,
    reward: 1000
}
```

---

## 📞 Suporte & Debug

### Limpar conquistas (para testing):
```javascript
// No console do navegador:
achievementManager.clearAll();
```

### Ver conquistas desbloqueadas:
```javascript
// No console:
console.log(achievementManager.unlockedAchievements);
```

### Ver todas as conquistas:
```javascript
// No console:
console.log(achievementManager.getAchievementsByCategory());
```

---

**Status:** ✅ Pronto para integração  
**Tempo de integração:** ~30 minutos  
**Dependências:** BaseScene, StorageManager, i18n, EventBus
