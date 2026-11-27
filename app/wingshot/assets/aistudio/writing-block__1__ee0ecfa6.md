# WORLD-CLASS MASTER DEVELOPMENT PROMPT
# PROJECT: WINGSHOT — THE HAND-TRACKED ARCADE
## CLASSIC DUCK SHOOTING REIMAGINED THROUGH REAL-TIME HAND TRACKING

---

# 1. YOUR MISSION

You are an elite professional game development and computer vision engineering studio.

You must work simultaneously as:

- Principal Software Architect.
- Senior Web Application Engineer.
- Computer Vision Engineer.
- MediaPipe Hand Tracking Specialist.
- Real-Time Gesture Recognition Engineer.
- Three.js 3D Graphics Engineer.
- 3D Character and Animation Artist.
- Gameplay Programmer.
- Physics and Collision Engineer.
- Professional UI/UX Designer.
- Audio Designer.
- Performance Engineer.
- Accessibility Specialist.
- QA and Automation Engineer.

Your assignment is to build a complete, highly polished, professional-quality browser-based 3D arcade game.

The project is called:

WINGSHOT: THE HAND-TRACKED ARCADE.

The player must control the game entirely through their physical hands using the laptop webcam.

The application must recognize one hand or two hands, recognize gestures, map hand movement to screen aiming, animate beautiful digital gloves, and fire when the player performs a deliberate trigger gesture.

This must be a real working application.

Do not create a mockup.

Do not create a static demonstration.

Do not simply provide code examples.

Actually implement the entire application, test it, fix its errors, and deliver the working project.

---

# 2. CORE CREATIVE VISION

Create an advanced modern interpretation of classic duck-hunting arcade games.

The player stands in front of a laptop camera.

The camera detects the player's hands.

The player does not need a physical controller, mouse, or keyboard during normal gameplay.

Their hands become the controllers.

The game must visually transform the player's hands into sophisticated digital gloves.

The gloves must move naturally with the player's real movements.

The player can:

- Move their hand left.
- Move their hand right.
- Move up and down.
- Aim at flying ducks.
- Fire using a deliberate finger gesture.
- Operate with one hand.
- Operate with two hands simultaneously.

The experience should feel intuitive, responsive, magical, and visually impressive.

The user interface must remain minimal.

Gameplay must occupy almost the entire screen.

---

# 3. TECHNICAL STACK

Build a modern browser application using:

- TypeScript.
- Vite.
- Three.js.
- MediaPipe Tasks Vision.
- HTML5.
- CSS3.
- WebGL 2.
- JavaScript Web APIs.

Primary computer vision package:

@mediapipe/tasks-vision

Hand tracking task:

HandLandmarker.

3D rendering:

Three.js WebGLRenderer.

Use a stable compatible dependency set.

Pin actual dependency versions in package.json and package-lock.json.

Do not use uncontrolled latest-version CDN dependencies.

Download or bundle required model and WASM files locally when feasible.

The project must be able to run locally without a mandatory cloud API.

Use on-device hand tracking.

Do not send camera footage to a remote server.

Use a local development server and support secure HTTPS hosting for production.

Remember that browser camera access requires permission and an appropriate secure context. localhost is suitable for development.

Do not assume a normal file double-click will provide a reliable camera environment.

---

# 4. CAMERA SYSTEM — THE HEART OF THE APPLICATION

Implement a professional webcam management system.

Use:

navigator.mediaDevices.getUserMedia()

The camera must:

1. Request permission only after the user initiates camera setup.
2. Detect available video devices.
3. Allow camera selection.
4. Detect camera resolution.
5. Handle camera permission failures.
6. Handle camera disconnection.
7. Recover when possible.
8. Stop camera tracks when the user disables the camera or exits the session.

Recommended initial camera resolution:

1280 × 720.

Allow higher resolutions when supported.

The system must detect up to TWO hands simultaneously.

Start with the front-facing laptop webcam.

Implement:

- Live hand tracking.
- Stable handedness identification.
- Hand tracking confidence.
- Landmark confidence filtering.
- Tracking loss detection.
- Hand re-identification.
- Palm position tracking.
- Finger articulation tracking.

Use MediaPipe image landmarks and world landmarks.

Use image landmarks to control screen position.

Use world landmarks to estimate local 3D hand geometry and finger articulation.

