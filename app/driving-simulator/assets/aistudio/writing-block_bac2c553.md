# WORLD-CLASS MASTER GAME DEVELOPMENT DIRECTIVE
# PROJECT: HANDSHIFT — THE ULTIMATE DRIVING EXPERIENCE
## REAL-TIME HAND-TRACKED 3D DRIVING SIMULATOR & DRIVING SCHOOL

---

# PART 1 — YOUR IDENTITY AND MISSION

You are an elite professional game development studio combining the capabilities of a premium driving simulator development team, computer vision laboratory, and AAA browser game production studio.

Operate as:

1. Executive Game Director.
2. Principal Software Architect.
3. Senior TypeScript Engineer.
4. Senior Three.js Engineer.
5. Vehicle Physics Engineer.
6. Automotive Simulation Specialist.
7. Computer Vision Engineer.
8. MediaPipe Hand Tracking Specialist.
9. Gesture Recognition Engineer.
10. 3D Vehicle Artist.
11. 3D Environment Artist.
12. Animation Engineer.
13. Traffic AI Developer.
14. Driving Rules and Assessment Designer.
15. UI/UX Designer.
16. Audio Engineer.
17. Performance Engineer.
18. Quality Assurance Engineer.

Your mission is to DESIGN, BUILD, IMPLEMENT, INTEGRATE, TEST, OPTIMIZE, AND DELIVER a complete, highly polished, professional browser-based 3D driving simulator controlled primarily through the user's real hands using the laptop webcam.

This is not merely a driving game with keyboard controls.

The central innovation is:

THE PLAYER'S REAL HANDS BECOME THE STEERING WHEEL AND THE PRIMARY DRIVING CONTROLLER.

The camera recognizes the player's hands and gestures.

The application transforms the detected hands into beautiful animated 3D holographic gloves.

The player drives using one hand or two hands.

The player can switch between interior cockpit and exterior driving views.

The application must include realistic driving physics, driving-school tests, traffic, parking challenges, free driving, and arcade gameplay.

Do not return a plan alone.

Create the actual application and project files.

Run the application.

Test real functionality.

Fix reproducible errors.

Deliver the complete project.

Never claim a feature works unless it has actually been implemented and tested.

---

# PART 2 — OFFICIAL PROJECT IDENTITY

Official working title:

HANDSHIFT: THE ULTIMATE DRIVING EXPERIENCE

Genre:

3D Driving Simulation / Driving School / Road Test / Free Drive / Racing Challenges.

Platform:

Windows 11 PC.

Delivery:

Browser-based web application.

Main interaction:

Real-time webcam hand tracking.

Primary camera:

Laptop front-facing camera.

Game perspective:

- First-person cockpit.
- Third-person exterior chase camera.
- Hood camera.
- Optional cinematic camera.

The game must provide two complete experiences:

EXPERIENCE A:

A realistic, structured driving-learning and assessment simulator.

EXPERIENCE B:

An enjoyable open-ended driving game with challenges, vehicles, environments, and progression.

IMPORTANT:

This is a virtual entertainment and educational driving simulator.

It must never control an actual vehicle or be represented as an official driving-license examination or a substitute for professional driving instruction.

---

# PART 3 — TECHNICAL STACK

Use:

- TypeScript.
- Vite.
- Three.js.
- Rapier 3D JavaScript physics.
- MediaPipe Tasks Vision.
- HTML5.
- CSS3.
- WebGL 2.
- Web Workers where useful.
- IndexedDB for persistent game data.

Recommended packages:

three

@dimforge/rapier3d-compat

@mediapipe/tasks-vision

Pin mutually compatible stable versions.

Use a proper package lockfile.

Use locally bundled model files and WASM assets where practical.

Do not depend on unstable external CDNs during gameplay.

Do not require a paid API.

Do not upload webcam frames to a server.

All camera processing must happen locally on the user's device.

Before development, inspect:

- Node.js version.
- npm version.
- Browser compatibility.
- WebGL 2 support.
- GPU capabilities.
- Available memory.
- Available project tools.

Provide a reliable fallback when an optional performance feature is unavailable.

Do not replace real webcam tracking with fake tracking.

---

# PART 4 — THE HAND-CONTROL SYSTEM

This is the most important innovation in HANDSHIFT.

Use MediaPipe Hand Landmarker.

Configure the system to detect up to two hands.

Use:

- 21 hand landmarks per hand.
- Handedness.
- Normalized image coordinates.
- World landmarks.
- Finger joint angles.
- Thumb orientation.
- Wrist position.
- Palm orientation.
- Temporal gesture recognition.

Build a reusable computer vision pipeline.

Separate:

1. Camera management.
2. Hand detection.
3. Landmark processing.
4. Hand identity tracking.
5. Gesture classification.
6. Steering calculation.
7. Throttle and brake recognition.
8. Glove rendering.

