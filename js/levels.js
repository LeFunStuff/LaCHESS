// Original Checkfall campaign. Stages 1–20 are hand-authored and validated; later stages are still in development.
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
        "x": 2,
        "y": 4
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
    "title": "Locked Out",
    "tag": "KEYS / GATES",
    "mission": "Use the board to your advantage.",
    "description": "keys / gates challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 26 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "key",
    "pieces": [
      {
        "id": "p1",
        "kind": "king",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 3,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 2,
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
    ]
  },
  {
    "title": "Key Carrier",
    "tag": "KEYS / ROUTING",
    "mission": "Think one move ahead.",
    "description": "keys / routing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 27 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "key",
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
        "x": 5,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "bishop",
        "x": 1,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 4,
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
    "title": "Pressure Plate",
    "tag": "SWITCHES",
    "mission": "Make every piece count.",
    "description": "switches challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 28 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "switch",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 3,
        "y": 4,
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
    "title": "Open Sesame",
    "tag": "SWITCHES / GATES",
    "mission": "Find the route.",
    "description": "switches / gates challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 29 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "switch",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "rook",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 1,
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
    ]
  },
  {
    "title": "One Way Down",
    "tag": "GRAVITY / ROUTING",
    "mission": "Use the board to your advantage.",
    "description": "gravity / routing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 30 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "gravity",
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
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 2,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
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
    "title": "Fragile Ground",
    "tag": "COLLAPSING PLATFORMS",
    "mission": "Think one move ahead.",
    "description": "collapsing platforms challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 31 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "collapse",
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
        "kind": "bishop",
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
    "title": "The Safe Square",
    "tag": "PRECISION LANDING",
    "mission": "Make every piece count.",
    "description": "precision landing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 32 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "landing",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 3,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 2,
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
    "title": "A Moving Target",
    "tag": "MOVING PLATFORMS",
    "mission": "Find the route.",
    "description": "moving platforms challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 33 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "moving",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 3,
        "y": 2,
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
        "x": 2,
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
    "title": "The Lift",
    "tag": "MOVING PLATFORMS",
    "mission": "Use the board to your advantage.",
    "description": "moving platforms challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 34 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "moving",
    "pieces": [
      {
        "id": "p1",
        "kind": "queen",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
        "y": 3,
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
        "x": 4,
        "y": 4,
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
    "title": "The Detour",
    "tag": "ROUTE PLANNING",
    "mission": "Think one move ahead.",
    "description": "route planning challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 35 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "route",
    "pieces": [
      {
        "id": "p1",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 5,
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
    "title": "Piece Exchange",
    "tag": "PIECE TRANSFORMATION",
    "mission": "Make every piece count.",
    "description": "piece transformation challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 36 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "transform",
    "pieces": [
      {
        "id": "p1",
        "kind": "king",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 3,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 0,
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
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "Pawn Workshop",
    "tag": "PROMOTION",
    "mission": "Find the route.",
    "description": "promotion challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 37 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "promotion",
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
        "x": 5,
        "y": 4,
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
        "x": 4,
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
        "x": 4,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      }
    ]
  },
  {
    "title": "The Forklift",
    "tag": "STACKING / TACTICS",
    "mission": "Use the board to your advantage.",
    "description": "stacking / tactics challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 38 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "stack",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 3,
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
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "Split Decision",
    "tag": "MULTI-PIECE",
    "mission": "Think one move ahead.",
    "description": "multi-piece challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 39 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "team",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 0,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "bishop",
        "x": 1,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 1,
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
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "The Long Climb",
    "tag": "VERTICAL ROUTING",
    "mission": "Make every piece count.",
    "description": "vertical routing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 40 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "vertical",
    "pieces": [
      {
        "id": "p1",
        "kind": "queen",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 2,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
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
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      }
    ]
  },
  {
    "title": "False Floor",
    "tag": "TRICK PLATFORM",
    "mission": "Find the route.",
    "description": "trick platform challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 41 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "falsefloor",
    "pieces": [
      {
        "id": "p1",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "rook",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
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
    "title": "The Lockstep",
    "tag": "KEYS / SWITCHES",
    "mission": "Use the board to your advantage.",
    "description": "keys / switches challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 42 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "key",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 1,
        "y": 4,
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
        "kind": "knight",
        "x": 2,
        "y": 3,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "knight",
        "x": 2,
        "y": 4,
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
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "Double Trouble",
    "tag": "COMBINED MECHANICS",
    "mission": "Think one move ahead.",
    "description": "combined mechanics challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 43 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "combo",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 3,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "rook",
        "x": 2,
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
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      }
    ]
  },
  {
    "title": "The Relay",
    "tag": "COMBINED MECHANICS",
    "mission": "Make every piece count.",
    "description": "combined mechanics challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 44 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 3,
    "mode": "chess",
    "mechanic": "combo",
    "pieces": [
      {
        "id": "p1",
        "kind": "queen",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
        "y": 2,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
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
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 5,
        "y": 3
      }
    ]
  },
  {
    "title": "No Loose Moves",
    "tag": "PRECISION",
    "mission": "Find the route.",
    "description": "precision challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 45 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "precision",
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
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      }
    ]
  },
  {
    "title": "Endgame Engine",
    "tag": "ADVANCED STACKING",
    "mission": "Use the board to your advantage.",
    "description": "advanced stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 46 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "stack",
    "pieces": [
      {
        "id": "p1",
        "kind": "king",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 3,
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
    ]
  },
  {
    "title": "The Grand Stair",
    "tag": "ADVANCED ROUTING",
    "mission": "Think one move ahead.",
    "description": "advanced routing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 47 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "route",
    "pieces": [
      {
        "id": "p1",
        "kind": "rook",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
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
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      }
    ]
  },
  {
    "title": "The Last Key",
    "tag": "ADVANCED SWITCHES",
    "mission": "Make every piece count.",
    "description": "advanced switches challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 48 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "switch",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 1,
        "y": 4,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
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
        "x": 3,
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
        "x": 5,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 5,
        "y": 2
      }
    ]
  },
  {
    "title": "Checkfall",
    "tag": "CHAPTER FINALE",
    "mission": "Find the route.",
    "description": "chapter finale challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 49 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "finale",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 5,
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
        "x": 1,
        "y": 6,
        "side": "enemy"
      }
    ],
    "platforms": [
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
    ]
  },
  {
    "title": "Deadlock",
    "tag": "EXPERT / STACKING",
    "mission": "Use the board to your advantage.",
    "description": "expert / stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 50 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-stack",
    "pieces": [
      {
        "id": "p1",
        "kind": "queen",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 5,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "knight",
        "x": 2,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 4,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "bishop",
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
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 0,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      }
    ]
  },
  {
    "title": "The Impossible File",
    "tag": "EXPERT / ROOK",
    "mission": "Think one move ahead.",
    "description": "expert / rook challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 51 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-rook",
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
        "kind": "bishop",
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
      },
      {
        "id": "ally2",
        "kind": "rook",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "knight",
        "x": 0,
        "y": 0,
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
      },
      {
        "x": 1,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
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
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "Knightmare",
    "tag": "EXPERT / KNIGHT",
    "mission": "Make every piece count.",
    "description": "expert / knight challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 52 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-knight",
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
        "kind": "pawn",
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
      },
      {
        "id": "ally2",
        "kind": "knight",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "rook",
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
        "x": 3,
        "y": 6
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
      }
    ]
  },
  {
    "title": "Bishop's Gauntlet",
    "tag": "EXPERT / BISHOP",
    "mission": "Find the route.",
    "description": "expert / bishop challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 53 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-bishop",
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
        "kind": "rook",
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
      },
      {
        "id": "ally2",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "bishop",
        "x": 0,
        "y": 0,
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
      },
      {
        "x": 3,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 4,
        "y": 3
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "Queen's Labyrinth",
    "tag": "EXPERT / ROUTING",
    "mission": "Use the board to your advantage.",
    "description": "expert / routing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 54 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-queen",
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
        "kind": "knight",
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
      },
      {
        "id": "ally2",
        "kind": "rook",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "knight",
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
      },
      {
        "x": 1,
        "y": 2
      },
      {
        "x": 3,
        "y": 2
      },
      {
        "x": 5,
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
        "x": 3,
        "y": 4
      },
      {
        "x": 4,
        "y": 4
      },
      {
        "x": 6,
        "y": 4
      }
    ]
  },
  {
    "title": "The Three Supports",
    "tag": "EXPERT / STACKING",
    "mission": "Think one move ahead.",
    "description": "expert / stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 55 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-stack",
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
        "kind": "bishop",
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
      },
      {
        "id": "ally2",
        "kind": "knight",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "rook",
        "x": 0,
        "y": 0,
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
      },
      {
        "x": 1,
        "y": 7
      },
      {
        "x": 3,
        "y": 7
      },
      {
        "x": 5,
        "y": 7
      },
      {
        "x": 1,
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
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "Pressure System",
    "tag": "EXPERT / SWITCHES",
    "mission": "Make every piece count.",
    "description": "expert / switches challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 56 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-switch",
    "pieces": [
      {
        "id": "p1",
        "kind": "king",
        "x": 1,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "support",
        "kind": "pawn",
        "x": 3,
        "y": 4,
        "side": "player"
      },
      {
        "id": "guard",
        "kind": "bishop",
        "x": 2,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "bishop",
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
      },
      {
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 0,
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
      }
    ]
  },
  {
    "title": "The Long Fall",
    "tag": "EXPERT / GRAVITY",
    "mission": "Find the route.",
    "description": "expert / gravity challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 57 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-gravity",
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
        "x": 5,
        "y": 2,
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
        "x": 4,
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "rook",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "knight",
        "x": 0,
        "y": 0,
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
        "x": 4,
        "y": 6
      },
      {
        "x": 6,
        "y": 6
      },
      {
        "x": 3,
        "y": 3
      },
      {
        "x": 5,
        "y": 3
      },
      {
        "x": 2,
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "Promotion Chain",
    "tag": "EXPERT / PAWNS",
    "mission": "Use the board to your advantage.",
    "description": "expert / pawns challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 58 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-pawn",
    "pieces": [
      {
        "id": "p1",
        "kind": "bishop",
        "x": 1,
        "y": 6,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 4,
        "y": 3,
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
        "x": 3,
        "y": 4,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "knight",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "rook",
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
      },
      {
        "x": 1,
        "y": 4
      },
      {
        "x": 5,
        "y": 4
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
        "y": 4
      }
    ]
  },
  {
    "title": "No Safe Landing",
    "tag": "EXPERT / PRECISION",
    "mission": "Think one move ahead.",
    "description": "expert / precision challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 59 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-landing",
    "pieces": [
      {
        "id": "p1",
        "kind": "knight",
        "x": 0,
        "y": 5,
        "side": "player"
      },
      {
        "id": "target",
        "kind": "king",
        "x": 2,
        "y": 4,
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
        "x": 1,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "bishop",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "bishop",
        "x": 0,
        "y": 0,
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
        "x": 3,
        "y": 5
      },
      {
        "x": 5,
        "y": 5
      },
      {
        "x": 1,
        "y": 3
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
        "x": 5,
        "y": 3
      },
      {
        "x": 6,
        "y": 3
      }
    ]
  },
  {
    "title": "The Last Arrangement",
    "tag": "EXPERT / COMBINATION",
    "mission": "Make every piece count.",
    "description": "expert / combination challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 60 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 4,
    "mode": "chess",
    "mechanic": "expert-combo",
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
        "y": 2,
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
        "y": 3,
        "side": "enemy"
      },
      {
        "id": "ally2",
        "kind": "rook",
        "x": 6,
        "y": 0,
        "side": "player"
      },
      {
        "id": "guard2",
        "kind": "knight",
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
      },
      {
        "x": 1,
        "y": 3
      },
      {
        "x": 3,
        "y": 3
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
        "x": 6,
        "y": 4
      }
    ]
  }
];
