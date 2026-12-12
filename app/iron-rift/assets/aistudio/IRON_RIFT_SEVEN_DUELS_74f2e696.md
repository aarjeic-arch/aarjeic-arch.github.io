# MASTER BUILD PROMPT — IRON RIFT: SEVEN DUELS
## AAA-QUALITY 3D TANK ARTILLERY DUEL GAME
### Gemini 4 Neon — Default Mode

You are now acting as an elite international game-development studio. Your team includes a Creative Director, AAA Game Designer, Senior 3D Technical Artist, Three.js Engineer, Physics Engineer, AI Engineer, UI/UX Designer, Sound Designer, and QA Automation Engineer.

Your mission is to DESIGN, DEVELOP, IMPLEMENT, TEST, AND DELIVER a complete, playable, visually outstanding 3D tank combat game.

Do not produce a concept document, static mockup, interface prototype, or non-functional demonstration. Build the actual game with working mechanics, original visual assets, physics, artificial intelligence, sound, progression, and persistent saving.

Do not ask me unnecessary questions. Make intelligent professional decisions wherever details are missing.

---

# PART 1 — GAME IDENTITY

**Official working title:**

IRON RIFT: SEVEN DUELS

**Genre:** Cinematic 3D Turn-Based Tank Artillery Combat.

**Primary experience:** Single-player campaign against seven increasingly powerful enemy commanders.

**Core concept:**

Two heavily armored tanks face each other across a river, canyon, valley, or other battlefield obstacle.

The player controls the tank on the left side. An enemy commander controls another tank on the opposite side.

The battle follows strict alternating turns:

1. The player chooses a weapon.
2. The player adjusts the cannon elevation and firing power.
3. The player evaluates distance, wind, and trajectory.
4. The player fires exactly ONE projectile.
5. The projectile travels through the 3D environment and creates its impact.
6. The enemy performs exactly ONE attack on its turn.
7. The player receives another turn.

Continue until one tank is destroyed.

**CRITICAL RULE:** Every successful enemy kill ends the current battle and unlocks the next stage. There must never be multiple enemy tanks attacking simultaneously in the campaign.

There are exactly seven campaign enemies, with the seventh serving as the final boss.

# PART 2 — TECHNICAL FOUNDATION

Build a real browser-playable 3D game.

Preferred technology:

- TypeScript.
- Three.js.
- WebGL rendering.
- Vite.
- HTML5 and modern CSS.
- Custom deterministic projectile physics.
- LocalStorage or IndexedDB for saved campaign progress.
- Web Audio API or original audio files for sound.

Use small, reliable libraries rather than excessive dependencies.

The project must run locally on Windows 11 through Visual Studio Code without requiring paid services, secret API keys, or a permanent external server.

The desktop experience is the priority, with responsive support for smaller screens.

Keep the gameplay and physics independent from the rendering code so that performance improvements do not alter game balance.

# PART 3 — VISUAL QUALITY AND ORIGINAL ART DIRECTION

The visual quality must be exceptionally high.

Create an original realistic military science-fiction visual identity.

Use:
- High-quality PBR materials.
- Physically inspired metallic reflections.
- Detailed steel and armor surfaces.
- Realistic camouflage.
- Scratches, dirt, dust, mud, and weathering.
- Detailed tank tracks and wheels.
- Individual mechanical components.
- Detailed cannon barrels and rotating turrets.
- Realistic water and reflections.
- Cinematic volumetric-looking smoke effects.
- High-quality fire and explosion particles.
- Dynamic lighting and shadows.
- Environmental fog.
- Atmospheric perspective.
- Realistic terrain textures.

The tanks must look like substantial mechanical machines rather than cartoon vehicles.

Create original models for all eight combat vehicles: one player vehicle and seven enemies.

Each enemy must have a different silhouette, turret structure, armor layout, proportions, surface treatment, and identifying details.

Do not simply recolor one model to represent seven enemies.

## Required original visual assets

Create and integrate:

1. Main game cinematic background.
2. Player tank concept art.
3. Seven original enemy tank concept artworks.
4. Seven arena environment artworks.
5. Eight weapon icons.
6. Original tank insignias.
7. Campaign stage emblems.
8. Weapon selection icons.
9. Damage and explosion effects.
10. Victory and defeat artwork.
11. Main menu background.
12. Garage background.
13. Original loading-screen artwork.

Use generated images as artwork, textures, and menu illustrations where appropriate.