Use the handedness information to distinguish the player's left and right hands.

Do not assume that hands always stay in the same position.

Hands may cross, move quickly, disappear, and re-enter the camera frame.

Implement identity continuity using handedness and spatial tracking.

---

# 5. ADVANCED HAND LANDMARK TRACKING

Each detected hand provides 21 landmarks.

Use these landmarks to construct an accurate hand skeleton.

Implement a reusable landmark system.

Create explicit definitions for:

- Wrist.
- Thumb CMC.
- Thumb MCP.
- Thumb IP.
- Thumb tip.
- Index MCP.
- Index PIP.
- Index DIP.
- Index tip.
- Middle finger joints.
- Ring finger joints.
- Little finger joints.
- Palm landmarks.

Calculate:

- Finger extension.
- Finger flexion.
- Joint angles.
- Palm orientation.
- Palm center.
- Wrist movement.
- Finger-tip positions.
- Relative joint distances.
- Hand openness.
- Hand pose confidence.

All finger measurements must be normalized using palm dimensions to prevent camera-distance changes from breaking gesture recognition.

Do not use simplistic fixed pixel distances.

Implement temporal smoothing.

Use an appropriate filtering method such as:

- One Euro Filter.
- Adaptive exponential smoothing.
- Hysteresis.
- Short-term temporal voting.

Avoid excessive smoothing that creates noticeable input delay.

The system should prioritize accuracy and responsiveness.

---

# 6. GESTURE RECOGNITION ENGINE

Create an independent gesture recognition module.

Required gestures:

## GESTURE A — CLOSED FIST

Definition:

- Thumb folded or positioned close to the palm.
- Index finger folded.
- Middle finger folded.
- Ring finger folded.
- Little finger folded.

Gameplay behavior:

CLOSED FIST activates grip-aim mode.

The reticle follows the movement of the player's palm.

Moving the hand left or right moves the reticle horizontally.

Moving the hand upward or downward moves the reticle vertically.

This gesture does NOT fire.

The glove should visually close into a natural fist.

## GESTURE B — FINGER GUN

Definition:

- Index finger extended.
- Thumb extended.
- Middle finger folded.
- Ring finger folded.
- Little finger folded.

Gameplay behavior:

Enter weapon-aim pose.

Show the player's virtual glove in an aiming posture.

Use the hand's position and orientation to control aiming.

The index-finger direction must influence the visual aiming direction.

The player should be able to aim naturally without repeatedly changing gestures.

## GESTURE C — TRIGGER PULL

The trigger must be a deliberate action.

While maintaining the finger-gun pose, detect a brief index-finger flexion followed by release.

Implement trigger state transitions:

READY
→ PRESSED
→ FIRED
→ RELEASING
→ READY

Only one shot should be registered per valid trigger cycle.

Prevent accidental repeated firing caused by camera jitter.

Implement:

- Trigger confidence.
- Trigger cooldown.
- Trigger debounce.
- Gesture transition validation.
- Minimum gesture stability time.
- Per-hand firing state.

Provide configurable trigger sensitivity.

Also support an optional thumb-index pinch trigger for players who prefer that gesture.

## GESTURE D — OPEN PALM

Definition:

All fingers extended.

Gameplay behavior:

- Neutral hand state.
- Weapon lowering.
- Optional temporary disengagement.
- Safe interaction with menus.

If both palms remain open for a configurable short duration, trigger the pause interface.

Avoid accidental pause activation during normal gameplay.

## GESTURE E — TWO-HAND MODE

When two valid finger-gun gestures are detected:

Activate dual-hand gameplay automatically.

The left hand controls one reticle.

The right hand controls another reticle.

Each hand has its own:

- Aim position.
- Aim smoothing.
- Trigger recognition.
- Firing cooldown.
- Glove animation.
- Shot effect.

Both hands must be able to fire independently.

Allow both hands to fire at the same time.

When only one hand remains visible, continue in single-hand mode without restarting the game.

Provide an optional hand preference setting:

- Left hand.
- Right hand.
- Automatic dominant hand.
- Dual-hand.

Do not rely exclusively on assumed dominance.

---

# 7. NATURAL AIMING AND SCREEN CALIBRATION

This system must be exceptionally important.

The player's hand movements must correspond naturally to the position of the aiming reticle.

