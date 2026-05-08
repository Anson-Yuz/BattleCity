# Verification Spec

## ADDED Requirements

### Requirement: Functional Test Cases
The system SHALL pass all functional verification tests.

#### Scenario: Canvas resolution
- **WHEN** measuring canvas dimensions
- **THEN** width is exactly 256 pixels
- **AND** height is exactly 240 pixels

#### Scenario: Player movement speed
- **WHEN** player moves tank
- **THEN** speed is exactly 2 pixels per frame

#### Scenario: Bullet speed
- **WHEN** player bullet travels
- **THEN** speed is exactly 5 pixels per frame
- **AND** enemy bullet speed is 2.5 pixels per frame

#### Scenario: Collision detection
- **WHEN** bullet hits brick
- **THEN** brick is destroyed
- **AND** bullet is removed

### Requirement: UI Verification
The system SHALL display all UI elements correctly.

#### Scenario: Title screen
- **WHEN** game loads
- **THEN** show "BATtle CITY" title
- **AND** show "Press ENTER to Start" prompt
- **AND** show hi-score

#### Scenario: Game over screen
- **WHEN** player loses all lives
- **THEN** show "GAME OVER" text
- **AND** show final score
- **AND** show "Press ENTER to Continue"