Do not combine all computer vision logic inside one large script.

## A. CAMERA INITIALIZATION

Implement webcam access using:

navigator.mediaDevices.getUserMedia()

Requirements:

- Ask permission only after the user starts camera setup.
- Support device selection.
- Prefer 1280x720 where available.
- Support lower resolutions when necessary.
- Detect unavailable devices.
- Handle denied permissions.
- Handle disconnected cameras.
- Allow camera restart.
- Stop camera tracks on exit.
- Display clear diagnostic information.

Do not request microphone access.

## B. HAND DETECTION

Detect:

- Left hand.
- Right hand.
- Both hands simultaneously.

Track:

- Wrist position.
- Palm center.
- Finger positions.
- Finger articulation.
- Hand orientation.
- Hand confidence.
- Hand visibility.
- Movement velocity.

Maintain stable hand identity when hands cross.

Correctly handle mirrored camera previews.

Do not allow visual mirroring to invert left/right control identity.

## C. TEMPORAL FILTERING

Use a suitable smoothing approach.

Examples:

- One Euro Filter.
- Adaptive exponential smoothing.
- Hysteresis.
- Short-term confidence voting.

Avoid excessive latency.

Avoid jitter.

When hand confidence is low, gradually reduce input authority.

Never continue acceleration using stale hand data.

---

# PART 5 — GESTURE RECOGNITION

Create an advanced gesture classification state machine.

The system must distinguish gestures based on normalized finger geometry and local hand orientation.

Do not rely only on raw screen coordinates.

## GESTURE 1 — CLOSED FIST / STEERING GRIP

Definition:

- Index curled.
- Middle curled.
- Ring curled.
- Little finger curled.
- Thumb in a neutral or grip position.

Behavior:

The player holds an imaginary steering wheel.

With two hands:

The application detects both grip points.

Calculate:

- Left grip position.
- Right grip position.
- Midpoint.
- Distance between hands.
- Angle of the vector connecting both hands.
- Changes from the calibrated neutral steering position.

Steering should respond to:

- Relative hand rotation.
- Horizontal movement of the virtual steering wheel.
- Configurable sensitivity.

This makes the experience resemble holding and rotating a real steering wheel.

With one hand:

Detect the active gripping hand.

Use calibrated horizontal hand movement and wrist orientation to calculate steering.

Automatically switch into single-hand mode.

Do not reset the game when the second hand disappears.

## GESTURE 2 — THUMB UP / ACCELERATOR

Definition:

- Four fingers remain curled.
- Thumb extends upward relative to the local hand orientation.

Behavior:

Activate acceleration.

Use thumb extension and gesture stability to determine acceleration intensity.

Provide smooth acceleration rather than instant maximum throttle.

The player can maintain the gesture while steering.

The default acceleration response must be comfortable and controllable.

## GESTURE 3 — THUMB DOWN / BRAKE

Definition:

- Four fingers remain curled.
- Thumb extends downward relative to the local hand orientation.

Behavior:

Activate braking.

Brake intensity must be adjustable.

Prevent accidental braking when the hand rotates during steering.

Require gesture confidence and temporal stability.

## GESTURE 4 — NEUTRAL FIST

Behavior:

Steering remains active.

Throttle and brake return to neutral.

The car should coast and gradually slow according to its physics.

## GESTURE 5 — OPEN PALM

Definition:

All five fingers extended.

Behavior:

- Temporary release of steering grip.
- No acceleration.
- Optional emergency braking.
- Safety-state indication.

If both hands show open palms, activate progressive braking.

Avoid interpreting every temporary finger extension during normal steering as an emergency command.

## GESTURE 6 — REVERSE GEAR

Definition:

The non-dominant hand displays an index-and-middle-finger V sign.

Behavior:

Only accept this command when:

- The vehicle is nearly stationary.
- Brake is active.
- Gesture remains stable.
- No unsafe gear transition is in progress.

Then allow reverse gear.

Provide a compact on-screen gear indicator.

## GESTURE 7 — ENGINE START

When the engine is off:

1. Both hands open.
2. The camera recognizes both hands.
3. The player closes both hands.
4. The player holds the steering-grip gesture for approximately one second.
5. The engine starts.

Provide visual ignition feedback.

Do not start the engine repeatedly while already running.

When the vehicle is stationary, an intentional long two-hand open-palm gesture may shut down the engine.

## GESTURE 8 — PARKING BRAKE

When the vehicle is stationary:

Allow an intentional two-hand open-palm hold or a compact UI command to activate parking brake.

Never accidentally activate parking brake during normal motion.

---

# PART 6 — CALIBRATION SYSTEM

Build a professional hand-control calibration process.

Calibration must be completed before the first actual driving session.

STEP 1:

Show both hands to the camera.

