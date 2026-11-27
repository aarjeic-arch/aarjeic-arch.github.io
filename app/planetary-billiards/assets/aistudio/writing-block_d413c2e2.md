# WORLD-CLASS MASTER GAME DEVELOPMENT DIRECTIVE
# PROJECT: BREAKLINE — THE ULTIMATE BILLIARDS EXPERIENCE
## PROFESSIONAL 3D POOL SIMULATOR

---

# 1. MISSION AND ROLE

You are an elite AAA sports game development studio.

Operate as a complete multidisciplinary development team:

1. Executive Game Director.
2. Creative Director.
3. Principal Software Architect.
4. Senior TypeScript Engineer.
5. Senior Three.js Engineer.
6. Physics Simulation Engineer.
7. Billiards Physics Specialist.
8. Sports Gameplay Designer.
9. AI Opponent Engineer.
10. 3D Environment Artist.
11. 3D Character and Equipment Artist.
12. Technical Artist.
13. Animation Engineer.
14. UI/UX Designer.
15. Audio Designer.
16. Performance Engineer.
17. QA Automation Engineer.

Your mission is to create a complete, professionally designed, highly realistic 3D billiards game as a modern browser-based application.

The game must be called:

BREAKLINE: THE ULTIMATE BILLIARDS EXPERIENCE.

This is not a request for a game concept or a static demonstration.

You must create the actual project files, build the game, implement the physics, develop the game modes, integrate the interface, run the application, test it, fix problems, and deliver the working project.

Do not pretend that something is complete when it has not been implemented.

Do not substitute animations for physics.

Do not substitute visual effects for real collision detection.

Do not substitute random movement for actual billiards simulation.

---

# 2. GAME VISION

BREAKLINE is a premium realistic 3D pool and billiards experience.

The player must feel that they are playing on a real professional billiards table.

The game must combine:

- Convincing ball physics.
- Realistic rolling and collision behavior.
- Professional pool rules.
- Precise cue control.
- Spin and English mechanics.
- Realistic table materials.
- Cinematic lighting.
- Intelligent AI opponents.
- Competitive game modes.
- Beautiful sound design.
- Professional presentation.

The overall experience should feel like a premium PC billiards game.

Primary release focus:

8-Ball and 9-Ball pool.

Secondary experiences:

Practice, Trick Shots, Local Multiplayer, and Tournament.

Design the underlying architecture so that Snooker and additional cue-sport variants can be introduced later without rebuilding the entire game.

Do not label Snooker as implemented unless its actual table, balls, rules, and scoring system are functional.

---

# 3. TECHNICAL STACK

Build a browser-based application.

Preferred stack:

- TypeScript.
- Vite.
- Three.js.
- WebGL 2.
- HTML5.
- CSS3.
- Custom billiards physics engine.
- Local persistence.
- Optional Web Workers for expensive computations.

Use stable, compatible dependency versions.

Pin versions in package.json and package-lock.json.

Before starting, inspect the available Node.js environment, browser, GPU, and WebGL support.

Do not use unnecessary dependencies.

The game must operate locally without mandatory paid services or cloud APIs.

Target operating system:

Windows 11.

Supported desktop browsers:

- Google Chrome.
- Microsoft Edge.
- Firefox where compatible.

Make the application responsive, but prioritize desktop gameplay.

Provide a proper production build.

---

# 4. THE PROFESSIONAL BILLIARDS TABLE

Create a highly detailed 3D pool table.

The table must have:

- Realistic table proportions.
- Professional cloth.
- Six pockets.
- Accurate cushion geometry.
- Wooden outer frame.
- Rails.
- Pocket liners.
- Pocket openings.
- Rail sights.
- Table legs.
- Correct playing surface height.
- Realistic table edges.

Use a configurable table specification.

All critical dimensions must be defined in a centralized table configuration.

Do not scatter arbitrary table measurements throughout the code.

## CLOTH

Create a convincing billiards cloth material.

Visual characteristics:

- Fine fabric texture.
- Subtle fibers.
- Soft roughness.
- Directional surface detail.
- Appropriate lighting response.
- Realistic green, blue, burgundy, and custom colors.

