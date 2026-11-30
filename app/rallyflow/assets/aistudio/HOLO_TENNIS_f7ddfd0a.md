# RALLYFLOW — HOLO TENNIS
# THE NEXT GENERATION OF CAMERA-CONTROLLED 3D TENNIS
## MASTER END-TO-END WEB APPLICATION DEVELOPMENT DIRECTIVE

PROJECT NAME:
RALLYFLOW — HOLO TENNIS

TAGLINE:
YOUR HAND IS THE RACKET. YOUR MOVEMENT IS THE GAME.

PROJECT TYPE:
Realistic 3D Tennis Simulation / Real-Time Webcam Hand Tracking / AI Tennis Opponent / Interactive Web Application.

PRIMARY PLATFORM:
Desktop Web Application.

PRIMARY DEVICE:
Windows 11 Laptop with an integrated or external webcam.

BROWSER TARGET:
Current stable versions of Chrome and Edge, with compatible fallback behavior for other modern browsers.

PRIMARY INPUT:
Real-time webcam-based hand tracking.

SECONDARY INPUT:
Keyboard and mouse for accessibility, calibration, settings, and fallback gameplay.

RENDERING:
Three.js with WebGL2 as the baseline rendering technology.

Optional WebGPU acceleration may be used only after runtime capability detection and successful fallback testing.

COMPUTER VISION:
MediaPipe Tasks Vision using Hand Landmarker and optional Gesture Recognizer.

CORE PROGRAMMING:
TypeScript.

FRONTEND:
React + Vite + TypeScript.

GAME PHYSICS:
A deterministic fixed-timestep simulation with rigorously tested tennis-ball trajectories, court collision, net collision, and racket impact detection.

GAME MODE:
Human player versus computer-controlled tennis opponent.

PRIMARY GAMEPLAY:
The player physically moves one or both hands in front of the laptop camera. The application detects hand movements, identifies racket-grip gestures, translates hand motion into a virtual holographic tennis racket, and uses the resulting swing to strike a physically simulated tennis ball.

THIS IS A REAL IMPLEMENTATION TASK.

Do not merely produce a concept, mockup, screenshot, or visual demonstration.

Build the complete web application.

Do not claim features work until they have been implemented and verified.

==================================================
01. DEVELOPMENT ROLE
==================================================

You are operating as an elite international interactive sports-game development studio.

Assume responsibility for:

- Creative Director.
- Sports Simulation Game Designer.
- Principal Web Application Architect.
- Three.js Technical Director.
- TypeScript Engineer.
- Computer Vision Engineer.
- MediaPipe Integration Specialist.
- Real-Time Hand Tracking Engineer.
- Tennis Physics Specialist.
- Sports AI Engineer.
- Character Animation Engineer.
- Game Environment Artist.
- VFX Artist.
- Audio Designer.
- UI/UX Director.
- Web Performance Engineer.
- Browser Compatibility Specialist.
- Accessibility Engineer.
- Automated QA Engineer.

Your mission is to deliver a complete and polished browser-based tennis game that can actually be played using a laptop webcam.

The project must contain functional computer vision, real-time hand movement tracking, realistic virtual racket control, ball physics, computer opponents, match scoring, professional presentation, and reliable user controls.

Do not replace computer vision with random mouse positions.

Do not replace tennis physics with scripted ball animations.

Do not pretend that hand tracking works without testing it.

==================================================
02. MODEL-AWARE DEVELOPMENT STRATEGY
==================================================

The development environment uses Gemini 4 Neon.

Use the actual available capabilities of the current Gemini environment.

Inspect:
- Project files.
- Terminal.
- Browser access.
- File editing permissions.
- Available testing tools.
- Available image and asset tools.
- Existing integrations.

Use XHIGH or the highest available reasoning depth for:
- Hand tracking architecture.
- Coordinate transformation.
- Tennis physics.
- Collision detection.
- Real-time performance.
- AI strategy.
- Complex debugging.
- Final acceptance review.

Use HIGH for:
- Multi-file implementation.
- Frontend architecture.
- Computer vision integration.
- Testing.
- Refactoring.

Use MEDIUM for:
- Routine UI work.
- Documentation.
- Content preparation.
- Repetitive implementation.

Where tool-supported subagents are available, delegate independent work such as:
- Computer vision review.
- Physics review.
- UI testing.
- Performance testing.
- Code security review.

The main development process must remain centrally coordinated.

Do not assume that the model's reasoning capability automatically grants webcam access, terminal access, deployment access, or permission to modify external systems.

==================================================
03. PRODUCT VISION
==================================================

Create:

RALLYFLOW — HOLO TENNIS.

The experience should combine:
- Real tennis gameplay.
- Three-dimensional sports simulation.
- Webcam hand tracking.
- Holographic racket visualization.
- Intelligent AI opponents.
- Realistic ball physics.
- Professional tennis courts.
- Immersive stadium presentation.
- Two camera perspectives.
- Three difficulty levels.

The defining innovation is:

HOLO-RACKET MOTION ENGINE.

A real human hand becomes a virtual tennis racket controller.

The player does not need a physical tennis racket.

The player's hand motion is translated into a three-dimensional racket transformation.

The racket must be visible as an original holographic object constructed from:
- Geometric racket frame.
- Luminous handle.
- Fine luminous string network.
- Dynamic energy traces.
- Controlled light emission.
- Surface reflections.
- Motion trails.

The holographic racket should follow the actual player's hand with low latency and consistent orientation.

