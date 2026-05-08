# Game Core Spec (Delta)

## MODIFIED Requirements

### Requirement: Canvas Resolution
The system SHALL display match original FC PPU output with pixel-accurate 256x240 resolution.

#### Scene: Display matches original FC output
- **WHEN** game renders to canvas
- **THEN** resolution is exactly 256x240 pixels
- **AND** tile size is 16x16 pixels
- **AND** play area is 13x13 tiles (208x208px)
- **AND** HUD occupies top 32px

### Requirement: Tank Movement
Player SHALL control tank movement with WASD/arrow keys, maintaining consistent speed per tank type.

#### Scene: Player uses keyboard to move
- **WHEN** player presses W/Up arrow
- **THEN** tank moves up at 2px/frame
- **WHEN** player presses S/Down arrow
- **THEN** tank moves down at 2px/frame
- **WHEN** player presses A/Left arrow
- **THEN** tank moves left at 2px/frame
- **WHEN** player presses D/Right arrow
- **THEN** tank moves right at 2px/frame

#### Scene: Tank-wall collision
- **WHEN** tank attempts to enter brick or steel tile
- **THEN** tank movement is blocked
- **AND** tank stays at current position

### Requirement: Combat System
Player SHALL fire bullets based on bullet and tank type, destroying enemies and terrain.

#### Scene: Player fires bullet
- **WHEN** player presses spacebar
- **THEN** bullet spawns in front of tank
- **AND** bullet travels forward at 5px/frame
- **AND** bullet cooldown starts (30 frames at level 0)

#### Scene: Bullet destroys brick wall
- **WHEN** player bullet hits brick tile
- **THEN** brick is destroyed
- **AND** bullet is removed

#### Scene: Bullet destroys enemy tank
- **WHEN** player bullet hits enemy tank collision box
- **THEN** enemy tank is destroyed
- **AND** score increases
- **AND** bullet is removed

### Requirement: Level Progression
Game SHALL provide 3 levels with different difficulty and unique layouts.

#### Scene: Game starts at level 1
- **WHEN** player presses Enter on title screen
- **THEN** level 1 starts with 20 enemies
- **AND** standard symmetric layout

#### Scene: Level complete advances to next
- **WHEN** all enemies in level are destroyed
- **THEN** STAGE_CLEAR state displays
- **AND** countdown then starts next level

#### Scene: All levels complete cycles to level 1
- **WHEN** level 3 is complete
- **THEN** game returns to level 1 with increased difficulty

### Requirement: Power-up System
Player SHALL collect power-ups that change gameplay.

#### Scene: Player collects star power-up
- **WHEN** player tank touches star power-up
- **THEN** fire level increases by 1 (max level 3)
- **AND** power-up disappears
- **AND** effect lasts until tank is destroyed

#### Scene: Player collects helmet power-up
- **WHEN** player tank touches helmet power-up
- **THEN** player is invincible for 7.5 seconds
- **AND** all enemy bullets bounce off

#### Scene: Player collects tank power-up
- **WHEN** player tank touches tank power-up
- **THEN** player gains +1 life
- **AND** power-up disappears

### Requirement: Game States
Game SHALL maintain correct state transitions: TITLE → PLAYING → GAME_OVER with pause capability.

#### Scene: Game over when lives reach zero
- **WHEN** player loses last life
- **THEN** GAME_OVER state activates
- **AND** score displays
- **AND** Enter returns to TITLE

#### Scene: Pause toggle during gameplay
- **WHEN** player presses P during PLAYING state
- **THEN** game pauses
- **AND** "PAUSED" text displays
- **WHEN** player presses P again
- **THEN** game resumes from pause

### Requirement: Tank Specifications
Each tank type SHALL have specific attributes.

| Type | Collision Box | Speed | Health | Spawn Rate |
|------|---------------|-------|--------|------------|
| Player | 14x14px | 2px/frame | 1 | - |
| Light (gray) | 14x14px | 1.5 | 1 | 20% |
| Speed (blue) | 14x14px | 2.5 | 1 | 20% |
| Medium (green) | 14x14px | 1.5 | 2 | 35% |
| Heavy (dark blue) | 14x14px | 1.0 | 3 | 15% |
| Flashing (red) | 14x14px | 1.5 | 1 | 10% |

### Requirement: Bullet Mechanics

| Type | Speed | Size | Max Active |
|------|-------|------|------------|
| Player | 5px/frame | 4x4px | 1 per tank |
| Enemy | 2.5px/frame | 4x4px | 3 global |

### Requirement: Terrain Types

| ID | Type | Destructible | Blocks Bullet | Blocks Tank |
|----|------|--------------|---------------|-------------|
| 0 | Empty | - | - | - |
| 1 | Brick | Yes (1 hit) | Yes | Yes |
| 2 | Steel | No | Yes | Yes |
| 3 | Water | - | No (pass through) | Yes |
| 4 | Forest | - | No (pass through) | No |
| 5 | Ice | - | No (pass through) | No (sliding) |
| 6 | Base | Yes | Yes | - |

### Requirement: Level Definitions

| Level | Enemy Count | Waves | Layout |
|-------|-------------|-------|--------|
| 1 | 20 | 5 x 4 | Standard symmetric |
| 2 | 30 | 6 x 5 | Water obstacles |
| 3 | 40 | 8 x 5 | Complex maze |

### Requirement: Power-up System

| Power-up | Effect | Duration | Drop Rate |
|----------|--------|----------|-----------|
| Star | +1 fire level (max 3) | Permanent | 5% |
| Bomb | Destroy all enemies | Instant | 5% |
| Clock | Freeze enemies | 10 seconds | 5% |
| Helmet | Invincibility | 7.5 seconds | 5% |
| Shovel | Steel walls around base | 30 seconds | 5% |
| Tank | +1 life | Permanent | 5% |

### Requirement: Fire Level System

| Level | Bullets | Fire Interval | Description |
|-------|---------|---------------|-------------|
| 0 | 1 | 30 frames | - |
| 1 | 1 | 20 frames | Fast fire |
| 2 | 2 | 20 frames | Double shot |
| 3 | 2 | 20 frames | Wide spread |

### Requirement: Game State Machine

```
TITLE → ROUND_START (180 frames) → PLAYING → STAGE_CLEAR → ROUND_START...
                                              ↓
                                        GAME_OVER → TITLE
```

### Requirement: Collision System
- Corner detection: Check 4 corners each frame
- Collision box: 14x14px centered on 16x16 sprite
- Bullet collision: 4x4px box

### Requirement: Input Controls

| Key | Action |
|-----|--------|
| W / Arrow Up | Move up |
| S / Arrow Down | Move down |
| A / Arrow Left | Move left |
| D / Arrow Right | Move right |
| Space | Fire |
| P | Pause/Resume |
| R | Restart level |
| Enter | Start game/Confirm |