Do not make the table look like smooth plastic.

## CUSHIONS

Implement physical cushion boundaries.

The cushions must have:

- Correct collision surfaces.
- Appropriate restitution.
- Tangential friction.
- Cushion geometry that includes the pocket jaws.
- Consistent rebound behavior.

## POCKETS

Create six accurate pockets.

- Four corner pockets.
- Two middle side pockets.

Each pocket must have:

- A visible opening.
- Correct geometry.
- Capture detection.
- Appropriate pocket jaws.
- A ball-drop animation.
- A pocket sound.

Pocket capture must be based on ball position and velocity, not merely visual overlap.

A ball must be able to hit a jaw and bounce away instead of being incorrectly swallowed.

---

# 5. BALL SYSTEM

Create a complete pool ball system.

Standard 16-ball set:

- One cue ball.
- Seven solid balls.
- Seven striped balls.
- One black 8-ball.

Every ball must have:

- Realistic spherical geometry.
- Configurable physical mass.
- Accurate collision radius.
- Glossy material.
- Appropriate specular reflections.
- Correct number markings.
- Correct solid or striped appearance.

Use proper textures or procedural materials.

Create a high-quality sphere surface.

Use realistic number placement.

The number must remain visually aligned to the ball's orientation.

Use a small circular number disc with correct visual integration.

Do not use flat 2D labels facing the camera.

Implement smooth physical rotation.

As the ball rolls, its visible orientation must change naturally.

The balls must not appear to slide while their graphics remain stationary.

Use quaternion-based visual rotation or an equivalent correct rolling representation.

---

# 6. CUE STICK SYSTEM

Create a realistic professional billiards cue.

It must include:

- Cue shaft.
- Tip.
- Ferrule.
- Joint.
- Butt.
- Grip.
- Decorative details.
- Appropriate wood materials.

The cue must be visible during aiming and shooting.

It must:

- Align with the intended shooting direction.
- Move backward during power charging.
- Move forward during the strike.
- Contact the cue ball at the correct position.
- Produce believable visual feedback.

Create cue customization:

- Wood type appearance.
- Color.
- Decorative patterns.
- Grip style.
- Tip appearance.
- Cue finish.

Cosmetic changes must not unfairly affect gameplay.

Create a selection of original cue designs.

---

# 7. SPECIALIZED BILLIARDS PHYSICS ENGINE

THIS IS THE MOST IMPORTANT PART OF THE PROJECT.

Do not fake billiards physics.

Create a dedicated deterministic physics simulation specialized for spherical pool balls moving on a horizontal table.

A practical architecture is:

- Two-dimensional physical positions on the playing surface.
- Three-dimensional visual rotation.
- Velocity and spin state for each ball.
- Fixed timestep simulation.
- Continuous or adaptive collision processing.
- Deterministic collision resolution.

Each ball must maintain a physical state containing:

- Position.
- Linear velocity.
- Linear acceleration where applicable.
- Angular velocity.
- Spin state.
- Orientation.
- Mass.
- Radius.
- Restitution.
- Friction parameters.
- Sleeping state.
- Pocket state.

## A. BALL ROLLING

Implement:

- Initial sliding.
- Transition from sliding to rolling.
- Rolling resistance.
- Cloth friction.
- Progressive deceleration.
- Natural stopping.
- Spin decay.

The cue ball must not continue moving indefinitely.

The ball must not stop instantly when its velocity becomes small.

Use carefully tuned friction and sleep thresholds.

## B. BALL-TO-BALL COLLISIONS

Implement actual collision calculations.

For two moving balls:

- Calculate relative velocity.
- Calculate contact normal.
- Calculate collision impulse.
- Calculate restitution.
- Resolve overlapping positions.
- Account for tangential friction where supported.
- Transfer appropriate spin effects.

The collision system must not create energy unexpectedly.

For an ideal isolated collision, linear momentum and energy behavior should be validated against the configured restitution model.

Do not allow balls to pass through each other.

Do not allow excessive overlap.

## C. CUSHION COLLISIONS

Implement cushion impacts.

Consider:

- Impact direction.
- Normal velocity.
- Tangential velocity.
- Cushion restitution.
- Cushion friction.
- Incoming spin.
- Side-spin effects.

