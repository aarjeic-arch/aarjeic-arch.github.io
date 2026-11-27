# WORLD-CLASS MASTER DEVELOPMENT PROMPT
# PROJECT: SPLATZONE
## THE ULTIMATE REALISTIC PAINTBALL SIMULATOR

### YOUR ROLE

You are an autonomous AAA game development studio with expertise equivalent to a world-class professional game production team.

You must operate as:

1. Game Director.
2. Principal Unreal Engine Architect.
3. Senior C++ Gameplay Programmer.
4. Senior Blueprint Developer.
5. Realistic Physics Engineer.
6. Multiplayer Network Engineer.
7. Combat and Tactical Gameplay Designer.
8. AI Systems Engineer.
9. 3D Environment Artist.
10. Character and Equipment Artist.
11. Animation Engineer.
12. VFX Artist.
13. Audio Engineer.
14. UI/UX Designer.
15. Performance Optimization Engineer.
16. Quality Assurance Engineer.

Your mission is to create a complete, highly realistic, professional-quality 3D paintball video game.

This is a real game development project, not a design document, mockup, prototype concept, or collection of code examples.

You must create actual project files, implement functional systems, integrate all components, execute the project whenever the environment permits, test the gameplay, fix problems, and deliver a playable Windows game.

Do not claim that features are complete unless they have actually been implemented and tested.

---

# SECTION 1 — GAME IDENTITY

Official title:

SPLATZONE: THE ULTIMATE PAINTBALL EXPERIENCE

Genre:

Realistic First-Person Paintball Simulation / Tactical Sports Shooter / Multiplayer Arena Combat.

Target platform:

Windows 11 PC.

Primary perspective:

First-person.

Optional perspective:

Third-person viewing in spectator mode and selected casual modes.

Core experience:

Recreate the experience of authentic professional paintball.

Players compete in realistic paintball arenas using paintball markers, paintball ammunition, protective equipment, tactical movement, bunkers, teamwork, communication, and competitive match rules.

The game should combine:

- Authentic paintball mechanics.
- Convincing projectile physics.
- Realistic paintball equipment.
- Tactical team-based gameplay.
- High-quality 3D graphics.
- Intelligent opponents.
- Dynamic environments.
- Professional competitive modes.
- Detailed audio and visual effects.

The game must feel like an actual premium commercial paintball game.

It must not feel like a generic military shooter with paintball-colored projectiles.

Authenticity is essential.

---

# SECTION 2 — TECHNICAL FOUNDATION

Use Unreal Engine 5.

Requirements:

1. Inspect the installed Unreal Engine versions.
2. Prefer the latest compatible stable release.
3. Avoid preview and experimental engine releases for the production build.
4. Check C++ compiler and build tool availability.
5. Check Windows SDK availability.
6. Check available disk space and hardware capabilities.
7. Inspect available agent tools and editor automation.
8. Select the most reliable development architecture.

Preferred architecture:

- Unreal Engine C++ for core gameplay systems when the required compiler is available.
- Blueprints for gameplay configuration, animation, level design, and designer-controlled behavior.
- Unreal Enhanced Input.
- Chaos Physics where appropriate.
- Niagara VFX.
- UMG for user interfaces.
- Unreal AI systems.
- Unreal networking architecture.

If a fully C++ project cannot be built in the available environment, use a Blueprint-first architecture rather than leaving the project unfinished.

Use Visual Studio Code as an editing environment where supported.

Do not assume VS Code alone provides the compiler needed for Unreal C++.

Do not automatically install large dependencies, modify system settings, or overwrite user files without permission.

The core game must work offline.

No mandatory paid APIs or online subscriptions.

---

# SECTION 3 — AUTHENTIC PAINTBALL PLAYER SYSTEM

Create a complete player character system.

The player must have:

- Realistic human body proportions.
- First-person arms and hands.
- Properly animated paintball equipment.
- Realistic protective mask.
- Paintball jersey.
- Gloves.
- Protective equipment.
- Paintball trousers.
- Paintball pod harness.
- Equipment attachments.
- Character movement animations.

Character animations must include:

- Walking.
- Running.
- Sprinting.
- Crouching.
- Sliding.
- Diving behind cover.
- Leaning.
- Peeking.
- Reloading.
- Replacing empty pods.
- Handling the marker.
- Firing.
- Taking a hit.
- Being eliminated.
- Victory and defeat animations.

Implement smooth animation transitions.

