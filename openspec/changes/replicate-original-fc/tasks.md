## 1. Project Setup

- [ ] 1.1 Verify 256x240 canvas resolution in Renderer.js
- [ ] 1.2 Set `image-rendering: pixelated` CSS on canvas
- [ ] 1.3 Lock game loop to 60fps

## 2. Game Core Implementation

- [ ] 2.1 Implement 16x16 tile grid system (13x13 play area)
- [ ] 2.2 Implement player tank with 2px/frame speed
- [ ] 2.3 Implement 4-direction movement with collision
- [ ] 2.4 Implement bullet system (player: 5px/frame, enemy: 2.5px/frame)
- [ ] 2.5 Implement 7 terrain types with correct properties
- [ ] 2.6 Implement 6 power-up types with effects

## 3. Enemy AI

- [ ] 3.1 Implement 4 spawn points at corners
- [ ] 3.2 Implement wave system (4 enemies per wave)
- [ ] 3.3 Implement PATROL → CHASE → ATTACK state machine
- [ ] 3.4 Implement 5 enemy types with correct speeds/health
- [ ] 3.5 Implement type distribution probabilities

## 4. Level System

- [ ] 4.1 Create Level 1 symmetric layout (20 enemies, 5 waves)
- [ ] 4.2 Create Level 2 with water obstacles (30 enemies, 6 waves)
- [ ] 4.3 Create Level 3 maze layout (40 enemies, 8 waves)
- [ ] 4.4 Implement level progression and looping

## 5. Audio System

- [ ] 5.1 Implement Web Audio API sound generation
- [ ] 5.2 Implement 8 sound effects with correct frequencies
- [ ] 5.3 Connect sounds to game events

## 6. UI/HUD

- [ ] 6.1 Render HUD in top 32px (lives, level, hi-score)
- [ ] 6.2 Implement title screen "BATTLE CITY"
- [ ] 6.3 Implement STAGE_CLEAR screen
- [ ] 6.4 Implement GAME_OVER screen
- [ ] 6.5 Implement PAUSED overlay

## 7. Game State Machine

- [ ] 7.1 TITLE → ROUND_START (180 frames) → PLAYING
- [ ] 7.2 PLAYING → STAGE_CLEAR → next ROUND_START or GAME_OVER
- [ ] 7.3 GAME_OVER → TITLE
- [ ] 7.4 Implement P key pause toggle

## 8. Verification

- [ ] 8.1 Verify canvas resolution: 256x240
- [ ] 8.2 Verify player speed: 2px/frame
- [ ] 8.3 Verify bullet speeds: player 5px, enemy 2.5px
- [ ] 8.4 Verify all 63 functional test cases pass
