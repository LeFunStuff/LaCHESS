// Original 60-stage Checkfall campaign. The first ten stages are hand-authored tutorial puzzles.
export const LEVELS = [
  {
    "title": "Straight Ahead",
    "tag": "01 · ROOK",
    "mission": "The rook's first rule",
    "description": "A rook travels any number of clear squares horizontally or vertically. The red king is on the same rank. Select your rook, then take the king.",
    "objective": "Capture the red king in one move.",
    "hint": "Rooks never move diagonally. The entire row is clear — tap the king's square.",
    "par": 1,
    "mechanic": "rook",
    "pieces": [
      {
        "id": "rook",
        "kind": "rook",
        "x": 0,
        "y": 6,
        "side": "player"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 6,
        "side": "enemy"
      }
    ],
    "platforms": []
  },
  {
    "title": "The L-Hop",
    "tag": "02 · KNIGHT",
    "mission": "A knight ignores traffic",
    "description": "Knights move in an L-shape and are the only pieces that jump over other pieces. The pawn in the way does not stop your knight.",
    "objective": "Jump over the red pawn and capture the king.",
    "hint": "From your knight, count two squares across and one up. The pawn between you and the king is irrelevant to a knight.",
    "par": 1,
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
        "id": "pawn",
        "kind": "pawn",
        "x": 2,
        "y": 5,
        "side": "enemy"
      },
      {
        "id": "king",
        "kind": "king",
        "x": 3,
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
        "y": 5
      }
    ]
  },
  {
    "title": "Diagonal Thinking",
    "tag": "03 · BISHOP",
    "mission": "Stay on your colour",
    "description": "Bishops slide diagonally, as far as the path stays clear. Your bishop and the king are on a shared diagonal.",
    "objective": "Capture the red king with your bishop.",
    "hint": "Trace the diagonal: one right and one up, repeated four times. No piece or platform blocks it.",
    "par": 1,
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
        "id": "king",
        "kind": "king",
        "x": 4,
        "y": 2,
        "side": "enemy"
      }
    ],
    "platforms": [
      {
        "x": 4,
        "y": 3
      }
    ]
  },
  {
    "title": "The Long Reach",
    "tag": "04 · QUEEN",
    "mission": "Every direction is open",
    "description": "The queen combines rook and bishop movement. It can travel in straight lines or diagonally. Here, the clean diagonal is the answer.",
    "objective": "Capture the red king with your queen.",
    "hint": "Your queen is at the lower left. The king is four squares diagonally away.",
    "par": 1,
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
    "tag": "06 · KING",
    "mission": "One square is enough",
    "description": "Your king moves exactly one square in any direction. The enemy king has stepped next to you. Take it.",
    "objective": "Capture the red king with your king.",
    "hint": "Kings move one square horizontally, vertically or diagonally. The red king is one diagonal step away.",
    "par": 1,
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
        "y": 5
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
    "title": "Stack Exchange",
    "tag": "STACKING",
    "mission": "Think one move ahead.",
    "description": "stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 11 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "stack",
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
    "title": "Shoulder to Shoulder",
    "tag": "STACKING",
    "mission": "Make every piece count.",
    "description": "stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 12 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "stack",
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
        "kind": "pawn",
        "x": 2,
        "y": 3,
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
    "title": "A Higher Route",
    "tag": "STACKING",
    "mission": "Find the route.",
    "description": "stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 13 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "stack",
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
        "kind": "rook",
        "x": 1,
        "y": 5,
        "side": "player"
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
    "title": "The Bridge",
    "tag": "STACKING",
    "mission": "Use the board to your advantage.",
    "description": "stacking challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 14 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "stack",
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
        "kind": "knight",
        "x": 2,
        "y": 4,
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
    "title": "Two-Step Setup",
    "tag": "SEQUENCING",
    "mission": "Think one move ahead.",
    "description": "sequencing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 15 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "sequence",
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
    "title": "Pawn's Progress",
    "tag": "PAWN / MOVEMENT",
    "mission": "Make every piece count.",
    "description": "pawn / movement challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 16 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "pawn",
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
        "kind": "pawn",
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
    "title": "Promotion Route",
    "tag": "PAWN / PROMOTION",
    "mission": "Find the route.",
    "description": "pawn / promotion challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 17 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "promotion",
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
        "kind": "rook",
        "x": 1,
        "y": 4,
        "side": "player"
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
    "title": "The Narrow File",
    "tag": "ROOK / PRECISION",
    "mission": "Use the board to your advantage.",
    "description": "rook / precision challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 18 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "rook",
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
        "kind": "knight",
        "x": 2,
        "y": 3,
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
    "title": "Bishop's Ladder",
    "tag": "BISHOP / PRECISION",
    "mission": "Think one move ahead.",
    "description": "bishop / precision challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 19 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "bishop",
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
        "kind": "bishop",
        "x": 1,
        "y": 5,
        "side": "player"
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
    "title": "Queen's Gambit",
    "tag": "QUEEN / SEQUENCING",
    "mission": "Make every piece count.",
    "description": "queen / sequencing challenge. Read the geometry, use chess movement accurately, and let gravity do its work. This is stage 20 of the original Checkfall campaign.",
    "objective": "Capture the red king.",
    "hint": "Study the landing squares before moving. Friendly pieces can support one another; only a knight can jump over an obstruction.",
    "par": 2,
    "mode": "chess",
    "mechanic": "queen",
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
        "kind": "pawn",
        "x": 2,
        "y": 4,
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