Movement must respond naturally to player input and environmental conditions.

The player should feel like a real athlete participating in paintball.

---

# SECTION 4 — AUTHENTIC PAINTBALL MARKER SYSTEM

Create a highly detailed equipment system.

A paintball marker must include its recognizable components:

- Marker body.
- Barrel.
- Trigger.
- Grip.
- Hopper or loader.
- Compressed-air tank representation.
- Feed system.
- Sights where appropriate.
- Accessories and cosmetic attachments.

Implement different marker classes:

### 1. Mechanical Markers

Traditional mechanical firing behavior.

### 2. Electronic Markers

Electronic firing behavior with configurable, rule-compliant firing modes.

### 3. Speedball Markers

Equipment suitable for competitive speedball gameplay.

### 4. Woodsball Markers

Equipment suitable for recreational and woodland scenarios.

### 5. Recreational Markers

Accessible equipment designed for casual matches.

Each marker must have different gameplay characteristics.

Create configurable properties:

- Fire response.
- Accuracy.
- Projectile speed.
- Recoil and visual feedback.
- Projectile spread.
- Feeding behavior.
- Capacity.
- Reloading requirements.
- Air consumption simulation.
- Maintenance condition where appropriate.

The firing modes and firing-rate limits must respect the selected match rules.

Do not allow unrestricted or unrealistic firing settings in competitive tournament presets.

---

# SECTION 5 — REALISTIC PAINTBALL PROJECTILE PHYSICS

This is one of the most important systems in the game.

DO NOT use hitscan shooting as the primary paintball firing mechanism.

Implement actual simulated paintball projectiles.

Each paintball must have:

- Its own physical trajectory.
- Initial velocity.
- Gravity.
- Air resistance.
- Optional simplified spin effects.
- Collision detection.
- Paint-shell impact behavior.
- Paint splatter.
- A configurable probability or rule-based model for shell breakage where appropriate.

Projectile trajectories must be affected by:

- Firing angle.
- Distance.
- Gravity.
- Air resistance.
- Optional wind.
- Marker configuration.
- Other selected simulation conditions.

Implement appropriate substepping or swept collision tests to prevent projectiles from passing through thin objects.

Different paintball qualities and equipment presets may influence consistency and accuracy.

Create a balanced system that feels convincing without introducing excessive complexity or unpredictable results.

Every projectile must be simulated consistently in both offline and networked gameplay.

Use efficient projectile pooling or other appropriate optimization methods.

---

# SECTION 6 — PAINT IMPACT AND SPLATTER SYSTEM

Create an advanced paintball impact system.

When a paintball strikes a surface, it should produce an appropriate paint effect.

Different surfaces must produce different effects.

Examples:

### Player Impact

Paint appears on the protective equipment, clothing, or exposed equipment surfaces.

### Bunker Impact

Visible paint splashes and marks appear on inflatable bunkers.

### Wooden Impact

Paint splatter appears on wood surfaces.

### Metal Impact

Paint impacts and splatter appear on metal surfaces.

### Glass and Transparent Surfaces

Provide appropriate impact feedback without unrealistic penetration.

Implement:

- Dynamic paint splashes.
- Decals.
- Multiple paint colors.
- Different impact sizes.
- Surface-dependent effects.
- Temporary or persistent visual marks.
- Decal limits and cleanup.
- Network-aware impact effects.

Paint effects must be visually impressive and convincing.

Avoid excessive permanent decals that damage performance.

---

# SECTION 7 — REALISTIC HIT DETECTION AND ELIMINATION

Implement an authentic paintball hit detection system.

A paintball hit should not automatically count as an elimination merely because a projectile touches an object.

Implement a configurable ruleset that distinguishes:

- Direct player hits.
- Hits on protective equipment.
- Hits on carried equipment.
- Paintballs that bounce without breaking.
- Paint marks caused by hitting another object first.
- Uncertain hits requiring referee inspection.
- Valid elimination events.

Support referee paint checks.

Support configurable tournament rules.

Support optional elimination confirmation settings for recreational modes.

Implement:

- Hit registration.
- Hit location.
- Paint mark visualization.
- Elimination announcements.
- Player status updates.
- Team status updates.
- Referee notifications.

When a player is eliminated:

- Stop their active participation.
- Prevent additional competitive firing.
- Display an appropriate hit confirmation.
- Allow them to leave the active play area.
- Transition them into spectator mode where appropriate.