It must not simply teleport to the hand position.

==================================================
04. COMPLETE GAME EXPERIENCE
==================================================

Create a premium opening screen.

Main title:

RALLYFLOW

Subtitle:

HOLO TENNIS

The opening screen must include:

- Start Match.
- Practice.
- Calibration.
- Camera Setup.
- Difficulty.
- Camera Perspective.
- Settings.

Keep the interface extremely minimal.

Do not create numerous unnecessary menus.

The primary game scene must maximize the visible tennis court.

Use small contextual overlays that appear only when necessary.

The visual hierarchy should prioritize:
1. Court.
2. Ball.
3. Player racket.
4. Opponent.
5. Score.

Do not allow excessive interface panels to cover the actual gameplay.

==================================================
05. THREE-DIMENSIONAL TENNIS ENVIRONMENT
==================================================

Build a complete realistic three-dimensional tennis court.

Court geometry must follow recognized international tennis dimensions.

Use the official court measurements:

Overall length:
23.77 metres.

Singles width:
8.23 metres.

Doubles width:
10.97 metres.

Net height:
1.07 metres at the posts.

Net height at center:
0.914 metres.

Service lines:
6.40 metres from the net on each side.

Use the ITF court specifications as the reference.

Official reference:
https://www.itftennis.com/en/about-us/organisation/tennis-glossary/

Additional rule reference:
https://www.itftennis.com/en/about-us/organisation/rules-and-regulations/

Build:

- Baselines.
- Singles sidelines.
- Doubles sidelines.
- Service lines.
- Center service line.
- Center marks.
- Net.
- Net posts.
- Singles sticks.
- Court surface.
- Surrounding run-off areas.

All measurements must use consistent real-world scale.

Do not create distorted court geometry.

Create at least three playable court surfaces:

1. Hard Court.
2. Clay Court.
3. Grass Court.

Each surface must influence ball behavior through appropriate bounce and friction parameters.

The game must include correct line boundaries and serve zones.

==================================================
06. CAMERA PERSPECTIVES
==================================================

Implement two primary perspectives.

PERSPECTIVE A — FIRST-PERSON PLAYER VIEW.

The player sees:
- The virtual racket in front.
- The tennis ball approaching.
- The opponent.
- The net.
- The complete playable field of view.

The holographic racket must remain visually connected to the tracked hand.

Camera movement should feel natural and stable.

Avoid excessive camera shaking.

PERSPECTIVE B — THIRD-PERSON COURT VIEW.

The camera shows:
- Player avatar.
- Virtual racket.
- Opponent.
- Court.
- Ball trajectory.
- Important movement.

The third-person camera should behave like a professional sports-game camera.

Support:
- Behind-player view.
- Side court view.
- Optional broadcast-style camera.

Provide smooth camera switching during a match.

The camera must never obscure important ball movement.

==================================================
07. WEBCAM ACCESS AND PRIVACY
==================================================

Create a professional camera permission system.

Use the browser's standard MediaDevices.getUserMedia API.

Important requirements:

- Ask for camera permission only after a clear user action.
- Do not activate the camera automatically.
- Request video only; microphone access is not needed.
- Allow camera selection where multiple cameras are available.
- Show a clear camera connection state.
- Show tracking status.
- Handle permission denial.
- Handle unavailable cameras.
- Handle camera disconnection.
- Allow the user to stop camera access.
- Stop all active media tracks when the session is ended.

Camera access must work on HTTPS or localhost.

Do not assume webcam access will work from an insecure HTTP deployment.

Official reference:
https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia

PRIVACY:

All hand detection must run locally inside the browser.

Do not upload webcam frames to a server.

Do not store raw camera recordings.

Do not transmit hand landmarks to external services.

Do not request unnecessary personal information.

The player must be told clearly that webcam access is being used for real-time gameplay.

Include a visible camera-off control.

==================================================
08. MEDIAPIPE HAND TRACKING ENGINE
==================================================

Use the official MediaPipe Tasks Vision package.

Package:

@mediapipe/tasks-vision

Official documentation:

https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker

https://developers.google.com/edge/mediapipe/solutions/vision/gesture_recognizer

Use HandLandmarker for primary motion tracking.

Configure:
- Running mode: VIDEO.
- Maximum tracked hands: 2.
- Appropriate confidence thresholds.
- GPU delegate where supported.
- Compatible CPU fallback.

The hand tracking system must obtain:

- Hand landmarks.
- World landmarks.
- Handedness.
- Detection confidence.
- Tracking confidence.

Use the 21-point hand skeleton produced by the model.

The tracking system must process live video frames.

Do not rerun inference unnecessarily when the video frame has not changed.

Use video-frame timestamps correctly.

Run inference independently from the game rendering loop.

Where supported, process computer vision in a Web Worker.

If worker-based processing is unavailable or unstable, use a throttled and optimized fallback.

Do not allow synchronous hand inference to freeze the game.

Render the 3D scene independently at its target frame rate.

Use adaptive inference rates according to available hardware.

Target stable and responsive hand tracking rather than blindly maximizing inference frequency.

==================================================
09. CUSTOM HAND GESTURE CLASSIFICATION
==================================================

Do not rely only on predefined gesture labels.

Implement a custom racket-grip classifier using hand landmarks.

Classify these states:

1. OPEN HAND.
2. GRIP PREPARATION.
3. CLOSED FIST.
4. ACTIVE RACKET GRIP.
5. SWINGING.
6. HAND OCCLUDED.
7. TRACKING LOST.
8. INVALID GESTURE.

Analyze:
- Finger curl.
- Thumb position.
- Fingertip-to-palm distances.
- Palm geometry.
- Finger joint angles.
- Wrist position.
- Hand orientation.

Create normalized geometric measurements so that grip detection adapts to different hand sizes and camera distances.

Use the Gesture Recognizer as an optional supporting signal, not the only source of truth.

Implement a state machine with hysteresis.

A grip must require stable confidence across multiple consecutive detections.

An open palm must release grip state only after the release threshold is confirmed.

Prevent rapid switching between GRIP and RELEASE due to noisy predictions.

The player should be able to hold a natural fist comfortably while swinging.

Do not require continuously reopening the hand between strokes.

==================================================
10. RIGHT-HANDED AND LEFT-HANDED PLAYER SUPPORT
==================================================

This feature is mandatory.

Automatically detect handedness using the MediaPipe handedness output.

Important:
The official MediaPipe documentation warns that handedness interpretation changes when a horizontally mirrored image is passed into the model.

Therefore:
- Track whether the input image is mirrored.
- Correct handedness interpretation.
- Keep visual camera mirroring separate from tracking coordinate logic.
- Validate the selected dominant hand.

Provide a calibration choice:

- Right-Handed.
- Left-Handed.
- Automatic Detection.

The calibration system must ask the player to raise one hand and confirm the result.

Do not blindly trust an ambiguous classification.

The player must be able to manually override handedness.

The same gameplay must work for right-handed and left-handed players.

Racket position, player-side placement, swing interpretation, and shot animation must adapt correctly.

==================================================
11. SINGLE-HAND AND TWO-HAND SYSTEM
==================================================

Implement three control profiles.

PROFILE A — SINGLE-HAND RACKET

The dominant hand controls:
- Racket position.
- Racket orientation.
- Swing velocity.
- Contact point.
- Shot direction.
- Spin gesture.

This must be the primary default mode.

PROFILE B — TWO-HANDED BACKHAND

The dominant racket hand controls the primary racket transform.

The opposite hand acts as a supporting hand for backhand strokes.

When the hands approach the expected supporting grip relationship, activate two-handed backhand assistance.

The supporting hand must not accidentally replace the primary racket hand.

PROFILE C — DUAL-HAND CONTROL

Use both tracked hands to help calculate:
- Racket grip orientation.
- Combined hand pose.
- Support stability.
- Backhand motion.

Provide a calibration procedure for this profile.

If one hand disappears, gracefully fall back to single-hand tracking where possible.

Do not instantly cancel the game when the supporting hand is temporarily occluded.

The user must be able to switch profiles before playing.

==================================================
12. HAND-TO-RA CΚET COORDINATE MAPPING
==================================================

Build a mathematically correct coordinate transformation system.

Convert normalized image coordinates and MediaPipe world coordinates into the virtual racket transform.

Use:
- Camera calibration.
- Handedness correction.
- Mirroring correction.
- Relative hand position.
- Palm orientation.
- Wrist orientation.
- Motion velocity.
- Swing acceleration.

Map:

Horizontal hand movement:
Racket lateral positioning.

Vertical hand movement:
Racket vertical positioning.

Hand depth:
Racket approach or distance control.

Palm rotation:
Racket face orientation.

Wrist and hand velocity:
Swing direction and speed.

Build a calibration procedure:

STEP 1:
Player stands or sits at the recommended camera distance.

STEP 2:
Player presents the dominant hand.

STEP 3:
Player closes the hand.

STEP 4:
System identifies the neutral grip position.

STEP 5:
Player moves hand left.

STEP 6:
Player moves hand right.

STEP 7:
Player moves hand upward.

STEP 8:
Player performs one controlled forehand movement.

STEP 9:
Player performs one controlled backhand movement.

STEP 10:
System calculates and stores calibrated thresholds.

Display a live calibration quality indicator.

Do not pretend to know absolute physical hand position with perfect accuracy from a single uncalibrated webcam.

Use relative calibrated coordinates where necessary.

==================================================
13. MOTION FILTERING AND LATENCY CONTROL
==================================================

This is critical.

Raw hand landmarks may be noisy.

Implement:
- Temporal smoothing.
- Adaptive filtering.
- Velocity estimation.
- Acceleration estimation.
- Tracking confidence thresholds.
- Confidence-based prediction.
- Jitter suppression.
- Occlusion recovery.

Evaluate a One Euro filter or another low-latency adaptive filtering method.

Do not oversmooth fast swings.

The racket must follow fast movements without visible delay.

Maintain:
- Stable grip.
- Responsive movement.
- Accurate strike timing.
- Minimal visual jitter.

Create a tracking telemetry panel for development builds.

Display:
- Hand detection confidence.
- Tracking latency.
- Current handedness.
- Active-hand count.
- Grip confidence.
- Racket velocity.
- Racket orientation.
- Inference frequency.

Hide the diagnostic panel during normal gameplay unless enabled.

==================================================
14. HOLOGRAPHIC RACKET SYSTEM
==================================================

Build an original high-quality 3D tennis racket.

The racket should consist of:

A. FRAME

An elegant racket head with realistic proportions.

B. HANDLE

A detailed ergonomic handle.

C. STRING BED

An accurately arranged network of horizontal and vertical racket strings.

D. HOLOGRAPHIC MATERIAL

