# Token Action HUD WoD
- ![](https://img.shields.io/badge/Foundry-v12-informational) ![](https://img.shields.io/badge/Foundry-v13-informational) ![](https://img.shields.io/badge/Foundry-v14-informational)
- ![Downloads](https://img.shields.io/github/downloads/gioppoluca/token-action-hud-wod/latest/module.zip?color=2b82fc&label=DOWNLOADS&style=for-the-badge)
- ![Total Download Count](https://img.shields.io/github/downloads/gioppoluca/token-action-hud-wod/total?color=d1b124&label=Total%20Download)
- ![Forge Installs](https://img.shields.io/badge/dynamic/json?label=Forge%20Installs&query=package.installs&suffix=%25&url=https%3A%2F%2Fforge-vtt.com%2Fapi%2Fbazaar%2Fpackage%2Ftoken-action-hud-wod&colorB=448d34&style=for-the-badge)

Select a vampire or mortal to roll *Vampire: The Masquerade 5th Edition* actions without opening the character sheet. Target another token to ask for an opposed roll in chat.

**Foundry VTT 12–14** · **World of Darkness 5e** · English and Italian · [Installation](#installation)

## Making a roll

Click an action to open the WoD5e roll dialog with the dice pool filled in from your sheet. Add any modifiers and roll.

| What do you want to do? | Where to find it |
| --- | --- |
| Slip past a guard | **Physical → Stealth → Sneak Up** |
| Talk your way into a club | **Social → Deception → Fast Talk** |
| Win the Prince over in a debate | **Social conflict → Rivalry → Sway an Authority** |
| Find someone in hiding | **Mental → Perception → Detect Hidden** |
| Break free from a grapple | **Combat → Grappling → Escape Hold** |
| Feed after a successful bite | **Vampire → Bite and feeding → Feed after Bite** |

For a custom roll, start from **Attribute** or **Skills**. You can also roll a weapon from **Inventory** or a power with a dice pool from **Disciplines**.

**Looking up a rule?** Set **Tooltip Display** to **Full Tooltip** in Token Action HUD Core. Hover over an action to see its dice pool and V5 Corebook page.

## Opposed rolls

The bouncer checks the guest list. Your name isn’t on it. You tell him the Prince is expecting you.

### As the player

1. Keep your character selected and use Foundry’s target tool on the bouncer.
2. Click **Social → Deception → Fast Talk** and choose **Request opposition** for the bouncer.
3. Click **Continue** and roll **Charisma + Subterfuge**.

The roll sends a private chat request to the target’s player, or to the GM if no owner is online.

### As the Storyteller

Click **Choose response** in chat. If you’re playing both sides, open the whisper to yourself. You can leave the player character selected.

- **Roll** Composure + Insight if the bouncer has a full character sheet.
- On a simplified Storyteller character (SPC) sheet, choose a standard pool or a matching **Exceptional Dice Pool**. If the bouncer has Social 5 and Insight 7, choosing Insight gives you 7 dice.
- **Take half** gives you 3 successes from those 7 dice. This option is available to the GM for characters with no player owner.
- **Static difficulty** lets you set the number of successes the player needs.

Click **Send response**. If you chose a dice pool, finish the roll in WoD5e. Both rolls carry the same `Opposition · #` code in chat. Compare the results and apply any consequences at the table.

> The request is private. Each roll follows its own WoD5e visibility setting. If you want to keep the bouncer’s result secret, check the roll mode before rolling.

## Installation

1. From Foundry Setup, open **Add-on Modules → Install Module** and install [Token Action HUD Core](https://foundryvtt.com/packages/token-action-hud-core).
2. In the same window, paste the following address into **Manifest URL** and click **Install**.

   ```text
   https://github.com/gioppoluca/token-action-hud-wod/releases/latest/download/module.json
   ```

3. Open your World of Darkness 5e world. In **Manage Modules**, enable **Token Action HUD Core** and **Token Action HUD WoD**, then save.

## Common questions

**Can I roll without asking for a response?**

Yes. Clear your targets or choose **Roll without opposition**. If you have several targets, you can pick one opponent per roll.

**Why didn’t I get a target prompt?**

Select your own token and *target* the other one. Selecting both tokens won’t start a contest. A direct **Subterfuge** roll from Skills skips the prompt. Choose **Fast Talk** to request opposition.

**Can I use a different pool to resist?**

On a full character sheet, pick **Choose another pool in WoD5e**. For actions such as **Seduce**, the listed resistance pools are suggestions. The Storyteller decides which traits fit the scene.

**Why are all my actions under Predefined?**

Older layouts can group the actions together. Unlock the HUD to rearrange groups. **Reset Layout** in Core replaces your personal layout with the default.

---

[Report a problem](https://github.com/gioppoluca/token-action-hud-wod/issues) · [Releases](https://github.com/gioppoluca/token-action-hud-wod/releases) · [AGPL v3](LICENSE)

## Support
If you want to support this work
<a href="https://www.buymeacoffee.com/lucagioppo" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 60px !important;width: 217px !important;" ></a>