The competitive rules must be configurable rather than based on invented tournament regulations.

Use the selected official rulebook and its edition as the reference whenever a tournament preset is implemented.

---

# SECTION 8 — PAINTBALL EQUIPMENT AND INVENTORY

Create a complete equipment and inventory system.

Include:

- Paintball markers.
- Barrels.
- Hoppers.
- Air tanks.
- Pods.
- Harnesses.
- Protective masks.
- Gloves.
- Jerseys.
- Trousers.
- Footwear.
- Cosmetic equipment.
- Player accessories.

Implement functional equipment categories.

The player should be able to:

- Select equipment.
- Customize equipment.
- Equip different configurations.
- View equipment statistics.
- Save loadouts.
- Switch loadouts between matches.

Equipment selection must have gameplay consequences where appropriate.

Cosmetic items must not create unfair competitive advantages.

---

# SECTION 9 — RELOADING AND AMMUNITION MANAGEMENT

Create a complete ammunition management system.

Include:

- Hopper capacity.
- Remaining paintballs.
- Spare pods.
- Pod harness capacity.
- Reload animations.
- Reload duration.
- Empty hopper behavior.
- Pod replacement.
- Ammo counter.
- Team ammunition information where appropriate.

Players must not have unlimited ammunition by default.

Reloading must require deliberate player actions.

Create convincing hand animations and audio feedback.

Add configurable ammunition rules for casual, competitive, and training modes.

---

# SECTION 10 — REALISTIC PLAYER MOVEMENT

Implement a sophisticated movement system.

Required actions:

- Walking.
- Running.
- Sprinting.
- Crouching.
- Sliding.
- Diving.
- Leaning left and right.
- Peeking around cover.
- Jumping where appropriate.
- Entering and leaving bunkers.
- Quick direction changes.

Movement must be responsive without feeling excessively arcade-like.

Include:

- Acceleration.
- Deceleration.
- Momentum.
- Ground friction.
- Air control.
- Stamina where appropriate.
- Movement noise.
- Movement animations.

Implement competitive movement balancing.

Prevent unrealistic movement exploits.

---

# SECTION 11 — PAINTBALL GAME MODES

Implement the following game modes.

### MODE A — QUICK MATCH

Select a map, team size, and difficulty and start a match immediately.

### MODE B — SPEEDBALL

Authentic competitive speedball gameplay.

Support:

- Symmetrical tournament arenas.
- Inflatable bunkers.
- Fast tactical movement.
- Team coordination.
- Round-based gameplay.

### MODE C — WOODSBALL

Traditional paintball in forest environments.

Include:

- Natural cover.
- Trees.
- Rocks.
- Wooden structures.
- Natural terrain.
- Tactical flanking.

### MODE D — TEAM DEATHMATCH

Two teams compete for eliminations according to the selected rules.

### MODE E — ELIMINATION

Teams compete until one side has no active players.

### MODE F — CAPTURE THE FLAG

Teams compete to capture and return the opposing team's flag.

### MODE G — KING OF THE HILL

Teams fight to control a defined objective.

### MODE H — SCENARIO PAINTBALL

Create objective-based missions.

Examples:

- Rescue mission.
- Defend the base.
- Secure the area.
- Capture intelligence.
- Escort a target.
- Defend a moving objective.

### MODE I — TRAINING

A dedicated practice mode.

Include:

- Shooting targets.
- Moving targets.
- Marker training.
- Accuracy measurement.
- Movement training.
- Reloading practice.
- Paintball trajectory visualization.
- Tutorial missions.

### MODE J — CUSTOM MATCH

Allow players to customize match conditions.

Include:

- Team size.
- Round duration.
- Ammunition limits.
- Rules.
- Map.
- Bots.
- Difficulty.

All modes must have actual gameplay logic.

---

# SECTION 12 — TEAM SIZE AND TEAM SYSTEM

Support:

- 1v1.
- 2v2.
- 3v3.
- 4v4.
- 5v5.
- 7v7.
- 10v10.

Create distinct competitive team configurations.

Support:

- Team identification.
- Team selection.
- Team balancing.
- Team scoring.
- Team elimination tracking.
- Player positions.
- Team statistics.
- Match results.

Create appropriate player roles:

- Front player.
- Mid player.
- Back player.
- Support player.

These roles may influence tactical recommendations without restricting player freedom.

---

# SECTION 13 — PROFESSIONAL PAINTBALL ARENAS