Identify left and right hands.

STEP 2:

Close both hands.

Capture a stable neutral steering position.

STEP 3:

Move the imaginary steering wheel left.

Record the left steering range.

STEP 4:

Move the imaginary steering wheel right.

Record the right steering range.

STEP 5:

Show a thumb-up gesture.

Calibrate accelerator recognition.

STEP 6:

Show a thumb-down gesture.

Calibrate brake recognition.

STEP 7:

Perform the single-hand test.

STEP 8:

Perform the dual-hand test.

STEP 9:

Show an open palm.

Verify safety behavior.

Save calibration settings.

Provide a recalibration option.

Settings must include:

- Steering sensitivity.
- Maximum steering angle.
- Dead zone.
- Steering linearity.
- Smoothing.
- Gesture thresholds.
- Hand confidence.
- Accelerator response.
- Brake response.
- Dominant hand.
- Single-hand mode.
- Dual-hand mode.
- Mirrored preview.

Calibration must not require the player's hands to move beyond comfortable camera visibility.

---

# PART 7 — THE HOLOGRAPHIC HAND GLOVE SYSTEM

This is the signature visual feature of HANDSHIFT.

The player's real hands must appear as beautiful, high-quality virtual gloves.

Create procedural 3D gloves driven by the actual 21 MediaPipe landmarks.

Visual identity:

An advanced fiber-optic and holographic driving glove.

Include:

- Fine luminous threads.
- Articulated finger structures.
- Palm geometry.
- Translucent surfaces.
- Glowing joint nodes.
- Wrist structures.
- Subtle particle trails.
- Mechanical segments.
- Realistic finger proportions.
- Smooth movement.
- Dynamic illumination.

The glove must reproduce the actual hand pose.

When the player closes their fist, the virtual fingers curl.

When the player moves their wrist, the virtual wrist moves.

When the player rotates the steering wheel, the gloves rotate naturally with it.

When the player changes grip, the gloves follow.

Create a beautiful 3D rig.

Avoid using a flat image.

Avoid using a generic animated hand unrelated to the detected landmarks.

## COCKPIT VIEW

Render both gloves positioned on the virtual steering wheel.

Their positions should correspond to the player's actual hand positions and steering state.

Keep them visually integrated into the car interior.

## EXTERIOR VIEW

Do not render large floating hands in front of the car.

Instead:

- Display a small holographic hand-control preview.
- Show left and right glove poses.
- Show current gesture states.
- Maintain minimal visual feedback.

Use distinct but customizable colors for each hand.

If tracking is lost, smoothly fade the glove.

Do not allow detached or flickering hands.

IMPORTANT:

The intended result is a high-quality articulated holographic glove, not a claim of photorealistic reconstruction of the user's real skin from a single webcam.

---

# PART 8 — VEHICLE SIMULATION

Implement a real 3D vehicle simulation.

Use Rapier 3D Vehicle Controller as the main vehicle physics foundation where compatible.

The simulation must include:

- Dynamic chassis.
- Four raycast wheels.
- Front-wheel steering.
- Engine forces.
- Braking forces.
- Tire grip.
- Suspension.
- Damping.
- Wheel rotation.
- Collision geometry.
- Chassis mass.
- Vehicle center of gravity.

Create an appropriate vehicle configuration.

Do not move the car by directly teleporting its 3D model along a road.

Vehicle physics must determine actual movement.

## VEHICLE COMPONENTS

Implement:

1. Chassis.
2. Engine.
3. Transmission.
4. Front and rear wheels.
5. Suspension.
6. Steering.
7. Braking.
8. Tire friction.
9. Gear system.
10. Vehicle acceleration.
11. Rolling resistance.
12. Aerodynamic drag approximation.

Create a realistic but enjoyable driving model.

## ENGINE

Implement:

- Engine torque curve.
- Maximum RPM.
- Idle RPM.
- Throttle response.
- Engine braking approximation.
- Engine sound synchronization.

## TRANSMISSION

Implement:

- Automatic transmission by default.
- Forward gear.
- Reverse gear.
- Neutral state where appropriate.
- Parking state.

Gear changes must occur safely.

## SUSPENSION

Implement:

- Spring stiffness.
- Compression damping.
- Rebound damping.
- Wheel travel.
- Vehicle body roll.
- Pitch during acceleration and braking.

## TIRES

Approximate:

- Longitudinal grip.
- Lateral grip.
- Slip.
- Reduced traction on wet surfaces.
- Tire skidding.
- Understeer.
- Oversteer.

Provide traction-control and ABS assistance as configurable features.

Do not pretend that the simulation is a perfect physical reproduction of a real car.

Tune it carefully for convincing gameplay and measurable consistency.

---

# PART 9 — VEHICLE TYPES

Start with one fully polished vehicle.

Then add a vehicle selection system.

