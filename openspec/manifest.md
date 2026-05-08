# Battle City 2.0 - OpenSpec Document Index

## Overview

This document is the specification index for Battle City 2.0 project. All documents are organized following the OpenSpec framework.

## Directory Structure

```
openspec/
├── manifest.md                    # This document - index
├── agents/                       # AI collaboration instructions
│   ├── AGENTS.md                 # AI tool usage and prompts
│   └── PROJECT.md                # Project overview and status
├── capabilities/                 # Core capability specs (4 directories)
│   ├── game-core/               # Core game mechanics
│   │   └── spec.md
│   ├── renderer/                # Visual rendering system
│   │   └── spec.md
│   ├── ai-behavior/             # Enemy AI behavior
│   │   └── spec.md
│   └── level-system/            # Stage progression
│       └── spec.md
├── specs/                        # Master specification documents
│   ├── game-core/
│   │   ├── spec.md             # Main specification
│   │   └── diffs/              # FC vs current comparison
│   ├── ai-behavior/            # (planning)
│   ├── audio/                  # (planning)
│   ├── renderer/               # (planning)
│   └── verification/           # (planning)
├── changes/                      # Change proposals
│   ├── archive/                # Archived changes
│   ├── fix-6-critical-bugs/    # Current: bug fixes
│   ├── improve-visual-experience/  # Current: sprite rendering
│   └── ...                     # Other changes
└── .openspec.yaml              # OpenSpec configuration
```

## 4 Core Capability Directories

| Capability | Description | Status |
|------------|-------------|--------|
| game-core | Canvas 256x240, tank movement, combat, powerups | Defined |
| renderer | Sprite rendering, HUD layout, visual effects | Defined |
| ai-behavior | Enemy spawn, movement AI, attack behavior | Defined |
| level-system | 3 stages, 20/30/40 enemies, stage progression | Defined |

## Scoring Standards (100 points total)

| Category | Points | Description |
|----------|--------|-------------|
| 功能完整性 | 35 | All mechanics implemented per spec |
| 界面美观 | 35 | Visual fidelity to original FC |
| OpenSpec文档 | 30 | Complete documentation following spec-driven workflow |

## Implementation Checklist

### Core Capabilities (4 directories established)
- [x] Create openspec/agents/AGENTS.md
- [x] Create openspec/agents/PROJECT.md
- [x] Create openspec/capabilities/game-core/spec.md
- [x] Create openspec/capabilities/renderer/spec.md
- [x] Create openspec/capabilities/ai-behavior/spec.md
- [x] Create openspec/capabilities/level-system/spec.md

### Visual Prototype
- [x] Create visual-prototype.html demo page
- [x] Tank designs with metal texture
- [x] Terrain (brick, steel, water, forest)
- [x] Base with golden glow effect
- [x] Bullets with trails
- [x] Powerups with animations
- [x] HUD display (16px height)
- [x] Title screen (FC style)

### Pending Implementation (per requirements)
- [ ] Fix brick wall destruction (4x8x8 sub-blocks)
- [ ] Fix enemy spawn collision check
- [ ] Fix tank AABB collision
- [ ] Fix bullet vs bullet mutual destruction
- [ ] Fix base damage (any bullet triggers GAME_OVER)
- [ ] Fix boundary hit sparks
- [ ] Enable sprite rendering
- [ ] Implement 3 stages with correct enemy counts

## References

- Original game: Battle City (1985) by Namco
- Implementation: JavaScript + HTML5 Canvas
- Framework: OpenSpec spec-driven development