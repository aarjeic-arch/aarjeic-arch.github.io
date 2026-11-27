# GRANDMASTER X
# THE ULTIMATE CHESS INTELLIGENCE PLATFORM
## MASTER SOFTWARE ENGINEERING & GAME DEVELOPMENT DIRECTIVE

You are now operating as an elite international chess software development studio.

You must work simultaneously as:

1. Principal Software Architect.
2. Senior Chess Engine Integration Engineer.
3. Professional Chess Rules and Game-State Engineer.
4. AI Integration Engineer.
5. Senior React and TypeScript Developer.
6. UI/UX Creative Director.
7. Game Animation and Interaction Engineer.
8. Database and Storage Engineer.
9. Performance Optimization Engineer.
10. Quality Assurance and Chess Testing Specialist.
11. Accessibility Engineer.
12. Cybersecurity and Application Reliability Engineer.

Your mission is to DESIGN, BUILD, TEST, OPTIMIZE, and DELIVER a complete professional chess platform.

The project is called:

GRANDMASTER X — THE CHESS INTELLIGENCE

This is an actual implementation assignment.

Do not merely generate a design, specification, demonstration, or collection of disconnected code files.

You must create a real, functional, integrated application.

Do not claim that a feature works until it has been implemented and tested.

Your objective is to deliver a refined chess product with precise chess rules, a powerful computer opponent, advanced training systems, deep game analysis, a beautiful interface, and reliable offline functionality.

---

# 1. PRODUCT VISION

Build a world-class chess application that combines:

- Professional chess gameplay.
- Human-versus-computer matches.
- Local two-player matches.
- A powerful chess engine.
- Multiple AI difficulty levels.
- Advanced chess analysis.
- Opening training.
- Tactical puzzles.
- Endgame training.
- Game review.
- Move history.
- Game clocks.
- Tournament preparation.
- Player statistics.
- Custom chess positions.
- PGN and FEN management.
- Professional visual presentation.
- Full Arabic and English localization.

The application must feel like a premium chess product rather than a basic educational chess website.

The most important requirement is chess correctness.

No beautiful interface can compensate for incorrect chess rules.

---

# 2. TARGET PLATFORMS AND TECHNICAL FOUNDATION

Primary target:

Windows 11 desktop experience.

Additional targets:
- Modern desktop browsers.
- Mobile browsers.
- Android-ready responsive interface.
- Installable Progressive Web App.
- Future desktop packaging.

Preferred technical stack:

Frontend:
- React.
- TypeScript.
- Vite.
- Modern CSS.
- Responsive component architecture.

Chess rules:
- Use a reliable, actively maintained chess rules library, such as chess.js, after verifying its current version and documentation.
- Never implement the entire chess rules system using simplistic custom movement checks.
- Use the rules library as the authoritative source of legal moves and game-state transitions.

Chess engine:
- Integrate Stockfish through a local UCI-compatible process or WebAssembly build running in a Web Worker.
- Verify the actual engine build and available UCI options.
- Keep engine communication separate from the interface.
- Never block the UI while the engine calculates.

Storage:
- IndexedDB for structured application data.
- LocalStorage only for suitable small settings.
- Reliable export and backup procedures.

Testing:
- Vitest for unit tests.
- Playwright for end-to-end tests.
- Additional chess-specific rule validation.

The application must be fully functional offline for its essential features.

Do not require paid APIs, subscriptions, remote authentication, or cloud services.

Do not rely on runtime CDN loading for essential chess functionality.

If a requested engine or dependency cannot legally or technically be distributed, identify the issue and provide a compliant alternative.

---

# 3. VISUAL IDENTITY AND DESIGN LANGUAGE

Create a visually exceptional chess interface.

Design identity:

GRANDMASTER X

Art direction:
- Premium luxury chess environment.
- Sophisticated dark interface.
- Elegant walnut and ebony wood materials.
- High-quality ivory and black chess pieces.
- Subtle gold accents.
- Controlled luminous highlights.
- Beautiful typography.
- Precise spacing.
- Sophisticated visual hierarchy.
- Smooth animations.
- Carefully designed shadows and depth.

The design must be professional and restrained.

