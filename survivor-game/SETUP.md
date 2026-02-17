# SETUP & INSTALLATION GUIDE

Complete guide to set up and run the SURVIVOR game locally.

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- One of:
  - Python 3.x
  - Node.js 14+
  - Or any other HTTP server

## 🚀 Quick Start (2 minutes)

### Option 1: Python (Recommended)

```bash
# Navigate to project directory
cd survivor-game

# Run server
python3 -m http.server 8000

# Open browser
# http://localhost:8000
```

### Option 2: Node.js

```bash
# Install http-server (one time)
npm install -g http-server

# Run server
http-server

# Open browser
# http://localhost:8080
```

### Option 3: Python 2

```bash
python -m SimpleHTTPServer 8000
# http://localhost:8000
```

## 📁 Project Structure

```
survivor-game/
├── public/                 # Web entry point
│   └── index.html         # Main HTML file (OPEN THIS)
├── src/                   # Game source code
│   ├── app.js            # Main game instance
│   ├── constants/        # Game constants & definitions
│   ├── services/         # Singleton services
│   ├── entities/         # Game objects (Player, Enemy, etc)
│   ├── scenes/           # Game scenes (Menu, Game, etc)
│   └── localization/     # Translations (4 languages)
├── assets/               # Game assets (sprites, etc)
├── docs/                 # Documentation
├── README.md            # Main readme
└── package.json         # Project metadata
```

## 🎮 Running the Game

1. **Start HTTP Server**

```bash
python3 -m http.server 8000
```

2. **Open Browser**

Navigate to: `http://localhost:8000`

3. **Enjoy!**

The game will load automatically. Start with the Main Menu.

## 🛠️ Customization

### Add Custom Sprites

1. Create your sprites (PNG format recommended)
2. Place in `assets/sprites/` folder:

```
assets/
├── sprites/
│   ├── players/          # Player characters (40x40)
│   ├── enemies/          # Enemy sprites (32-56x32-56)
│   ├── bosses/           # Boss sprites (64x64)
│   ├── projectiles/      # Projectile sprites (8x8)
│   └── effects/          # Effect & particle sprites
└── backgrounds/          # Background tilesets
```

3. **Game will automatically load them!**

If sprites are missing, the game uses procedural generation as fallback.

### Modify Game Constants

Edit `src/constants/gameConstants.js`:

```javascript
// Change character stats
CHARACTER_STATS.WARRIOR.baseHealth = 150;  // Increase HP

// Change difficulty
DIFFICULTY_LEVELS.HARD.healthMult = 1.2;  // Harder enemies

// Change game config
GAME_CONFIG.PLAYER_SIZE = 50;  // Larger player sprite
```

### Modify Game Rules

Edit specific files:

- **Enemies**: `src/constants/enemyDefinitions.js`
- **Bosses**: `src/constants/bossDefinitions.js`
- **Power-ups**: `src/constants/powerUpDefinitions.js`
- **Difficulty**: `src/services/difficultyProgressionManager.js`

## 🌐 Deploy Online

### Option 1: GitHub Pages

1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select `main` branch as source
4. Game is live at: `https://yourusername.github.io/survivor-game`

### Option 2: Netlify

1. Connect GitHub repository
2. Set build command: (leave empty)
3. Set publish directory: `/public`
4. Deploy!

### Option 3: Vercel

1. Connect GitHub repository
2. Vercel auto-detects and deploys
3. Game is live in seconds!

### Option 4: Self-Hosted

1. Upload files to your server
2. Ensure HTTP server is running
3. Access via your domain

## 📝 File Size & Performance

Total size: ~1.5 MB (compressed)

- Phaser library: ~900 KB (from CDN)
- Game code: ~200 KB
- Assets: ~400 KB (with custom sprites)

### Optimize for Production

1. Minify JavaScript (optional, game is small)
2. Compress sprites (PNG → WebP)
3. Use gzip compression on server
4. Cache static assets

## 🐛 Troubleshooting

### Blank white page?

- Check browser console (F12)
- Ensure Phaser loaded from CDN
- Check network tab for failed requests

### Game won't start?

- Verify all script files are in correct folders
- Check index.html script paths
- Open browser console for errors

### Sprites not showing?

- Game uses fallback procedural generation
- This is intentional! Add custom sprites in `assets/`
- See "Add Custom Sprites" section above

### Performance issues?

- Try smaller map size
- Reduce enemy count in game settings
- Close other browser tabs
- Update graphics drivers

## 📱 Mobile Optimization

Game is fully responsive!

- Touch input works automatically
- Map scales to device size
- Works on iOS and Android
- Use landscape mode for best experience

## ✅ Verification Checklist

After setup, verify:

- [ ] Game loads without errors
- [ ] Menu displays correctly
- [ ] Can start a new game
- [ ] Can move player
- [ ] Enemies spawn
- [ ] Game is playable
- [ ] Save/load works
- [ ] Settings persist

## 🔧 Development Tips

### Hot Reload

If you modify code:

1. Save file
2. Refresh browser (F5)
3. Changes are live!

### Debug Mode

Edit `src/app.js` and set:

```javascript
arcade: {
    debug: true,         // Show physics
    debugShowBody: true, // Show hitboxes
}
```

### Console Logging

Check browser console (F12) for debug messages:

```
SURVIVOR Game Initialized
Version: 1.0.0
Built with Phaser 3
```

## 📚 Documentation

Detailed docs available in `/docs`:

- `CLEAN_CODE_ARCHITECTURE.md` - Code structure
- `GAMEPLAY_SYSTEM_COMPLETE.md` - Game mechanics
- `ASSET_SYSTEM_GUIDE.md` - Asset management
- `ENTITY_CLASSES_INTEGRATION.md` - Game objects
- And 15+ more...

## 🆘 Support

- **Bugs**: Open GitHub issue
- **Questions**: GitHub Discussions
- **Suggestions**: Create new issue with "Feature Request"

## 🚀 Next Steps

1. **Get it running** (follow Quick Start)
2. **Play and test** the game
3. **Add custom sprites** from `assets/` folder
4. **Customize game rules** in `src/constants/`
5. **Deploy online** (see Deploy Online section)
6. **Share with friends!**

---

**Happy developing!** 🎮

For more info, see `README.md`