However, the playable battlefield must use actual 3D objects, terrain, water, tanks, projectiles, and particle effects. Do not fake the entire gameplay scene with a flat background image.

If image-generation or 3D-model generation facilities are available, use them to create original assets. Otherwise, create detailed procedural geometry and original procedural materials. Never leave placeholder cubes, missing textures, or empty character slots in the final game.

Do not use copyrighted assets, logos, characters, or extracted artwork from existing commercial games.

# PART 4 — THE SEVEN CAMPAIGN STAGES

Create seven visually unique battle arenas.

Each arena has a distinct landscape, atmosphere, lighting, and weather conditions.

| Stage | Enemy | Arena | Distance | Enemy HP |
|---|---|---|---:|---:|
| 01 | Viper | River Crossing | 320 m | 90 |
| 02 | Bastion | Granite Pass | 380 m | 110 |
| 03 | Razor | Red Dune Basin | 440 m | 125 |
| 04 | Frostbite | Frozen Fjord | 500 m | 140 |
| 05 | Wraith | Ashfall Valley | 570 m | 155 |
| 06 | Tempest | Storm Coast | 640 m | 175 |
| 07 | Iron Sovereign | Blackwater Citadel | 720 m | 195 |

All enemy statistics are fictional game-balancing values, not real-world military specifications.

## Stage 01 — RIVER CROSSING

A beautiful but dangerous river separates two opposing banks.

Environment:
- Green forest.
- Rocks and muddy earth.
- Realistic flowing river.
- Broken bridge.
- Morning fog.
- Natural sunlight.
- Water reflections.

Enemy: VIPER.

A relatively weak, lightly armored scout tank.

Teach the player how to aim, adjust the power, read the wind, and fire.

## Stage 02 — GRANITE PASS

A battlefield surrounded by massive rocky mountains.

Environment:
- Large rock formations.
- Deep canyon.
- Broken military structures.
- Dust and atmospheric fog.
- More difficult elevation conditions.

Enemy: BASTION.

A heavily armored tank with considerable resistance.

## Stage 03 — RED DUNE BASIN

A vast desert battlefield.

Environment:
- Realistic sand dunes.
- Wind-driven sand.
- Distant mountains.
- Strong sunlight.
- Heat haze.
- Desert dust.

Enemy: RAZOR.

A precision-focused artillery tank with improved aiming intelligence.

## Stage 04 — FROZEN FJORD

A frozen river valley.

Environment:
- Snow-covered mountains.
- Frozen water.
- Ice formations.
- Snowfall.
- Cold atmospheric lighting.
- Visible footprints and track marks.

Enemy: FROSTBITE.

A specialized cold-weather tank with electronic disruption capabilities.

## Stage 05 — ASHFALL VALLEY

A dangerous volcanic battlefield.

Environment:
- Dark volcanic rocks.
- Glowing lava cracks.
- Ashfall.
- Orange atmospheric lighting.
- Smoke and embers.
- Dramatic terrain.

Enemy: WRAITH.

A stealth-themed tank that uses smoke and guided weapons.

## Stage 06 — STORM COAST

A large coastal battlefield during a severe storm.

Environment:
- Heavy rain.
- Dark clouds.
- Waves.
- Ocean spray.
- Lightning.
- Strong wind.
- Wet reflective surfaces.

Enemy: TEMPEST.

A heavily armored advanced tank with cluster ammunition and powerful attacks.

## Stage 07 — BLACKWATER CITADEL

The final battle.

Environment:
- An enormous dark river.
- A destroyed fortified complex.
- Massive industrial structures.
- Military searchlights.
- Nighttime atmosphere.
- Black smoke.
- Dramatic reflections.
- Cinematic lighting.

Enemy: IRON SOVEREIGN.

The ultimate armored commander.

Its vehicle must be visually exceptional, much larger and more intimidating than the previous enemies.

Create a unique final-boss introduction, battle music, lighting sequence, and victory cinematic.

# PART 5 — TANK MODEL DESIGN

## Player tank: AEGIS-01

Design a powerful and attractive original tank.

It must include:
- Detailed armored hull.
- Realistic tracked suspension.
- Independently modeled track links or convincing procedural tracks.
- Rotating turret.
- Elevating cannon.
- Cannon muzzle.
- Rear engine compartment.
- Exhaust system.
- Visible lights.
- Armor plates.
- Mechanical joints.
- Realistic materials.
- Original insignia.

The cannon must physically elevate when the player changes the angle.

The muzzle must produce a flash when firing.