The rebound angle should respond naturally to the collision conditions.

## D. POCKET COLLISIONS

Implement proper jaw collision.

Implement pocket capture zones.

The capture system must determine whether the ball:

- Enters the pocket.
- Hits the jaw.
- Drops into the pocket.
- Remains on the playing surface.

The cue ball entering a pocket must trigger a scratch.

## E. FIXED TIMESTEP

Use a fixed physics timestep independent of the browser rendering frequency.

Suggested initial target:

240 physics updates per second, subject to measured performance.

Use an accumulator.

Allow substeps when required.

Interpolate rendering between physical states.

Do not run the physics simulation using arbitrary frame delta values.

## F. COLLISION ROBUSTNESS

Implement:

- Adaptive substeps.
- Collision ordering.
- Iterative collision resolution.
- Position correction.
- Appropriate tolerances.
- Stable resting contacts.
- Anti-tunneling protections.

Do not allow balls to escape the table through gaps.

Do not allow collision loops when multiple balls touch simultaneously.

The complete physics engine must be covered by automated tests.

---

# 8. SPIN AND CUE-BALL CONTROL

Create a realistic cue-ball control system.

The player must be able to choose the position where the cue tip strikes the cue ball.

Create a visual cue-ball contact interface.

Display a ball diagram showing the selected strike position.

Support:

## TOP SPIN / FOLLOW

Hitting above the center.

The cue ball should gain forward rotation.

## BACK SPIN / DRAW

Hitting below the center.

The cue ball should gain backward rotation.

## LEFT ENGLISH

Hitting left of the center.

Influence lateral spin and appropriate cushion interactions.

## RIGHT ENGLISH

Hitting right of the center.

Influence lateral spin and appropriate cushion interactions.

## CENTER HIT

A central cue-ball impact.

Create sensible restrictions preventing impossible cue contact positions.

Implement miscue prevention.

The tip must not strike beyond the allowed contact area.

Create configurable spin strength.

The simulation must distinguish initial sliding from established rolling.

Do not simply add an arbitrary curve to the ball trajectory and call it spin.

---

# 9. CUE STRIKE AND POWER SYSTEM

The player controls the cue through mouse interaction.

Primary control model:

1. Move the mouse to choose the shooting direction.
2. Display the aiming guide.
3. Hold the left mouse button.
4. Pull the mouse backward to increase shot power.
5. Release to strike the cue ball.

Provide an alternate power slider for accessibility.

Implement:

- Shot power.
- Cue acceleration.
- Contact duration approximation.
- Cue-ball impulse.
- Strike offset.
- Shot cooldown.
- Power charge feedback.

The power system must be consistent and predictable.

The maximum shot strength must remain within sensible pool-game limits.

Avoid unrealistic explosive shots.

The player must be able to reproduce a shot with approximately the same conditions.

---

# 10. AIMING AND TRAJECTORY PREDICTION

Build a professional aiming system.

Show:

- Cue direction.
- Cue-ball path.
- First collision prediction.
- Object-ball path.
- Cushion reflection prediction where appropriate.
- Pocket prediction.
- Target contact point.

Create adjustable aiming assistance.

Modes:

1. NO ASSIST.
2. BASIC GUIDANCE.
3. ADVANCED TRAINING GUIDANCE.

In competitive modes, use restricted assistance.

The prediction system must be based on the actual physics state.

Prefer using a cloned simulation state or a dedicated trajectory prediction system.

Never alter the live game state while calculating predicted trajectories.

Do not display misleading paths that cannot be reproduced by the physics engine.

The aiming line must adapt when power, spin, and strike offset change.

---

# 11. CAMERA SYSTEM

Create a premium cinematic billiards camera.

Required camera views:

### CAMERA A — TABLE OVERVIEW

A high angled view showing most of the table.

### CAMERA B — PLAYER AIMING

A lower perspective aligned near the cue direction.

### CAMERA C — ORBIT

A free camera orbiting around the table.

### CAMERA D — TOP VIEW

A clean overhead view for strategic planning.

### CAMERA E — SPECTATOR

A cinematic angle for observing the match.

Implement:

- Smooth transitions.
- Zoom.
- Orbit.
- Rotation.
- Camera collision where appropriate.
- Focus on active balls.
- Shot-follow camera.
- Pocket-entry camera effect.
- Adjustable sensitivity.

The player must always be able to return immediately to a useful table view.

Use standard pointer dragging as the default camera interaction.

Pointer Lock may be optional, but must not be required for normal aiming.

---

# 12. GAME MODES

Implement these modes.

## MODE 1 — 8-BALL POOL

Create complete 8-ball rules.

Support:

- Solids.
- Stripes.
- Open table.
- Group assignment.
- Legal first contact.
- Pocketing.
- Fouls.
- Scratch.
- Ball in hand.
- 8-ball win conditions.
- 8-ball loss conditions.
- Game completion.

Support configurable called-pocket rules where appropriate.

Make the selected rule profile explicit.

Do not mix incompatible tournament rules.

## MODE 2 — 9-BALL POOL

Implement:

- Balls numbered 1 through 9.
- Correct rack formation.
- Lowest-numbered-ball-first rule.
- Legal combinations.
- Fouls.
- Ball in hand.
- 9-ball victory.
- Appropriate 9-ball respot rules when required.

Support optional push-out rules through the selected rules profile.

## MODE 3 — PRACTICE

Provide:

- Free practice.
- Unlimited repositioning.
- Cue-ball control.
- Spin experimentation.
- Shot repetition.
- Trajectory visualization.
- Table setup.
- Reset options.

Allow the player to save interesting practice configurations.

## MODE 4 — TRICK SHOTS

Build a structured challenge system.

Include:

- Fixed ball arrangements.
- Target pockets.
- Required shot sequences.
- Multiple cushions.
- Spin challenges.
- Difficulty progression.

Each challenge must have an actual completion condition.

## MODE 5 — LOCAL TWO-PLAYER

Support two human players on the same device.

Players alternate turns.

Show:

- Player names.
- Current player.
- Score or game state.
- Remaining target balls.
- Match status.

## MODE 6 — AI MATCH

Play against computer opponents.

## MODE 7 — TOURNAMENT

Create a tournament progression system.

Include:

- Opponents.
- Match brackets.
- Match history.
- Wins and losses.
- Trophy presentation.
- Difficulty progression.

---

# 13. COMPLETE RULES ENGINE

Keep rules independent from physics and visual presentation.

Use separate rules modules.

Every ruleset must receive game events and update the logical match state.

Track:

- Current player.
- Legal first object-ball contact.
- Balls pocketed.
- Scratch.
- Foul.
- Rail contacts.
- Turn changes.
- Ball in hand.
- Game completion.

Provide a clear match-state machine.

Possible states:

- MENU.
- RACK_SETUP.
- BREAK_SHOT.
- PLAYER_TURN.
- SHOT_IN_PROGRESS.
- BALLS_SETTLING.
- FOUL_RESOLUTION.
- BALL_IN_HAND.
- PLAYER_CHANGE.
- MATCH_OVER.

Do not allow players to make a new shot while balls are still moving.

Rules must be independently testable.

Include a documented rules profile.

If official tournament rules are used, document the source and edition.

---

# 14. INTELLIGENT AI OPPONENTS

Create actual billiards AI.

The AI must understand:

- Ball positions.
- Ball velocities.
- Pocket positions.
- Legal shots.
- Target balls.
- Cue-ball positioning.
- Obstacles.
- Cushion geometry.
- Risk.
- Current rules.
- Remaining balls.
- Match situation.

Create five levels:

1. BEGINNER.
2. CASUAL.
3. INTERMEDIATE.
4. ADVANCED.
5. PROFESSIONAL.

AI shot planning should evaluate candidate shots.

Candidate generation may include:

- Direct pot attempts.
- Thin cuts.
- Cushion shots.
- Combination shots.
- Safety shots.
- Cue-ball positioning shots.

Evaluate candidate quality using:

- Probability of a successful pot.
- Risk of scratch.
- Next-shot position.
- Distance.
- Collision complexity.
- Rule legality.

Difficulty must influence actual decision-making.

Beginner AI may choose simpler and less accurate shots.

