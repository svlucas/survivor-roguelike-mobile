# GUIA TÉCNICO - ROGUELITE MOBILE
## Exemplos de Código em C# para Unity

---

## 1. PLAYER CONTROLLER

### PlayerController.cs
```csharp
using UnityEngine;

public class PlayerController : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 5f;
    [SerializeField] private float attackRange = 1f;
    [SerializeField] private float attackCooldown = 0.5f;
    
    private Rigidbody2D rb;
    private Vector2 moveInput;
    private float lastAttackTime;
    private PlayerStats stats;
    private Animator animator;
    
    private void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        stats = GetComponent<PlayerStats>();
        animator = GetComponent<Animator>();
    }
    
    private void Update()
    {
        HandleInput();
        UpdateAnimation();
    }
    
    private void FixedUpdate()
    {
        Move();
    }
    
    private void HandleInput()
    {
        // Para Mobile: usar joystick virtual ou touch
        // Para testes: suportar teclas WASD
        moveInput.x = Input.GetAxis("Horizontal");
        moveInput.y = Input.GetAxis("Vertical");
        
        if (moveInput.magnitude > 0)
            moveInput = moveInput.normalized;
        
        // Ataque (espaço para testes, botão de UI para mobile)
        if (Input.GetKeyDown(KeyCode.Space) && CanAttack())
        {
            Attack();
        }
    }
    
    private void Move()
    {
        rb.velocity = moveInput * moveSpeed;
    }
    
    private void Attack()
    {
        lastAttackTime = Time.time;
        
        // Detectar inimigos próximos
        Collider2D[] hits = Physics2D.OverlapCircleAll(
            transform.position, 
            attackRange
        );
        
        foreach (Collider2D hit in hits)
        {
            if (hit.CompareTag("Enemy"))
            {
                EnemyController enemy = hit.GetComponent<EnemyController>();
                if (enemy != null)
                {
                    float damage = stats.Attack;
                    enemy.TakeDamage(damage);
                }
            }
        }
        
        animator.SetTrigger("Attack");
    }
    
    private bool CanAttack()
    {
        return Time.time - lastAttackTime >= attackCooldown;
    }
    
    private void UpdateAnimation()
    {
        if (moveInput.magnitude > 0)
        {
            animator.SetBool("IsMoving", true);
            animator.SetFloat("MoveX", moveInput.x);
            animator.SetFloat("MoveY", moveInput.y);
        }
        else
        {
            animator.SetBool("IsMoving", false);
        }
    }
    
    public void TakeDamage(float damage)
    {
        stats.Health -= damage;
        animator.SetTrigger("Hit");
        
        if (stats.Health <= 0)
        {
            Die();
        }
    }
    
    private void Die()
    {
        animator.SetTrigger("Death");
        GameManager.Instance.GameOver();
        enabled = false;
    }
}
```

### PlayerStats.cs
```csharp
using UnityEngine;

public class PlayerStats : MonoBehaviour
{
    [SerializeField] private float maxHealth = 100f;
    [SerializeField] private float attackDamage = 10f;
    [SerializeField] private float attackSpeed = 1f;
    
    private float currentHealth;
    
    // Meta-upgrades (carregados do save)
    public static float HealthMultiplier = 1f;
    public static float AttackMultiplier = 1f;
    
    private void Start()
    {
        currentHealth = maxHealth * HealthMultiplier;
    }
    
    public float Health
    {
        get { return currentHealth; }
        set { currentHealth = Mathf.Clamp(value, 0, MaxHealth); }
    }
    
    public float MaxHealth
    {
        get { return maxHealth * HealthMultiplier; }
    }
    
    public float Attack
    {
        get { return attackDamage * AttackMultiplier; }
    }
    
    public void ApplyUpgrade(UpgradeData upgrade)
    {
        switch (upgrade.type)
        {
            case UpgradeType.Health:
                maxHealth *= 1.2f; // +20%
                currentHealth = MaxHealth;
                break;
                
            case UpgradeType.Damage:
                attackDamage *= 1.15f; // +15%
                break;
                
            case UpgradeType.Speed:
                attackSpeed *= 1.25f; // +25%
                GetComponent<PlayerController>().moveSpeed *= 1.1f;
                break;
                
            case UpgradeType.Ability:
                // Desbloquear nova habilidade
                break;
        }
    }
}
```

---

## 2. ENEMY SYSTEM