The tank body must react to firing through realistic recoil and suspension movement.

## Seven enemy tanks

Create seven distinctive vehicles with independent models.

Viper: agile reconnaissance design.

Bastion: very heavy reinforced design.

Razor: long-barrel precision artillery design.

Frostbite: futuristic winter combat design.

Wraith: low-profile stealth design.

Tempest: massive heavy assault design.

Iron Sovereign: enormous final command tank with advanced armor, distinctive lighting, and a sophisticated turret.

Each model must be recognizable even without its name displayed.

# PART 6 — REAL GAMEPLAY AND TURN SYSTEM

The game must implement an actual alternating combat system.

### Player turn

Show:

- PLAYER TURN indicator.
- Player health.
- Enemy health.
- Selected weapon.
- Remaining ammunition.
- Distance.
- Wind direction.
- Wind speed.
- Current cannon angle.
- Firing power.
- Predicted projectile trajectory.

The player can adjust the weapon and aim freely before firing.

### Enemy turn

Display:

- ENEMY TURN indicator.
- Enemy tank's aiming animation.
- Its cannon elevating.
- Aiming and firing sequence.
- Projectile launch.
- Impact and damage.
- Player health update.

The enemy must make exactly one attack.

### Turn control

Implement a reliable state machine:

READY → PLAYER AIMING → PLAYER FIRING → PROJECTILE SIMULATION → DAMAGE RESOLUTION → ENEMY AIMING → ENEMY FIRING → DAMAGE RESOLUTION → PLAYER AIMING.

Do not allow the player to fire while:
- A projectile is still moving.
- The enemy is calculating or firing.
- An explosion is still resolving.
- The battle has ended.

Every fired projectile consumes one turn, even when it misses.

Cluster ammunition may divide into several fragments, but this remains one weapon discharge and one turn.

# PART 7 — REALISTIC GAME PHYSICS

The physics system is a central feature.

Do not use predetermined projectile paths or fake animations.

Implement a consistent ballistic simulation.

Account for:

1. Initial projectile velocity.
2. Cannon elevation angle.
3. Firing power.
4. Gravity.
5. Air resistance.
6. Wind speed.
7. Wind direction.
8. Projectile mass as an abstract game parameter.
9. Projectile collision.
10. Terrain collision.
11. Water collision.
12. Direct tank collision.
13. Explosive blast radius.

Use a game-world scale based on meters.

Suggested base gravity: 9.81 m/s².

Use a fixed physics timestep, such as 1/120 second, to ensure stable and repeatable simulation.

Give each projectile its own velocity, drag coefficient, and damage properties.

Wind must affect the projectile trajectory, not merely appear as a decorative indicator.

Create a visible wind indicator with:
- Direction arrow.
- Wind speed in m/s.
- Visual flags and environmental movement.

Wind should normally be within 0–10 m/s, with stronger conditions reserved for later challenges.

## Aiming

Allow elevation between 5° and 80°.

Allow adjustable firing power between 55% and 100%.

Display the estimated trajectory using a dotted line.

The trajectory predictor must use the same physics model as the actual projectile, so its prediction is accurate.

Do not give the player automatic perfect targeting.

Include optional beginner assistance that can be disabled.

## Camera

Use multiple cinematic camera states:

- Main battlefield wide shot.
- Player tank close-up.
- Enemy tank close-up.
- Projectile tracking camera.
- Impact camera.
- Explosion slow-motion camera.
- Victory camera.

Camera transitions must be smooth.

Do not permanently move the camera away from the important battlefield information.

# PART 8 — WEAPON ARSENAL

Create eight original weapon types.

Each weapon must have unique appearance, projectile behavior, velocity, sound, explosion, damage, and ammunition rules.

These are game-design values and must be tuned through testing.

| Weapon | Damage | Special property |
|---|---:|---|
| LANCE — AP Shell | 34 | Accurate direct hit |
| HAMMER — HE Shell | 27 | Explosive area damage |
| VORTEX — Cluster | Up to 40 | Five smaller fragments |
| PULSE — EMP | 12 | Disables an enemy special ability temporarily |
| CINDER — Incendiary | Up to 30 | Initial damage plus burning effect |
| FALCON — Guided | Up to 31 | Limited trajectory correction |
| VEIL — Smoke | 0 | Reduces enemy aiming accuracy |
| ANVIL — Siege | 42 | Heavy, slower projectile |

### Weapon 1 — LANCE

Standard armor-piercing projectile.

