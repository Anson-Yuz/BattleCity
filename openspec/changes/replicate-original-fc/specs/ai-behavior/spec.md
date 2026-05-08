# AI Behavior Spec

## ADDED Requirements

### Requirement: Enemy Spawn System
The system SHALL spawn enemies at 4 fixed spawn points in waves.

#### Scenario: Wave spawn timing
- **WHEN** a new wave begins
- **THEN** 4 enemies spawn at fixed positions (top-left, top-right, bottom-left, bottom-right)
- **AND** next wave spawns after 1300ms delay

#### Scenario: Enemy count per level
- **WHEN** Level 1 starts
- **THEN** 20 enemies spawn in 5 waves
- **WHEN** Level 2 starts
- **THEN** 30 enemies spawn in 6 waves
- **WHEN** Level 3 starts
- **THEN** 40 enemies spawn in 8 waves

### Requirement: Enemy AI States
Enemies SHALL follow a simple state machine: PATROL → CHASE → ATTACK.

#### Scenario: Patrol state
- **WHEN** enemy has no line-of-sight to player
- **THEN** enemy moves in current direction for 64-128 frames
- **AND** randomly changes direction at waypoints

#### Scenario: Chase state
- **WHEN** enemy detects player within range
- **THEN** enemy turns toward player
- **AND** increases speed by 20%

#### Scenario: Attack state
- **WHEN** enemy faces player
- **THEN** enemy fires bullet
- **AND** cooldown is 60-120 frames (random)

### Requirement: Enemy Type Distribution
The system SHALL spawn enemies according to type probabilities.

#### Scenario: Type selection
- **WHEN** spawning an enemy
- **THEN** 20% chance for Light tank (gray)
- **AND** 20% chance for Speed tank (blue)
- **AND** 35% chance for Medium tank (green)
- **AND** 15% chance for Heavy tank (dark blue)
- **AND** 10% chance for Flashing tank (red)