### EnemyController.cs
```csharp
using UnityEngine;

public class EnemyController : MonoBehaviour
{
    [SerializeField] private float maxHealth = 30f;
    [SerializeField] private float attackDamage = 5f;
    [SerializeField] private float moveSpeed = 2f;
    [SerializeField] private float attackRange = 0.8f;
    [SerializeField] private float attackCooldown = 1.5f;
    [SerializeField] private int goldDrop = 10;
    
    private float currentHealth;
    private Transform playerTransform;
    private float lastAttackTime;
    private Animator animator;
    private Rigidbody2D rb;
    
    private void Start()
    {
        currentHealth = maxHealth;
        playerTransform = GameObject.FindGameObjectWithTag("Player").transform;
        animator = GetComponent<Animator>();
        rb = GetComponent<Rigidbody2D>();
    }
    
    private void Update()
    {
        if (playerTransform == null) return;
        
        float distanceToPlayer = Vector2.Distance(
            transform.position, 
            playerTransform.position
        );
        
        if (distanceToPlayer <= attackRange)
        {
            Attack();
        }
        else
        {
            MoveTowardPlayer();
        }
    }
    
    private void MoveTowardPlayer()
    {
        Vector2 direction = (playerTransform.position - transform.position).normalized;
        rb.velocity = direction * moveSpeed;
        
        animator.SetBool("IsMoving", true);
        animator.SetFloat("MoveX", direction.x);
        animator.SetFloat("MoveY", direction.y);
    }
    
    private void Attack()
    {
        rb.velocity = Vector2.zero;
        animator.SetBool("IsMoving", false);
        
        if (Time.time - lastAttackTime >= attackCooldown)
        {
            lastAttackTime = Time.time;
            animator.SetTrigger("Attack");
            
            PlayerController player = playerTransform.GetComponent<PlayerController>();
            if (player != null)
            {
                player.TakeDamage(attackDamage);
            }
        }
    }
    
    public void TakeDamage(float damage)
    {
        currentHealth -= damage;
        animator.SetTrigger("Hit");
        
        if (currentHealth <= 0)
        {
            Die();
        }
    }
    
    private void Die()
    {
        animator.SetTrigger("Death");
        GameManager.Instance.AddGold(goldDrop);
        
        // Desabilitar depois da animação
        Invoke(nameof(DestroyEnemy), 0.5f);
    }
    
    private void DestroyEnemy()
    {
        ObjectPool.Instance.ReturnEnemy(gameObject);
    }
}
```

---

## 3. WAVE SYSTEM

### WaveManager.cs
```csharp
using UnityEngine;
using UnityEngine.Events;

public class WaveManager : MonoBehaviour
{
    [SerializeField] private int startingEnemyCount = 3;
    [SerializeField] private float enemySpawnRadius = 8f;
    [SerializeField] private Transform spawnPoints;
    
    private int currentWave = 1;
    private int enemiesToSpawn;
    private int enemiesAlive;
    private bool waveInProgress;
    
    public UnityEvent<int> OnWaveStart = new UnityEvent<int>();
    public UnityEvent OnWaveComplete = new UnityEvent();
    public UnityEvent OnPhaseComplete = new UnityEvent();
    
    private void Start()
    {
        StartWave();
    }
    
    public void StartWave()
    {
        currentWave++;
        enemiesToSpawn = startingEnemyCount + (currentWave - 1);
        enemiesAlive = 0;
        waveInProgress = true;
        
        OnWaveStart.Invoke(currentWave);
        SpawnEnemies();
    }
    
    private void SpawnEnemies()
    {
        for (int i = 0; i < enemiesToSpawn; i++)
        {
            Vector2 randomPos = Random.insideUnitCircle * enemySpawnRadius;
            Vector3 spawnPos = transform.position + (Vector3)randomPos;
            
            GameObject enemy = ObjectPool.Instance.GetEnemy();
            enemy.transform.position = spawnPos;
            enemy.SetActive(true);
            
            enemiesAlive++;
        }
    }
    
    public void EnemyDefeated()
    {
        enemiesAlive--;
        
        if (enemiesAlive <= 0 && waveInProgress)
        {
            CompleteWave();
        }
    }
    
    private void CompleteWave()
    {
        waveInProgress = false;
        
        // Verificar se é chefe (a cada 5 waves)
        if (currentWave % 5 == 0)
        {
            SpawnBoss();
            OnPhaseComplete.Invoke();
        }
        else
        {
            OnWaveComplete.Invoke();
            // UI abre seletor de upgrade
        }
    }
    
    private void SpawnBoss()
    {
        // Lógica para spawn de chefe
    }
}
```

---

## 4. UPGRADE SYSTEM

### UpgradeData.cs
```csharp
using UnityEngine;

public enum UpgradeType
{
    Health,
    Damage,
    Speed,
    Ability,
    Critical,
    Lifesteal,
    Shield
}

[System.Serializable]
public class UpgradeData
{
    public UpgradeType type;
    public string name;
    public string description;
    public Sprite icon;
    public float value;
}
```