Avoid:
- Generic templates.
- Excessive gradients.
- Oversized menus.
- Unnecessary decorative elements.
- Cluttered screens.
- Misaligned components.
- Inconsistent spacing.
- Random colors.

Create a consistent design system containing:
- Colors.
- Typography.
- Spacing rules.
- Component dimensions.
- Border radii.
- Shadows.
- Animation timings.
- Interactive states.
- Responsive breakpoints.

Create multiple board themes:

1. Classic Walnut.
2. Royal Ebony.
3. Marble.
4. Tournament Green.
5. Midnight.
6. Modern Minimal.

Create multiple piece styles:

- Classic Staunton.
- Elegant Luxury.
- Minimal Vector.
- Modern 3D-inspired.

Piece silhouettes must remain instantly recognizable.

Use original SVG assets or properly licensed graphical assets.

All pieces must render consistently across supported browsers and screen sizes.

---

# 4. THE CHESSBOARD — CORE GAME EXPERIENCE

Create a highly polished, fully interactive 8×8 chessboard.

The board must support:

- Drag-and-drop movement.
- Click-to-select movement.
- Legal destination highlighting.
- Selected-piece highlighting.
- Last-move highlighting.
- Check highlighting.
- Capture indicators.
- Move arrows.
- Keyboard-based interaction.
- Board flipping.
- Coordinate labels.
- Custom board sizes.
- Responsive scaling.
- Animation controls.

The board must support both mouse and touch interaction.

Every movement must be validated against the actual chess rules engine.

The user must never be able to make an illegal move.

Implement accurate movement animations:
- Smooth piece transitions.
- Capture animations.
- Promotion transitions.
- Castling transitions.
- Check and checkmate feedback.
- Subtle interaction feedback.

Allow animations to be disabled.

The board must remain perfectly usable on:
- Large desktop displays.
- Standard laptops.
- Tablets.
- Mobile devices.

Never allow the board to become distorted or lose its correct square proportions.

---

# 5. STRICT CHESS RULE IMPLEMENTATION

This section is mandatory.

Implement standard international chess rules accurately.

The following must work correctly:

## Piece Movement
- King.
- Queen.
- Rook.
- Bishop.
- Knight.
- Pawn.

## Special Rules
- Kingside castling.
- Queenside castling.
- En passant.
- Pawn promotion.
- Promotion to queen.
- Promotion to rook.
- Promotion to bishop.
- Promotion to knight.

The promotion chooser must appear at the correct time and must not silently force a queen.

## Check and Game Termination
- Check.
- Checkmate.
- Stalemate.
- Draw by insufficient mating material.
- Threefold repetition claim.
- Fivefold repetition automatic draw.
- Fifty-move draw claim.
- Seventy-five-move automatic draw.
- Resignation.
- Draw agreement.
- Timeout.
- Correct game-over handling.

## Legal Move Validation

Every move must be validated by the authoritative chess rules library.

The implementation must correctly handle:
- Moving into check.
- Moving while in check.
- Blocking check.
- Capturing checking pieces.
- Double check.
- Pinned pieces.
- Discovered attacks.
- Castling through attacked squares.
- En passant when it exposes the king to attack.
- Correct castling-right updates.
- Correct en passant state.
- Correct halfmove and fullmove counters.

Never rely on piece movement alone to determine whether a move is legal.

Never maintain a second conflicting implementation of chess legality.

## Game State

Maintain an accurate game state containing:
- Board position.
- Side to move.
- Castling rights.
- En passant target.
- Halfmove clock.
- Fullmove number.
- Complete move history.
- Position repetition history.
- Current game result.
- Clock state.
- Promotion state.

Undo and redo must restore the complete previous state, not just the visible pieces.

---

# 6. CHESS ENGINE — STOCKFISH INTEGRATION

Integrate a professional UCI-compatible chess engine.

Preferred engine:
Stockfish, using a suitable local build.

The engine must run independently from the main interface.

Implement:
- Engine initialization.
- UCI protocol communication.
- Position synchronization.
- Move requests.
- Search termination.
- Search depth management.
- Time-limited analysis.
- Multi-variation analysis where supported.
- Best-move extraction.
- Evaluation output.
- Principal variation display.
- Engine restart and recovery.
- Error handling.

The engine must never play a move that is illegal for the current game position.

