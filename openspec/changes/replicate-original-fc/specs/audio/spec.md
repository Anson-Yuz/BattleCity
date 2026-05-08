# Audio Spec

## ADDED Requirements

### Requirement: Sound Effect System
The system SHALL generate 8 distinct sound effects using Web Audio API.

#### Scenario: Shooting sound
- **WHEN** player fires bullet
- **THEN** play square wave at 440Hz for 50ms
- **AND** quick decay envelope

#### Scenario: Explosion sound
- **WHEN** tank or brick is destroyed
- **THEN** play noise burst at 150Hz for 200ms
- **AND** slow decay envelope

#### Scenario: Power-up collection
- **WHEN** player collects any power-up
- **THEN** play ascending arpeggio (C-E-G-C)
- **AND** each note lasts 60ms

#### Scenario: Player death
- **WHEN** player tank is destroyed
- **THEN** play descending tone from 200Hz to 50Hz
- **AND** duration 500ms

### Requirement: Sound Triggers
Each game event SHALL trigger the correct sound at the appropriate moment.

#### Scenario: Bullet hit brick
- **WHEN** bullet destroys brick tile
- **THEN** play explosion sound

#### Scenario: Bullet hit tank
- **WHEN** bullet destroys enemy tank
- **THEN** play explosion sound
- **AND** add 100ms delay

#### Scenario: Stage clear
- **WHEN** all enemies defeated
- **THEN** play ascending melody (C4-E4-G4-C5)
- **AND** each note 150ms
