# NIGHTFALL

**Survive the night. Build your power. Face the darkness.**

![Code quality](https://github.com/whedy2328/NIGHTFALL/actions/workflows/quality.yml/badge.svg)

An offline ASCII survival roguelite inspired by Vampire Survivors. Built with HTML, CSS and JavaScript in a single file.

## Play

**[Play NIGHTFALL online](https://whedy2328.github.io/NIGHTFALL/)**

The browser version updates through GitHub Pages. No installation required.

## Features

- Procedural world, eight biomes and dynamic events
- Weapon evolutions, synergies, bosses and permanent progression
- Tactical enemy AI
- Progressive feature discovery, compact mobile HUD and configurable visual effects
- Desktop, touch and gamepad controls
- Local saves and save export/import

## Controls

Move with WASD or the arrow keys. Combine two directions to move diagonally. Touch and gamepad sticks use the same eight facing directions. Weapons aim independently of movement and wait until a target is inside the camera view.

| Action | Default key |
| --- | --- |
| Dash or parry a projectile | Space or Shift |
| Hero skill | Q |
| Interact | E |
| Equipment | I |
| World map | M |
| Pause | Esc |
| Full screen | F11 |

Remap keys in Settings. **Ctrl + Shift + F8** toggles the temporary sandbox in this tab. Changing profiles reloads the game and ends the current run. Sandbox unlocks are separate from regular progress.

## Blacksmithing

Find a merchant marked **T** and press **E** to open the workshop. You can enchant worn gear, reforge a property or remove a curse even after all items have sold out. Reforging resets enchantments, including awakening.

Each level-up has a 1% chance to offer **Мастер кузни**. Choose this legendary card to use the workshop from Equipment (**I**) for the rest of the run and pay two fewer coins per service. Rerolling the same level gives no extra chance.

## Development

Current build: **12.2 — Мастерская**.

Run `node scripts/check.mjs` with Node.js 22 to validate HTML structure, static IDs and JavaScript syntax, then simulate movement, dash timing, combat, progression, merchant transactions, smithing and sandbox isolation in memory. GitHub Actions runs the same checks on pushes and pull requests. These checks do not replace browser or device testing.

- [Report a bug](https://github.com/whedy2328/NIGHTFALL/issues/new/choose)
