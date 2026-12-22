# Changelog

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
