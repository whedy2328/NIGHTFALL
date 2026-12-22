# Changelog

## 10.14 — Performance Update

- Cache actor shadows and reduce repeated text state changes.
- Reduce optional XP glow, impact sparks, area-effect particles and local lights on mobile under load.

## 10.13 — Lighting & Atmosphere

- Add cached biome-colored ambient lighting and local glow for landmarks and XP.
- Soften the vignette and correct landmark world-coordinate conversion.

## 10.12 — Combat Effects

- Add directional projectile trails, hostile projectile outlines and impact sparks.
- Preserve low-quality ASCII rendering. Impact sparks currently depend on damage-number visibility.

## 10.11 — Enemy Identity

- Cache class-specific enemy silhouettes, palettes and damage flashes.
- Correct the player sprite's undefined hero reference.

## 10.10 — World Detail

- Cache terrain sprites with four deterministic variants, including trees, ruins, graves and crystals.
- Guard XP calculations against missing enemy kinds.

## 10.9 — Visual Overhaul

- Add layered actor silhouettes, shadows, animation and ground texture.

## 10.8 — Menu Cleanup

- Simplify home navigation and collapse secondary level-up actions.

## 10.7 — Progressive Discovery

- Gate menu features by survival and run milestones; retain legacy progression.

## 10.6 — Mobile HUD & Progression

- Compact touch HUD and controls; hide minimap by default on mobile.
- Increase XP requirements and reduce several proportional XP rewards.

Browser/device regression testing, performance measurements and deployment verification remain outstanding for these releases.

## 10.5 — Input & HUD Cleanup

- Use continuous joystick direction instead of eight digital directions.
- Align touch dash with current joystick direction.
- Release pointer capture on input reset.
- Remove redundant touch input and HUD wrappers.
- Skip unchanged meter width writes.

Browser and physical-device regression testing pending.

## 10.4 — Mobile Controls

- Trigger touch actions on pointer down, independently of joystick input.
- Lock the page viewport while preserving menu scrolling.
- Remove redundant compact HUD setting; adapt automatically.
- Link directly to the hosted game.

Physical-device testing pending.

## 10.3 — Code Cleanup

- Reduced redundant HUD updates and rendering wrappers.
- Optimized mobile minimap positioning.
- Removed persistent control hints.
- Corrected version labeling.

Browser testing remains outstanding.