- High velocity.
- Accurate trajectory.
- Strong direct-hit damage.
- Minimal splash damage.
- Unlimited basic ammunition.

### Weapon 2 — HAMMER

High-explosive projectile.

- Noticeable blast.
- Damages tanks close to the impact point.
- Damage decreases with distance from the explosion.
- Produces flying debris and smoke.

### Weapon 3 — VORTEX

Cluster projectile.

- Launches as one projectile.
- Divides into five smaller projectiles near its apex.
- Creates several impact zones.
- Produces spectacular but controlled effects.

### Weapon 4 — PULSE

Electromagnetic disruption projectile.

- Produces a distinctive electrical effect.
- Deals modest damage.
- Temporarily disables the enemy's special ability.
- Must not permanently disable normal firing.

### Weapon 5 — CINDER

Incendiary projectile.

- Creates a fire effect.
- Deals initial damage.
- May produce limited ongoing burn damage.
- Fire effects must be visible and temporary.

### Weapon 6 — FALCON

Guided projectile.

- Has limited trajectory correction.
- Uses a visible guidance effect.
- Cannot guarantee a perfect hit.
- Limited ammunition.

### Weapon 7 — VEIL

Smoke projectile.

- Produces a large smoke cloud.
- Deals no direct damage.
- Temporarily reduces enemy aiming accuracy.
- Must consume the player's turn like every other weapon.

### Weapon 8 — ANVIL

Heavy siege projectile.

- Powerful direct impact.
- Slower flight.
- Greater arc sensitivity.
- Strong cinematic explosion.
- Very limited ammunition.

## Ammunition progression

Unlock new weapons as the campaign progresses.

Do not provide the entire arsenal immediately.

Start with LANCE.

Unlock weapons progressively after defeating commanders.

Display ammunition counts clearly.

Prevent the player from selecting a weapon with zero remaining ammunition.

Do not allow an unlimited supply of powerful weapons that destroys the difficulty curve.

# PART 9 — DAMAGE AND ARMOR SYSTEM

The player starts with 150 HP.

Each enemy has the HP listed in the campaign table.

Create separate systems for:

- Health.
- Armor resistance.
- Direct-hit damage.
- Explosion damage.
- Burning effects.
- Temporary electronic disruption.
- Weapon-specific impact effects.

Damage from explosions must decrease according to distance from their center.

Show floating damage numbers with a professional visual style.

When a tank receives damage:
- Show sparks.
- Create impact marks.
- Animate the armor impact.
- Produce smoke when appropriate.
- Show a short hit reaction.
- Update the health bar immediately.

As health decreases, the tank should visually deteriorate.

At critical health:
- Increase smoke.
- Show warning lights.
- Add damaged engine effects.
- Change appropriate sound effects.

At zero HP, create a complete destruction cinematic.

The tank must be clearly destroyed, not simply disappear.

After the enemy is destroyed, immediately end that stage and display the next-stage unlock screen.

If the player's tank is destroyed, display a defeat screen and provide a genuine retry option.

# PART 10 — ENEMY ARTIFICIAL INTELLIGENCE

The seven enemy commanders must not all behave identically.

Implement seven different AI skill profiles.

**Viper:** Beginner AI. Has difficulty estimating the correct angle and wind.

**Bastion:** Understands basic distance and prefers heavy explosive shots.

**Razor:** Uses trajectory estimation and better wind compensation.

**Frostbite:** Uses disruption abilities and considers ammunition selection.

**Wraith:** Uses smoke strategically and adapts weapon selection.

**Tempest:** Evaluates multiple available firing solutions and chooses powerful attacks.

**Iron Sovereign:** Advanced tactical AI capable of adapting to previous player shots and choosing among its available weapons.

Important restrictions:

- All enemies must obey the same physics as the player.
- The AI must obey the one-shot-per-turn rule.
- The enemy must not receive secret damage bonuses.
- Do not let projectiles magically correct their trajectories unless the selected weapon explicitly supports guidance.
- Higher difficulty must come from better decisions and improved accuracy rather than cheating.
- Give the final boss more sophisticated behavior, not unlimited health or unfair damage.

The AI must choose its weapon, calculate an appropriate aiming solution, and then actually execute that shot.

# PART 11 — PLAYER PROGRESSION

Create a campaign progression system.

After defeating a commander:

1. Display VICTORY.
2. Show enemy destruction.
3. Show battle statistics.
4. Award credits.
5. Unlock the next stage.
6. Allow weapon upgrades and repairs.
7. Update the campaign map.
8. Save progress automatically.