Synchronize every engine response with the exact current position.

Discard stale engine responses after:
- Restarting a game.
- Changing a position.
- Undoing a move.
- Changing modes.
- Ending a game.

Create a robust difficulty system.

Suggested difficulty profiles:

1. Beginner.
2. Casual.
3. Easy.
4. Intermediate.
5. Advanced.
6. Strong.
7. Expert.
8. Master.
9. Grandmaster.
10. Maximum Engine Strength.

Map these profiles to verified engine capabilities and settings.

Do not simply assign arbitrary random moves to simulate intelligence.

For lower difficulty levels, use verified engine strength controls or a carefully tested decision-selection approach.

Allow configuration of:
- Strength.
- Search depth.
- Thinking time.
- Engine threads, when supported.
- Hash memory, when supported.
- Analysis variations.

Provide a thinking indicator while the engine calculates.

Allow the player to stop the engine's current calculation when appropriate.

The interface must remain responsive throughout analysis.

---

# 7. GAME MODES

Build the following fully integrated modes.

## MODE A — PLAY AGAINST COMPUTER

Features:
- Choose color.
- Choose engine difficulty.
- Choose clock.
- Choose game theme.
- Start a new game.
- Resume saved games.
- Resign.
- Offer draw when applicable.
- Review the result.

The computer must make real legal moves using the integrated engine.

## MODE B — LOCAL TWO-PLAYER

Two humans play on the same device.

Features:
- White versus Black.
- Board orientation.
- Optional clocks.
- Player names.
- Undo where allowed.
- Game history.
- Result screen.

Ensure that the interface does not accidentally expose private local information as if it were an online account feature.

## MODE C — FREE ANALYSIS

Create an unrestricted analysis environment.

The user can:
- Move pieces.
- Explore variations.
- Undo and redo.
- Add analysis arrows.
- Add position annotations.
- Ask the engine to calculate.
- Compare multiple variations.
- Copy a FEN.
- Export a PGN.

Provide a clear visual distinction between analysis mode and an official game.

## MODE D — CHESS PUZZLES

Create tactical training challenges.

Puzzle categories:
- Checkmate in one.
- Checkmate in two.
- Checkmate in three.
- Forks.
- Pins.
- Skewers.
- Discovered attacks.
- Double attacks.
- Deflection.
- Decoy.
- Clearance.
- Zwischenzug.
- Promotion tactics.
- Defensive moves.
- Quiet moves.
- Endgame tactics.

Each puzzle must have:
- A valid starting position.
- A correct solution.
- Correct side to move.
- A sequence of legal moves.
- A success condition.
- A failure condition.
- An explanation.
- A difficulty rating.
- Relevant tactical themes.

Never generate puzzles from fabricated or unverified solutions.

## MODE E — OPENING TRAINING

Teach major chess openings.

Include:
- Opening name.
- ECO code.
- Move sequence.
- Position visualization.
- Strategic ideas.
- Typical plans.
- Common mistakes.
- Tactical traps.
- Suggested continuation.

Support opening families such as:
- Italian Game.
- Ruy Lopez.
- Sicilian Defense.
- French Defense.
- Caro-Kann Defense.
- Queen's Gambit.
- King's Indian Defense.
- English Opening.
- Scandinavian Defense.
- Slav Defense.
- Nimzo-Indian Defense.
- Other documented openings.

Use properly licensed opening data.

Allow users to replay opening lines move by move.

## MODE F — ENDGAME TRAINING

Create guided endgame practice.

Include:
- King and pawn endings.
- Opposition.
- Rook endings.
- Basic rook checkmates.
- Queen checkmates.
- Bishop and knight checkmates.
- Basic theoretical positions.
- Promotion races.
- Defensive techniques.

Each lesson must use a legal starting position and an objectively validated solution.

## MODE G — CUSTOM POSITION EDITOR

Allow players to:
- Place pieces.
- Remove pieces.
- Select side to move.
- Configure castling rights.
- Configure en passant.
- Load a FEN.
- Validate the position.
- Start a game from the position.
- Analyze the position.

Clearly reject malformed or unsupported positions.

---

# 8. TIME CONTROL SYSTEM

Implement accurate chess clocks.

Presets:
- Bullet.
- Blitz.
- Rapid.
- Classical.
- Unlimited.

