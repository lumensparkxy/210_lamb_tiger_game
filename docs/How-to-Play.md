# How to Play Aadu Puli Aattam 🐯🐐

**Aadu Puli Aattam** (ஆடு புலி ஆட்டம்) is an ancient South Indian strategy game meaning "Goat and Tiger Game." This guide covers the **3-Tiger / 15-Goat / 23-Node** variant.

---

## 📋 Overview

| | Tigers 🐯 | Goats 🐐 |
|---|---|---|
| **Pieces** | 3 | 15 |
| **Goal** | Capture 5 goats | Trap all 3 tigers |
| **Play Style** | Aggressive, hunting | Defensive, swarming |

---

## 🎯 The Board

The game is played on a triangular board with **23 intersection points** (nodes) connected by lines.

```
                    (0)                          ← Apex
                   / | \
                 /   |   \
              (1)---(2)---(3)                    ← Row 1
             /  \   |   /  \
           /    \   |  /    \
        (4)---(5)---(6)---(7)---(8)              ← Row 2
         |  \  |  / | \  |  /  |
         |   \ | /  |  \ | /   |
        (9)--(10)--(11)--(12)--(13)              ← Row 3
         |  /  |  \ | /  |  \  |
         | /   |   \|/   |   \ |
       (14)--(15)--(16)--(17)--(18)              ← Row 4
          \    |    |    |    /
           \   |    |    |   /
           (19)--(20)--(21)--(22)                ← Base
```

**Key Positions:**
- **Apex (Node 0):** High ground, limited escape routes
- **Spine (0-2-6-11-16):** The central vertical line - most contested area
- **Corners (14, 18, 19, 22):** Trap zones for tigers

---

## 🎮 Game Phases

### Phase 1: Placement 📍

The game starts with **3 Tigers** already on the board (at nodes 0, 1, 2).

**Turn order alternates:**
1. **Goat** places ONE goat on any empty node
2. **Tiger** moves (can capture!)
3. Repeat until all 15 goats are placed

> ⚠️ **Warning:** Tigers can capture goats during placement! Don't leave isolated goats.

### Phase 2: Movement 🔄

Once all 15 goats are placed, both sides move:

- **Goats:** Move one goat to an adjacent empty node
- **Tigers:** Move to adjacent empty node OR capture a goat

---

## ⚔️ How to Capture (Tigers Only)

Tigers capture by **jumping over** a goat:

```
Before:          After:
  🐯               ⬜
   |                |
  🐐      →        ⬜
   |                |
  ⬜               🐯
```

**Rules for capturing:**
1. The goat must be adjacent to the tiger
2. The landing spot must be empty
3. The jump must be in a **straight line** along the board lines
4. Tigers **cannot** chain multiple jumps in one turn

---

## 🏆 Victory Conditions

| Winner | Condition |
|--------|-----------|
| 🐯 **Tigers Win** | Capture **5 goats** (leaving only 10 on board) |
| 🐐 **Goats Win** | **Trap all 3 tigers** so they cannot move |

### Draw Conditions
- **Repetition:** Same board position occurs 3 times (Superko Rule)
- **Stalemate:** Neither side can make progress

---

## 💡 Strategy Tips

### For Goats 🐐

1. **Stay Connected**
   - Isolated goats are easy prey
   - Form chains and clusters that protect each other

2. **Control the Spine**
   - Occupying nodes 6, 11, 16 splits the board
   - Tigers cannot coordinate attacks across the divide

3. **Form Triangles**
   - Three goats in a triangle cannot be captured
   - Example: Nodes 4, 5, 9 form a safe cluster

4. **Push Tigers to Corners**
   - Corner nodes (14, 18) have only 2 connections
   - Trapped tigers have no escape

5. **Don't Rush**
   - Placement phase is critical
   - Build your defensive wall before tigers kill 5

### For Tigers 🐯

1. **Stay Central**
   - High-connectivity nodes (6, 11) give more options
   - Avoid getting pushed to edges

2. **Look for Forks**
   - Position to threaten 2 goats at once
   - Opponent can only block one!

3. **Don't Cluster**
   - Spread your 3 tigers across the board
   - Multiple threats are harder to defend

4. **Hunt Early**
   - Get kills during placement phase
   - Fewer goats = weaker walls

5. **Break Formations**
   - Target goats that form key defenses
   - One capture can collapse a whole wall

---

## 🎲 Example Game

### Opening (Placement Phase)

```
Turn 1: Goat places at node 10 (center-left)
Turn 2: Tiger at 0 moves to 3
Turn 3: Goat places at node 11 (spine)
Turn 4: Tiger at 3 moves to 4
...
```

### Middle Game (Movement Phase)

```
Board State:
- Tigers at: 4, 7, 12
- Goats surrounding tigers
- Goats slowly closing in

Goat Strategy: Close the net
Tiger Strategy: Find a weak goat to capture
```

### End Game

**Tiger Victory:**
```
"Goats Killed: 5" → Tigers Win! 🐯🏆
```

**Goat Victory:**
```
All tigers surrounded with 0 valid moves → Goats Win! 🐐🏆
```

---

## 🕹️ Game Controls

| Action | How |
|--------|-----|
| Select piece | Click on your piece (tiger or goat) |
| Move/Place | Click on destination node |
| Deselect | Click elsewhere or same piece again |

---

## 🌍 Cultural Background

Aadu Puli Aattam originated in **Tamil Nadu, India** and has been played for centuries. The game represents the eternal struggle between predator and prey:

- **Tigers (புலி):** Represent power and aggression
- **Goats (ஆடு):** Represent community and cooperation

The game teaches that **numbers and teamwork** can overcome **individual strength** - a powerful lesson embedded in play.

---

## 📖 Learn More

- [Game Engine Specification](Aadu%20Puli%20Aattam%20Game%20Engine%20Specification.md) - Technical deep-dive
- [Wikipedia: Aadu Puli Aattam](https://en.wikipedia.org/wiki/Aadu_Puli_Aattam)
- [Wikipedia: Tiger and Goat Games](https://en.wikipedia.org/wiki/Tiger_and_goat_games)

---

*Good luck, and may the best strategist win!* 🎯