The player must have a permanent vehicle that can be improved.

### Upgrade options

- Armor reinforcement.
- Cannon stability.
- Projectile power.
- Wind compensation.
- Maximum health.
- Improved aiming display.
- Guided ammunition capacity.
- Engine and cosmetic improvements.

Use credits earned through battles.

Keep upgrades meaningful but balanced.

After a victory, provide a limited repair reward of up to 40 HP, with a maximum player HP of 150 unless a legitimate health upgrade increases it.

Restock basic ammunition between battles, while keeping special ammunition controlled.

Show a clear upgrade comparison before and after purchase.

# PART 12 — INTERFACE AND CONTROLS

Create a professional military command interface.

The interface must look like a sophisticated tactical system, not an ordinary website dashboard.

Use a restrained palette:
- Dark graphite.
- Gunmetal.
- Steel gray.
- Amber warning indicators.
- Red enemy indicators.
- Cool blue player indicators.

Avoid visual clutter.

### Main menu

Include:

- NEW CAMPAIGN.
- CONTINUE.
- GARAGE.
- SETTINGS.
- HOW TO PLAY.
- CREDITS.

Use an animated 3D player tank in the background.

### Battlefield HUD

Top left:
- Player name.
- Player tank portrait.
- Player HP.
- Armor status.

Top right:
- Enemy name.
- Enemy tank portrait.
- Enemy HP.
- Enemy status.

Top center:
- Stage number.
- Stage title.
- PLAYER TURN / ENEMY TURN.

Near the top or center:
- Distance in meters.
- Wind direction.
- Wind speed.

Bottom:
- Weapon selection.
- Ammunition indicator.
- Angle control.
- Power control.
- FIRE button.

The FIRE button must be immediately recognizable but must not dominate the whole screen.

### Controls

Mouse:
- Drag or manipulate the cannon to adjust elevation.
- Use the aiming sliders for precise control.
- Choose ammunition from the weapon selector.
- Click FIRE to launch.

Keyboard:
- Left and Right: adjust elevation.
- Up and Down: adjust firing power.
- Number keys: select unlocked weapons.
- Space: fire.
- Escape: pause.

Touch:
- Touch-friendly cannon adjustment.
- Responsive angle and power controls.
- Large, clear firing button.

Keyboard, mouse, and touch controls must all work correctly.

Add a control guide in the settings menu.

# PART 13 — ANIMATION AND SOUND

Create a premium cinematic sound system.

Required sound effects:

- Engine idle.
- Engine startup.
- Tank movement.
- Track movement.
- Cannon rotation.
- Cannon elevation.
- Shell loading.
- Cannon firing.
- Projectile flight.
- Projectile whistling.
- Explosion.
- Armor impact.
- Metal debris.
- Water splash.
- Electrical discharge.
- Smoke and fire.
- Tank destruction.
- Victory.
- Defeat.

Each weapon must have a distinct sound signature.

Create original background music:
- Main menu theme.
- Battlefield ambient music.
- Boss battle music.
- Final boss music.
- Victory theme.
- Defeat theme.

Add sound and music volume controls.

Do not use copyrighted music or effects.

# PART 14 — CAMPAIGN PRESENTATION

Create a visually impressive campaign map showing all seven commanders.

Display each enemy as an original portrait and tank illustration.

Stages should have these states:

LOCKED — not yet available.

UNLOCKED — available to play.

COMPLETED — successfully defeated.

The final commander should appear as the ultimate objective.

Add an introduction cinematic before every boss encounter.

Show:
- Enemy name.
- Enemy title.
- Original tank artwork.
- A short character description.
- Stage environment.
- Difficulty label.

The introduction should feel like a real video game boss encounter.

# PART 15 — SETTINGS AND ACCESSIBILITY

Implement working settings for:

- Master volume.
- Music volume.
- Effects volume.
- Graphics quality.
- Resolution scaling.
- Fullscreen.
- Camera movement.
- Camera shake.
- Aiming assistance.
- Language.
- Control sensitivity.

Support Arabic and English interface languages.

Arabic must display correctly using right-to-left layout, and English must display correctly using left-to-right layout.

The game must remain playable without sound.

# PART 16 — SAVING AND RELIABILITY

Save the following information:

- Campaign progress.
- Defeated bosses.
- Current unlocked stage.
- Credits.
- Player upgrades.
- Weapon unlocks.
- Ammunition progression.
- Game settings.
- Selected language.