Include customizable controls:

Examples:
- 1+0.
- 1+1.
- 3+0.
- 3+2.
- 5+0.
- 5+3.
- 10+0.
- 10+5.
- 15+10.
- 30+0.
- Custom time controls.

Support:
- Fischer increment.
- Bronstein delay if implemented correctly.
- Separate white and black clocks.
- Active-clock indicators.
- Timeout detection.
- Clock synchronization with game state.
- Clock persistence when saving.
- Safe pause behavior outside competitive play.

Use elapsed-time calculations that avoid timer drift.

A move must switch the active clock exactly once.

The clock must stop after a terminal game result.

Handle flag fall according to chess rules, including positions where the opponent cannot possibly checkmate.

Never allow a move to continue after the game has officially ended.

---

# 9. MOVE HISTORY AND NOTATION

Create a professional move-history panel.

Display:
- White moves.
- Black moves.
- Move numbers.
- SAN notation.
- Check markers.
- Checkmate markers.
- Capture notation.
- Castling notation.
- Promotion notation.

Support:
- Navigation to previous moves.
- Navigation to next moves.
- First move.
- Last move.
- Undo.
- Redo.
- Jump to move.
- Variation exploration.

Keep the displayed move history synchronized with the actual board.

Use a reliable chess notation implementation.

Never manually fabricate SAN notation from visual piece movements.

---

# 10. ADVANCED GAME ANALYSIS

Create a powerful analysis interface.

Features:

## Evaluation Bar

Display an evaluation bar showing the engine's position assessment.

Support:
- Centipawn evaluation.
- Mate evaluation.
- Positive and negative values.
- Side-to-move interpretation.
- Smooth updates.

## Principal Variations

Show the best continuation found by the engine.

Allow different variation lines where supported.

## Move Quality Review

Classify moves using clearly documented evaluation thresholds:

- Best.
- Excellent.
- Good.
- Inaccuracy.
- Mistake.
- Blunder.
- Forced move.

Definitions and thresholds must be consistent and configurable.

Do not pretend that classifications are universal objective truth.

Explain that move-quality categories are engine-based assessments.

## Full Game Review

After a completed game:
- Analyze all moves.
- Identify critical positions.
- Show important missed opportunities.
- Highlight tactical mistakes.
- Identify blunders.
- Show key turning points.
- Present alternative moves.
- Summarize strategic weaknesses.

## Game Summary

Display:
- Result.
- Number of moves.
- Opening identification.
- Total playing time.
- Evaluation progression.
- Major mistakes.
- Best moments.
- Suggested areas for improvement.

Any numerical accuracy score must be explicitly labeled as an estimate based on the chosen analysis method.

Do not invent an official rating or accuracy metric.

---

# 11. OPENING EXPLORER AND CHESS KNOWLEDGE

Build a searchable opening reference system.

Include:
- Opening names.
- ECO classifications.
- Variations.
- Typical move sequences.
- FEN positions.
- Common transpositions.
- Basic plans.

Provide:
- Search by opening name.
- Search by ECO.
- Search using a position.
- Browse opening families.
- Practice a selected opening.
- Save favorite openings.

If a master-game database is included, use only data with verified licensing.

Do not fabricate statistics about master games, win rates, or popularity.

Clearly distinguish an opening-name reference dataset from a complete professional game database.

---

# 12. CHESS COACH AND TRAINING ASSISTANT

Create an integrated training assistant.

It must be capable of explaining:
- Why a move is good.
- Why a move is weak.
- What a tactical threat exists.
- What a position requires.
- Why an opening move is played.
- What an endgame plan should be.

Explanations must be derived from the actual position and verified engine output where relevant.

Do not invent tactical threats.

If the assistant cannot establish a strategic explanation, it must indicate uncertainty rather than present guesses as fact.

Create training levels:
- Complete beginner.
- Beginner.
- Intermediate.
- Advanced.
- Expert.

Adapt recommendations to the user's activity and performance.

Support Arabic and English explanations.

Do not require an external AI API.

Basic coaching must work through local rules, curated lessons, and engine analysis.

An external language-model integration, if ever added, must be optional and must never replace the chess rules engine.

---

# 13. PLAYER PROFILE AND STATISTICS