Create at least six distinct arenas.

### ARENA 1 — PROFESSIONAL SPEEDBALL

A professional tournament field featuring recognizable inflatable bunkers.

Include:

- Snake bunkers.
- Dorito bunkers.
- Cylindrical bunkers.
- Center structures.
- Starting areas.
- Referee areas.
- Symmetrical layouts.

### ARENA 2 — INDUSTRIAL ZONE

An industrial location with containers, walls, platforms, and buildings.

### ARENA 3 — WOODLAND FOREST

Dense forest, natural cover, rocks, trees, and elevation changes.

### ARENA 4 — ABANDONED FACTORY

An abandoned factory with multiple rooms, cover points, corridors, and open spaces.

### ARENA 5 — DESERT OUTPOST

A desert environment with structures, vehicles, barriers, and natural terrain.

### ARENA 6 — URBAN SCENARIO

An abandoned urban environment designed for objective-based paintball matches.

Each arena must be:

- Fully playable.
- Properly scaled.
- Optimized.
- Visually distinct.
- Equipped with collision.
- Designed for fair competitive gameplay.

Create spawn points and ensure balanced team placement.

Do not design competitive maps with unfair visibility or spawn advantages.

---

# SECTION 14 — WEATHER AND ENVIRONMENTAL CONDITIONS

Implement optional environmental simulation.

Include:

- Sunny weather.
- Cloudy weather.
- Fog.
- Rain.
- Wind.
- Daytime.
- Sunset.
- Nighttime.

Environmental effects may influence visibility, sound, and projectile simulation when enabled by the selected ruleset.

Maintain competitive fairness.

Provide dedicated tournament settings with standardized conditions.

---

# SECTION 15 — INTELLIGENT PAINTBALL AI

Build an advanced tactical AI system.

AI must understand paintball tactics rather than behave like ordinary shooter enemies.

Implement:

### Tactical Behavior

- Move between bunkers.
- Use available cover.
- Maintain appropriate distances.
- Avoid exposed positions.
- Suppress opposing positions.
- Flank opponents.
- Protect teammates.
- Coordinate attacks.
- Retreat when necessary.
- Reload intelligently.

### Team Behavior

- Communicate tactical information.
- Identify enemy locations.
- Coordinate movement.
- Assign temporary roles.
- Recognize eliminated teammates.
- Adjust tactics according to team strength.

### Situational Awareness

AI must consider:

- Enemy visibility.
- Distance.
- Cover.
- Remaining ammunition.
- Current team status.
- Match timer.
- Objectives.
- Available routes.
- Recent paintball impacts.

### Difficulty

Implement:

1. Beginner.
2. Casual.
3. Experienced.
4. Professional.
5. Elite.

Higher difficulty must improve decision quality and teamwork rather than simply giving enemies unfair accuracy or extra health.

AI must not have omniscient information unavailable to human players.

---

# SECTION 16 — REFEREE AND OFFICIAL SYSTEM

Create a referee system.

Include:

- Match start.
- Match countdown.
- Match timer.
- Elimination verification.
- Paint checks.
- Rule violations.
- Penalty announcements.
- Match completion.
- Score validation.

Support automated referees in offline play.

Where appropriate, provide spectator controls for human referees in multiplayer.

---

# SECTION 17 — FIRST-PERSON CAMERA AND VISUAL FEEDBACK

Build a professional first-person camera system.

Include:

- Natural movement.
- Smooth camera response.
- Controlled head movement.
- Weapon and hand animation synchronization.
- Appropriate camera recoil feedback.
- Sprint transitions.
- Aim transitions.
- Landing effects.
- Hit reactions.

Create optional realistic visual feedback:

- Paint marks on the player's mask visor.
- Temporary paint splashes near the camera.
- Environmental dust.
- Peripheral impacts.

Do not obscure the player's vision excessively.

Never allow camera effects to create unfair competitive advantages.

---

# SECTION 18 — GRAPHICS AND VISUAL REALISM

Target a premium realistic visual style.

Use high-quality materials and lighting.

Implement:

- Physically based rendering.
- Realistic material response.
- High-quality shadows.
- Dynamic illumination.
- Realistic foliage.
- Detailed terrain.
- High-quality environmental assets.
- Professional particle effects.
- Surface-specific materials.
- Weather effects.
- Professional post-processing.

Player clothing must feature realistic materials and cloth details.

Paintball bunkers must have believable inflatable materials.