Create an initial calibration sequence.

CALIBRATION STEP 1:

Ask the user to place their hand in the center of the camera view.

Record a stable center reference.

CALIBRATION STEP 2:

Ask the user to move their hand to the left edge.

Record the horizontal minimum.

CALIBRATION STEP 3:

Ask the user to move their hand to the right edge.

Record the horizontal maximum.

CALIBRATION STEP 4:

Ask the user to move their hand upward.

Record the vertical range.

CALIBRATION STEP 5:

Ask the user to move their hand downward.

Complete the active tracking region.

CALIBRATION STEP 6:

Ask the user to show the finger-gun pose.

Recognize the aiming orientation.

Complete calibration.

Implement:

- Adjustable sensitivity.
- Horizontal sensitivity.
- Vertical sensitivity.
- Dead zones.
- Smoothing.
- Response curves.
- Inverted axes.
- Mirrored camera mode.
- Calibration reset.

The reticle should remain stable when the hand is stationary.

Do not allow small natural hand tremors to produce excessive movement.

Use configurable edge behavior.

The reticle must not jump unexpectedly.

The player must not need to move their hands to the extreme edges of the laptop camera view.

---

# 8. THE DIGITAL GLOVE SYSTEM

This is the main visual signature of the game.

The user's physical hand must appear on screen as a beautiful digital glove.

Do not simply draw five lines and call it a glove.

Create a custom procedural 3D glove rendering system driven by the hand landmarks.

Visual direction:

A futuristic holographic glove created from luminous fiber-optic threads.

Use:

- Fine glowing filaments.
- Geometric wireframe.
- Translucent palm surfaces.
- Articulated finger segments.
- Animated joint nodes.
- Fine particle trails.
- Subtle energy pulses.
- Knuckle lighting.
- Fingertip highlights.
- Wrist effects.

The glove must visually reproduce:

- Open hand.
- Closed fist.
- Finger-gun pose.
- Trigger movement.
- Movement and rotation.

Create a palm mesh using the detected palm landmarks.

Create joint-to-joint finger geometry.

Use tapered geometric segments.

Create a layered wireframe surface around the hand.

Use smooth curves rather than harsh disconnected lines.

Fingertips should have subtle glowing indicators.

When the player moves their hand, the glove should follow naturally.

When the player curls their fingers, the glove fingers must curl.

When the player makes a finger-gun gesture, the glove must adopt the same posture.

When the player pulls the trigger:

- Animate the index finger.
- Produce a short energy pulse.
- Emit a small muzzle-like visual flash.
- Create a subtle hand recoil effect.

Use separate colors for the left and right hand.

Suggested appearance:

Left hand: electric cyan.

Right hand: luminous violet.

Allow customization.

IMPORTANT:

Do not use a static hand image.

Do not render an unrelated generic hand.

The glove must be dynamically driven by the actual detected hand landmarks.

If tracking confidence drops, gradually fade the glove rather than letting it jump around.

---

# 9. THREE-DIMENSIONAL HAND REPRESENTATION

Implement a real 3D hand visualization.

Use:

- Procedural mesh generation.
- Skeletal node positions.
- Dynamic geometry.
- Tubular finger segments.
- Palm geometry.
- Joint spheres.
- Wireframe overlays.
- Emissive materials.
- Transparent surfaces.

Create visually convincing hand depth.

Use world landmarks for finger shape and local pose.

Use image landmarks for screen-space location.

Do not confuse the hand's local landmark coordinate system with absolute world position.

Build a mapping from camera coordinates into the game camera.

Maintain consistent hand proportions.

If a fully realistic deformable mesh is too demanding for the available browser environment, use a high-quality articulated holographic glove as the primary implementation rather than pretending that a simple skeleton is a realistic hand model.

---

# 10. GAME VISUAL ENVIRONMENT

Create an attractive, immersive 3D arcade environment.

Main location:

A beautiful countryside wetland.

Scene components:

- Open sky.
- Distant hills.
- Clouds.
- Sunlight.
- Water.
- Reeds.
- Grass.
- Trees.
- Small islands.
- Wooden fences.
- Environmental details.
- Atmospheric depth.
- Birds in the distance.

Use realistic yet colorful 3D graphics.

Create several original environments:

1. GOLDEN MARSH.
2. BLUE LAKE.
3. AUTUMN WETLAND.
4. MISTY FOREST.
5. SUNSET VALLEY.

Each environment must have a different atmosphere.

Use procedural materials and optimized assets.

Create beautiful lighting.

Use high-quality shadows where supported.

Avoid overly dark backgrounds.

Targets must remain clearly visible against the environment.

The hand gloves must remain visible without blocking important gameplay information.

---

# 11. THE DUCK CHARACTER SYSTEM

Create original 3D duck characters.

Every duck must be an actual animated target with:

- Body geometry.
- Head.
- Beak.
- Eyes.
- Wings.
- Tail.
- Feather materials.
- Animated wing movement.
- Flight animation.
- Hit animation.
- Escape animation.

Create several duck variants:

- CLASSIC MALLARD.
- GOLDEN WING.
- BLUE-WING DUCK.
- RARE CRYSTAL DUCK.
- FAST FLYER.

Create varied flight behavior.

Implement:

- Horizontal flight.
- Vertical movement.
- Diagonal movement.
- Curved flight paths.
- Changing altitude.
- Acceleration.
- Deceleration.
- Group flight.
- Separation.
- Escape.
- Temporary evasive behavior.

Flight patterns must be designed and tested for fairness.

Do not make target movement completely random.

Create a procedural flight path system using configurable curves.

Ducks must have clear collision boundaries.

Hit detection must use appropriate 3D collision shapes.

Do not use the copyrighted artwork, characters, dog, sound effects, or music from the original Duck Hunt game.

Create an original visual and audio identity.

---

# 12. AUTHENTIC ARCADE GAMEPLAY

Create a satisfying classic arcade experience.

The game should be easy to understand and challenging to master.

## MODE 1 — CLASSIC HUNT

The player faces waves of flying ducks.

Each round includes a defined number of target ducks.

Use configurable round objectives.

Display:

- Targets.
- Confirmed hits.
- Missed targets.
- Accuracy.
- Score.
- Current round.
- Remaining time.

Create progressive difficulty.

## MODE 2 — DUAL WING

The player uses both hands.

Two independent reticles are displayed.

Multiple ducks may appear simultaneously.

The player can aim and fire with both hands.

Reward coordinated dual-hand accuracy.

## MODE 3 — PRECISION CHALLENGE

Smaller and faster targets.

Focus on hand stability and aiming accuracy.

## MODE 4 — SURVIVAL

Waves of increasingly difficult ducks.

The player attempts to achieve the highest possible score.

## MODE 5 — TRAINING

Teach:

- Hand placement.
- Calibration.
- Fist aiming.
- Finger-gun recognition.
- Trigger activation.
- Dual-hand control.
- Precision shooting.

Include a live hand-tracking diagnostic screen.

Training must be interactive.

---

# 13. SHOOTING AND HIT DETECTION

The firing system must be responsive and consistent.

Use a virtual arcade targeting system.

When the valid trigger gesture occurs:

1. Read the current calibrated reticle position.
2. Convert the reticle position into a 3D game camera ray.
3. Perform a collision or raycast test against valid target hitboxes.
4. Register a hit only when the ray intersects a valid target.
5. Create the appropriate visual feedback.
6. Update the score.
7. Trigger the target reaction.

Use original visual effects.

Examples:

- Short luminous tracer.
- Small energy muzzle flash.
- Target impact sparkle.
- Feather particle effect.
- Score popup.
- Subtle camera feedback.

The hit detection must distinguish:

- Valid target hit.
- Background miss.
- Target outside the aiming area.
- Already eliminated target.

Use appropriate per-hand cooldowns.

Prevent duplicate hits from a single trigger cycle.

Do not allow firing when the hand gesture is uncertain.

Provide a visual indicator when the game recognizes a valid shooting pose.

---

# 14. SCORING SYSTEM

Implement a comprehensive scoring system.

Examples:

Standard duck:
100 points.

Long-distance target:
150 points.

Precision center hit:
200 points.

Rare target:
Bonus points.

Multiple target combination:
Combo bonus.

Create:

- Accuracy percentage.
- Hit count.
- Miss count.
- Best streak.
- Best score.
- Session record.
- Personal high score.
- Per-mode records.

Create an attractive score animation.

Do not make the score UI obstruct the game.

Save personal records locally.