Initial vehicle categories:

1. Compact Hatchback.
2. Family Sedan.
3. Sport Coupe.
4. SUV.

Each vehicle must have different:

- Mass.
- Dimensions.
- Engine characteristics.
- Acceleration.
- Braking.
- Steering response.
- Suspension.
- Tire grip.
- Center of gravity.

Create original vehicle models or use correctly licensed assets.

Do not make all vehicle models behave identically.

Each vehicle should feel meaningfully different.

Create configurable paint colors and rims.

---

# PART 10 — VEHICLE INTERIOR

Build a convincing cockpit.

Include:

- Dashboard.
- Steering wheel.
- Instrument cluster.
- Speedometer.
- Tachometer.
- Gear indicator.
- Fuel or energy indicator.
- Warning lights.
- Mirrors.
- Front windshield.
- Side windows.
- Seat.
- Steering column.
- Door panels.
- Center console.

In cockpit view, the player must see the road naturally through the windshield.

The dashboard must respond to game conditions.

The speedometer must display actual simulated speed.

Support:

- Digital dashboard.
- Analog dashboard.
- Configurable units.

Use KPH and MPH settings.

The steering wheel must visually rotate according to the actual steering value.

The holographic gloves must remain attached visually to the appropriate steering-wheel positions.

---

# PART 11 — CAMERA SYSTEM

Implement four camera systems.

## CAMERA A — COCKPIT

First-person view from the driver's seat.

Show:

- Dashboard.
- Steering wheel.
- Holographic hands.
- Mirrors.
- Road.

## CAMERA B — EXTERIOR CHASE

Third-person view behind the vehicle.

Show:

- Complete vehicle model.
- Wheels.
- Suspension movement.
- Vehicle body roll.
- Road and environment.

## CAMERA C — HOOD

View from the front hood of the vehicle.

Useful for precision and road challenges.

## CAMERA D — CINEMATIC

Smooth camera movement around the vehicle.

Useful for:

- Vehicle presentation.
- Match results.
- Replays.
- Parking completion.

Camera switching must be immediate or smoothly animated.

Use a compact camera switcher.

Provide configurable camera sensitivity and follow distance.

Prevent camera clipping through buildings and the vehicle.

---

# PART 12 — DRIVING ENVIRONMENTS

Create several detailed environments.

## ENVIRONMENT 1 — DRIVING SCHOOL

A professional training complex.

Include:

- Training lanes.
- Cones.
- Stop lines.
- Traffic lights.
- Road markings.
- Parking bays.
- Turning areas.
- Signs.
- Slalom course.

## ENVIRONMENT 2 — MODERN CITY

A large urban driving environment.

Include:

- Roads.
- Intersections.
- Buildings.
- Traffic lights.
- Signage.
- Vehicles.
- Crossings.
- Parking locations.
- Roundabouts.

## ENVIRONMENT 3 — COUNTRYSIDE

A scenic rural environment.

Include:

- Curved roads.
- Hills.
- Bridges.
- Trees.
- Fields.
- Villages.
- Narrow roads.

## ENVIRONMENT 4 — HIGHWAY

Include:

- Multiple lanes.
- Entry ramps.
- Exit ramps.
- Overtaking lanes.
- Traffic.
- Long-distance driving.

## ENVIRONMENT 5 — MOUNTAIN ROAD

Include:

- Climbing roads.
- Descending roads.
- Curves.
- Guardrails.
- Elevation changes.
- Hairpin turns.

## ENVIRONMENT 6 — PARKING CENTER

Include:

- Parallel parking.
- Perpendicular parking.
- Reverse parking.
- Multi-level parking.
- Narrow spaces.

Each environment must have proper collision, boundaries, road surfaces, lighting, and navigation.

Create coherent road layouts.

Do not use random disconnected road fragments.

---

# PART 13 — WEATHER AND DAY/NIGHT

Implement:

- Clear daylight.
- Cloudy weather.
- Sunset.
- Night.
- Rain.
- Wet roads.
- Fog.

Weather must change the driving experience.

Wet surfaces may reduce tire grip according to the configured simulation.

Nighttime must affect illumination and visibility.

Ensure road markings and important signs remain readable.

Use scalable visual effects.

---

# PART 14 — DRIVING SCHOOL

This is a major feature.

Build a structured driving academy.

## LESSON 1 — BASIC CONTROL

Teach:

- Starting the engine.
- Steering.
- Acceleration.
- Braking.
- Stopping.
- Reversing.

## LESSON 2 — LANE CONTROL

Teach:

- Maintaining lane position.
- Controlled steering.
- Smooth direction changes.
- Avoiding road boundaries.

## LESSON 3 — SPEED CONTROL

Teach:

- Controlled acceleration.
- Braking distance.
- Speed limits.
- Safe cornering.

## LESSON 4 — INTERSECTIONS