- Luminous wireframe.
- Subtle energy gradients.
- Controlled emission.
- Translucent details.
- Fine highlights.
- Responsive lighting.

E. MOTION TRAILS

Display a short, elegant trail during a fast swing.

The trail must fade naturally.

F. IMPACT EFFECT

When the racket contacts the ball:
- Emit a precise contact pulse.
- Display a subtle energy ring.
- Produce an appropriate sound.
- Create a short visual vibration.
- Indicate the actual contact point.

The racket must be attached to the tracked hand through a mathematically defined 3D transform.

Do not replace the tennis racket with a floating unrelated graphic.

The racket geometry must remain stable when the player rotates the hand.

Provide traditional non-holographic racket appearance as an optional visual theme.

==================================================
15. TENNIS BALL PHYSICS
==================================================

Implement a genuine ball simulation.

This must not be a pre-scripted animation.

The ball needs a real 3D position, velocity, acceleration, angular velocity, collision state, and spin.

Use a stable fixed-timestep simulation.

Prefer deterministic physics updates and interpolation for rendering.

The ball model should reproduce plausible:

- Gravity.
- Air resistance.
- Magnus effect.
- Topspin.
- Backspin.
- Sidespin.
- Bounce.
- Surface friction.
- Net collision.
- Racket impact.
- Out-of-bounds behavior.

Implement a physically coherent flight model.

For example, consider:

Gravity:
F = m × g.

Drag:
A velocity-dependent opposing force.

Magnus force:
A force related to angular velocity and ball velocity.

Do not add forces without appropriate units and consistent parameters.

Use validated, tunable physical coefficients.

A tennis ball must not behave like a basketball or a floating sphere.

==================================================
16. RACKET-BALL COLLISION
==================================================

Implement accurate racket-to-ball collision.

A ball hit occurs only when:
- The virtual racket is active.
- The ball intersects the racket's collision region.
- The racket is moving with sufficient relative velocity.
- The contact state is valid.

Use:
- Racket-face plane.
- Racket-face bounds.
- String-bed collision region.
- Relative velocity.
- Racket-face orientation.
- Contact-point offset.
- Racket swing direction.

Use swept collision or equivalent continuous collision detection where appropriate to prevent fast-swing tunneling.

The racket face determines:
- Ball direction.
- Launch elevation.
- Spin.
- Relative shot power.

A fast swing must not automatically produce a perfect shot.

Correct timing and face orientation must matter.

Create an appropriately sized sweet spot.

Off-center contact should produce different and less controlled results than central contact.

Implement readable feedback:
- Perfect contact.
- Good contact.
- Late contact.
- Early contact.
- Weak contact.
- Mishit.

==================================================
17. TENNIS SHOT RECOGNITION
==================================================

Implement these shot categories.

FOREHAND:
A movement across the player's dominant side and forward strike path.

BACKHAND:
A movement across the opposite side and controlled racket-face rotation.

TOPSPIN:
A forward swing with an upward component and suitable racket-face orientation.

SLICE:
A controlled high-to-low or angled swing profile.

FLAT SHOT:
A relatively direct forward strike with limited vertical brushing.

LOB:
A swing with a strong upward trajectory component.

DROP SHOT:
A low-energy controlled hit with a soft velocity profile.

VOLLEY:
A correctly timed strike before the ball bounces, when the racket intersects the appropriate area.

SMASH:
A downward striking movement against a sufficiently high ball.

SERVE:
A dedicated overhead movement following the serving ball toss.

Each shot classification must use the actual measured movement and racket orientation.

Avoid classifying all leftward and rightward movements as the same type.

Add a debug shot-classification display.

==================================================
18. SERVE AND RALLY SYSTEM
==================================================

Implement a complete serve sequence.

The player must:
- Enter the correct serving position.
- Start the serve.
- Toss the ball.
- Perform an overhead racket swing.
- Strike at an appropriate point.
- Land the serve inside the correct diagonal service box.

Support:
- First serve.
- Second serve.
- Fault.
- Double fault.
- Let according to applicable rules.
- Service-side alternation.
- Correct server rotation.

Do not automatically score a successful serve merely because a swing occurred.

The ball trajectory must determine whether the serve is valid.

The opponent must perform its own serving actions through a functional AI serving system.

==================================================
19. REAL TENNIS SCORING
==================================================

Implement recognized tennis scoring.

Points:
- Love.
- 15.
- 30.
- 40.
- Deuce.
- Advantage.
- Game.

Sets:
- Appropriate game count.
- Two-game margin.
- Tiebreak where required.

Matches:
- Configurable best-of-one.
- Best-of-three.
- Short practice match.

Support:
- Service order.
- Service sides.
- Tie-break service rotation.
- Game transitions.
- Set transitions.
- Match winner.

Implement:
- Ball in.
- Ball out.
- Net fault on serve.
- Double bounce.
- Failure to return.
- Wrong service box.
- Other essential tennis point outcomes.

Create an optional arcade scoring mode for quicker sessions.

The default mode should use real tennis scoring behavior.

All scoring state must be synchronized with the ball and court simulation.

Use official ITF rules as the source for match logic.

==================================================
20. COMPUTER OPPONENT — THREE DIFFICULTY LEVELS
==================================================

Implement a full autonomous opponent.

The opponent must have its own:
- Virtual player body.
- Racket.
- Movement.
- Shot selection.
- Swing animations.
- Ball contact.
- Defensive behavior.
- Offensive behavior.