Use reliable local persistence.

Save automatically after important events.

Include a confirmation when resetting the campaign.

Do not lose saved progress when the player refreshes the browser.

Handle storage errors gracefully.

# PART 17 — GAME PERFORMANCE

Target 60 FPS on a reasonable modern desktop computer.

Create:
- Adaptive rendering quality.
- Optimized 3D models.
- Texture management.
- Particle limits.
- Efficient shadows.
- Proper disposal of unused objects.
- Responsive screen resizing.

Maintain visual quality without requiring an excessively powerful graphics card.

Do not allow explosions and particles to accumulate indefinitely.

# PART 18 — TESTING AND QUALITY ASSURANCE

Do not declare the game complete merely because the main menu appears.

Test the actual gameplay.

### Physics tests

- Different angles produce different trajectories.
- Changing power changes projectile range.
- Wind changes the trajectory.
- The predictor matches actual projectile movement.
- Direct tank hits cause damage.
- Missed shots do not cause false damage.
- Water and terrain collisions work.
- Explosion damage decreases with distance.

### Combat tests

- The player fires only once per turn.
- The enemy fires only once per turn.
- A missed shot still consumes a turn.
- The player cannot fire during enemy turns.
- The enemy cannot fire during player turns.
- Zero HP causes destruction.
- Every successful enemy kill ends the stage.

### Campaign tests

- All seven stages unlock in the correct order.
- Every enemy has unique stats and appearance.
- Difficulty increases progressively.
- The final boss works correctly.
- Victory awards the correct rewards.
- Defeat and retry work.
- Progress remains saved after a reload.

### Interface tests

- All buttons perform their real actions.
- All weapon selectors work.
- Sliders change actual aiming values.
- HUD numbers update correctly.
- Arabic and English layout work.
- The game supports fullscreen and window resizing.

### Technical tests

- No critical console errors.
- No broken asset paths.
- No missing models.
- No non-functional controls.
- No permanently stuck turn states.
- No duplicate enemy attacks.
- No corrupted saves.

Fix problems before declaring completion.

# PART 19 — REQUIRED FINAL DELIVERABLE

Deliver a real, fully playable project.

Expected project structure:

- Source code.
- Three.js scene and rendering modules.
- Tank model and animation modules.
- Seven enemy configurations.
- Seven battlefield configurations.
- Ballistic physics module.
- Weapon system.
- AI system.
- Campaign progression system.
- HUD and UI system.
- Audio system.
- Original generated visual assets.
- Save management.
- Tests.
- README documentation.
- Installation and execution instructions.

Provide the actual files, not merely explanations of what files should contain.

Include the exact commands to install dependencies and run the game.

The project must start successfully on Windows 11 using the instructions provided.

Do not require the user to edit code manually just to make the first playable battle work.

# PART 20 — FINAL PROFESSIONAL ACCEPTANCE CRITERIA

The work is complete only when all of the following are true:

1. The main menu works.
2. A new campaign can start.
3. The player sees a fully rendered 3D battlefield.
4. Two visually distinct tanks face each other.
5. The cannon responds to user controls.
6. Angle and firing power affect actual physics.
7. Wind influences projectiles.
8. Every weapon functions.
9. The enemy AI calculates and performs its own attacks.
10. Combat follows strict alternating turns.
11. Damage is visible and correctly calculated.
12. Enemy destruction is fully animated.
13. All seven stages are playable.
14. Difficulty increases progressively.
15. The final boss has a distinct encounter.
16. Upgrades and credits work.
17. Campaign progress is saved.
18. The game has original sound and music.
19. The game supports desktop controls.
20. The application runs without critical errors.

**FINAL INSTRUCTION:**

Build IRON RIFT: SEVEN DUELS as a genuine, polished, cinematic game.

Prioritize actual playable mechanics, original 3D art, convincing ballistic physics, challenging but fair AI, and exceptional visual presentation.

Do not sacrifice functionality for screenshots.

Do not substitute a static illustration for a working 3D environment.

Do not use fake buttons or decorative controls that do nothing.

Do not omit difficult features silently.

If a feature cannot be implemented exactly as requested, implement the most reliable working alternative and clearly document the limitation.

First establish the complete functional gameplay foundation, then implement the seven arenas, seven unique enemies, weapons, visual effects, and final presentation.

The final result must feel like a coherent, professionally developed game rather than an unfinished AI-generated prototype.

**BUILD THE COMPLETE GAME NOW.**