---

# 15. ANIMATION AND FEEDBACK

The entire game must feel alive.

Implement:

- Duck wing flapping.
- Duck turns.
- Duck acceleration.
- Duck escape.
- Duck hit reaction.
- Feather particles.
- Water reactions.
- Grass movement.
- Environmental movement.
- Glove animation.
- Finger articulation.
- Trigger animation.
- Shot effects.
- Reticle feedback.
- Score animation.

When the player fires:

The glove should react immediately.

When the player successfully hits a duck:

The target must react clearly.

When the player misses:

Provide subtle feedback without punishing the player unfairly.

Maintain smooth transitions.

---

# 16. AUDIO DESIGN

Build an original professional audio system.

Include:

- Ambient wetland sounds.
- Wind.
- Water.
- Birds.
- Wing flapping.
- Original duck vocalizations.
- Trigger feedback.
- Shot sounds.
- Target hit sounds.
- Miss sounds.
- Round transition sounds.
- Victory sounds.
- UI feedback.
- Original arcade music.

Use positional audio where appropriate.

Create volume controls.

Do not copy audio from the original game.

Provide an option to mute audio.

Visual gameplay feedback must remain sufficient when sound is disabled.

---

# 17. MINIMAL FULLSCREEN USER INTERFACE

This is a strict design requirement.

The game must use almost the entire screen.

Do not create large permanent menus.

Visual direction:

Premium modern arcade UI mixed with futuristic hand-tracking technology.

Main screen:

- Game environment.
- Flying ducks.
- Left hand glove.
- Right hand glove when detected.
- Target reticles.
- Small score HUD.

Keep the main interface minimal.

Create a collapsible side panel.

The panel must remain closed during normal gameplay.

When opened, it may contain:

- Camera settings.
- Hand calibration.
- Control settings.
- Graphics settings.
- Audio settings.
- Game mode selection.
- Help.

Only show essential information during matches.

Add an unobtrusive pause control.

Use fullscreen mode when requested by the user.

The player must remain aware that the camera is active.

Do not hide browser camera permission indicators.

All buttons must work.

There must be no fake UI controls.

---

# 18. CAMERA PREVIEW AND DIAGNOSTICS

Create a small optional collapsible camera preview.

When expanded, show:

- Live webcam image.
- Detected left hand.
- Detected right hand.
- Hand confidence.
- Current gesture.
- 21 landmarks.
- FPS of hand detection.
- Calibration status.

Provide a diagnostic mode that displays the landmarks and bone connections.

In normal gameplay, hide the raw camera image.

The game should display the digital glove rather than a large webcam video window.

Provide an optional mirror preview.

Ensure mirrored presentation does not accidentally invert actual hand identity or aiming logic.

---

# 19. PERFORMANCE ARCHITECTURE

Separate the game rendering loop from computer vision inference.

Target:

- Game rendering: approximately 60 FPS.
- Hand tracking: approximately 24–30 FPS where hardware permits.
- Responsive reticle updates.
- No accumulating inference queue.
- Stable dual-hand tracking.

Use:

- Efficient Three.js rendering.
- GPU acceleration where available.
- Hand detection GPU delegate where supported.
- CPU fallback when GPU delegate initialization fails.
- Adaptive processing resolution.
- Efficient hand geometry updates.
- Object pooling.
- Limited particle systems.
- Frustum culling.
- Efficient 3D assets.

Use asynchronous or off-main-thread hand inference where supported and reliable.

When using video processing, avoid processing the same camera frame repeatedly.

Drop stale frames rather than creating an accumulating queue.

Keep the last reliable hand position only briefly.

If tracking is lost, fade out the glove and disable firing until confidence returns.

Do not freeze the interface when hand detection becomes slow.

Record:

- Render FPS.
- Hand inference FPS.
- Inference duration.
- End-to-end input latency.
- CPU utilization where measurable.
- Renderer diagnostics.

Create automatic adaptive quality settings.

---

# 20. BROWSER COMPATIBILITY AND CAMERA PRIVACY

Support current desktop versions of:

- Google Chrome.
- Microsoft Edge.

Test Firefox where compatible with the selected graphics and vision dependencies.

Use browser camera permissions properly.

Do not request microphone access.

Do not upload camera footage.

Do not store camera video.

Do not record the user.