The AI must predict the ball's future landing point.

It must calculate:
- Travel time.
- Reachable position.
- Available shot choices.
- Optimal contact time.
- Safe return trajectory.

DIFFICULTY 1 — EASY

Characteristics:
- Slower reactions.
- Simple shot selection.
- Lower directional accuracy.
- More generous reach assumptions.
- Occasional natural errors.
- Friendly rally behavior.

DIFFICULTY 2 — MEDIUM

Characteristics:
- Reasonable anticipation.
- Better placement.
- Basic topspin and slice.
- More consistent returns.
- Strategic court positioning.

DIFFICULTY 3 — HARD

Characteristics:
- Faster tactical responses.
- Better anticipation.
- More precise placement.
- More advanced shot selection.
- Intelligent defensive recovery.
- Appropriate use of topspin and variation.

The difficulty must modify real decision-making parameters.

Do not create artificial difficulty by giving the opponent impossible speed or allowing it to predict the player's hidden future movements.

The opponent must operate using the actual visible game state.

Implement distinct AI configurations.

==================================================
21. PLAYER MOVEMENT AND FOOTWORK
==================================================

Hand tracking controls the racket.

But the hand camera alone does not reliably measure the player's complete movement around a tennis court.

Therefore implement two complementary footwork systems.

SYSTEM A — SMART POSITIONING ASSIST

The game intelligently repositions the virtual player within the court to reach a playable contact point.

This is the default mode.

It must not automatically execute every shot.

The player's hand movement still determines the actual racket swing and shot result.

SYSTEM B — OPTIONAL BODY MOVEMENT

Where the webcam framing permits, offer optional body tracking using MediaPipe Pose Landmarker.

Features:
- Upper-body orientation.
- Shoulder movement.
- Lateral weight shifting.
- Basic player movement.
- Center-of-body displacement.

The body movement system must be optional.

Provide a calibration test.

Do not force full-body tracking on users whose webcam cannot see the required body landmarks.

Also provide keyboard fallback:

A / D:
Move left and right.

Optional arrow keys:
Alternative lateral movement.

The game must remain playable without body tracking.

==================================================
22. PLAYER ANIMATION
==================================================

Create a high-quality virtual tennis player.

Animations must include:
- Idle stance.
- Ready position.
- Forehand.
- Backhand.
- Serve.
- Smash.
- Volley.
- Recovery.
- Lateral movement.
- Step adjustments.
- Celebration.
- Defeat.

Synchronize animations with racket contact.

Do not trigger an unrelated tennis animation for every detected hand swing.

The virtual racket must correspond to the hand-tracked racket orientation.

Use a smooth animation state machine.

==================================================
23. THREE-DIMENSIONAL STADIUM ENVIRONMENTS
==================================================

Create at least three tennis environments.

ARENA 01 — GRAND ARENA

- Large professional tennis stadium.
- Spectator stands.
- Realistic lighting.
- Court perimeter.
- Score display.
- Stadium ambience.

ARENA 02 — SUNSET COURT

- Outdoor court.
- Sunset lighting.
- Atmospheric sky.
- Natural shadows.
- Landscape surroundings.

ARENA 03 — NIGHT CHAMPIONSHIP

- Night lighting.
- Professional court illumination.
- Dramatic atmosphere.
- Subtle reflections.
- Tournament presentation.

All arenas must be playable.

Avoid environments that look like simple colored planes.

Create realistic:
- Court materials.
- Net materials.
- Seating.
- Stadium geometry.
- Environmental lighting.
- Background depth.

Use level of detail for distant spectators.

Do not generate excessive independent high-detail human models.

==================================================
24. WEATHER AND COURT CONDITIONS
==================================================

Create optional weather conditions where appropriate.

Support:
- Clear.
- Cloudy.
- Light rain ambience as a visual mode outside active play.
- Warm sunset.
- Evening.
- Night.

Different court surfaces should change ball behavior.

Implement controlled parameters for:

HARD COURT:
More consistent bounce.

CLAY:
Slower court speed and different bounce/friction.

GRASS:
Faster court behavior and lower bounce characteristics.

Do not exaggerate these differences.

Maintain plausible tennis movement and trajectory.

Weather must never randomly make competitive ball physics unfair.

==================================================
25. GAME DIFFICULTY AND PROGRESSION
==================================================

In addition to the three AI difficulty levels, create game progression.

Possible systems:
- Beginner tutorial.
- Serve training.
- Forehand accuracy.
- Backhand consistency.
- Spin training.
- Volley challenges.
- Target practice.
- Rally challenges.
- Match progression.
- Performance records.

Track:
- Total points.
- Match wins.
- Match losses.
- Unforced errors.
- First serve percentage.
- Serve success.
- Forehand accuracy.
- Backhand accuracy.
- Average rally length.
- Maximum rally length.
- Shot placement accuracy.

Only record statistics that are actually measured.

==================================================
26. MINIMAL USER INTERFACE
==================================================

The design must respect the user's preference for minimal on-screen controls.

During gameplay, show only:

- Score.
- Opponent difficulty.
- Camera perspective.
- Hand tracking status.
- Holographic racket.
- Short contextual feedback.

Create one small settings overlay.

Do not show large permanent menus.

Main menu:
- Play.
- Practice.
- Calibration.
- Settings.

During matches:
- Pause.
- Restart match.
- Switch camera perspective.

All other settings should remain hidden until requested.