### UpgradeSelector.cs
```csharp
using UnityEngine;
using UnityEngine.UI;

public class UpgradeSelector : MonoBehaviour
{
    [SerializeField] private UpgradeData[] availableUpgrades;
    [SerializeField] private Button[] upgradeButtons;
    [SerializeField] private Text[] upgradeTexts;
    
    private UpgradeData[] selectedUpgrades = new UpgradeData[3];
    
    public void ShowUpgradeSelection()
    {
        gameObject.SetActive(true);
        Time.timeScale = 0; // Pausar jogo
        
        // Selecionar 3 upgrades aleatórios
        SelectRandomUpgrades();
        
        // Mostrar nos botões
        for (int i = 0; i < 3; i++)
        {
            upgradeTexts[i].text = selectedUpgrades[i].name + "\n" + 
                                   selectedUpgrades[i].description;
            upgradeButtons[i].onClick.AddListener(() => ChooseUpgrade(i));
        }
    }
    
    private void SelectRandomUpgrades()
    {
        // Garantir 3 upgrades diferentes
        for (int i = 0; i < 3; i++)
        {
            selectedUpgrades[i] = availableUpgrades[
                Random.Range(0, availableUpgrades.Length)
            ];
        }
    }
    
    public void ChooseUpgrade(int index)
    {
        PlayerStats player = GameObject.FindGameObjectWithTag("Player")
            .GetComponent<PlayerStats>();
        
        player.ApplyUpgrade(selectedUpgrades[index]);
        
        Time.timeScale = 1; // Retomar jogo
        gameObject.SetActive(false);
        
        // Próxima onda
        WaveManager.Instance.StartWave();
    }
}
```

---

## 5. GAME MANAGER

### GameManager.cs
```csharp
using UnityEngine;

public class GameManager : MonoBehaviour
{
    public static GameManager Instance { get; private set; }
    
    private int totalGold = 0;
    private int currentRunGold = 0;
    private int currentWave = 1;
    private bool isGameOver = false;
    
    private void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
        }
        else
        {
            Instance = this;
        }
    }
    
    public void AddGold(int amount)
    {
        currentRunGold += amount;
        UIManager.Instance.UpdateGoldDisplay(currentRunGold);
    }
    
    public void GameOver()
    {
        isGameOver = true;
        totalGold += currentRunGold;
        SaveManager.SaveGold(totalGold);
        
        UIManager.Instance.ShowGameOverScreen(currentWave, currentRunGold);
    }
    
    public int GetTotalGold() => totalGold;
    public int GetCurrentRunGold() => currentRunGold;
    public int GetCurrentWave() => currentWave;
}
```

### SaveManager.cs
```csharp
using UnityEngine;

public class SaveManager : MonoBehaviour
{
    private const string GOLD_KEY = "TotalGold";
    private const string HEALTH_MULTIPLIER_KEY = "HealthMult";
    private const string ATTACK_MULTIPLIER_KEY = "AttackMult";
    
    public static void SaveGold(int gold)
    {
        PlayerPrefs.SetInt(GOLD_KEY, gold);
        PlayerPrefs.Save();
    }
    
    public static int LoadGold()
    {
        return PlayerPrefs.GetInt(GOLD_KEY, 0);
    }
    
    public static void SaveMetaUpgrades(float healthMult, float attackMult)
    {
        PlayerPrefs.SetFloat(HEALTH_MULTIPLIER_KEY, healthMult);
        PlayerPrefs.SetFloat(ATTACK_MULTIPLIER_KEY, attackMult);
        PlayerPrefs.Save();
    }
    
    public static (float, float) LoadMetaUpgrades()
    {
        float healthMult = PlayerPrefs.GetFloat(HEALTH_MULTIPLIER_KEY, 1f);
        float attackMult = PlayerPrefs.GetFloat(ATTACK_MULTIPLIER_KEY, 1f);
        return (healthMult, attackMult);
    }
}
```

---

## 6. UI MANAGER