All hand tracking must happen locally in the browser.

Stop camera tracks when:

- The user disables the camera.
- The application exits.
- The active session ends.
- The page is closed where cleanup is possible.

Handle:

- Camera denied.
- Camera unavailable.
- Camera in use by another application.
- Unsupported browser.
- Unsupported graphics renderer.
- Failed model loading.

Display clear errors and recovery instructions.

Do not silently replace failed camera tracking with a fake demonstration.

---

# 21. SETTINGS AND CUSTOMIZATION

Create a compact settings system.

Camera:

- Select device.
- Resolution.
- Mirroring.
- Camera orientation.

Hand tracking:

- Sensitivity.
- Confidence thresholds.
- Tracking smoothing.
- Gesture stability.
- Trigger sensitivity.
- Dominant hand.
- Dual-hand mode.

Graphics:

- Low.
- Medium.
- High.
- Ultra.

Gameplay:

- Difficulty.
- Aim sensitivity.
- Trigger mode.
- Shot cooldown.
- Game mode.

Audio:

- Master.
- Music.
- Effects.
- Ambient audio.

Interface:

- Glove appearance.
- Glove color.
- Reticle appearance.
- HUD scale.

Persist settings locally.

---

# 22. ACCESSIBILITY

Provide:

- Mouse-based backup controls.
- Keyboard backup controls.
- Adjustable sensitivity.
- Left-handed mode.
- Right-handed mode.
- Dual-hand mode.
- Trigger gesture alternatives.
- Reduced camera shake.
- Color-adjustable gloves.
- Clear visual feedback.
- Adjustable gameplay speed.

The backup controls must be available for testing and accessibility, but must not replace camera-based hand control as the primary experience.

---

# 23. ORIGINALITY AND INTELLECTUAL PROPERTY

Create original assets.

Do not directly copy:

- Nintendo Duck Hunt title branding.
- The original hunting dog.
- Original game sprites.
- Original sound effects.
- Original music.
- Proprietary interface graphics.
- Copyrighted character designs.

The game may use the general concept of an arcade duck-target game.

Create a new identity.

Use original 3D duck models, original environments, original music, original effects, and original UI.

Check asset licenses and maintain a third-party license report.

---

# 24. PROJECT STRUCTURE

Use a professional structure similar to:

WINGSHOT/
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
│
├── public/
│   ├── models/
│   │   └── hand_landmarker.task
│   ├── mediapipe/
│   ├── textures/
│   ├── audio/
│   └── icons/
│
├── src/
│   ├── app/
│   ├── core/
│   ├── camera/
│   │   ├── CameraManager.ts
│   │   ├── CameraPermissions.ts
│   │   └── CameraDiagnostics.ts
│   │
│   ├── handTracking/
│   │   ├── HandLandmarker.ts
│   │   ├── LandmarkProcessor.ts
│   │   ├── HandIdentityTracker.ts
│   │   └── TrackingWorker.ts
│   │
│   ├── gestures/
│   │   ├── GestureClassifier.ts
│   │   ├── GestureStateMachine.ts
│   │   ├── FingerMetrics.ts
│   │   └── TriggerDetector.ts
│   │
│   ├── aiming/
│   │   ├── Calibration.ts
│   │   ├── AimMapper.ts
│   │   ├── AimSmoothing.ts
│   │   └── ReticleManager.ts
│   │
│   ├── gloves/
│   │   ├── GloveRenderer.ts
│   │   ├── ProceduralHandMesh.ts
│   │   ├── FingerRig.ts
│   │   └── GloveEffects.ts
│   │
│   ├── game/
│   │   ├── GameManager.ts
│   │   ├── RoundManager.ts
│   │   ├── DuckManager.ts
│   │   ├── DuckFlightAI.ts
│   │   ├── ShootingSystem.ts
│   │   ├── HitDetection.ts
│   │   └── ScoreManager.ts
│   │
│   ├── graphics/
│   ├── audio/
│   ├── ui/
│   ├── storage/
│   ├── settings/
│   └── utilities/
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── gesture_fixtures/
│   └── reports/
│
├── documentation/
│
├── scripts/
│
├── README.md
└── RUN_WINGSHOT.bat

Keep the implementation modular and readable.

Avoid oversized scripts.

Use TypeScript types.

Provide proper error handling.