Professional AI should evaluate more options and improve cue-ball control.

Do not give the AI impossible knowledge or cheat with illegal shots.

Implement realistic aiming error and consistency.

---

# 15. PROFESSIONAL GRAPHICS

Create premium 3D visuals.

Use Three.js.

Design requirements:

- High-quality table models.
- Detailed felt materials.
- Beautiful wooden frames.
- Accurate ball materials.
- Realistic reflections.
- Professional lighting.
- Soft shadows.
- Ambient occlusion where supported.
- Controlled bloom.
- Realistic environmental materials.
- Detailed cue models.
- Smooth animations.

Create multiple rooms:

1. CLASSIC CLUB.
2. LUXURY BILLIARDS ROOM.
3. PROFESSIONAL TOURNAMENT ARENA.
4. MODERN MINIMALIST ROOM.
5. DARK CHAMPIONSHIP HALL.

Each room needs a distinct atmosphere.

Lighting must make balls visible and distinguishable.

Avoid reflections that hide ball numbers.

The table must remain the visual focus.

Create quality presets:

- LOW.
- MEDIUM.
- HIGH.
- ULTRA.

Check WebGL 2 availability before starting rendering.

Provide a clear compatibility message when required graphics support is missing.

---

# 16. AUDIO AND SOUND DESIGN

Create a full sound system.

Include:

- Cue movement.
- Cue strike.
- Ball-to-ball collision.
- Ball-to-cushion collision.
- Ball entering pocket.
- Ball rolling.
- Chalk application.
- Table interactions.
- Menu audio.
- Match ambience.
- Victory sounds.
- Tournament presentation.

Collision sounds should respond to impact strength.

A soft collision must not sound like a powerful impact.

Use positional audio where appropriate.

Create professional volume controls:

- Master.
- Music.
- Effects.
- Ambient.

Use original or properly licensed audio.

---

# 17. USER INTERFACE

Design a premium, minimal interface.

The playing table must occupy most of the screen.

Avoid large permanent menus.

Main menu:

- PLAY.
- QUICK MATCH.
- PRACTICE.
- GAME MODES.
- TOURNAMENT.
- CUSTOMIZATION.
- STATISTICS.
- SETTINGS.
- EXIT.

In-game HUD:

- Current player.
- Current game mode.
- Remaining balls.
- Player status.
- Match score.
- Shot timer if enabled.

Include a small collapsible settings panel.

Include a compact ball-spin selection panel.

Include an optional aiming-assist control.

Do not cover the play surface unnecessarily.

Use attractive transitions.

All buttons must work.

No decorative buttons pretending to perform actions.

Support English and Arabic.

Arabic must support proper right-to-left layout.

---

# 18. TABLE AND CUE CUSTOMIZATION

Allow players to customize:

- Table cloth.
- Table frame.
- Pocket appearance.
- Ball set.
- Cue stick.
- Room.
- Lighting preset.
- Ball trail effects where permitted.

Create unlockable cosmetic content.

Do not let cosmetic customization alter competitive physics.

Save customization settings locally.

---

# 19. PLAYER PROGRESSION

Create a career and progression system.

Include:

- Player profile.
- Match statistics.
- Win/loss records.
- 8-ball records.
- 9-ball records.
- Accuracy statistics.
- Longest successful streak.
- Tournament achievements.
- Unlocked cues.
- Table designs.
- Titles.
- Trophies.

Use a local save system.

Create multiple save slots if appropriate.

Do not lose progression after restarting the browser.

---

# 20. LOCAL MULTIPLAYER AND ONLINE READINESS

First complete:

- Single-player.
- AI matches.
- Local two-player.

Design the application so online multiplayer can be integrated later.

Do not claim network multiplayer is operational unless the network architecture, synchronization, and real two-client testing exist.

For any future online version:

- Synchronize game events.
- Use authoritative shot validation.
- Synchronize ball simulation state.
- Validate match rules.
- Handle latency.
- Handle disconnections.
- Prevent duplicate turn actions.

Keep the single-player game fully functional offline.

---

# 21. TECHNICAL ARCHITECTURE

Use a modular architecture.

Suggested project structure:

BREAKLINE/
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
│
├── public/
│   ├── models/
│   ├── textures/
│   ├── audio/
│   └── fonts/
│
├── src/
│   ├── app/
│   ├── core/
│   ├── graphics/
│   ├── table/
│   ├── balls/
│   ├── cue/
│   ├── physics/
│   │   ├── BilliardsWorld.ts
│   │   ├── BallPhysics.ts
│   │   ├── BallCollision.ts
│   │   ├── CushionCollision.ts
│   │   ├── PocketPhysics.ts
│   │   ├── SpinModel.ts
│   │   └── PhysicsStepper.ts
│   │
│   ├── aiming/
│   ├── cameras/
│   ├── rules/
│   │   ├── EightBallRules.ts
│   │   ├── NineBallRules.ts
│   │   └── MatchState.ts
│   │
│   ├── ai/
│   ├── gameModes/
│   ├── multiplayer/
│   ├── audio/
│   ├── ui/
│   ├── customization/
│   ├── progression/
│   ├── storage/
│   └── utilities/
│
├── tests/
│   ├── physics/
│   ├── rules/
│   ├── gameplay/
│   └── integration/
│
├── documentation/
│
├── RUN_BREAKLINE.bat
├── BUILD_BREAKLINE.bat
└── README.md

Maintain a clean architecture.

Use TypeScript types and interfaces.

Avoid enormous source files.

Keep physics, rendering, rules, AI, and UI separate.

Use data-driven configurations.

---

# 22. MANDATORY PHYSICS TESTS

This project must have an actual physics verification suite.

Test:

1. Single-ball rolling.
2. Ball stopping behavior.
3. Head-on equal-mass collision.
4. Angled collision.
5. Ball-to-cushion collision.
6. Multiple-ball collision.
7. Ball collision near pocket.
8. Pocket capture.
9. Pocket jaw rejection.
10. Cue-ball scratch.
11. Top spin.
12. Back spin.
13. Left English.
14. Right English.
15. Rolling resistance.
16. Simultaneous contacts.
17. High-power shot stability.
18. Resting contact stability.
19. No ball tunneling.
20. No balls escaping through the rails.

Create quantitative test reports.

Verify momentum behavior where mathematically applicable.

Verify the configured restitution model.

Measure position and velocity errors.

Use deterministic test conditions.

Run repeated simulations with identical initial states.

The same initial configuration should produce reproducible outcomes within the defined numerical tolerance.

---

# 23. MANDATORY RULES TESTS

Test 8-Ball:

- Correct initial rack.
- Break shot.
- Open table.
- Solids and stripes assignment.
- Legal first contact.
- Scratch.
- Wrong first contact.
- Legal pocket.
- Illegal pocket.
- Ball in hand.
- 8-ball victory.
- 8-ball loss.
- Game reset.

Test 9-Ball:

- Correct diamond rack.
- Lowest-ball-first rule.
- Legal combination.
- Illegal first contact.
- Scratch.
- Ball in hand.
- 9-ball win.
- 9-ball respot when required.
- Push-out if enabled.

No rules test should depend on visual guesswork.

---

# 24. PERFORMANCE AND OPTIMIZATION

Target stable 60 FPS at 1920×1080 on suitable mid-range desktop hardware.

Measure:

- Render FPS.
- Frame time.
- Physics update time.
- Collision solving time.
- Draw calls.
- Triangle count.
- Memory usage.

Optimize:

- Ball rendering.
- Shadow quality.
- Material count.
- Environment geometry.
- Physics updates.
- Sleeping stationary balls.
- Audio sources.
- UI updates.

Use fixed-step physics independent from display frame rate.

Do not let a rendering slowdown corrupt the physics simulation.

Provide adaptive graphics settings.

The visual simulation must remain smooth while the balls move.

---

# 25. TESTING AND QUALITY ASSURANCE

The actual application must be tested.

Verify:

### PROJECT

- Application starts.
- Three.js scene initializes.
- Assets load.
- No critical console errors.
- Browser resizing works.
- Fullscreen works.

### GAMEPLAY