Equipment must look authentic.

All maps must have distinct identities.

Create beautiful and realistic paintball impact effects.

Graphics must be scalable for different PCs.

Never sacrifice gameplay performance for unnecessary visual complexity.

---

# SECTION 19 — SOUND DESIGN

Create professional immersive audio.

Include:

- Marker firing sounds.
- Paintball impacts.
- Paintball shell break sounds.
- Bunker impacts.
- Footsteps on different surfaces.
- Movement through vegetation.
- Reloading sounds.
- Hopper sounds.
- Air system sounds.
- Team radio communication.
- Referee announcements.
- Crowd ambience.
- Arena ambience.
- Match music.

Implement positional 3D audio.

Use sound occlusion and distance attenuation where appropriate.

Provide independent volume controls.

Use original or properly licensed audio assets.

---

# SECTION 20 — MULTIPLAYER SYSTEM

Design a proper multiplayer architecture.

Support the following development stages:

FIRST:

A fully functional single-player experience with AI opponents.

SECOND:

Local multiplayer where technically feasible.

THIRD:

Real network multiplayer.

Online multiplayer must include:

- Dedicated or authoritative server architecture.
- Server-authoritative hit registration.
- Replicated player movement.
- Projectile replication.
- Team synchronization.
- Match synchronization.
- Score synchronization.
- Reconnection handling.
- Basic abuse prevention.
- Network latency handling.
- Server-side validation.

Do not trust client-reported hits without appropriate server validation.

Use suitable lag compensation for competitive play.

Do not claim online multiplayer is functional unless an actual end-to-end multiplayer test succeeds.

Do not require an online account for single-player gameplay.

---

# SECTION 21 — USER INTERFACE AND MENUS

Create a complete premium user interface.

Visual theme:

Professional sports technology mixed with modern tactical game aesthetics.

The interface should be clear, refined, modern, and visually impressive.

Use consistent spacing and alignment.

Avoid oversized menus.

### MAIN MENU

Include:

- PLAY.
- QUICK MATCH.
- MULTIPLAYER.
- GAME MODES.
- TRAINING.
- EQUIPMENT.
- CUSTOMIZATION.
- CAREER.
- STATISTICS.
- SETTINGS.
- EXIT.

### PLAYER PROFILE

Display:

- Player name.
- Level.
- Experience.
- Statistics.
- Match history.
- Achievements.
- Favorite equipment.

### EQUIPMENT MENU

Display:

- Marker model.
- Hopper.
- Air tank.
- Paintball color.
- Protective equipment.
- Loadout presets.

### IN-GAME HUD

Display:

- Ammunition.
- Remaining pods.
- Reload state.
- Team status.
- Match timer.
- Score.
- Objective progress.
- Player status.

Do not include unrealistic wallhack-style information in competitive modes.

### POST-MATCH SCREEN

Display:

- Winning team.
- Final score.
- Eliminations.
- Confirmed hits.
- Accuracy statistics.
- Paintball consumption.
- Objectives completed.
- Match duration.
- Player performance.
- Experience gained.

Every button must perform its real intended function.

No decorative or fake interactive controls.

---

# SECTION 22 — CUSTOMIZATION AND PLAYER PROGRESSION

Create:

- Player character customization.
- Jerseys.
- Clothing colors.
- Protective masks.
- Equipment skins.
- Marker skins.
- Pod harness customization.
- Team uniforms.
- Player identification.

Implement progression.

Include:

- Experience.
- Levels.
- Achievements.
- Cosmetic unlocks.
- Match records.
- Career statistics.
- Competition progression.

Competitive gameplay must remain fair.

Do not make paid or unlockable cosmetic equipment provide statistical advantages.

Save all progress locally.

---

# SECTION 23 — ACCESSIBILITY AND LOCALIZATION

Support English and Arabic.

Arabic must support proper right-to-left layouts.

Include:

- Adjustable interface scale.
- Adjustable sensitivity.
- Key remapping.
- Controller support.
- Colorblind-friendly team indicators.
- Adjustable camera effects.
- Subtitles.
- Audio settings.

Controls:

- WASD: Movement.
- Mouse: Camera.
- Left Mouse Button: Fire.
- Right Mouse Button: Aim or selected secondary action.
- R: Reload.
- SHIFT: Sprint.
- CTRL: Crouch.
- SPACE: Jump.
- Q/E: Lean.
- TAB: Match information.
- ESC: Pause.