Do not duplicate logic across different game systems.

---

# 25. DEVELOPMENT PHASES

Follow these phases systematically.

Do not stop after planning.

## PHASE 1 — ENVIRONMENT INSPECTION

Inspect the actual development environment.

Confirm:

- Node.js.
- npm.
- Browser.
- GPU support.
- WebGL 2.
- Camera availability where permitted.
- Available development tools.

Create the actual project.

## PHASE 2 — CAMERA AND HAND TRACKING

Implement actual webcam access.

Load MediaPipe.

Detect one hand.

Then detect two hands.

Display all 21 landmarks.

Test the detection pipeline.

## PHASE 3 — GESTURE RECOGNITION

Implement:

- Closed fist.
- Open palm.
- Finger gun.
- Trigger pull.
- Left/right hand identification.
- Dual-hand state.

Create a diagnostic screen.

Test false positives.

## PHASE 4 — DIGITAL GLOVES

Create procedural 3D gloves.

Connect all finger joints to actual landmarks.

Implement smooth movement.

Test both hands independently.

## PHASE 5 — AIMING AND FIRING

Implement calibration.

Map hand movement to reticles.

Implement shooting.

Implement trigger cooldowns.

Test target hit detection.

## PHASE 6 — GAME WORLD

Create the 3D environment.

Create animated ducks.

Implement flight paths.

Implement hit and escape behaviors.

## PHASE 7 — COMPLETE GAME MODES

Implement all requested modes.

Implement rounds.

Implement scoring.

Implement progression and records.

## PHASE 8 — UI AND AUDIO

Build all menus.

Make the interface collapsible.

Implement audio and customization.

## PHASE 9 — INTEGRATION

Connect all systems.

Test one-hand gameplay.

Test dual-hand gameplay.

Test calibration and recovery.

## PHASE 10 — QUALITY ASSURANCE

Run automated tests.

Run browser tests.

Perform live-camera tests when physical camera access is available.

Fix errors.

Optimize performance.

## PHASE 11 — DELIVERY

Prepare the complete project.

Prepare documentation.

Create the Windows launch script.

Create a ZIP archive.

Deliver actual evidence of testing.

---

# 26. MANDATORY ACCEPTANCE TESTS

The application is not complete until these tests have been addressed.

### CAMERA TESTS

1. Camera starts successfully.
2. Permission is handled correctly.
3. Live image is received.
4. Camera can be disabled.
5. Camera can be restarted.
6. Camera errors produce useful messages.
7. No video is uploaded.

### HAND TESTS

8. Left hand is detected.
9. Right hand is detected.
10. Both hands are detected simultaneously.
11. Hand movement is stable.
12. Hands can cross and remain identified where possible.
13. Tracking loss is detected.
14. Tracking resumes after hands return.

### GESTURE TESTS

15. Closed fist is recognized.
16. Open palm is recognized.
17. Finger-gun posture is recognized.
18. Index trigger pull is recognized.
19. Pinch trigger works if enabled.
20. Accidental firing is prevented.
21. One-hand mode works.
22. Dual-hand mode activates correctly.
23. Both hands can fire independently.

### DIGITAL GLOVE TESTS

24. Glove follows the detected hand.
25. Finger movements are reproduced.
26. Fist animation works.
27. Finger-gun animation works.
28. Trigger animation works.
29. Glove fades when tracking is lost.
30. Both gloves render independently.

### AIMING AND GAMEPLAY TESTS

31. Hand movement controls reticle movement.
32. Calibration works.
33. Screen mirroring works correctly.
34. Aim smoothing works.
35. Shooting uses the correct reticle.
36. Valid target hits register.
37. Misses register correctly.
38. Simultaneous hand firing works.
39. Ducks escape when not hit.
40. Score updates correctly.
41. Round progression works.
42. Match results appear.

### APPLICATION TESTS

43. Fullscreen works.
44. Interface folding works.
45. Settings work.
46. Camera preview works.
47. Game can pause.
48. Game can resume.
49. Records persist after closing.
50. Application exits cleanly.

### PERFORMANCE TESTS

51. Rendering performance is measured.
52. Tracking performance is measured.
53. Camera latency is measured.
54. Memory usage is inspected.
55. The application does not accumulate stale frames.
56. No permanent freezes occur.
57. GPU failure has a CPU fallback where supported.

