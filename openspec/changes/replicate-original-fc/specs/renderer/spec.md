# Renderer Spec

## ADDED Requirements

### Requirement: Pixel-Perfect Rendering
The system SHALL render all graphics at exact 256x240 resolution.

#### Scenario: Canvas setup
- **WHEN** game initializes
- **THEN** create canvas with width=256 and height=240
- **AND** use `image-rendering: pixelated` CSS
- **AND** scale up with CSS transform for display

#### Scenario: Tile rendering
- **WHEN** rendering terrain tile
- **THEN** each tile is 16x16 pixels
- **AND** tiles align to 16x16 grid

#### Scenario: Sprite rendering
- **WHEN** rendering tank sprite
- **THEN** sprite is 16x16 pixels
- **AND** collision box is 14x14 centered
- **AND** no anti-aliasing applied

### Requirement: HUD Rendering
The system SHALL render HUD in top 32px above play area.

#### Scenario: HUD elements
- **WHEN** rendering HUD
- **THEN** show lives count (left)
- **AND** show current level (center)
- **AND** show hi-score (right)
- **AND** font is 8x8 pixel font

### Requirement: Sprite Animation
Tanks SHALL display different frames for each direction.

#### Scenario: Direction frames
- **WHEN** tank faces up
- **THEN** display sprite frame 0
- **WHEN** tank faces down
- **THEN** display sprite frame 1
- **WHEN** tank faces left
- **THEN** display sprite frame 2
- **WHEN** tank faces right
- **THEN** display sprite frame 3