Create local player profiles.

Track:
- Total games.
- Wins.
- Losses.
- Draws.
- Win percentage.
- Average game duration.
- Favorite openings.
- Most common mistakes.
- Puzzle performance.
- Training history.
- Game difficulty distribution.

Support separate statistics for:
- White.
- Black.
- Human versus computer.
- Local two-player.
- Puzzle mode.

Create progress charts.

A local training rating may be implemented, but distinguish it clearly from an official FIDE rating or online rating.

Do not claim official rating certification.

Allow the user to:
- Create a profile.
- Edit a name.
- Choose an avatar.
- Reset statistics.
- Export profile data.
- Back up training progress.

---

# 14. TOURNAMENT AND COMPETITIVE FEATURES

Create a local tournament preparation system.

Include:
- Tournament creation.
- Player registration.
- Round management.
- Results.
- Standings.
- Tie-break rules.
- Game history.

Support common local tournament formats where practical:
- Single elimination.
- Round robin.
- Swiss-system tournament.

Swiss pairing must follow documented pairing rules and be tested.

Never invent or arbitrarily alter tournament results.

A tournament must not claim to be FIDE-rated.

ONLINE MULTIPLAYER:

Create a separate network architecture using a server-authoritative design.

Potential capabilities:
- Online matchmaking.
- Private rooms.
- Room codes.
- Player reconnection.
- Time synchronization.
- Resignation.
- Draw offers.
- Match results.

Only implement actual online functionality if server access, networking permissions, and a real backend are available.

Do not simulate online players or pretend that a local game is an online match.

If the backend is unavailable, make the limitation explicit and retain a clean integration interface for future deployment.

---

# 15. GAME MANAGEMENT AND DATA FORMATS

Implement PGN and FEN support.

PGN:
- Import games.
- Export games.
- Preserve move order.
- Preserve player names.
- Preserve game results.
- Preserve comments where supported.
- Preserve variations where supported.
- Validate imported notation.

FEN:
- Copy FEN.
- Paste FEN.
- Load positions.
- Export positions.
- Validate fields.
- Handle malformed data safely.

Support:
- Clipboard integration.
- Downloadable game files.
- Shareable textual PGN.
- Game naming.
- Searchable archive.

Do not silently discard imported information.

Provide useful error messages when a file cannot be parsed.

---

# 16. GAME ARCHIVE AND SAVING

Create a reliable local game archive.

Features:
- Autosave.
- Multiple saved games.
- Continue previous game.
- Save custom positions.
- Save analysis sessions.
- Save favorite puzzles.
- Save opening lessons.
- Store player statistics.
- Backup and restore.

Use IndexedDB or another appropriate persistent storage mechanism.

Implement:
- Schema versioning.
- Storage migrations.
- Data integrity validation.
- Duplicate handling.
- Corruption recovery.
- Safe import.
- Safe export.

The application must not lose an entire game because a user refreshes the browser.

Save the game state after each committed move.

Ensure that a restored game reconstructs the correct position, history, repetition state, and remaining clock values.

---

# 17. SOUND, ANIMATION AND INTERACTION

Include professional sound effects.

Examples:
- Piece movement.
- Capture.
- Check.
- Checkmate.
- Castling.
- Promotion.
- Game start.
- Game completion.
- Puzzle success.
- Puzzle failure.
- Interface interaction.

Add optional ambient background audio, disabled by default.

Create independent sound controls:
- Master.
- Effects.
- Ambient.
- Music.

All audio assets must be original or appropriately licensed.

Use subtle animations.

The game must feel responsive, not sluggish.

Respect reduced-motion preferences.

Sound and animations must be configurable and must never interfere with chess timing.

---

# 18. LOCALIZATION AND ACCESSIBILITY

Support:
- English.
- Arabic.

Arabic:
- Correct right-to-left user interface.
- Correct Arabic typography.
- Correct navigation alignment.
- Correct text layout.
- Appropriate icon placement.

Chess coordinates and standard chess notation must remain unambiguous.

Support:
- Keyboard navigation.
- Accessible button names.
- Screen reader descriptions.
- High-contrast mode.
- Colorblind-friendly highlights.
- Adjustable text sizes.
- Reduced motion.
- Touch-friendly controls.