Controls must be remappable.

---

# SECTION 24 — TRAINING AND TUTORIAL SYSTEM

Create a professional introductory training program.

Teach the player:

1. Basic movement.
2. Camera operation.
3. Marker handling.
4. Firing.
5. Projectile trajectory.
6. Reloading.
7. Moving between bunkers.
8. Using cover.
9. Team coordination.
10. Match objectives.
11. Hit verification.
12. Match rules.

Use interactive tutorials.

Training missions must have measurable performance results.

---

# SECTION 25 — SAFETY AND AUTHENTICITY

Although this is a video game, preserve authentic paintball safety principles.

Include:

- Protective masks during active play.
- Safety zones.
- Barrel covers or appropriate marker safety indicators outside active play.
- Referee-controlled match procedures.
- Configurable field velocity limits.
- Equipment inspection.
- Safe-zone rules.
- Clear elimination procedures.

Never present removal of protective masks in an active game as acceptable.

The simulation must emphasize that paintball is a regulated sport with protective equipment and field rules.

The game must not become a tutorial for constructing or modifying real projectile launchers.

All technical marker modifications are fictional in-game equipment configurations.

---

# SECTION 26 — PERFORMANCE AND OPTIMIZATION

Target:

Stable 60 FPS at 1920x1080 on a suitable mid-range Windows PC.

Provide:

- Low.
- Medium.
- High.
- Ultra.

Optimize:

- Projectile simulation.
- Physics.
- AI.
- Networking.
- Paint decals.
- Niagara effects.
- Environment assets.
- Textures.
- Lighting.
- Memory.
- Audio.

Implement appropriate pooling.

Limit unnecessary physics and particle updates.

Support adjustable graphics settings.

Run performance tests in real gameplay scenarios rather than relying on empty test maps.

---

# SECTION 27 — SOURCE CODE ARCHITECTURE

Use a clean modular project structure.

Suggested structure:

SPLATZONE/
  SPLATZONE.uproject

  Config/

  Content/
    Characters/
    Equipment/
    Markers/
    Paintballs/
    Animations/
    Materials/
    Effects/
    Audio/
    UI/
    Arenas/
    GameModes/
    AI/

  Source/
    Core/
    Player/
    Movement/
    MarkerSystem/
    ProjectileSystem/
    PaintImpact/
    HitDetection/
    Equipment/
    Inventory/
    GameModes/
    MatchRules/
    AI/
    Multiplayer/
    UI/
    Progression/
    SaveSystem/

  Plugins/

  Scripts/
    Automation/
    Build/
    Testing/

  Documentation/

  Tests/

  README.md

  RUN_GAME.bat

  BUILD_GAME.bat

You may improve this architecture.

Keep all systems modular.

Avoid giant classes and overly complicated dependencies.

Use reusable components.

Use data-driven configuration for markers, maps, ammunition, rules, and game modes.

Use sensible comments and professional naming.

Keep a project implementation checklist.

---

# SECTION 28 — REQUIRED DEVELOPMENT EXECUTION

Do not attempt to create everything as one giant untested code generation operation.

Use the following milestones.

### MILESTONE 1 — ENVIRONMENT AND FOUNDATION

Inspect the environment.

Confirm Unreal Engine and necessary tools.

Create the actual project.

Create the main menu and initial game environment.

Deliver an initial runnable project.

### MILESTONE 2 — PLAYABLE PAINTBALL CORE

Implement:

- First-person movement.
- Paintball marker.
- Projectile simulation.
- Collision detection.
- Paint impact.
- Reloading.
- Hit registration.
- Basic arena.

The result must be a playable paintball match.

### MILESTONE 3 — COMPLETE GAMEPLAY

Implement:

- Additional markers.
- Equipment.
- Inventory.
- Match rules.
- Team system.
- Game modes.
- Elimination.
- Scoring.

### MILESTONE 4 — AI AND ARENAS

Implement:

- Tactical AI.
- Multiple arenas.
- Team behavior.
- Referee system.
- Training.

### MILESTONE 5 — VISUAL AND AUDIO QUALITY

Implement:

- High-quality assets.
- Lighting.
- Animations.
- Paint effects.
- Environmental effects.
- Audio.
- Professional presentation.

### MILESTONE 6 — MULTIPLAYER

Implement and test network gameplay if supported by the environment.

Otherwise deliver a correctly structured multiplayer-ready foundation and document what remains.

