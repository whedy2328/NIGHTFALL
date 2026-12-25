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

Switch between Russian and English with **RU / EN** in the main menu, pause screen or settings. The choice is saved locally, independently of your run and profile.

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

## Boss fights

Each of the eight main bosses has two attacks. Red lines and marks lock in before impact. Move out of them, take cover from shots or dash through a volley. The first projectile parried during a dash cuts one second off your skill cooldown and fires a countershot if there is a visible target with a clear path. Further projectiles intercepted by that dash are also destroyed.

Pick up the star chest after a boss fight to collect its **echo**. The first echo equips automatically. You can switch between collected echoes in **Equipment**. One echo can be active at a time, and it modifies either your dash or your skill. The powers expire at the end of the run. The bestiary remembers discoveries. Eternal Night's echo is available in Endless and in the sandbox.

To practise, enable the sandbox from the main menu with **Ctrl + Shift + F8**. Start a run, pause and select **Boss practice**. The boss demonstrates both attacks of every phase while auto attacks are paused. The drill ends automatically, or you can stop it from the pause menu. It does not consume a wave or grant boss loot.

## Blacksmithing

Find a merchant marked **T** and press **E** to open the workshop. You can enchant worn gear, reforge a property or remove a curse even after all items have sold out. Reforging resets enchantments, including awakening.

Each level-up has a 1% chance to offer **Master Smith** (Мастер кузни). Choose this legendary card to use the workshop from Equipment (**I**) for the rest of the run and pay two fewer coins per service. Rerolling the same level gives no extra chance.

Merchant reforging costs 10, 16, 24 and 34 coins for the first four attempts on the same item. The price continues to rise. Removing a curse adds 4 coins. Reforging excludes the current property and rolls a tier first. Common, rare, epic and legendary properties have probabilities of 72%, 22%, 5% and 1%. Enchanting costs at least 28, 50 and 80 coins at the workshop. Item rank and property tier raise these prices.

## Equipment and exploration

Select one of five slots around the hero in Equipment. Each class has a starting weapon and two styles of looted weapons with distinct attack patterns. The off-hand slot modifies the active skill. The chain hook only damages a target when the head reaches it.

- Each biome area contains one waystone. Track the local stone on the map. Visit two to unlock travel for 12 coins plus 3 per 100 cells.
- Look for merchants and requests in villages and ruins, sanctuaries in forests and glaciers, and dangerous obelisks in cemeteries, ashlands and crystal caves.
- The Chronicler lives in the starting biome. His three-part quest grants a single rescue from death during the current run.
- Obelisks require defeating every wave before the timer expires. The final keeper guards 24 coins, a level of experience and an epic or legendary item.

## Requests

On the map, **Nearest quest** marks an unfinished request within 170 tiles. The marker shows the character and distance without revealing the terrain. Look for an exclamation mark above a character and interact to choose a job. Completed contacts turn gray.

- The Pilgrim offers 3 coins and 15% of a level for collecting supplies and bringing them back. Stay close to each bundle until the meter fills. Defending the camp for 18 seconds earns 8 coins, 30% of a level and a rare item.
- The Herbalist asks you to purify roots or avoid damage. The Lamplighter needs a beacon relay or help surviving a siege.
- The Star Keeper offers a timed hunt or a moving barrage inside the star circle. The Ranger asks for marked leaders or kills after a dash.
- There are also 18 rotating field objectives. The newest ones reward movement, ambushes, double kills and collecting crystals after a dash.

## Development

Current build: **12.5 — Эхо короны / Crown’s Echo**.

Run `node scripts/check.mjs` with Node.js 22 to validate HTML structure, static IDs and JavaScript syntax, then simulate movement, dash timing, boss patterns, parries, echoes, practice battles, progression, merchant transactions, smithing, hook collision, class equipment, travel, encounters, quests, language switching and sandbox isolation in memory. GitHub Actions runs the same checks on pushes and pull requests. These checks do not replace browser or device testing.

- [Report a bug](https://github.com/whedy2328/NIGHTFALL/issues/new/choose)