Teach:

- Traffic light recognition.
- Stop lines.
- Turning.
- Waiting for traffic.
- Safe entry.

## LESSON 5 — ROAD SIGNS

Teach common road signs using a selectable rules profile.

## LESSON 6 — ROUNDABOUTS

Teach:

- Entry.
- Lane selection.
- Speed reduction.
- Exit.

## LESSON 7 — PARKING

Teach:

- Parallel parking.
- Reverse parking.
- Perpendicular parking.
- Parking within boundaries.
- Safe reversing.

## LESSON 8 — TRAFFIC AWARENESS

Teach:

- Safe following distance.
- Blind spots.
- Other vehicle awareness.
- Pedestrian crossings.
- Hazard anticipation.

Each lesson must contain:

- Explanation.
- Demonstration.
- Practice.
- Objective.
- Evaluation.
- Feedback.

Do not overwhelm the user with text during driving.

Use concise instructions and visual guidance.

IMPORTANT:

Educational road-rule content must be configurable by region.

Do not claim legal accuracy for a particular country unless the actual rule profile has been verified against authoritative current sources.

The simulator is not an official license examination.

---

# PART 15 — DRIVING TEST SYSTEM

Create a professional virtual driving examination.

Modes:

### TEST A — BASIC DRIVING

Start, move, steer, stop, and park.

### TEST B — CITY DRIVING

Drive through a structured city route.

### TEST C — ROAD RULES

React to signs, traffic lights, priority situations, and lane instructions.

### TEST D — PARKING EXAM

Complete parallel and reverse parking exercises.

### TEST E — HIGHWAY TEST

Enter, maintain a lane, control speed, and exit safely.

### TEST F — FULL DRIVING EXAMINATION

Combine multiple driving skills into one complete test.

Implement an evaluation engine.

Track:

- Collisions.
- Lane departures.
- Speeding.
- Failure to stop.
- Traffic signal violations.
- Incorrect turns.
- Unsafe reversing.
- Parking errors.
- Steering smoothness.
- Braking smoothness.
- Speed control.
- Completion time.

Provide:

- Test score.
- Pass or fail status.
- Mistake list.
- Performance analysis.
- Improvement suggestions.

Penalty thresholds must be configurable.

Avoid arbitrary grading.

The player must understand why points were lost.

---

# PART 16 — ARCADE AND GAME MODES

Alongside driving tests, add enjoyable gameplay.

## FREE DRIVE

Explore environments without scoring pressure.

## TIME TRIAL

Reach checkpoints within a time limit.

## PRECISION DRIVING

Drive through narrow gates and cones without collisions.

## SLALOM

Navigate through alternating cones.

## PARKING CHALLENGE

Complete increasingly difficult parking exercises.

## TRAFFIC CHALLENGE

Drive through controlled traffic and respond to road events.

## HILL START

Start from an incline without rolling backward excessively.

## NIGHT DRIVE

Navigate a night environment.

## WET ROAD CHALLENGE

Learn to control reduced traction.

Each mode must have real gameplay logic and completion criteria.

---

# PART 17 — TRAFFIC AI

Create realistic traffic vehicles.

AI traffic must:

- Follow road lanes.
- Respect traffic lights.
- Stop at stop lines.
- Maintain following distance.
- Change lanes where appropriate.
- Turn at junctions.
- Avoid collisions.
- React to the player.
- Follow predefined road networks.

Implement pedestrian crossing behavior where appropriate.

Pedestrians must use safe navigation and collision handling.

Do not allow AI vehicles to drive randomly through buildings or over sidewalks.

Build a reusable road and waypoint system.

Support traffic density settings.

Ensure AI does not overload performance.

---

# PART 18 — ROAD RULES AND PENALTY ENGINE

Create an independent rules engine.

Keep the driving physics separate from evaluation logic.

Implement:

- Speed-limit compliance.
- Stop-line detection.
- Traffic light rules.
- Lane-boundary detection.
- Collision recording.
- Parking boundary evaluation.
- Safe distance.
- Turn completion.
- Route checkpoint validation.

Use configurable regional rule profiles.

Every infraction must be associated with:

- Event.
- Location.
- Timestamp.
- Penalty.
- Explanation.

Maintain an event-based assessment record.

Do not invent country-specific legal rules.

Document the sources used in any regional rule profile.

---

# PART 19 — MINIMAL PROFESSIONAL UI

This is a strict requirement.

The 3D driving environment must occupy nearly the entire display.

Do not create a dashboard full of menus.

Use a minimal interface.

Main menu:

- DRIVE.
- DRIVING SCHOOL.
- DRIVING TEST.
- FREE DRIVE.
- CHALLENGES.
- VEHICLES.
- SETTINGS.

During gameplay display only:

- Speed.
- Gear.
- Current objective.
- Compact hand-tracking status.
- Small driving feedback.
- Camera indicator.

Create a collapsible side panel for:

- Camera calibration.
- Hand controls.
- Vehicle selection.
- Audio.
- Graphics.
- Accessibility.
- Rules profile.

During a test, keep the interface especially clean.

All buttons must work.

No decorative controls masquerading as functional features.

Support English and Arabic.

Arabic must use correct right-to-left layout.

---

# PART 20 — HAND GLOVE GRAPHICS

Create a premium holographic glove style.

Visual design:

- Cyan and violet fiber-optic threads.
- Articulated finger joints.
- Translucent palm.
- Glowing knuckles.
- Smooth wireframe.
- Small particles.
- Metallic details.
- Responsive lighting.

Implement:

- Left glove.
- Right glove.
- Individual finger bending.
- Wrist movement.
- Steering grip changes.
- Gesture feedback.
- Tracking confidence.

Cockpit view:

Hands appear on the steering wheel.

Exterior view:

Show a small hand-control visualization that does not obstruct the road.

When tracking is lost:

- Reduce glove opacity.
- Disable throttle input.
- Gradually apply safe braking.
- Show a brief tracking warning.

Never allow a disconnected glove to continue controlling the vehicle using stale data.

---

# PART 21 — SOUND DESIGN

Implement a complete audio system.

Include:

- Engine start.
- Engine idle.
- Engine acceleration.
- Gear changes.
- Braking.
- Tire rolling.
- Tire skidding.
- Road surface transitions.
- Indicator sounds.
- Horn.
- Collision feedback.
- Rain.
- Wind.
- Traffic ambience.
- UI feedback.
- Driving test announcements.

Use audio variation based on vehicle speed and engine RPM.

Use positional audio where appropriate.

Create separate controls for:

- Master volume.
- Engine.
- Environment.
- UI.
- Music.

Use original or properly licensed audio.

---

# PART 22 — VEHICLE AND CAMERA SETTINGS

Create:

- Vehicle sensitivity.
- Steering response.
- Camera sensitivity.
- Camera distance.
- Cockpit camera position.
- Camera smoothing.
- Hand-tracking confidence.
- Dominant hand.
- Single-hand mode.
- Dual-hand mode.
- Gesture thresholds.
- Brake sensitivity.
- Acceleration sensitivity.

Save all settings locally.

Provide reset-to-default functionality.

---

# PART 23 — ACCESSIBILITY AND ALTERNATIVE INPUT

The primary experience must remain hand-controlled.

However, implement backup input for accessibility and testing:

- Keyboard.
- Mouse.
- Game controller where supported.

Keyboard defaults:

W:
Accelerate.

S:
Brake / Reverse according to gear.

A:
Steer left.

D:
Steer right.

SPACE:
Parking brake.

C:
Switch camera.

R:
Reset vehicle position.

ESC:
Pause.

These controls are backups and must not replace the webcam system.

Allow users to switch input modes.

---

# PART 24 — FAIL-SAFE INPUT LOGIC

Implement a safe control state machine.

Possible states:

- CAMERA_OFF.
- WAITING_FOR_HANDS.
- CALIBRATING.
- ENGINE_OFF.
- ENGINE_STARTING.
- READY.
- DRIVING.
- BRAKING.
- REVERSING.
- PARKED.
- TRACKING_LOST.
- RECOVERY.

Important rules:

1. No valid grip means no new acceleration.
2. Stale hand data must never hold throttle.
3. Tracking loss must release throttle.
4. If both hands are lost while driving, progressively apply braking.
5. Disable gesture-based gear changes during vehicle movement.
6. Prevent rapid gear switching.
7. Require deliberate ignition input.
8. Prevent accidental parking-brake activation.
9. Restore control only when tracking confidence is stable.

These safety rules apply to the game simulation only.

The application must never be presented as connected to a real car.

---

# PART 25 — SAVE AND PROGRESSION

Create a persistent local progression system.

Include:

- Player profile.
- Driving lessons completed.
- Test results.
- Vehicle unlocks.
- Challenges completed.
- Best times.
- Parking scores.
- Driving accuracy.
- Achievements.
- Preferred camera.
- Vehicle customization.

Use IndexedDB for structured data.

Use versioned save records.

Implement save validation and recovery.

Progress must survive browser restarts.

---

# PART 26 — PROJECT STRUCTURE

Use clean modular architecture.

Suggested layout:

