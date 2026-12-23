// Checkfall campaign: 60 authored puzzle layouts using one-way ledges, full walls, purple triggers, keys, switches and player-chosen promotion.
export const LEVELS = [
  {
    "title": "The First Barricade",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 4,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "bishop",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "Three Pieces Deep",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 4,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Bishop's Exit",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 4,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "bishop",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Knight's Detour",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 4,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Lower Wall",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "bishop",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Narrow Escape",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Double Jump",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "bishop",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Blind Corner",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Long Corridor",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "bishop",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Rook's Patience",
    "tag": "FOUNDATIONS / BLOCKED RANK",
    "mission": "Clear the rank without breaking the route",
    "description": "Three friendly pieces obstruct the rook's lane. Full blocks seal the upper and lower bypasses; each blocker has a distinct escape route.",
    "objective": "Move all three friendly blockers, capture the enemy rook, then take the king.",
    "hint": "Every blocker is necessary. The enemy rook is a second capture, not the final target. Do not try to go around the wall.",
    "par": 5,
    "mode": "chess",
    "mechanic": "corridor-clear",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-b",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker-c",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "The Split Landing",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 5,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 0,
        "y": 3,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "pawn",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 0,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 6,
        "y": 0
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 5,
        "y": 5
      }
    ]
  },
  {
    "title": "The Bishop's Perch",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 0,
        "y": 1,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 1,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 2
      }
    ]
  },
  {
    "title": "A Diagonal Below",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "bishop",
        "x": 5,
        "y": 3,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "rook",
        "x": 2,
        "y": 6,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 1,
        "y": 1,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 6,
        "y": 6
      }
    ]
  },
  {
    "title": "The Two Knights",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 4,
        "y": 6,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 4,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 3,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      }
    ]
  },
  {
    "title": "The Pawn's Shelter",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 0,
        "y": 1,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 6,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "pawn",
        "x": 4,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 6,
        "y": 4
      }
    ]
  },
  {
    "title": "The Fallen Rook",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 3,
        "y": 3,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 1,
        "y": 2,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 6,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 5
      }
    ]
  },
  {
    "title": "The Bishop's Corner",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 6,
        "y": 2,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 5,
        "y": 2,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 4,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      }
    ]
  },
  {
    "title": "Stacked Against You",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "knight",
        "x": 5,
        "y": 6,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 4,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "pawn",
        "x": 6,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 5,
        "y": 2
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "The High King",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 5,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "queen",
        "x": 5,
        "y": 6,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "knight",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "pawn",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 3,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 0,
        "y": 0
      },
      {
        "x": 5,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "The Narrow Crown",
    "tag": "ADVANCED / STACKING & ROUTING",
    "mission": "Find the landing route",
    "description": "A mixed formation of friendly and enemy pieces sits on separated ledges. Use the knight's jump, the slider's line and the pieces themselves as supports.",
    "objective": "Use the available pieces and their landing positions to capture the stationary king.",
    "hint": "Do not assume the piece that starts closest to the king is the one that should finish. Check what each move leaves supported.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stacking-route",
    "pieces": [
      {
        "id": "hero",
        "kind": "bishop",
        "x": 4,
        "y": 0,
        "side": "player"
      },
      {
        "id": "ally",
        "kind": "pawn",
        "x": 0,
        "y": 2,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 1,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 3,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 6,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 2,
        "y": 2
      }
    ]
  },
  {
    "title": "Purple Release",
    "tag": "PURPLE TRIGGERS / STACKING",
    "mission": "Release the sealed crossing",
    "description": "A purple trigger switches the central wall off. Two bishops block the lower lane; one must become a support under the enemy rook while the other leaves the rank.",
    "objective": "Activate the trigger, clear both bishops, capture the enemy rook, then take the king.",
    "hint": "The knight reaches the trigger with an L-jump. Move the bishop nearest the enemy rook onto the bottom shelf; the rook will land on it after the capture.",
    "par": 5,
    "mode": "chess",
    "mechanic": "purple-trigger-stack",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "trigger-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-a",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ],
    "initialActiveWallGroups": [
      "purple"
    ],
    "toggleWalls": [
      {
        "id": "purple-gate",
        "x": 3,
        "y": 5,
        "group": "purple"
      }
    ],
    "triggers": [
      {
        "id": "trigger",
        "x": 0,
        "y": 3,
        "group": "purple"
      }
    ]
  },
  {
    "title": "The Reversed Trigger",
    "tag": "PURPLE TRIGGERS / STACKING",
    "mission": "Release the sealed crossing",
    "description": "A purple trigger switches the central wall off. Two bishops block the lower lane; one must become a support under the enemy rook while the other leaves the rank.",
    "objective": "Activate the trigger, clear both bishops, capture the enemy rook, then take the king.",
    "hint": "The knight reaches the trigger with an L-jump. Move the bishop nearest the enemy rook onto the bottom shelf; the rook will land on it after the capture.",
    "par": 5,
    "mode": "chess",
    "mechanic": "purple-trigger-stack",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "trigger-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-a",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 3
      }
    ],
    "initialActiveWallGroups": [
      "purple"
    ],
    "toggleWalls": [
      {
        "id": "purple-gate",
        "x": 3,
        "y": 5,
        "group": "purple"
      }
    ],
    "triggers": [
      {
        "id": "trigger",
        "x": 6,
        "y": 3,
        "group": "purple"
      }
    ]
  },
  {
    "title": "The Upper Trigger",
    "tag": "PURPLE TRIGGERS / STACKING",
    "mission": "Release the sealed crossing",
    "description": "A purple trigger switches the central wall off. Two bishops block the lower lane; one must become a support under the enemy rook while the other leaves the rank.",
    "objective": "Activate the trigger, clear both bishops, capture the enemy rook, then take the king.",
    "hint": "The knight reaches the trigger with an L-jump. Move the bishop nearest the enemy rook onto the bottom shelf; the rook will land on it after the capture.",
    "par": 5,
    "mode": "chess",
    "mechanic": "purple-trigger-stack",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "trigger-knight",
        "kind": "knight",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop-a",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 1,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ],
    "initialActiveWallGroups": [
      "purple"
    ],
    "toggleWalls": [
      {
        "id": "purple-gate",
        "x": 3,
        "y": 5,
        "group": "purple"
      }
    ],
    "triggers": [
      {
        "id": "trigger",
        "x": 0,
        "y": 2,
        "group": "purple"
      }
    ]
  },
  {
    "title": "Purple Staircase",
    "tag": "PURPLE TRIGGERS / STACKING",
    "mission": "Release the sealed crossing",
    "description": "A purple trigger switches the central wall off. Two bishops block the lower lane; one must become a support under the enemy rook while the other leaves the rank.",
    "objective": "Activate the trigger, clear both bishops, capture the enemy rook, then take the king.",
    "hint": "The knight reaches the trigger with an L-jump. Move the bishop nearest the enemy rook onto the bottom shelf; the rook will land on it after the capture.",
    "par": 5,
    "mode": "chess",
    "mechanic": "purple-trigger-stack",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "trigger-knight",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop-a",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 3
      }
    ],
    "initialActiveWallGroups": [
      "purple"
    ],
    "toggleWalls": [
      {
        "id": "purple-gate",
        "x": 3,
        "y": 5,
        "group": "purple"
      }
    ],
    "triggers": [
      {
        "id": "trigger",
        "x": 6,
        "y": 2,
        "group": "purple"
      }
    ]
  },
  {
    "title": "The Split Trigger",
    "tag": "PURPLE TRIGGERS / STACKING",
    "mission": "Release the sealed crossing",
    "description": "A purple trigger switches the central wall off. Two bishops block the lower lane; one must become a support under the enemy rook while the other leaves the rank.",
    "objective": "Activate the trigger, clear both bishops, capture the enemy rook, then take the king.",
    "hint": "The knight reaches the trigger with an L-jump. Move the bishop nearest the enemy rook onto the bottom shelf; the rook will land on it after the capture.",
    "par": 5,
    "mode": "chess",
    "mechanic": "purple-trigger-stack",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "trigger-knight",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-a",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "bishop-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 3
      }
    ],
    "initialActiveWallGroups": [
      "purple"
    ],
    "toggleWalls": [
      {
        "id": "purple-gate",
        "x": 3,
        "y": 5,
        "group": "purple"
      }
    ],
    "triggers": [
      {
        "id": "trigger",
        "x": 1,
        "y": 3,
        "group": "purple"
      }
    ]
  },
  {
    "title": "The Brass Passage",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "One key opens a two-cell gate. The bishop blocks the lower approach; two full blocks prevent the queen from slipping around it. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-26",
        "x": 0,
        "y": 2
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-26"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-26"
      }
    ]
  },
  {
    "title": "The Locked Rank",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The key is on a higher ledge. The rook must return to the lower lane after collecting it. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-27",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-27"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-27"
      }
    ]
  },
  {
    "title": "The Keeper's Detour",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The upper key and lower blocker force two different pieces to move. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "queen",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-28",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-28"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-28"
      }
    ]
  },
  {
    "title": "The Split Corridor",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The sealed spine has no route around it; both gate cells open from one key. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-29",
        "x": 6,
        "y": 2
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-29"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-29"
      }
    ]
  },
  {
    "title": "The Key and the Knight",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The rook can collect the key, but the helper must vacate the rank before the crossing. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-30",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-30"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-30"
      }
    ]
  },
  {
    "title": "The Iron Seam",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "A full stone wall prevents a high detour. The key is the only way through. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-31",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-31"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-31"
      }
    ]
  },
  {
    "title": "The Brass Stair",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The key rests on a one-way ledge; the helper's landing square is part of the route. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "queen",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-32",
        "x": 0,
        "y": 2
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-32"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-32"
      }
    ]
  },
  {
    "title": "The Narrow Crossing",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "Two gates share one key. The bishop must leave the rank before the rook can cross. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-33",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-33"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-33"
      }
    ]
  },
  {
    "title": "The Last Tumbler",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The key is above the starting square. The helper cannot collect it for you. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-34",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-34"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-34"
      }
    ]
  },
  {
    "title": "The Vault Rank",
    "tag": "KEYS / DOUBLE SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The final key passage tests the difference between a ledge and a solid wall. Green ledges catch falling pieces; the stone spine is a full wall. An enemy rook guards the far landing; it must be captured before the king.",
    "objective": "Collect the key, clear the bishop, pass both gates, capture the enemy rook, then take the king.",
    "hint": "The key opens both gate cells. The bishop must leave the fifth rank. The enemy rook is a second target; the king cannot be taken first.",
    "par": 5,
    "mode": "chess",
    "mechanic": "key-gate",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "helper",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "enemy-guard",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "key-35",
        "x": 6,
        "y": 2
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "keyId": "key-35"
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "keyId": "key-35"
      }
    ]
  },
  {
    "title": "Twin Circuits",
    "tag": "PRESSURE SWITCHES / SOLID GATE",
    "mission": "Complete the circuit",
    "description": "Two separated pressure plates must be held simultaneously. The bishop seals the crossing lane until it is moved.",
    "objective": "Occupy both plates, clear the bishop, and capture the king.",
    "hint": "The knights jump to the far plates and remain there. Move the bishop off the fifth rank; then the rook can cross the single gate.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-pressure",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "left-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "right-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 1,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "left-36",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      },
      {
        "id": "right-36",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-36",
          "right-36"
        ]
      }
    ]
  },
  {
    "title": "The Paired Levers",
    "tag": "PRESSURE SWITCHES / SOLID GATE",
    "mission": "Complete the circuit",
    "description": "Two separated pressure plates must be held simultaneously. The bishop seals the crossing lane until it is moved.",
    "objective": "Occupy both plates, clear the bishop, and capture the king.",
    "hint": "The knights jump to the far plates and remain there. Move the bishop off the fifth rank; then the rook can cross the single gate.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-pressure",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "left-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "right-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "left-37",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      },
      {
        "id": "right-37",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-37",
          "right-37"
        ]
      }
    ]
  },
  {
    "title": "Hold Both Ends",
    "tag": "PRESSURE SWITCHES / SOLID GATE",
    "mission": "Complete the circuit",
    "description": "Two separated pressure plates must be held simultaneously. The bishop seals the crossing lane until it is moved.",
    "objective": "Occupy both plates, clear the bishop, and capture the king.",
    "hint": "The knights jump to the far plates and remain there. Move the bishop off the fifth rank; then the rook can cross the single gate.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-pressure",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "left-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "right-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 1,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "left-38",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      },
      {
        "id": "right-38",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-38",
          "right-38"
        ]
      }
    ]
  },
  {
    "title": "The Gatekeepers",
    "tag": "PRESSURE SWITCHES / SOLID GATE",
    "mission": "Complete the circuit",
    "description": "Two separated pressure plates must be held simultaneously. The bishop seals the crossing lane until it is moved.",
    "objective": "Occupy both plates, clear the bishop, and capture the king.",
    "hint": "The knights jump to the far plates and remain there. Move the bishop off the fifth rank; then the rook can cross the single gate.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-pressure",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "left-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "right-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "left-39",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      },
      {
        "id": "right-39",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-39",
          "right-39"
        ]
      }
    ]
  },
  {
    "title": "The Long Contact",
    "tag": "PRESSURE SWITCHES / SOLID GATE",
    "mission": "Complete the circuit",
    "description": "Two separated pressure plates must be held simultaneously. The bishop seals the crossing lane until it is moved.",
    "objective": "Occupy both plates, clear the bishop, and capture the king.",
    "hint": "The knights jump to the far plates and remain there. Move the bishop off the fifth rank; then the rook can cross the single gate.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-pressure",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "left-knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "right-knight",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 1,
        "y": 5
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "left-40",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      },
      {
        "id": "right-40",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-40",
          "right-40"
        ]
      }
    ]
  },
  {
    "title": "Latch and Release",
    "tag": "TOGGLE SWITCHES / DOUBLE CAPTURE",
    "mission": "Latch both gates open",
    "description": "Two toggle plates latch the double gate open. An enemy rook then blocks the king's file, so the final route requires two captures.",
    "objective": "Activate both toggles, capture the enemy rook, then capture the king.",
    "hint": "The knights can reach the two left/right plates. Once both toggles are active, the rook crosses the two-cell gate and must take the enemy rook before the king.",
    "par": 4,
    "mode": "chess",
    "mechanic": "toggle-double-capture",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "toggle-a-41",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "toggle-b-41",
        "x": 1,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-41",
          "toggle-b-41"
        ]
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-41",
          "toggle-b-41"
        ]
      }
    ]
  },
  {
    "title": "The Memory Switches",
    "tag": "TOGGLE SWITCHES / DOUBLE CAPTURE",
    "mission": "Latch both gates open",
    "description": "Two toggle plates latch the double gate open. An enemy rook then blocks the king's file, so the final route requires two captures.",
    "objective": "Activate both toggles, capture the enemy rook, then capture the king.",
    "hint": "The knights can reach the two left/right plates. Once both toggles are active, the rook crosses the two-cell gate and must take the enemy rook before the king.",
    "par": 4,
    "mode": "chess",
    "mechanic": "toggle-double-capture",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "toggle-a-42",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "toggle-b-42",
        "x": 5,
        "y": 2,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-42",
          "toggle-b-42"
        ]
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-42",
          "toggle-b-42"
        ]
      }
    ]
  },
  {
    "title": "Double Click",
    "tag": "TOGGLE SWITCHES / DOUBLE CAPTURE",
    "mission": "Latch both gates open",
    "description": "Two toggle plates latch the double gate open. An enemy rook then blocks the king's file, so the final route requires two captures.",
    "objective": "Activate both toggles, capture the enemy rook, then capture the king.",
    "hint": "The knights can reach the two left/right plates. Once both toggles are active, the rook crosses the two-cell gate and must take the enemy rook before the king.",
    "par": 4,
    "mode": "chess",
    "mechanic": "toggle-double-capture",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "toggle-a-43",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "toggle-b-43",
        "x": 1,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-43",
          "toggle-b-43"
        ]
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-43",
          "toggle-b-43"
        ]
      }
    ]
  },
  {
    "title": "Two Signals",
    "tag": "TOGGLE SWITCHES / DOUBLE CAPTURE",
    "mission": "Latch both gates open",
    "description": "Two toggle plates latch the double gate open. An enemy rook then blocks the king's file, so the final route requires two captures.",
    "objective": "Activate both toggles, capture the enemy rook, then capture the king.",
    "hint": "The knights can reach the two left/right plates. Once both toggles are active, the rook crosses the two-cell gate and must take the enemy rook before the king.",
    "par": 4,
    "mode": "chess",
    "mechanic": "toggle-double-capture",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "toggle-a-44",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "toggle-b-44",
        "x": 5,
        "y": 2,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-44",
          "toggle-b-44"
        ]
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-44",
          "toggle-b-44"
        ]
      }
    ]
  },
  {
    "title": "The Relay Circuit",
    "tag": "TOGGLE SWITCHES / DOUBLE CAPTURE",
    "mission": "Latch both gates open",
    "description": "Two toggle plates latch the double gate open. An enemy rook then blocks the king's file, so the final route requires two captures.",
    "objective": "Activate both toggles, capture the enemy rook, then capture the king.",
    "hint": "The knights can reach the two left/right plates. Once both toggles are active, the rook crosses the two-cell gate and must take the enemy rook before the king.",
    "par": 4,
    "mode": "chess",
    "mechanic": "toggle-double-capture",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "enemy-rook",
        "kind": "rook",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      }
    ],
    "switches": [
      {
        "id": "toggle-a-45",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "toggle-b-45",
        "x": 1,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-a",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-45",
          "toggle-b-45"
        ]
      },
      {
        "id": "gate-b",
        "x": 4,
        "y": 5,
        "requiresSwitches": [
          "toggle-a-45",
          "toggle-b-45"
        ]
      }
    ]
  },
  {
    "title": "The Promotion Lift",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "The pawn must climb its own one-way ledge ladder. Promotion collects the key; an enemy rook blocks the queen's finishing line.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "Use the pawn's first double-step to reach the first shelf. Then advance one square at a time. Choose a queen or rook for the two captures beyond the gate.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotionChoices": [
      "queen",
      "rook",
      "bishop",
      "knight"
    ],
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "rook",
        "x": 2,
        "y": 0,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 0,
        "y": 2
      },
      {
        "x": 0,
        "y": 3
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "keys": [
      {
        "id": "crown-key-46",
        "x": 0,
        "y": 0
      }
    ],
    "doors": [
      {
        "id": "crown-gate",
        "x": 3,
        "y": 0,
        "keyId": "crown-key-46"
      }
    ]
  },
  {
    "title": "Pawn's Bargain",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "The pawn must climb its own one-way ledge ladder. Promotion collects the key; an enemy rook blocks the queen's finishing line.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "Use the pawn's first double-step to reach the first shelf. Then advance one square at a time. Choose a queen or rook for the two captures beyond the gate.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotionChoices": [
      "queen",
      "rook",
      "bishop",
      "knight"
    ],
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "rook",
        "x": 2,
        "y": 0,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 1,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "keys": [
      {
        "id": "crown-key-47",
        "x": 1,
        "y": 0
      }
    ],
    "doors": [
      {
        "id": "crown-gate",
        "x": 3,
        "y": 0,
        "keyId": "crown-key-47"
      }
    ]
  },
  {
    "title": "The Crown Route",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "The pawn must climb its own one-way ledge ladder. Promotion collects the key; an enemy rook blocks the queen's finishing line.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "Use the pawn's first double-step to reach the first shelf. Then advance one square at a time. Choose a queen or rook for the two captures beyond the gate.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotionChoices": [
      "queen",
      "rook",
      "bishop",
      "knight"
    ],
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "rook",
        "x": 4,
        "y": 0,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "keys": [
      {
        "id": "crown-key-48",
        "x": 2,
        "y": 0
      }
    ],
    "doors": [
      {
        "id": "crown-gate",
        "x": 3,
        "y": 0,
        "keyId": "crown-key-48"
      }
    ]
  },
  {
    "title": "Four Ranks to Freedom",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "The pawn must climb its own one-way ledge ladder. Promotion collects the key; an enemy rook blocks the queen's finishing line.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "Use the pawn's first double-step to reach the first shelf. Then advance one square at a time. Choose a queen or rook for the two captures beyond the gate.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotionChoices": [
      "queen",
      "rook",
      "bishop",
      "knight"
    ],
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "rook",
        "x": 4,
        "y": 0,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "keys": [
      {
        "id": "crown-key-49",
        "x": 5,
        "y": 0
      }
    ],
    "doors": [
      {
        "id": "crown-gate",
        "x": 3,
        "y": 0,
        "keyId": "crown-key-49"
      }
    ]
  },
  {
    "title": "The Last Promotion",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "The pawn must climb its own one-way ledge ladder. Promotion collects the key; an enemy rook blocks the queen's finishing line.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "Use the pawn's first double-step to reach the first shelf. Then advance one square at a time. Choose a queen or rook for the two captures beyond the gate.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotionChoices": [
      "queen",
      "rook",
      "bishop",
      "knight"
    ],
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "blocker",
        "kind": "rook",
        "x": 4,
        "y": 0,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 0,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 6,
        "y": 2
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 3,
        "y": 6
      }
    ],
    "keys": [
      {
        "id": "crown-key-50",
        "x": 6,
        "y": 0
      }
    ],
    "doors": [
      {
        "id": "crown-gate",
        "x": 3,
        "y": 0,
        "keyId": "crown-key-50"
      }
    ]
  },
  {
    "title": "The Fourfold Vault",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-51",
        "x": 5,
        "y": 2
      },
      {
        "id": "upper-key-51",
        "x": 2,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-51",
        "x": 0,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-51",
        "x": 1,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-51",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-51",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-51",
        "x": 5,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-51",
          "upper-key-51"
        ],
        "requiresSwitches": [
          "a-51",
          "b-51",
          "c-51",
          "d-51",
          "switch-e-51"
        ]
      },
      {
        "id": "gate-right",
        "x": 4,
        "y": 5,
        "requiresKeys": [
          "vault-key-51",
          "upper-key-51"
        ],
        "requiresSwitches": [
          "a-51",
          "b-51",
          "c-51",
          "d-51",
          "switch-e-51"
        ]
      }
    ]
  },
  {
    "title": "The Weight of the Vault",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 0,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-52",
        "x": 1,
        "y": 2
      },
      {
        "id": "upper-key-52",
        "x": 4,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-52",
        "x": 6,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-52",
        "x": 5,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-52",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-52",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-52",
        "x": 1,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-52",
          "upper-key-52"
        ],
        "requiresSwitches": [
          "a-52",
          "b-52",
          "c-52",
          "d-52",
          "switch-e-52"
        ]
      },
      {
        "id": "gate-right",
        "x": 2,
        "y": 5,
        "requiresKeys": [
          "vault-key-52",
          "upper-key-52"
        ],
        "requiresSwitches": [
          "a-52",
          "b-52",
          "c-52",
          "d-52",
          "switch-e-52"
        ]
      }
    ]
  },
  {
    "title": "No Single Signal",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-53",
        "x": 5,
        "y": 2
      },
      {
        "id": "upper-key-53",
        "x": 2,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-53",
        "x": 0,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-53",
        "x": 1,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-53",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-53",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-53",
        "x": 5,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-53",
          "upper-key-53"
        ],
        "requiresSwitches": [
          "a-53",
          "b-53",
          "c-53",
          "d-53",
          "switch-e-53"
        ]
      },
      {
        "id": "gate-right",
        "x": 4,
        "y": 5,
        "requiresKeys": [
          "vault-key-53",
          "upper-key-53"
        ],
        "requiresSwitches": [
          "a-53",
          "b-53",
          "c-53",
          "d-53",
          "switch-e-53"
        ]
      }
    ]
  },
  {
    "title": "The Longest Circuit",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 0,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-54",
        "x": 1,
        "y": 2
      },
      {
        "id": "upper-key-54",
        "x": 4,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-54",
        "x": 6,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-54",
        "x": 5,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-54",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-54",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-54",
        "x": 1,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-54",
          "upper-key-54"
        ],
        "requiresSwitches": [
          "a-54",
          "b-54",
          "c-54",
          "d-54",
          "switch-e-54"
        ]
      },
      {
        "id": "gate-right",
        "x": 2,
        "y": 5,
        "requiresKeys": [
          "vault-key-54",
          "upper-key-54"
        ],
        "requiresSwitches": [
          "a-54",
          "b-54",
          "c-54",
          "d-54",
          "switch-e-54"
        ]
      }
    ]
  },
  {
    "title": "The Bishop's Toll",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-55",
        "x": 5,
        "y": 2
      },
      {
        "id": "upper-key-55",
        "x": 2,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-55",
        "x": 0,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-55",
        "x": 1,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-55",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-55",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-55",
        "x": 5,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-55",
          "upper-key-55"
        ],
        "requiresSwitches": [
          "a-55",
          "b-55",
          "c-55",
          "d-55",
          "switch-e-55"
        ]
      },
      {
        "id": "gate-right",
        "x": 4,
        "y": 5,
        "requiresKeys": [
          "vault-key-55",
          "upper-key-55"
        ],
        "requiresSwitches": [
          "a-55",
          "b-55",
          "c-55",
          "d-55",
          "switch-e-55"
        ]
      }
    ]
  },
  {
    "title": "The Four-Point Lock",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 0,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-56",
        "x": 1,
        "y": 2
      },
      {
        "id": "upper-key-56",
        "x": 4,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-56",
        "x": 6,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-56",
        "x": 5,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-56",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-56",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-56",
        "x": 1,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-56",
          "upper-key-56"
        ],
        "requiresSwitches": [
          "a-56",
          "b-56",
          "c-56",
          "d-56",
          "switch-e-56"
        ]
      },
      {
        "id": "gate-right",
        "x": 2,
        "y": 5,
        "requiresKeys": [
          "vault-key-56",
          "upper-key-56"
        ],
        "requiresSwitches": [
          "a-56",
          "b-56",
          "c-56",
          "d-56",
          "switch-e-56"
        ]
      }
    ]
  },
  {
    "title": "The Memory Vault",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-57",
        "x": 5,
        "y": 2
      },
      {
        "id": "upper-key-57",
        "x": 2,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-57",
        "x": 0,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-57",
        "x": 1,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-57",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-57",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-57",
        "x": 5,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-57",
          "upper-key-57"
        ],
        "requiresSwitches": [
          "a-57",
          "b-57",
          "c-57",
          "d-57",
          "switch-e-57"
        ]
      },
      {
        "id": "gate-right",
        "x": 4,
        "y": 5,
        "requiresKeys": [
          "vault-key-57",
          "upper-key-57"
        ],
        "requiresSwitches": [
          "a-57",
          "b-57",
          "c-57",
          "d-57",
          "switch-e-57"
        ]
      }
    ]
  },
  {
    "title": "The Sealed Spine",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 0,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-58",
        "x": 1,
        "y": 2
      },
      {
        "id": "upper-key-58",
        "x": 4,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-58",
        "x": 6,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-58",
        "x": 5,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-58",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-58",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-58",
        "x": 1,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-58",
          "upper-key-58"
        ],
        "requiresSwitches": [
          "a-58",
          "b-58",
          "c-58",
          "d-58",
          "switch-e-58"
        ]
      },
      {
        "id": "gate-right",
        "x": 2,
        "y": 5,
        "requiresKeys": [
          "vault-key-58",
          "upper-key-58"
        ],
        "requiresSwitches": [
          "a-58",
          "b-58",
          "c-58",
          "d-58",
          "switch-e-58"
        ]
      }
    ]
  },
  {
    "title": "The Last Circuit",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 5
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 6,
        "y": 1
      },
      {
        "x": 5,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 4,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-59",
        "x": 5,
        "y": 2
      },
      {
        "id": "upper-key-59",
        "x": 2,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-59",
        "x": 0,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-59",
        "x": 1,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-59",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-59",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-59",
        "x": 5,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-59",
          "upper-key-59"
        ],
        "requiresSwitches": [
          "a-59",
          "b-59",
          "c-59",
          "d-59",
          "switch-e-59"
        ]
      },
      {
        "id": "gate-right",
        "x": 4,
        "y": 5,
        "requiresKeys": [
          "vault-key-59",
          "upper-key-59"
        ],
        "requiresSwitches": [
          "a-59",
          "b-59",
          "c-59",
          "d-59",
          "switch-e-59"
        ]
      }
    ]
  },
  {
    "title": "Checkfall: Final Arrangement",
    "tag": "MASTER / TWO KEYS + FIVE SWITCHES",
    "mission": "Complete the master circuit",
    "description": "Two keys and five toggle plates open the two-cell gate. A high bishop must reach the final plate; a separate route collects the upper key. Clear the bishop on the crossing rank before sending the rook through.",
    "objective": "Collect both keys, activate all five toggle plates, clear the crossing bishop and capture the red king.",
    "hint": "The high bishop reaches the fifth plate from the upper ledge. The key-runner visits its lower plate before the upper key. The far knight collects the other key while pressing its plate. The two lower knights set the remaining plates.",
    "par": 8,
    "mode": "chess",
    "mechanic": "master-circuit",
    "pieces": [
      {
        "id": "hero",
        "kind": "rook",
        "x": 6,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-a",
        "kind": "knight",
        "x": 5,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-b",
        "kind": "knight",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "key-runner",
        "kind": "knight",
        "x": 6,
        "y": 4,
        "side": "player"
      },
      {
        "id": "knight-d",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 0,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "switch-c",
        "kind": "bishop",
        "x": 0,
        "y": 0,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 4,
        "y": 6
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 6,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 4,
        "y": 1
      },
      {
        "x": 0,
        "y": 1
      },
      {
        "x": 1,
        "y": 2
      }
    ],
    "walls": [
      {
        "x": 3,
        "y": 0
      },
      {
        "x": 2,
        "y": 0
      },
      {
        "x": 3,
        "y": 1
      },
      {
        "x": 2,
        "y": 1
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 2,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 1,
        "y": 4
      }
    ],
    "keys": [
      {
        "id": "vault-key-60",
        "x": 1,
        "y": 2
      },
      {
        "id": "upper-key-60",
        "x": 4,
        "y": 0
      }
    ],
    "switches": [
      {
        "id": "a-60",
        "x": 6,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "b-60",
        "x": 5,
        "y": 3,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "c-60",
        "x": 5,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "d-60",
        "x": 1,
        "y": 2,
        "doorId": "master-gate",
        "mode": "toggle"
      },
      {
        "id": "switch-e-60",
        "x": 1,
        "y": 1,
        "doorId": "master-gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate-left",
        "x": 3,
        "y": 5,
        "requiresKeys": [
          "vault-key-60",
          "upper-key-60"
        ],
        "requiresSwitches": [
          "a-60",
          "b-60",
          "c-60",
          "d-60",
          "switch-e-60"
        ]
      },
      {
        "id": "gate-right",
        "x": 2,
        "y": 5,
        "requiresKeys": [
          "vault-key-60",
          "upper-key-60"
        ],
        "requiresSwitches": [
          "a-60",
          "b-60",
          "c-60",
          "d-60",
          "switch-e-60"
        ]
      }
    ]
  }
];