### UIManager.cs
```csharp
using UnityEngine;
using UnityEngine.UI;

public class UIManager : MonoBehaviour
{
    public static UIManager Instance { get; private set; }
    
    [SerializeField] private Text healthText;
    [SerializeField] private Text goldText;
    [SerializeField] private Text waveText;
    [SerializeField] private Image healthBar;
    [SerializeField] private Canvas gameOverCanvas;
    
    private void Awake()
    {
        if (Instance != null && Instance != this)
            Destroy(gameObject);
        else
            Instance = this;
    }
    
    public void UpdateHealthDisplay(float current, float max)
    {
        healthText.text = $"{(int)current}/{(int)max}";
        healthBar.fillAmount = current / max;
    }
    
    public void UpdateGoldDisplay(int gold)
    {
        goldText.text = $"Gold: {gold}";
    }
    
    public void UpdateWaveDisplay(int wave)
    {
        waveText.text = $"Wave {wave}";
    }
    
    public void ShowGameOverScreen(int wave, int gold)
    {
        gameOverCanvas.gameObject.SetActive(true);
        
        Text summaryText = gameOverCanvas.GetComponentInChildren<Text>();
        summaryText.text = $"Waves Survived: {wave}\nGold Earned: {gold}";
    }
}
```

---

## 7. OBJECT POOL

### ObjectPool.cs
```csharp
using UnityEngine;
using System.Collections.Generic;

public class ObjectPool : MonoBehaviour
{
    public static ObjectPool Instance { get; private set; }
    
    [SerializeField] private GameObject enemyPrefab;
    [SerializeField] private int poolSize = 20;
    
    private Queue<GameObject> enemyPool;
    
    private void Awake()
    {
        Instance = this;
        InitializePool();
    }
    
    private void InitializePool()
    {
        enemyPool = new Queue<GameObject>();
        
        for (int i = 0; i < poolSize; i++)
        {
            GameObject enemy = Instantiate(enemyPrefab);
            enemy.SetActive(false);
            enemyPool.Enqueue(enemy);
        }
    }
    
    public GameObject GetEnemy()
    {
        if (enemyPool.Count > 0)
        {
            return enemyPool.Dequeue();
        }
        else
        {
            // Expandir pool se necessário
            return Instantiate(enemyPrefab);
        }
    }
    
    public void ReturnEnemy(GameObject enemy)
    {
        enemy.SetActive(false);
        enemyPool.Enqueue(enemy);
    }
}
```

---

## 8. DICAS DE IMPLEMENTAÇÃO

### Para Input Mobile
```csharp
public class TouchInputManager : MonoBehaviour
{
    [SerializeField] private Joystick joystick; // Usar asset "Mobile Joystick"
    [SerializeField] private Button attackButton;
    [SerializeField] private Button abilityButton;
    
    private void Update()
    {
        Vector2 input = joystick.Direction;
        // Enviar para PlayerController
    }
}
```

### Para Efeitos de Partículas
```csharp
public class EffectManager : MonoBehaviour
{
    [SerializeField] private ParticleSystem damageEffect;
    [SerializeField] private ParticleSystem healEffect;
    
    public void PlayDamageEffect(Vector3 position)
    {
        ParticleSystem ps = Instantiate(damageEffect, position, Quaternion.identity);
        Destroy(ps.gameObject, 2f);
    }
}
```

### Para Áudio
```csharp
public class AudioManager : MonoBehaviour
{
    [SerializeField] private AudioSource musicSource;
    [SerializeField] private AudioSource sfxSource;
    
    [SerializeField] private AudioClip attackSound;
    [SerializeField] private AudioClip deathSound;
    
    public void PlayAttackSound()
    {
        sfxSource.PlayOneShot(attackSound);
    }
    
    public void PlayBGM(AudioClip clip)
    {
        musicSource.clip = clip;
        musicSource.Play();
    }
}
```

---

## CHECKLIST DE IMPLEMENTAÇÃO

### Semana 1-2: Core Mechanics
- [ ] PlayerController básico (movimento + ataque)
- [ ] EnemyController básico
- [ ] WaveManager com spawn
- [ ] Detecção de morte

### Semana 3-4: Upgrade System
- [ ] UpgradeData e tipos
- [ ] UpgradeSelector UI
- [ ] Aplicação de upgrades
- [ ] SaveManager para stats

### Semana 5-6: UI e Polish
- [ ] UIManager com displays
- [ ] Menu de seleção de personagem
- [ ] Tela de Game Over
- [ ] Menu de meta-upgrades

### Semana 7-8: Content
- [ ] 3 personagens com stats diferentes
- [ ] 8-10 tipos de inimigos
- [ ] 3 chefes únicos
- [ ] 15-20 upgrades variados

### Semana 9-10: Balanceamento
- [ ] Ajustar dificuldade das ondas
- [ ] Equilibrar economia de ouro
- [ ] Testar progressão de meta-upgrades
- [ ] Ajustar pacing

### Semana 11-12: Otimização
- [ ] Performance em low-end devices
- [ ] Testes de diferentes resoluções
- [ ] Bug fixes e polimento
- [ ] Preparar para publicação

---

**Nota**: Este código é um guia estrutural. Adapte conforme suas necessidades específicas!