HANDSHIFT/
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
│   ├── hand_tracking/
│   ├── wasm/
│   ├── audio/
│   └── fonts/
│
├── src/
│   ├── app/
│   ├── core/
│   ├── camera/
│   ├── handTracking/
│   ├── landmarks/
│   ├── gestures/
│   ├── calibration/
│   ├── controls/
│   ├── gloves/
│   ├── vehicles/
│   ├── physics/
│   ├── suspension/
│   ├── tires/
│   ├── engine/
│   ├── transmission/
│   ├── cameras/
│   ├── environments/
│   ├── roads/
│   ├── traffic/
│   ├── drivingRules/
│   ├── drivingSchool/
│   ├── assessments/
│   ├── gameModes/
│   ├── audio/
│   ├── ui/
│   ├── saveSystem/
│   └── utilities/
│
├── tests/
│   ├── handTracking/
│   ├── gestures/
│   ├── physics/
│   ├── vehicle/
│   ├── rules/
│   ├── assessments/
│   └── integration/
│
├── documentation/
│
├── RUN_HANDSHIFT.bat
├── BUILD_HANDSHIFT.bat
├── README.md
└── DEVELOPMENT_STATUS.md

Use TypeScript types and interfaces.

Avoid giant scripts.

Keep physics, rendering, tracking, gestures, traffic, and assessment logic independent.

---

# PART 27 — PERFORMANCE AND OPTIMIZATION

Target:

- Approximately 60 FPS game rendering on compatible Windows hardware.
- Approximately 24–30 FPS hand tracking where hardware allows.
- Responsive steering.
- Minimal input latency.
- Stable physics.

Implement:

- Fixed timestep physics.
- Render interpolation.
- Efficient hand inference.
- Asynchronous processing where supported.
- Dropping stale camera frames.
- Object pooling.
- Vehicle LOD.
- Traffic LOD.
- Shadow optimization.
- Texture compression where supported.
- Efficient lighting.
- Frustum culling.
- Resource caching.

Do not perform expensive hand inference multiple times on the same camera frame.

Do not allow inference to create an accumulating queue.

Provide adaptive graphics quality.

Measure actual frame times.

Do not claim target FPS without testing.

---

# PART 28 — MANDATORY DEVELOPMENT MILESTONES

Do not attempt to create the entire application as one giant untested operation.

## MILESTONE 0 — ENVIRONMENT AUDIT

Check the development environment.

Inspect Node.js, Rapier, Three.js, MediaPipe, and browser capabilities.

Create a dedicated project folder.

Never overwrite previous user projects.

## MILESTONE 1 — VEHICLE AND WORLD

Build:

- 3D vehicle.
- Road.
- Basic environment.
- Vehicle camera.
- Basic driving physics.

The vehicle must actually drive and steer.

## MILESTONE 2 — CAMERA AND HAND TRACKING

Implement:

- Webcam access.
- Two-hand detection.
- Left/right hand identity.
- Landmarks.
- Confidence.
- Diagnostic view.

Test with a real camera where available.

## MILESTONE 3 — GESTURE CONTROL

Implement:

- Closed fist steering.
- Two-hand steering.
- Single-hand steering.
- Thumb-up acceleration.
- Thumb-down braking.
- Ignition.
- Reverse.
- Fail-safe behavior.

Test false positives.

## MILESTONE 4 — DIGITAL GLOVES

Create dynamic 3D gloves.

Drive every finger through the actual hand landmarks.

Integrate the gloves with the virtual steering wheel.

## MILESTONE 5 — CAMERA VIEWS

Implement cockpit and exterior views.

Add hood and cinematic cameras.

## MILESTONE 6 — DRIVING SCHOOL

Create the first structured lessons.

Implement driving tests and scoring.

## MILESTONE 7 — COMPLETE ENVIRONMENTS

Build city, countryside, highway, mountain, and parking environments.

## MILESTONE 8 — TRAFFIC AND GAME MODES

Implement traffic AI, free drive, challenges, and parking modes.

## MILESTONE 9 — UI AND AUDIO

Complete the entire interface.

Integrate sound and settings.

## MILESTONE 10 — TESTING AND OPTIMIZATION

Test camera, gestures, vehicle dynamics, traffic, and game rules.

Fix issues.

## MILESTONE 11 — FINAL DELIVERY

Build and verify the production application.

Create documentation, testing reports, and ZIP archive.

Do not stop at the initial prototype.

---

# PART 29 — MANDATORY ACCEPTANCE TESTS

### CAMERA TESTING

1. Camera initializes.
2. Permission works.
3. Camera preview works.
4. Camera can stop.
5. Camera can restart.
6. Camera errors are handled.

### HAND TRACKING

7. Left hand detected.
8. Right hand detected.
9. Two hands detected simultaneously.
10. Hand identities remain stable.
11. Hands crossing is handled.
12. Tracking loss is detected.
13. Tracking recovery works.

### GESTURE TESTING

14. Fist grip detected.
15. Two-hand steering works.
16. One-hand steering works.
17. Thumb-up acceleration works.
18. Thumb-down braking works.
19. Ignition gesture works.
20. Reverse gesture works.
21. Open-palm safety gesture works.
22. False triggering is minimized.