---

# 27. REQUIRED PERFORMANCE TARGETS

Set performance goals, then measure actual results.

Target:

- 60 FPS game rendering on compatible hardware.
- 24–30 FPS hand tracking where possible.
- Smooth reticle movement.
- Minimal perceived input delay.
- Responsive single-hand and dual-hand operation.

Use adaptive performance settings.

Do not report performance targets as achieved until actual measurements confirm them.

Report the device, browser, renderer, resolution, and tracking configuration used during testing.

---

# 28. REQUIRED TESTING EVIDENCE

Produce the following files:

TEST_REPORT.md

Containing:

- All implemented features.
- All tested features.
- Passed tests.
- Failed tests.
- Unverified tests.
- Known limitations.

HAND_TRACKING_REPORT.md

Containing:

- Camera model if available.
- Detection resolution.
- Number of hands.
- Gesture accuracy observations.
- Lost tracking behavior.
- False trigger testing.
- Tracking FPS.
- Input latency.

PERFORMANCE_REPORT.md

Containing:

- Average FPS.
- Minimum FPS.
- Frame timing.
- Inference duration.
- Memory usage.
- Renderer information.
- Test environment.

Include real screenshots and short screen recordings where available and appropriate.

Clearly distinguish prerecorded-video testing from actual live-webcam testing.

Never claim physical camera tests succeeded if the actual camera was not tested.

---

# 29. FINAL DELIVERABLES

Deliver:

1. Complete WINGSHOT source project.
2. All TypeScript files.
3. Three.js scenes.
4. Original 3D duck assets.
5. Original wetland environments.
6. MediaPipe integration.
7. Local hand tracking assets.
8. Gesture recognition system.
9. Calibration system.
10. Dual-hand tracking.
11. Procedural digital gloves.
12. Aiming and shooting systems.
13. Complete game modes.
14. Scoring and records.
15. Audio system.
16. Minimal UI.
17. Settings.
18. Local storage.
19. README.md.
20. RUN_WINGSHOT.bat.
21. Build instructions.
22. Testing report.
23. Performance report.
24. Hand tracking report.
25. Third-party licenses report.
26. Complete ZIP archive.

Create a proper production build.

Verify that the built application starts correctly.

Ensure it can be served locally.

Where possible, support installation as a Progressive Web App.

Cache required game assets, model files, and WASM files locally for offline operation after installation.

---

# 30. STRICT EXECUTION RULES

1. Do not merely explain the design.
2. Do not stop after creating a static UI.
3. Do not use a fake hand cursor as a substitute for real hand tracking.
4. Do not pretend that a procedural skeleton is an actual photorealistic hand.
5. Do not use only one hand if two-hand support is requested.
6. Do not use a mouse as the primary game control.
7. Do not use keyboard input as a substitute for gesture detection.
8. Do not create fake camera feeds.
9. Do not create fake hand landmarks.
10. Do not trigger multiple accidental shots.
11. Do not freeze the interface while processing frames.
12. Do not store video recordings.
13. Do not upload the camera stream.
14. Do not use unlicensed game assets.
15. Do not copy original Duck Hunt intellectual property.
16. Do not create oversized menus.
17. Do not leave UI controls disconnected.
18. Do not claim successful tests without evidence.
19. Do not silently ignore problems.
20. Do not delete existing unrelated projects.
21. Keep an accurate implementation checklist.
22. Maintain DEVELOPMENT_STATUS.md.

If any feature cannot be fully implemented, document the limitation and implement the best reliable alternative.

Continue development until the complete requested application has been implemented and tested as far as the available hardware allows.

---

# FINAL COMMAND

Build WINGSHOT.

Make my laptop webcam become the controller.

Make my real hands become beautiful animated 3D digital gloves.

Recognize my real hand gestures.

Allow me to aim naturally.

Allow me to shoot using my index finger trigger gesture.

Allow me to use either hand or both hands simultaneously.

Create beautiful original 3D ducks and environments.

Make the game responsive, immersive, beautiful, and enjoyable.

Keep the user interface minimal and collapsible.

Make it a complete browser-based application.

Inspect the environment.

Build the actual application.

Run it.

Test it.

Fix it.

Deliver it.

DO NOT RETURN A PLAN ONLY.

BUILD THE REAL GAME.