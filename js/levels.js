// Checkfall campaign: authored stages with one-way ledges, solid walls, keys, gates, switches and promotion.
export const LEVELS = [
  {
    "title": "Straight Ahead",
    "tag": "01 · ROOK / BLOCKERS",
    "mission": "The rook's first rule",
    "description": "Your rook has a clear rank except for one friendly knight. Jump the knight out of the way, then use the rook's straight-line reach.",
    "objective": "Move the knight aside, then capture the king.",
    "hint": "The knight can jump to the far side. Once the file is clear, the rook has its shot.",
    "par": 2,
    "mechanic": "rook",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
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
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 6
      }
    ]
  },
  {
    "title": "The L-Hop",
    "tag": "02 · KNIGHT / SETUP",
    "mission": "A knight ignores traffic",
    "description": "The knight is not close enough to strike the king immediately. Use a preparatory jump to reach a square from which the final L-hop is possible.",
    "objective": "Set up the knight, then capture the king.",
    "hint": "A knight's landing square matters more than the squares it passes over.",
    "par": 2,
    "mechanic": "knight",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 4,
        "side": "enemy"
      }
    ],
    "platforms": [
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
        "y": 5
      }
    ]
  },
  {
    "title": "Diagonal Thinking",
    "tag": "03 · BISHOP / TEAMWORK",
    "mission": "Stay on your colour",
    "description": "A friendly knight blocks the bishop's diagonal. Jump it to the far side; the bishop can then use the open diagonal to reach the king.",
    "objective": "Move the knight aside, then take the king.",
    "hint": "The knight may jump over the bishop's route. Plan its landing square.",
    "par": 2,
    "mechanic": "bishop",
    "pieces": [
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 2,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 4,
        "y": 3
      }
    ]
  },
  {
    "title": "The Long Reach",
    "tag": "04 · QUEEN / BLOCKERS",
    "mission": "Every direction is open",
    "description": "The queen's diagonal is sealed by a friendly rook. Shift the rook onto the side ledge, then use the queen's long diagonal to capture the king.",
    "objective": "Clear the queen's diagonal, then capture the king.",
    "hint": "Slide the rook sideways to (4,3). The queen's diagonal will open.",
    "par": 2,
    "mechanic": "queen",
    "pieces": [
      {
        "id": "queen",
        "kind": "queen",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "rook",
        "kind": "rook",
        "x": 3,
        "y": 3,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 1,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 1,
        "y": 6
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
        "y": 2
      }
    ]
  },
  {
    "title": "Make Space",
    "tag": "05 · BLOCKERS",
    "mission": "Clear the rook's line",
    "description": "A friendly knight is blocking your rook. Move the knight first. It will settle on the small ledge; then the rook has a clear shot at the king.",
    "objective": "Move the knight aside, then capture the king.",
    "hint": "Move the knight from (2,5) to (3,3). The ledge at (3,4) catches it. Once it leaves the fifth rank, your rook's path is clear.",
    "par": 2,
    "mechanic": "blocker",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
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
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 3,
        "y": 4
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
        "x": 4,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 0,
        "y": 4
      }
    ]
  },
  {
    "title": "One King's Step",
    "tag": "06 · KING / SETUP",
    "mission": "One square is enough",
    "description": "Your king is two squares away from the opposing king. Step onto the middle ledge, let gravity hold you at the right height, then take the final diagonal step.",
    "objective": "Use two king moves to capture the red king.",
    "hint": "The middle platform is a safe stepping stone. Kings move one square in any direction.",
    "par": 2,
    "mechanic": "king",
    "pieces": [
      {
        "id": "king-blue",
        "kind": "king",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king-red",
        "kind": "king",
        "x": 3,
        "y": 3,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 3,
        "y": 4
      }
    ]
  },
  {
    "title": "Take the Blocker",
    "tag": "07 · CAPTURES",
    "mission": "The line is blocked",
    "description": "A red pawn is standing between your rook and the king. Rooks cannot pass through pieces, but they can capture an enemy piece on their path. Remove the pawn, then finish the job.",
    "objective": "Capture the pawn, then capture the king.",
    "hint": "First move the rook onto the red pawn. The rook stops there. From its new square, the king is on the same clear rank.",
    "par": 2,
    "mechanic": "capture",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 2,
        "y": 5,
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
        "y": 6
      },
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 5,
        "y": 6
      }
    ]
  },
  {
    "title": "Clear the Diagonal",
    "tag": "08 · TEAMWORK",
    "mission": "Make room for the bishop",
    "description": "Your knight is parked on the bishop's diagonal. Jump the knight onto the side ledge. It will settle there, leaving the bishop's route to the king open.",
    "objective": "Move the knight, then capture the king with the bishop.",
    "hint": "Move the knight from (2,4) to (4,3). The ledge beneath that square catches it. Then the bishop's diagonal is clear.",
    "par": 2,
    "mechanic": "teamwork",
    "pieces": [
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 1,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 5,
        "y": 2
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 0,
        "y": 5
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 0,
        "y": 3
      }
    ]
  },
  {
    "title": "The Drop",
    "tag": "09 · GRAVITY",
    "mission": "Your move doesn't end there",
    "description": "After a piece moves, gravity pulls it straight down until a platform, another piece or the floor supports it. Use the ledge to land your knight on the right square, then strike the king.",
    "objective": "Drop onto the lower ledge, then capture the king.",
    "hint": "Jump from (1,6) to (2,4). Your knight falls to (2,5), supported by the floor ledge. From there it can jump to the king at (4,4).",
    "par": 2,
    "mechanic": "gravity",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 4,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
        "y": 5
      }
    ]
  },
  {
    "title": "A Helping Hand",
    "tag": "10 · STACKING",
    "mission": "Stand on your teammate",
    "description": "A piece can support another piece. Move your knight onto the square above your rook: gravity will stop it on the rook's back. From that higher perch, the king is within reach.",
    "objective": "Use the rook as a support, then capture the king.",
    "hint": "Jump the knight from (1,5) to (3,4). It lands on top of the rook at (3,5), not on the floor. Then jump to the king at (5,3).",
    "par": 2,
    "mechanic": "stacking",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "rook",
        "kind": "rook",
        "x": 3,
        "y": 5,
        "side": "player"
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
        "x": 1,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "The Unblocked File",
    "tag": "11 · KNIGHT / BLOCKERS",
    "mechanic": "blockers",
    "par": 2,
    "mission": "The Unblocked File",
    "description": "A friendly knight seals the rook's file. Jump it clear so the rook has a straight shot at the king. Gravity will decide where the knight finally rests.",
    "objective": "Move the knight, then capture the king.",
    "hint": "Both friendly knights block the rook's rank. Move them to separate safe squares, then use the rook.",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "second-blocker",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "player"
      }
    ],
    "platforms": [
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
        "y": 4
      },
      {
        "x": 5,
        "y": 6
      },
      {
        "x": 3,
        "y": 6
      }
    ]
  },
  {
    "title": "The Drop Zone",
    "tag": "12 · KNIGHT / GRAVITY",
    "mechanic": "gravity",
    "par": 2,
    "mission": "The Drop Zone",
    "description": "The knight must make a three-stage route across shelves at different heights. Each landing changes the next jump available.",
    "objective": "Navigate three knight jumps and capture the king.",
    "hint": "Use gravity to settle onto the middle shelf before the final L-hop.",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 2,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 4,
        "y": 5
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "Two Lines, One Jump",
    "tag": "13 · BISHOP / TEAMWORK",
    "mechanic": "teamwork",
    "par": 2,
    "mission": "Clear the Diagonal",
    "description": "A friendly knight and rook occupy the bishop's diagonal. Clear both pieces without blocking the route with your own landing squares, then strike the king.",
    "objective": "Move both blockers, then capture the king.",
    "hint": "The bishop cannot move until both pieces leave its diagonal.",
    "pieces": [
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "second-blocker",
        "kind": "rook",
        "x": 3,
        "y": 3,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 3,
        "y": 4
      }
    ]
  },
  {
    "title": "The Skipping Stone",
    "tag": "14 · KNIGHT / CAPTURES",
    "mechanic": "captures",
    "par": 2,
    "mission": "The Skipping Stone",
    "description": "A knight must cross the broken floor by chaining three jumps. The red pawn is a distraction; focus on the safe landing shelves.",
    "objective": "Navigate three knight jumps and capture the king.",
    "hint": "The shelf at (5,5) catches the middle jump.",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 2,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 2,
        "y": 6
      },
      {
        "x": 4,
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
      }
    ]
  },
  {
    "title": "Two-Step Setup",
    "tag": "15 · QUEEN / BLOCKERS",
    "mechanic": "routing",
    "par": 2,
    "mission": "Two-Step Setup",
    "description": "A knight and a rook occupy two squares on the queen's diagonal. Move both blockers onto safe shelves before the queen can reach the king.",
    "objective": "Clear both blockers, then capture the king.",
    "hint": "The queen's diagonal has two obstructions. One move cannot clear both.",
    "pieces": [
      {
        "id": "queen",
        "kind": "queen",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-blocker",
        "kind": "knight",
        "x": 2,
        "y": 3,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 1,
        "side": "enemy"
      },
      {
        "id": "rook-blocker",
        "kind": "rook",
        "x": 3,
        "y": 2,
        "side": "player"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 2,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 4,
        "y": 2
      },
      {
        "x": 3,
        "y": 3
      }
    ]
  },
  {
    "title": "Pawn's Progress",
    "tag": "16 · PAWN / CAPTURE",
    "mechanic": "pawn",
    "par": 2,
    "mission": "Pawn's Progress",
    "description": "A chain of two red pawns leads to the king. Your pawn must capture diagonally at every step; moving straight ahead won't work.",
    "objective": "Capture both pawns, then the king.",
    "hint": "Each capture advances your pawn along the diagonal chain.",
    "pieces": [
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "pawn-red",
        "kind": "pawn",
        "x": 2,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "pawn-red-2",
        "kind": "pawn",
        "x": 3,
        "y": 3,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 1,
        "y": 6
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 3
      }
    ]
  },
  {
    "title": "The Knight's Detour",
    "tag": "17 · KNIGHT / OBSTACLES",
    "mechanic": "obstacles",
    "par": 3,
    "mission": "The Knight's Detour",
    "description": "A broken floor makes the obvious knight landing unsafe. First shift the rook to open the shelf, then route the knight around the gap.",
    "objective": "Open the landing route, then take the king.",
    "hint": "The rook has to move before the knight can use the safe landing square.",
    "pieces": [
      {
        "id": "knight",
        "kind": "knight",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "rook",
        "kind": "rook",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 3,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
        "y": 6
      },
      {
        "x": 2,
        "y": 5
      },
      {
        "x": 4,
        "y": 4
      }
    ]
  },
  {
    "title": "The Narrow File",
    "tag": "18 · ROOK / PRECISION",
    "mechanic": "precision",
    "par": 2,
    "mission": "The Narrow File",
    "description": "Two red pawns guard the rook's rank before the king. Remove them in order; the rook must stay on the rank to finish.",
    "objective": "Capture both pawns, then the king.",
    "hint": "The rook has a straight line, but three captures are required.",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
        "x": 2,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 6,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "pawn-2",
        "kind": "pawn",
        "x": 4,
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
        "x": 2,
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
        "x": 6,
        "y": 6
      }
    ]
  },
  {
    "title": "Bishop's Ladder",
    "tag": "19 · BISHOP / HEIGHT",
    "mechanic": "height",
    "par": 2,
    "mission": "Bishop's Ladder",
    "description": "The bishop's diagonal is blocked by a friendly rook. Shift the rook onto the upper shelf to open the line to the king.",
    "objective": "Move the rook clear, then take the king.",
    "hint": "Slide the rook to (3,4). The bishop then has a clear diagonal.",
    "pieces": [
      {
        "id": "bishop",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "rook",
        "kind": "rook",
        "x": 2,
        "y": 4,
        "side": "player"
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
        "x": 2,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 6,
        "y": 1
      }
    ]
  },
  {
    "title": "Queen's Gambit",
    "tag": "20 · QUEEN / MULTI-STEP",
    "mechanic": "multi-step",
    "par": 3,
    "mission": "Queen's Gambit",
    "description": "The queen is boxed in by two friendly pieces. Use the knight to create a safe landing, then route the queen through the opening and finish from the king's level.",
    "objective": "Use the knight to set the board, then capture the king.",
    "hint": "Watch the queen's fall: the ledge and the king can support pieces at different heights.",
    "pieces": [
      {
        "id": "queen",
        "kind": "queen",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight",
        "kind": "knight",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "rook",
        "kind": "rook",
        "x": 3,
        "y": 3,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 5,
        "y": 1,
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
        "y": 5
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 2
      }
    ]
  },
  {
    "title": "Knight's Work",
    "tag": "KNIGHT / STACKING",
    "mission": "Find the route.",
    "description": "knight / stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 21 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "knight",
    "pieces": [
      {
        "id": "p1",
        "kind": "rook",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "rook",
        "x": 1,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 3,
        "y": 5,
        "side": "enemy"
      }
    ],
    "platforms": [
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
      },
      {
        "x": 6,
        "y": 6
      }
    ]
  },
  {
    "title": "A Helping Hand",
    "tag": "TEAMWORK",
    "mission": "Use the board to your advantage.",
    "description": "teamwork challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 22 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "team",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 3,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 2,
        "y": 6,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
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
    ]
  },
  {
    "title": "The Switchback",
    "tag": "MULTI-PIECE",
    "mission": "Think one move ahead.",
    "description": "multi-piece challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 23 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "team",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 3,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "bishop",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 2,
        "y": 4,
        "side": "enemy"
      }
    ],
    "platforms": [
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
    ]
  },
  {
    "title": "Crossfire",
    "tag": "MULTI-PIECE",
    "mission": "Make every piece count.",
    "description": "multi-piece challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 24 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "team",
    "pieces": [
      {
        "id": "p1",
        "kind": "queen",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
        "y": 1,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 2,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 4,
        "y": 2,
        "side": "enemy"
      }
    ],
    "platforms": [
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
        "x": 6,
        "y": 6
      }
    ]
  },
  {
    "title": "The Missing Step",
    "tag": "PLATFORMING",
    "mission": "Find the route.",
    "description": "platforming challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 25 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "platform",
    "pieces": [
      {
        "id": "p1",
        "kind": "rook",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 6,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 3,
        "y": 6,
        "side": "enemy"
      }
    ],
    "platforms": [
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
    ]
  },
  {
    "title": "The Brass Passage",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "A key opens the only crossing. The knight is also blocking the rook's route. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "x": 2,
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
      }
    ],
    "keys": [
      {
        "id": "key-26",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-26"
      }
    ]
  },
  {
    "title": "The Locked Rank",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The key is above the starting lane. The gate is not the only thing in your way. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "y": 4
      },
      {
        "x": 4,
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
    "keys": [
      {
        "id": "key-27",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-27"
      }
    ]
  },
  {
    "title": "The Keeper's Detour",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "Collect the key, clear the friendly blocker, then return to the lower route. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "x": 2,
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
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-28"
      }
    ]
  },
  {
    "title": "The Split Corridor",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "A solid wall seals the upper route. The key opens the single crossing. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "y": 4
      },
      {
        "x": 4,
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
      }
    ],
    "keys": [
      {
        "id": "key-29",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-29"
      }
    ]
  },
  {
    "title": "The Key and the Knight",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The knight's landing square must clear the rook's rank. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "x": 2,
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
    "keys": [
      {
        "id": "key-30",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-30"
      }
    ]
  },
  {
    "title": "The Iron Seam",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The barrier spans the board. Do not waste moves trying to go around it. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "y": 4
      },
      {
        "x": 4,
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
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-31"
      }
    ]
  },
  {
    "title": "The Brass Stair",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The ledge catches the key carrier above the blocked rank. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "x": 2,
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
      }
    ],
    "keys": [
      {
        "id": "key-32",
        "x": 0,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-32"
      }
    ]
  },
  {
    "title": "The Narrow Crossing",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The key is easy to reach. Getting the rook back onto the crossing lane is not. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "y": 4
      },
      {
        "x": 4,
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
    "keys": [
      {
        "id": "key-33",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-33"
      }
    ]
  },
  {
    "title": "The Last Tumbler",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "The helper must leave the file before the rook can cross. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "x": 2,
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
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-34"
      }
    ]
  },
  {
    "title": "The Vault Rank",
    "tag": "KEYS / SOLID GATE",
    "mission": "Open the sealed rank",
    "description": "One key, one gate, one viable route. The blocker is part of the lock. The green ledges catch falling pieces; the stone column is a full wall.",
    "objective": "Collect the key, clear the blocker, and capture the red king.",
    "hint": "The key is on the upper ledge. The gate only opens when the key is collected. The knight can jump the wall, but the rook cannot.",
    "par": 4,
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
        "kind": "knight",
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
        "y": 4
      },
      {
        "x": 4,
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
      }
    ],
    "keys": [
      {
        "id": "key-35",
        "x": 6,
        "y": 3
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "keyId": "key-35"
      }
    ]
  },
  {
    "title": "Twin Circuits",
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "Two pressure plates must stay occupied while the rook crosses the sealed rank. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Keep both knights on their plates. Move the bishop off the fifth rank before sending the rook through.",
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
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "The knights must reach opposite ledges. The bishop blocks the only crossing lane. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Keep both knights on their plates. Move the bishop off the fifth rank before sending the rook through.",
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
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "One plate is not enough. Both switches must be held at once. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Keep both knights on their plates. Move the bishop off the fifth rank before sending the rook through.",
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
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "Clear the bishop only after planning where the two knights will land. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Keep both knights on their plates. Move the bishop off the fifth rank before sending the rook through.",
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
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "The switches are far apart; each knight has a different landing ledge. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Keep both knights on their plates. Move the bishop off the fifth rank before sending the rook through.",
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
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "Toggle both switches, then move the blockers before taking the king. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Step on both toggles. They latch open, so the knights can be repositioned if needed.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-toggle",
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
        "id": "left-41",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "right-41",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-41",
          "right-41"
        ]
      }
    ]
  },
  {
    "title": "The Memory Switches",
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "These switches latch open. Their pieces may leave after activating them. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Step on both toggles. They latch open, so the knights can be repositioned if needed.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-toggle",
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
        "id": "left-42",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "right-42",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-42",
          "right-42"
        ]
      }
    ]
  },
  {
    "title": "Double Click",
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "The gates remember both switch activations, but the bishop still seals the rank. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Step on both toggles. They latch open, so the knights can be repositioned if needed.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-toggle",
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
        "id": "left-43",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "right-43",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-43",
          "right-43"
        ]
      }
    ]
  },
  {
    "title": "Two Signals",
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "A pair of toggles opens one door. The rook must use the lower lane. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Step on both toggles. They latch open, so the knights can be repositioned if needed.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-toggle",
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
        "id": "left-44",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "right-44",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-44",
          "right-44"
        ]
      }
    ]
  },
  {
    "title": "The Relay Circuit",
    "tag": "PRESSURE SWITCHES / GATES",
    "mission": "Complete the circuit",
    "description": "Activate both sides, clear the centre, and cross in one clean line. A pressure switch stays active while occupied; a toggle switch stays active after being stepped on.",
    "objective": "Activate both switches, clear the bishop, and capture the king.",
    "hint": "Step on both toggles. They latch open, so the knights can be repositioned if needed.",
    "par": 4,
    "mode": "chess",
    "mechanic": "dual-toggle",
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
        "id": "left-45",
        "x": 0,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      },
      {
        "id": "right-45",
        "x": 6,
        "y": 3,
        "doorId": "gate",
        "mode": "toggle"
      }
    ],
    "doors": [
      {
        "id": "gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "left-45",
          "right-45"
        ]
      }
    ]
  },
  {
    "title": "The Promotion Lift",
    "tag": "PAWN PROMOTION / KEY GATE",
    "mission": "Earn the crown",
    "description": "Climb the narrow ledge ladder. Promotion collects the key; the enemy rook blocks the queen's finishing line. Ledges catch falling pieces but do not block movement.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "The pawn's first move can cover two squares. After that it advances one square at a time. Promotion happens at the top edge.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotion": "queen",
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
    "description": "The pawn must reach the ceiling before it can become the piece needed to break the vault. Ledges catch falling pieces but do not block movement.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "The pawn's first move can cover two squares. After that it advances one square at a time. Promotion happens at the top edge.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotion": "rook",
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
        "id": "crown-key-47",
        "x": 0,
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
    "description": "The king is sealed behind a gate. A pawn is the only piece that can reach the key. Ledges catch falling pieces but do not block movement.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "The pawn's first move can cover two squares. After that it advances one square at a time. Promotion happens at the top edge.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotion": "queen",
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
        "id": "crown-key-48",
        "x": 0,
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
    "description": "Use the pawn's first double-step, then make three precise single advances. Ledges catch falling pieces but do not block movement.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "The pawn's first move can cover two squares. After that it advances one square at a time. Promotion happens at the top edge.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotion": "rook",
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
        "id": "crown-key-49",
        "x": 0,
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
    "description": "The promoted piece must remove the blocker before it can reach the king. Ledges catch falling pieces but do not block movement.",
    "objective": "Promote the pawn, collect the key, remove the enemy rook, then capture the king.",
    "hint": "The pawn's first move can cover two squares. After that it advances one square at a time. Promotion happens at the top edge.",
    "par": 6,
    "mode": "chess",
    "mechanic": "promotion-gate",
    "promotion": "queen",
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
        "id": "crown-key-50",
        "x": 0,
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
    "title": "The Threefold Seal",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "Three separate plates, two blockers and a sealed centre. Every support piece has a job. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-51",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-51",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-51",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-51",
          "b-51",
          "c-51"
        ]
      }
    ]
  },
  {
    "title": "The Weight of Three",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "The pawn and bishop occupy the crossing lane. The knights must hold all three signals. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-52",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-52",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-52",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-52",
          "b-52",
          "c-52"
        ]
      }
    ]
  },
  {
    "title": "No Single Switch",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "A single active plate changes nothing. All three must be occupied simultaneously. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-53",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-53",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-53",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-53",
          "b-53",
          "c-53"
        ]
      }
    ]
  },
  {
    "title": "The Long Circuit",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "Reach the high plate with the far knight, then clear the lower rank. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-54",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-54",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-54",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-54",
          "b-54",
          "c-54"
        ]
      }
    ]
  },
  {
    "title": "The Bishop's Toll",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "The bishop must leave its square without stealing a switch landing. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-55",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-55",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-55",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-55",
          "b-55",
          "c-55"
        ]
      }
    ]
  },
  {
    "title": "The Pawn's Burden",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "Use the pawn's double-step to clear the final lane while the third switch stays held. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-56",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-56",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-56",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-56",
          "b-56",
          "c-56"
        ]
      }
    ]
  },
  {
    "title": "The Three-Point Lock",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "Two knights take the side plates; the third takes the centre-left plate. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-57",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-57",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-57",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-57",
          "b-57",
          "c-57"
        ]
      }
    ]
  },
  {
    "title": "The Sealed Spine",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "The wall spans the full board. Only the gate opens, and only for a complete circuit. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-58",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-58",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-58",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-58",
          "b-58",
          "c-58"
        ]
      }
    ]
  },
  {
    "title": "The Last Circuit",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "Six pieces, three switches, two blockers. No single piece can solve the board. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-59",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-59",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-59",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-59",
          "b-59",
          "c-59"
        ]
      }
    ]
  },
  {
    "title": "Checkfall: Final Arrangement",
    "tag": "EXPERT / THREE-POINT CIRCUIT",
    "mission": "Break the sealed spine",
    "description": "The final test combines switch routing, support ledges, a pawn's first move and a one-cell gate. The three pressure plates must all remain occupied; the wall has no route around it.",
    "objective": "Occupy all three plates, clear both blockers, and capture the red king.",
    "hint": "The knights reach the plates. The pawn's first move and the bishop's diagonal are needed to clear the fifth rank. Only then can the rook cross.",
    "par": 6,
    "mode": "chess",
    "mechanic": "triple-pressure",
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
        "id": "bishop",
        "kind": "bishop",
        "x": 4,
        "y": 5,
        "side": "player"
      },
      {
        "id": "knight-c",
        "kind": "knight",
        "x": 5,
        "y": 4,
        "side": "player"
      },
      {
        "id": "pawn",
        "kind": "pawn",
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
        "x": 1,
        "y": 4
      },
      {
        "x": 6,
        "y": 3
      },
      {
        "x": 5,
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
        "id": "a-60",
        "x": 0,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "b-60",
        "x": 1,
        "y": 3,
        "doorId": "final-gate",
        "mode": "hold"
      },
      {
        "id": "c-60",
        "x": 6,
        "y": 2,
        "doorId": "final-gate",
        "mode": "hold"
      }
    ],
    "doors": [
      {
        "id": "final-gate",
        "x": 3,
        "y": 5,
        "requiresSwitches": [
          "a-60",
          "b-60",
          "c-60"
        ]
      }
    ]
  }
];