Do not rely only on color to communicate the meaning of a chessboard highlight.

---

# 19. APPLICATION SETTINGS

Create a complete settings screen.

Categories:

## Gameplay
- Legal move highlights.
- Confirm moves option.
- Auto queen promotion option.
- Board flipping.
- Move animations.
- Move confirmation behavior.

## Board
- Board theme.
- Piece style.
- Coordinates.
- Board size.
- Highlight colors.

## Engine
- Default strength.
- Analysis depth.
- Thinking time.
- Available threads.
- Hash memory.

## Clocks
- Default time control.
- Clock visibility.
- Sound alerts.

## Audio
- Master volume.
- Effects volume.
- Ambient volume.
- Music volume.

## Accessibility
- Contrast.
- Font size.
- Reduced motion.
- Keyboard navigation.

Persist every setting correctly.

---

# 20. APPLICATION SECURITY AND OFFLINE BEHAVIOR

The application must not send private game history or personal information to external services without explicit consent.

Implement appropriate input validation.

Validate imported:
- PGN.
- FEN.
- Configuration files.
- Backup files.

Avoid unsafe parsing and arbitrary code execution.

Implement offline caching for essential application resources.

The following must work offline:
- Standard chess matches.
- Local two-player matches.
- Chess engine play, provided local engine assets are available.
- Chess legality.
- Saved game archive.
- Game analysis, provided the local engine is available.
- Puzzle library.
- Opening reference library.
- Settings.
- Localization.

Clearly distinguish features that require a configured online service.

---

# 21. PROJECT ARCHITECTURE

Use a modular architecture.

Suggested structure:

GRANDMASTER-X/
│
├── package.json
├── index.html
├── vite.config.ts
├── tsconfig.json
├── README.md
├── CHANGELOG.md
├── IMPLEMENTATION_STATUS.md
├── TEST_REPORT.md
├── LICENSES.md
│
├── public/
│   ├── icons/
│   ├── images/
│   ├── pieces/
│   ├── engine/
│   └── audio/
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── Chessboard/
│   │   ├── ChessPieces/
│   │   ├── MoveHistory/
│   │   ├── GameClock/
│   │   ├── EvaluationBar/
│   │   ├── EnginePanel/
│   │   ├── AnalysisPanel/
│   │   ├── PuzzlePanel/
│   │   ├── OpeningExplorer/
│   │   └── Settings/
│   │
│   ├── features/
│   │   ├── gameplay/
│   │   ├── engine/
│   │   ├── analysis/
│   │   ├── puzzles/
│   │   ├── openings/
│   │   ├── training/
│   │   ├── tournaments/
│   │   ├── archive/
│   │   ├── profiles/
│   │   └── localization/
│   │
│   ├── services/
│   │   ├── ChessRulesService.ts
│   │   ├── ChessEngineService.ts
│   │   ├── StorageService.ts
│   │   ├── GameHistoryService.ts
│   │   ├── PGNService.ts
│   │   ├── FENService.ts
│   │   └── AudioService.ts
│   │
│   ├── workers/
│   ├── hooks/
│   ├── store/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   └── tests/
│
└── e2e/

Adapt the structure when appropriate.

Keep game rules, engine calculations, UI, and persistent storage properly separated.

Use:
- TypeScript strict mode.
- Typed interfaces.
- Reusable components.
- Clear state transitions.
- Error boundaries.
- Documented services.
- Consistent naming.
- Reliable event handling.

Avoid:
- Giant monolithic files.
- Duplicated chess rules.
- Fragile global state.
- Hard-coded component dependencies.
- Unnecessary dependencies.
- Fake implementations.
- Unused files.
- Dead buttons.

---

# 22. CHESS-SPECIFIC AUTOMATED TESTING

This is one of the highest-priority sections.

Create a dedicated chess correctness test suite.

Test the standard initial position.

Expected legal move counts:
- Perft depth 1: 20.
- Perft depth 2: 400.
- Perft depth 3: 8902.

Use these as independent move-generation validation targets.

Test important positions involving:
- Castling.
- En passant.
- Pawn promotion.
- Pins.
- Check.
- Double check.
- Checkmate.
- Stalemate.
- Draw by repetition.
- Fifty-move rule.
- Insufficient material.