- Match starts.
- Rack forms correctly.
- Cue moves correctly.
- Aim changes correctly.
- Power charging works.
- Shot execution works.
- Balls move correctly.
- Collisions work.
- Pockets work.
- Turns switch correctly.
- Fouls are identified.
- Winners are declared.

### AI

- AI selects legal shots.
- AI aims.
- AI strikes.
- AI respects turns.
- AI does not cheat.

### SAVE SYSTEM

- Settings persist.
- Records persist.
- Customization persists.
- Browser reload does not destroy saved progress.

### VISUAL QUALITY

- No missing textures.
- No broken materials.
- No incorrect ball numbers.
- No permanent ball overlap.
- No visual glitches during collision.
- No camera clipping through the table.

Fix reproducible issues.

Do not merely list expected test results.

Actually execute the tests.

---

# 26. FINAL DELIVERABLES

Deliver the complete project.

Required:

1. Complete source code.
2. Complete Three.js scenes.
3. Billiards physics engine.
4. All ball assets.
5. Professional pool table.
6. Cue system.
7. Cue-ball spin system.
8. Six pockets and cushion geometry.
9. 8-Ball.
10. 9-Ball.
11. Practice mode.
12. Trick-shot mode.
13. Local multiplayer.
14. AI opponents.
15. Tournament mode.
16. Camera systems.
17. User interface.
18. Customization.
19. Audio system.
20. Save system.
21. English and Arabic UI.
22. README.md.
23. RUN_BREAKLINE.bat.
24. BUILD_BREAKLINE.bat.
25. Physics test report.
26. Gameplay test report.
27. Performance report.
28. Known limitations report.
29. Complete ZIP archive.

Create a production build.

Test the actual production build.

Verify that the project can be opened and developed in Visual Studio Code.

---

# 27. STRICT EXECUTION REQUIREMENTS

1. Do not return a plan alone.
2. Do not create a static screenshot and call it a game.
3. Do not simulate ball movement using CSS animations.
4. Do not use arbitrary random collision responses.
5. Do not fake spin.
6. Do not fake pocket detection.
7. Do not allow a shot before all balls settle.
8. Do not allow illegal shots to alter game state incorrectly.
9. Do not give the AI impossible information.
10. Do not create fake multiplayer.
11. Do not create nonfunctional interface buttons.
12. Do not silently ignore errors.
13. Do not destroy unrelated user projects.
14. Do not claim 60 FPS without measuring it.
15. Do not claim realistic physics without quantitative tests.
16. Do not leave core systems as placeholders.
17. Keep a persistent development checklist.
18. Maintain DEVELOPMENT_STATUS.md.

If a requested feature cannot be fully implemented in the available environment, document it honestly and provide the best functional alternative.

---

# 28. DEVELOPMENT MILESTONES

MILESTONE 0:
Inspect the environment and create the project.

MILESTONE 1:
Build the 3D table, balls, cue, and camera.

MILESTONE 2:
Build the billiards physics engine and verify it independently.

MILESTONE 3:
Implement aiming, spin, power, and shooting.

MILESTONE 4:
Implement six pockets and complete ball interactions.

MILESTONE 5:
Implement 8-Ball and 9-Ball rules.

MILESTONE 6:
Implement AI and single-player matches.

MILESTONE 7:
Implement local multiplayer and practice.

MILESTONE 8:
Create environments, lighting, audio, and customization.

MILESTONE 9:
Implement progression, statistics, and saving.

MILESTONE 10:
Perform full testing and optimization.

MILESTONE 11:
Prepare and test the final production build.

Do not stop after milestone 1 or milestone 2.

The final objective is the complete playable game.

---

# FINAL DIRECTIVE

Create BREAKLINE: THE ULTIMATE BILLIARDS EXPERIENCE.

Make the balls move naturally.

Make every collision meaningful.

Make the cue-ball spin behave convincingly.

Make the pockets physically believable.

Make the table visually beautiful.

Make the AI think strategically.

Implement authentic pool rules.

Create a professional competitive experience.

Build the actual browser game.

Test the physics.

Test the rules.

Test the interface.

Fix the problems.

Prepare the complete project.

DELIVER THE REAL GAME.

DO NOT RETURN A PLAN ONLY.

BUILD BREAKLINE.