==================================================
27. ADVANCED HOLOGRAPHIC VISUAL DESIGN
==================================================

Create a distinctive futuristic holographic identity.

RACKET DESIGN:

- Luminous geometric racket frame.
- Detailed luminous strings.
- Visible string intersections.
- Elegant transparent handle.
- Controlled emission.
- Subtle color variation.
- Accurate racket dimensions.
- Responsive orientation.

Possible visual effects:
- Blue and cyan light trails.
- Fine energy particles.
- Contact pulses.
- Motion-sensitive string illumination.

The effect must remain readable.

Do not cover the tennis ball with oversized visual effects.

The racket must appear to be a functional physical tennis object, not simply a decorative hologram.

==================================================
28. SOUND AND HAPTIC FEEDBACK
==================================================

Create original audio.

Include:
- Ball-racket impact.
- Ball bounce.
- Net contact.
- Court footsteps.
- Player movement.
- AI movement.
- Serve sound.
- Crowd atmosphere.
- Score announcement.
- Point winner.
- Match victory.
- Interface sounds.

The sound must be spatialized where appropriate.

The racket impact must be synchronized with actual ball contact.

Do not play a successful hit sound when no collision has occurred.

Create separate:
- Master volume.
- Effects volume.
- Ambient volume.
- Music volume.

==================================================
29. CAMERA PRIVACY AND DATA SECURITY
==================================================

The camera is a user-controlled local input device.

Do not upload:
- Raw frames.
- Facial images.
- Hand images.
- Hand landmark data.
- Any unnecessary biometric information.

Run hand inference locally.

Package model files and WASM files with the application or make them locally cacheable.

Do not make the game dependent on an external CDN during active gameplay.

Camera access must be visibly controllable.

When the player ends the session:
- Stop MediaStream tracks.
- Stop frame processing.
- Release hand model resources where appropriate.
- Release rendering resources that are no longer required.

Do not keep the camera active after the game is closed.

==================================================
30. TECHNICAL ARCHITECTURE
==================================================

Use:

Frontend:
React + TypeScript + Vite.

3D:
Three.js.

Hand Tracking:
@mediapipe/tasks-vision.

Game Physics:
A fixed-timestep custom tennis simulation or a verified compatible real-time physics library.

Rendering:
WebGL2 baseline.

Optional:
WebGPU when supported and successfully tested.

Testing:
- Vitest.
- Playwright.
- Computer vision calibration tests.
- Deterministic physics tests.
- Browser performance profiling.

Suggested project structure:

RALLYFLOW/

    package.json
    package-lock.json
    tsconfig.json
    vite.config.ts
    index.html
    README.md
    CHANGELOG.md

    public/
        models/
        textures/
        audio/
        fonts/
        icons/
        mediapipe/
            wasm/
            models/

    src/
        app/
        components/
        game/
            core/
            camera/
            tennis/
            physics/
            racket/
            ball/
            court/
            player/
            opponent/
            scoring/
            animation/
            audio/
            environments/
        vision/
            HandTracker.ts
            GestureClassifier.ts
            HandednessResolver.ts
            HandCalibration.ts
            MotionFilter.ts
            RacketPoseSolver.ts
            TrackingWorker.ts
        controls/
        ui/
        settings/
        storage/
        workers/
        tests/
        utils/

    docs/
        ARCHITECTURE.md
        GAME_DESIGN.md
        TRACKING_DESIGN.md
        PHYSICS_DESIGN.md
        PRIVACY_REPORT.md
        TEST_REPORT.md
        PERFORMANCE_REPORT.md
        IMPLEMENTATION_STATUS.md

Adapt structure when required, while keeping computer vision, rendering, gameplay, physics, and user interface separated.

Avoid monolithic scripts.

==================================================
31. TRACKING PERFORMANCE AND RENDERING PERFORMANCE
==================================================

Separate these update loops:

A. Camera video processing.

B. Hand landmark inference.

C. Motion estimation.

D. Racket transformation.

E. Tennis physics.

F. 3D rendering.

The camera inference must not run blindly at 60 FPS if the hardware cannot support it.

Use an appropriate inference rate.

The visual scene should use a separate render loop.

Use adaptive resolution and performance settings.

The default rendering target is 60 FPS on supported laptops.

Offer a 30 FPS fallback on weaker hardware.

Avoid:
- Uncontrolled memory allocations.
- Repeated object creation.
- Unnecessary shader compilation.
- Excessive transparent meshes.
- Excessive particles.
- Unnecessary model inference.
- Memory leaks.
- Accumulating video frames.
- GPU resource leaks.

Use Three.js InstancedMesh for repeated geometry where appropriate.

Dispose of unused textures, geometries, materials, and workers.

Monitor performance during real gameplay.

==================================================
32. CAMERA CALIBRATION AND USER EXPERIENCE
==================================================

Create an excellent initial setup flow.

STEP 1 — CAMERA CHECK

Detect whether a compatible camera exists.

STEP 2 — CONSENT

Request permission.

STEP 3 — HAND DETECTION

Ask the user to show one open hand.

STEP 4 — HANDEDNESS

Confirm right-handed or left-handed configuration.

STEP 5 — GRIP

Ask the user to close the hand.

STEP 6 — RACKET APPEARANCE

Show the holographic racket attached to the detected grip position.

STEP 7 — MOVEMENT TEST

Ask the user to move the racket left, right, up, and down.

STEP 8 — SWING TEST