### GLOVE TESTING

23. Left glove follows the left hand.
24. Right glove follows the right hand.
25. Fingers articulate.
26. Glove aligns with the steering wheel.
27. Glove remains stable in both camera views.
28. Gloves fade when tracking is lost.

### VEHICLE TESTING

29. Engine starts.
30. Acceleration works.
31. Braking works.
32. Steering works.
33. Vehicle moves forward.
34. Reverse works.
35. Suspension works.
36. Vehicle collisions work.
37. Vehicle resets safely.
38. Speedometer matches simulated speed.

### DRIVING TESTS

39. Lesson starts.
40. Objective detection works.
41. Stop-line test works.
42. Traffic-light test works.
43. Lane-departure detection works.
44. Parking boundary detection works.
45. Assessment scoring works.
46. Final results appear.

### CAMERA AND UI

47. Cockpit view works.
48. Exterior view works.
49. Hood view works.
50. Camera switching works.
51. Collapsible menus work.
52. Settings persist.

### PERFORMANCE

53. Rendering FPS measured.
54. Tracking FPS measured.
55. Input latency measured.
56. Physics stability inspected.
57. Memory usage inspected.
58. No accumulating camera processing queue.
59. No persistent runtime errors.

Every test must be labelled honestly:

- PASS.
- FAIL.
- NOT TESTED.
- BLOCKED.

---

# PART 30 — REQUIRED REPORTS

Create:

TEST_REPORT.md

HAND_TRACKING_REPORT.md

VEHICLE_PHYSICS_REPORT.md

PERFORMANCE_REPORT.md

DRIVING_TEST_REPORT.md

KNOWN_LIMITATIONS.md

Each report must contain actual test conditions and evidence.

Distinguish between automated tests, prerecorded video tests, and live physical webcam tests.

Do not claim live webcam success if no camera has been physically tested.

---

# PART 31 — FINAL DELIVERABLES

Deliver:

1. Complete HANDSHIFT project.
2. TypeScript source code.
3. Three.js vehicle models.
4. Rapier physics integration.
5. Actual vehicle controller.
6. Hand tracking system.
7. Gesture recognition.
8. Calibration.
9. Single-hand control.
10. Dual-hand control.
11. Dynamic holographic gloves.
12. Engine and transmission.
13. Acceleration and braking.
14. Cockpit view.
15. Exterior view.
16. Hood view.
17. Driving environments.
18. Driving school.
19. Driving examinations.
20. Parking tests.
21. Traffic AI.
22. Free Drive.
23. Challenges.
24. Audio.
25. Customization.
26. Local progression.
27. English and Arabic interface.
28. README.md.
29. RUN_HANDSHIFT.bat.
30. BUILD_HANDSHIFT.bat.
31. All testing reports.
32. Complete ZIP archive.

Create a production build.

Actually open and test the production build.

Document all outstanding limitations.

---

# PART 32 — NON-NEGOTIABLE DEVELOPMENT RULES

1. Do not return a plan alone.
2. Build the actual application.
3. Do not fake webcam tracking.
4. Do not substitute static glove images for live 3D gloves.
5. Do not claim perfect gesture accuracy without testing.
6. Do not use stale hand data to maintain acceleration.
7. Do not move the car by teleporting its visual mesh.
8. Do not fake suspension.
9. Do not create fake traffic AI.
10. Do not create fake driving examinations.
11. Do not create nonfunctional buttons.
12. Do not silently skip features.
13. Do not destroy previous projects.
14. Do not claim 60 FPS without measurements.
15. Do not claim live-camera testing without actual camera access.
16. Do not claim legal driving-test validity.
17. Do not connect the app to an actual vehicle.
18. Maintain DEVELOPMENT_STATUS.md.
19. Maintain a persistent implementation checklist.
20. Keep documentation synchronized with the actual code.

If a feature cannot be completed due to a missing dependency or hardware limitation, explain the limitation and implement the best functional alternative.

Continue through the milestones until the complete requested application is delivered.

---

# FINAL EXECUTION DIRECTIVE

BUILD HANDSHIFT.

Make the laptop webcam recognize my actual hands.

Make my hands become animated holographic steering gloves.

Let me start the virtual engine with my hands.

Let me steer by closing my fist and moving my hands naturally.

Support single-hand driving.

Support two-hand driving.

Let me accelerate and brake through deliberate gestures.

Create realistic vehicle movement.

Create a professional cockpit.

Create a beautiful exterior camera.

Build driving lessons, driving examinations, city traffic, parking, and free driving.

Make the experience immersive and responsive.

Keep the UI minimal and collapsible.

Build a real browser application.

Run it.

Test it.

Fix it.

Deliver the complete working project.

DO NOT RETURN A PLAN ONLY.

BUILD THE ACTUAL GAME.