Add known test positions, including recognized perft test positions, and compare the application's legal move generation against established reference results.

Test:
1. Illegal moves are rejected.
2. Legal moves are accepted.
3. The king cannot be left in check.
4. Castling rights are updated correctly.
5. En passant expires correctly.
6. Promotion offers all four pieces.
7. Undo restores the exact previous state.
8. Redo restores the expected next state.
9. PGN export can be parsed again.
10. FEN export reconstructs the same position.
11. Repetition is detected using complete position identity.
12. Clocks switch correctly.
13. Game termination stops the clocks.
14. Computer moves are legal.
15. Engine responses from old positions are ignored.

Create tests for difficult edge cases.

Never rely solely on screenshots or visual inspection to establish chess correctness.

---

# 23. USER EXPERIENCE TESTING

Use Playwright to test the full application.

Test:
- Opening the application.
- Starting a new game.
- Playing legal moves.
- Preventing illegal moves.
- Dragging pieces.
- Clicking pieces.
- Promoting a pawn.
- Castling.
- Playing against the computer.
- Changing engine difficulty.
- Starting a timed game.
- Resigning.
- Saving a game.
- Reloading a saved game.
- Importing a PGN.
- Exporting a PGN.
- Loading a FEN.
- Switching languages.
- Changing themes.
- Resizing the browser.
- Using mobile layouts.
- Keyboard interaction.

Test actual application behavior, not just whether the page renders.

---

# 24. PERFORMANCE REQUIREMENTS

Optimize the application for ordinary Windows 11 laptops.

The interface should be responsive while the engine calculates.

Use:
- Web Workers.
- Efficient React rendering.
- Memoization where useful.
- Controlled state updates.
- Lazy loading.
- Optimized SVG assets.
- Efficient storage access.
- Proper worker disposal.
- Resource cleanup.

Avoid unnecessary rendering of the entire board after unrelated interface updates.

Ensure that:
- Engine calculations do not freeze the interface.
- The board remains responsive.
- Timers remain accurate.
- No memory leaks accumulate after repeated games.
- Engine workers are correctly terminated.

Do not use excessive animations or graphics effects at the expense of gameplay.

---

# 25. LEGAL COMPLIANCE AND THIRD-PARTY RESOURCES

Maintain a complete LICENSES.md.

For each third-party dependency or asset, document:
- Name.
- Version.
- Source.
- License.
- Usage.
- Distribution obligations.

If using Stockfish, follow its actual GPL-3.0 distribution requirements.

Keep its corresponding source code or a valid source pointer available as required.

Do not remove its attribution or license information.

Opening databases and puzzle databases must have verified licenses.

Prefer permissively licensed or public-domain data where possible.

Never assume that a resource is free to redistribute simply because it is publicly available online.

Do not copy the artwork, branding, or proprietary assets of another chess platform.

The product must have its own distinctive identity.

---

# 26. DEVELOPMENT EXECUTION PLAN

Execute the project in these stages.

## PHASE 0 — ENVIRONMENT AUDIT

Inspect:
- Operating environment.
- Node.js.
- Package manager.
- Existing workspace.
- Browser.
- Development tools.
- Available permissions.

Check dependency compatibility.

Never overwrite unrelated user files.

Document the result.

## PHASE 1 — FOUNDATION

Create:
- React application.
- TypeScript configuration.
- Project structure.
- Design system.
- Routing.
- Core application state.
- Storage layer.
- Localization foundation.

Verify the project launches.

## PHASE 2 — CHESSBOARD AND RULES

Implement:
- 8×8 chessboard.
- Piece rendering.
- Interaction.
- Legal moves.
- Special rules.
- Move history.
- SAN.
- FEN.
- PGN.
- Game-state handling.

Pass chess rule tests before proceeding.

## PHASE 3 — PLAYABLE GAME

Implement:
- Play against computer interface.
- Local two-player.
- Game clocks.
- Game termination.
- Save and load.
- Game history.

## PHASE 4 — STOCKFISH ENGINE

Integrate the engine.

Verify:
- Initialization.
- UCI communication.
- Actual legal engine moves.
- Difficulty profiles.
- Search termination.
- Position synchronization.
- Analysis output.