Ask for a slow forehand and backhand movement.

STEP 9 — TWO-HAND TEST

Allow the user to demonstrate a two-handed backhand if required.

STEP 10 — FINAL CHECK

Show a tracking readiness indicator.

Do not start a match until tracking quality is sufficient.

Provide a calibration reset button.

The user must be able to skip optional features.

==================================================
33. ACCESSIBILITY AND FALLBACK CONTROLS
==================================================

The primary experience must use hand tracking.

However, if the camera is unavailable, the player should still be able to test the actual tennis game using keyboard or mouse controls.

Implement:
- Keyboard racket control.
- Mouse racket positioning.
- Keyboard swing input.
- Alternative movement controls.
- Camera sensitivity adjustments.
- Adjustable hand sensitivity.
- Adjustable smoothing.
- Adjustable grip threshold.
- Adjustable handedness.
- Reduced visual effects.
- Pause control.

Make clear when the application is using:
- Hand tracking.
- Keyboard fallback.
- Mouse fallback.

Never show camera tracking as active when no hand has actually been detected.

==================================================
34. SAFETY AND ERGONOMICS
==================================================

The game uses physical hand and arm movement.

Provide a brief pre-game safety message:

- Keep sufficient free space around your arms.
- Do not use a physical object as a racket.
- Avoid excessive or painful movements.
- Stop if uncomfortable.
- Ensure the laptop is on a stable surface.
- Do not strike the screen or device.
- Keep other people and fragile objects outside the swinging area.

Use comfortable swing ranges.

Do not require extreme movements.

Allow sensitivity adjustment.

==================================================
35. AUTOMATED TESTING
==================================================

Create an extensive testing framework.

HAND TRACKING:

Test:
- One hand.
- Two hands.
- Left hand.
- Right hand.
- Closed fist.
- Open palm.
- Grip stability.
- Hand occlusion.
- Motion jitter.
- Fast movement.
- Mirroring correction.
- Temporary tracking loss.
- Hand recovery.

Create synthetic landmark sequences and reference test clips for repeatable testing.

PHYSICS:

Test:
- Gravity.
- Ball flight.
- Bounce.
- Spin.
- Racket collision.
- Collision timing.
- Net impact.
- Court boundaries.
- Out detection.
- Serve.
- Ground contact.
- Extreme input values.

COMBAT-LIKE INPUT TESTS:

Test:
- Swing direction.
- Swing speed.
- Early hit.
- Late hit.
- Weak hit.
- Sweet spot.
- Two-handed backhand.
- Racket face orientation.

TENNIS GAME TESTS:

Test:
- Serve.
- Fault.
- Double fault.
- Rally.
- Point.
- Game.
- Deuce.
- Advantage.
- Set.
- Tiebreak.
- Match victory.

AI TESTS:

Test:
- Easy difficulty.
- Medium difficulty.
- Hard difficulty.
- Court positioning.
- Shot selection.
- Ball prediction.
- Rally continuity.

BROWSER TESTS:

Test:
- Chrome.
- Edge.
- Different window dimensions.
- Camera permission.
- Permission denial.
- Camera unavailable.
- Camera disconnection.
- Camera shutdown.
- Reduced performance fallback.
- WebGL disabled fallback.
- HTTPS deployment.

Do not mark physical webcam tracking as fully verified using synthetic tests alone.

Where actual camera hardware is unavailable to the development environment, document that limitation and provide an explicit real-device verification procedure.

==================================================
36. VISUAL QUALITY CONTROL
==================================================

Inspect the actual game at every stage.

Check:
- Racket geometry.
- String geometry.
- Ball size.
- Net position.
- Court proportions.
- Player appearance.
- Opponent movement.
- Stadium lighting.
- Material quality.
- Ball visibility.
- Impact effects.
- HUD readability.
- Camera framing.

Take screenshots of real application output for internal visual review.

Do not use concept images as evidence that the actual game scene has been implemented.

==================================================
37. DEVELOPMENT EXECUTION PLAN
==================================================

Implement the project in sequential quality gates.

PHASE 0 — ENVIRONMENT AUDIT

Inspect Node.js, npm, installed browsers, camera availability, GPU support, workspace, and development tools.

PHASE 1 — PROJECT FOUNDATION

Create the actual Vite, React, and TypeScript application.

Configure Three.js.

Verify that the 3D environment renders.

PHASE 2 — TENNIS COURT

Build a properly scaled 3D tennis court.

Implement the net, ground, boundaries, and camera.

PHASE 3 — HAND TRACKING

Integrate MediaPipe Hand Landmarker.

Verify single-hand and two-hand detection.

Build the grip classifier.

PHASE 4 — HOLOGRAPHIC RACKET

Implement:
- Hand-to-racket transform.
- Racket geometry.
- Holographic strings.
- Motion trail.
- Calibration.
- Racket orientation.

Verify real-time tracking with the webcam.

PHASE 5 — TENNIS PHYSICS

Implement the ball, gravity, spin, net collision, bounce, and racket contact.

Build tests proving the physical behavior.

PHASE 6 — PLAYABLE MATCH

Connect the hand-tracked racket to the ball.

Implement player movement assistance and basic AI opponent.

Create a genuine playable rally.

PHASE 7 — TENNIS RULES

Implement serving, scoring, faults, sets, and match completion.

PHASE 8 — AI DIFFICULTY

Complete Easy, Medium, and Hard opponents.

PHASE 9 — CAMERA MODES AND VISUALS