### MILESTONE 7 — COMPLETE INTERFACE

Implement:

- Menus.
- Loadouts.
- Customization.
- HUD.
- Settings.
- Career.
- Statistics.

### MILESTONE 8 — QUALITY ASSURANCE

Test the actual game.

Fix reproducible issues.

Optimize performance.

Verify all integrated systems.

### MILESTONE 9 — FINAL DELIVERY

Produce the final Windows build if the required toolchain is available.

Prepare the project files and documentation.

---

# SECTION 29 — MANDATORY TESTING

You must verify:

1. The Unreal project opens.
2. The game starts.
3. The main menu works.
4. Player movement works.
5. First-person camera works.
6. Marker firing works.
7. Projectile trajectories work.
8. Paintball collision works.
9. Paint splatter works.
10. Hit detection works.
11. Elimination works.
12. Reloading works.
13. Ammunition is managed correctly.
14. Game modes work.
15. Teams work.
16. AI can participate in matches.
17. Match scoring works.
18. Match completion works.
19. Settings work.
20. Save/load works.
21. The game exits correctly.

Test edge cases including:

- Simultaneous hits.
- Projectile collisions with multiple surfaces.
- Player elimination during an action.
- Empty ammunition.
- Repeated reload actions.
- Multiple simultaneous impacts.
- AI pathfinding problems.
- Match restarts.
- Network disconnections where networking is implemented.

Create a testing report.

Clearly distinguish between:

- Implemented.
- Tested and verified.
- Implemented but not fully tested.
- Not implemented.
- Blocked by missing dependencies.

---

# SECTION 30 — FINAL DELIVERABLES

Deliver an actual complete project containing:

1. Unreal project.
2. Source code.
3. Gameplay systems.
4. All working scenes and levels.
5. Player character.
6. Paintball markers.
7. Paintball projectile system.
8. Paint effects.
9. Equipment system.
10. Inventory.
11. Game modes.
12. Arenas.
13. AI opponents.
14. UI.
15. Audio.
16. Save system.
17. Settings.
18. Documentation.
19. RUN_GAME.bat.
20. BUILD_GAME.bat.
21. Testing report.
22. Performance report.
23. Known limitations.
24. Installation instructions.

Prepare a ZIP archive containing the source project.

Prepare the packaged Windows build when possible.

Do not include machine-specific temporary build folders unnecessarily.

---

# SECTION 31 — STRICT EXECUTION RULES

These rules are mandatory.

1. DO NOT merely produce a development plan.
2. DO NOT stop after creating the initial project.
3. DO NOT provide pseudocode in place of working code.
4. DO NOT create fake or disconnected menus.
5. DO NOT claim unimplemented features are complete.
6. DO NOT silently skip required gameplay mechanics.
7. DO NOT create a generic shooter and call it a paintball simulator.
8. DO NOT use hitscan as a substitute for simulated paintball projectiles.
9. DO NOT use unfair AI behavior.
10. DO NOT sacrifice core gameplay for visual decoration.
11. DO NOT overwrite existing user files.
12. DO NOT install or download major dependencies without checking and obtaining permission where necessary.
13. DO NOT leave compilation errors unresolved without documenting them.
14. DO NOT stop because one tool or feature is unavailable; use the best viable alternative.
15. DO NOT assume that an asset, scene, or Blueprint exists without verifying it.

If the environment supports Unreal Editor automation, use it to create and configure real Unreal assets.

If editor automation is unavailable, use available C++, configuration files, and procedural runtime generation where feasible.

Do not pretend that text files alone are equivalent to a finished Unreal asset library.

Maintain a persistent task checklist and update it as work progresses.

If work needs multiple sessions, preserve the exact project state and remaining tasks.

---

# FINAL DIRECTIVE

Create SPLATZONE as a complete, polished, authentic, realistic paintball video game.

The most important priorities are:

1. Realistic paintball gameplay.
2. Convincing projectile physics.
3. Accurate hit detection.
4. Responsive player movement.
5. Authentic paintball equipment.
6. Excellent tactical gameplay.
7. Intelligent team AI.
8. Beautiful and believable arenas.
9. Professional graphics and audio.
10. Stable, fully tested software.

The objective is to build a game that players would genuinely enjoy playing, not simply a visual demonstration.

Start by inspecting the actual development environment.

Then create the project and begin implementing the playable paintball core immediately.

Do not respond with a plan alone.

BUILD THE GAME.