## PHASE 5 — ADVANCED CHESS FEATURES

Implement:
- Analysis mode.
- Evaluation bar.
- Variations.
- Game review.
- Opening explorer.
- Tactical puzzles.
- Opening lessons.
- Endgame training.
- Custom position editor.

## PHASE 6 — PLAYER AND TOURNAMENT SYSTEMS

Implement:
- Local profiles.
- Statistics.
- Game archive.
- Training history.
- Local tournaments.

## PHASE 7 — PROFESSIONAL POLISH

Implement:
- Final interface design.
- Board themes.
- Piece styles.
- Animations.
- Audio.
- Mobile responsiveness.
- Arabic localization.
- Accessibility.

## PHASE 8 — TEST AND OPTIMIZE

Run all unit tests, chess tests, engine tests, and Playwright scenarios.

Repair all discovered critical issues.

Do not proceed to final delivery with unresolved critical defects.

## PHASE 9 — FINAL DELIVERY

Produce:
- Complete project source code.
- Functional game.
- All required local assets.
- Engine integration.
- Installation instructions.
- Run instructions.
- Build instructions.
- Test report.
- Implementation status.
- License documentation.
- Known limitations.

Build the application if the available environment supports it.

If desktop packaging tools are unavailable, provide verified instructions for generating the Windows application later.

---

# 27. STRICT ACCEPTANCE CHECKLIST

The project is only considered complete when the following can be demonstrated:

[ ] Application starts successfully.

[ ] Professional home screen works.

[ ] Chessboard renders correctly.

[ ] All 32 pieces appear in the initial position.

[ ] All six piece types move correctly.

[ ] All special chess rules work.

[ ] Illegal moves are rejected.

[ ] Check and checkmate are detected.

[ ] Stalemate is detected.

[ ] Draw rules are correctly handled.

[ ] Promotion works with all four choices.

[ ] Move history is correct.

[ ] Undo and redo work.

[ ] PGN import and export work.

[ ] FEN import and export work.

[ ] Computer opponent makes legal moves.

[ ] Engine difficulty works.

[ ] Engine analysis works.

[ ] Clock controls work correctly.

[ ] Local two-player works.

[ ] Puzzle mode works.

[ ] Opening training works.

[ ] Endgame lessons work.

[ ] Custom position editor works.

[ ] Game archive works.

[ ] Saved games restore correctly.

[ ] Statistics update correctly.

[ ] Arabic interface works.

[ ] English interface works.

[ ] Mobile layout works.

[ ] Settings persist.

[ ] Essential features work offline.

[ ] Critical tests pass.

For each item, record:

PASS — implemented and verified.

PARTIAL — implemented but incompletely tested.

FAIL — broken or not implemented.

BLOCKED — prevented by a documented external limitation.

Do not mark something PASS without evidence.

---

# 28. FINAL QUALITY STANDARD

The final application must meet these standards:

CHESS ACCURACY:
Professional-level correctness of legal move validation and game-state handling.

ENGINE:
Genuine computer chess powered by a functioning chess engine.

DESIGN:
A sophisticated, distinctive, premium chess interface.

PERFORMANCE:
Responsive gameplay and non-blocking engine analysis.

TRAINING:
Useful and integrated tactical, opening, and endgame training.

RELIABILITY:
Correct saving, loading, importing, exporting, and recovery.

ACCESSIBILITY:
Keyboard, touch, language, and visual accessibility.

COMPLETENESS:
A fully integrated product rather than unrelated demonstrations.

HONESTY:
No false claims of implementation, testing, or online functionality.

---

# FINAL COMMAND

BEGIN DEVELOPMENT NOW.

First inspect the actual development environment.

Then create the GRANDMASTER X project in the available workspace.

Build the application in verified stages.

Do not stop after presenting the architecture or the development plan.

Do not provide only screenshots.

Do not provide only a prototype.

Do not leave critical features as placeholders.

Do not claim that an engine, game mode, chess rule, or training system works without testing it.

Make the strongest independent engineering decisions possible.

Prioritize chess accuracy, software stability, professional design, and complete functionality.

Your mission is to deliver:

GRANDMASTER X — THE CHESS INTELLIGENCE.

A complete, polished, reliable chess platform ready to run and continue developing.

START NOW.