Complete first-person, third-person, stadium cameras, and environments.

PHASE 10 — ADVANCED GAMEPLAY

Implement:
- Two-handed backhand.
- Spin.
- Slice.
- Lob.
- Volley.
- Smash.
- Training.
- Statistics.

PHASE 11 — OPTIMIZATION

Improve camera inference, rendering, physics, and resource management.

PHASE 12 — TESTING

Execute the complete automated and manual QA plan.

Repair discovered defects.

PHASE 13 — DELIVERY

Prepare the runnable web application, source code, testing reports, and deployment documentation.

Do not stop after a plan or initial prototype.

==================================================
38. STRICT ACCEPTANCE CRITERIA
==================================================

[ ] Application launches correctly.

[ ] Three.js court renders.

[ ] Court dimensions are accurate.

[ ] Net geometry is correct.

[ ] Camera permission works.

[ ] Camera permission denial is handled.

[ ] MediaPipe initializes correctly.

[ ] One hand is detected.

[ ] Two hands are detected.

[ ] Left-handed configuration works.

[ ] Right-handed configuration works.

[ ] Grip detection works.

[ ] Grip release works.

[ ] Hand tracking has stable filtering.

[ ] Racket position follows the hand.

[ ] Racket orientation follows the hand.

[ ] Holographic racket appears correctly.

[ ] Racket strings render correctly.

[ ] Racket motion trail works.

[ ] Actual hand movement creates swings.

[ ] Ball physics work.

[ ] Racket-ball collision works.

[ ] Correct contact timing matters.

[ ] Different shot types work.

[ ] Serve works.

[ ] AI opponent serves.

[ ] AI returns the ball.

[ ] Easy difficulty works.

[ ] Medium difficulty works.

[ ] Hard difficulty works.

[ ] Two-handed backhand works.

[ ] First-person view works.

[ ] Third-person view works.

[ ] Tennis scoring works.

[ ] Match victory and defeat work.

[ ] Camera can be stopped.

[ ] No webcam frame is uploaded.

[ ] Keyboard fallback works.

[ ] Mobile-independent responsive interface works.

[ ] No major memory leaks remain.

[ ] Browser performance is measured.

[ ] Actual webcam testing has been completed where hardware is available.

[ ] All critical tests pass.

For each criterion assign:

PASS — implemented and verified.

PARTIAL — implemented but incompletely verified.

FAIL — broken.

BLOCKED — unavailable hardware, permissions, service, or external dependency.

Do not claim completion without evidence.

==================================================
39. FINAL DELIVERABLES
==================================================

Deliver:

1. Complete runnable web application.
2. Full TypeScript source code.
3. MediaPipe hand-tracking integration.
4. Holographic racket system.
5. Realistic 3D tennis court.
6. Tennis ball physics.
7. AI opponent.
8. Three difficulty levels.
9. One-hand and two-hand configurations.
10. Right-handed and left-handed support.
11. First-person perspective.
12. Third-person perspective.
13. Complete scoring system.
14. Calibration process.
15. Settings.
16. Audio.
17. Gameplay tests.
18. Camera privacy documentation.
19. Deployment configuration.
20. Verified run instructions.

Documentation:

README.md
ARCHITECTURE.md
HAND_TRACKING_DESIGN.md
CALIBRATION_GUIDE.md
RACKET_PHYSICS.md
TENNIS_RULES.md
PRIVACY_REPORT.md
TEST_REPORT.md
PERFORMANCE_REPORT.md
IMPLEMENTATION_STATUS.md
DEPLOYMENT_GUIDE.md
CHANGELOG.md

The README must contain exact installation and launch commands.

Example development workflow:

npm install

npm run dev

npm run typecheck

npm run lint

npm run test

npm run build

Use the actual scripts that exist in package.json.

Do not invent commands.

==================================================
40. FINAL MISSION
==================================================

Build RALLYFLOW — HOLO TENNIS as a complete, original, realistic, browser-based tennis experience.

The game must respond to actual hand movements from the user's laptop webcam.

The racket must be a genuine interactive three-dimensional object.

The ball must obey real gameplay physics.

The opponent must use intelligent tennis behavior.

The three difficulty levels must feel different.

Both right-handed and left-handed players must be supported.

Single-hand and two-hand modes must work.

The application must offer first-person and third-person camera perspectives.

The interface must remain minimal.

The graphics must be beautiful, coherent, and optimized.

The privacy model must be clear.

The application must be genuinely playable.

Do not fabricate hand tracking.

Do not substitute mouse control for the main gesture system.

Do not use scripted ball movement in place of physics.

Do not claim perfect hand tracking without actual testing.

Do not leave essential features as placeholders.

Make intelligent engineering decisions.

Implement and verify every stage.

BEGIN NOW.

FIRST:
Audit the actual environment and available development tools.

SECOND:
Build the 3D tennis court.

THIRD:
Implement real webcam hand tracking and the holographic racket.

FOURTH:
Connect actual hand motion to tennis physics.

FIFTH:
Build and verify the AI opponent.

SIXTH:
Complete all game modes and difficulty levels.

SEVENTH:
Test the real application using an actual webcam and supported browsers.

EIGHTH:
Deliver the complete source code and working web application.

PROJECT:

RALLYFLOW — HOLO TENNIS.

YOUR HAND IS THE RACKET.
YOUR MOVEMENT IS THE GAME.
PLAY TENNIS IN A NEW DIMENSION.