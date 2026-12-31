# VG Counter
**[中文试玩](https://vg-fight-table.rizen-mastun-8434.chatgpt.site/?lang=zh&via=github) · [日本語で試す](https://vg-fight-table.rizen-mastun-8434.chatgpt.site/?lang=ja&via=github) · [Open in English](https://vg-fight-table.rizen-mastun-8434.chatgpt.site/?lang=en&via=github)**

Free, unofficial power counter for **Cardfight!! Vanguard** at the table or over webcam. No sign-up or install.

[![An 8,000 boost brings the Vanguard to 21,000. Both players can see the column total.](https://vg-fight-table.rizen-mastun-8434.chatgpt.site/promo/en.jpg)](https://vg-fight-table.rizen-mastun-8434.chatgpt.site/?via=github)

On a fresh field, tap **0** on the Vanguard and choose **3**. Tap **＋** directly below it and choose **1**. The middle column now shows **21,000**.

- **中文**　点右上角双人图标，选「创建房间」。对手扫二维码或打开邀请链接，点「加入」就能看到双方数值。
- **日本語**　右上の二人のアイコンから「ルームを作成」。相手がQRコードか招待リンクを開き、「参加」をタップすると、お互いの盤面を確認できます。
- **English**　Tap the two-player icon and choose **Create room**. Your opponent scans the QR code or opens the invite link and taps **Join**. Both phones show both fields.

[实卡示例 · 使い方 · Walkthrough](https://github.com/RizenHNT/vg/issues/12)　·　[卡店桌牌 · 卓上カード · Print for locals (A4 PDF)](https://raw.githubusercontent.com/RizenHNT/vg/vg-table-cards/VG-table.pdf)

## Local build

A mobile-friendly Cardfight!! Vanguard tabletop counter, with Chinese, Japanese and English interfaces. It tracks six unit slots, power modifiers, critical, rest/stand state, energy, shield, soul, damage and remaining triggers. Data stays in your browser; this is a manual counter, not a rules engine.

## Use

- Tap **R +** on an empty rear-guard circle to call by grade. Tap a unit's power for the full editor. Turn start, Ride and Guard are on the field, and **Turn** opens the additional controls.
- The five triggers stay below the attack columns. Choose power first and critical second. The front-row shortcut skips empty circles and interceptors. Use the header arrows or Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z for up to 40 in-page play changes. The two choices on a critical trigger undo together. A new edit discards redo. A reload, preset change or match reset clears this temporary history. The saved match and separate last-game restore are independent.
- Tap a column total to show power and critical across the table. **Flip view** rotates the numbers. The latest attack keeps its boosters when the units rest and reflects subsequent drive bonuses. The readout makes no changes to the field.
- The guard calculator shares the attack input with the G area. It shows the extra shield needed against the current attack and hypothetical +10k and +20k increases, in 5k increments. These scenarios make no prediction about cards. Intercepts and hand shield already committed count toward defense. An empty attack field gives no estimate.
- **Keep screen on** is optional on supporting devices, only for the open page. Check the quick guide below the controls for gestures and shortcuts.

- Open Settings to **Install app**, share the link, or read the platform's installation steps. iPhone/iPad users can use Safari → Share → Add to Home Screen; Android/desktop users can use the browser's install menu.
- Open online once and wait for **Ready offline** in Settings. The six-slot counter then works offline, including reopening and saving a game. Browsers and installed home-screen apps may keep separate records; continue a game from the same entry point.
- An available update appears above the field. **Update & keep my save** applies it when you choose; an ongoing game is never reloaded automatically. The production save key is retained.

- Tap a unit, then tap **Power** or the smaller green **Shield** number to choose what the existing base/modifier controls edit. The selected number glows; the two values save independently. OT applies to power. Its sheet scrolls independently and closes using its top button, backdrop or Escape.
- Tap the grade badge for grade/power/shield shortcuts. G0/G1/G2 start at 5k shield as an editable shortcut; G2 enables Intercept automatically. Set values to match the actual card. Explicit shields from existing saves are retained.
- An Intercept unit displays shield along the side of its circle. Tap it for common base shields and custom input. Other grades show the badge after Intercept is enabled; the existing back-row override is retained. Intercept contributes base shield plus shield modifier, clamped to zero.
- **Turn Start** stands units and clears temporary power/shield modifiers, critical, attack history and the guard pool. It does not Ride or charge energy.
- **Ride next** advances the Vanguard through G3. Direct grade choices preview their printed-power shortcuts. Defaults for G0 through G4 are 6k (5k on R), 8k, 10k, 13k and 13k. The grade picker has an alternate G0 shortcut, and the settings panel lets you change the defaults. **Stride** at G3 adds 15k to the current heart's base, then restores the heart at turn end. Existing units and custom preset tables are preserved when the old factory defaults migrate. Use the energy controls at the actual Energy Generator timing; skip the first charge when required by its card text.
- **OT** toggles an additional 100,000,000 on the selected unit and preserves other modifiers. Apply card-specific additional effects manually.
- The compact field is followed by a match panel with damage/soul shortcuts, a manual timer and recent actions. **Turn Start** advances its turn counter. Timer state and actions stay on this browser.
- **End & reset** opens a confirmation dialog. Nothing clears until you check the confirmation and submit. **Restore last game** restores the complete previous game after a reload or while offline, including Intercept reservations, attack history and elapsed time. It asks before replacing a new game. Language, skin, grade presets and counter names survive a reset.
- Grade shortcuts include Griphogila G10/13k and Griphogila Vartex G11/18k with Twin Drive; additional ability effects remain manual modifiers. Custom grades up to 99 accept an optional printed power. Both ordinary Ride and Stride remain separate from these explicit shortcuts.
- Settings include three circuit palettes and a battle-effects switch. Calls, rides, attacks and triggers have short effects. System reduced motion is respected. OT uses colored luminous digits while keeping the original ring color and the dimmed appearance of rested units.
- Enter the opponent attack power to calculate guarding. Equal power hits; shield must make defense strictly higher. PG records a no-hit effect independently of shield; cancel restores the counter, while resetting defense ends the recorded battle.
- Back-row attack and multi-support are manual overrides for card effects. They do not validate whether your card has that ability.
- Remaining trigger counters are editable; the initial 4 critical / 4 draw / 3 front / 4 heal / 1 OT is only a sample distribution.

## Development

```sh
npm ci
npm run dev
npm test
```

Production CSS is generated locally using Tailwind, without the runtime Tailwind CDN. The committed `dist/` contains the production build. Regression tests exercise the built application in jsdom, including damaged old saves and guard equality.

The build creates `sw.js` from `pwa/sw-template.js`, with a content-derived cache version and a complete app shell. It caches only the calculator's entry page and local assets. Updates wait for the user's action; the preceding shell is retained for already-open tabs. No game data is sent to a server. Install icons are original vector artwork in `public/icons/app.svg`.

Browser checks run with Playwright. The mobile layout suite also exercises the new field controls at widths from 320 to 1440 pixels, rotated readouts, grouped undo, guard estimates, and a simulated screen wake lock. Run `node tests/mobile-layout.cjs`, `node tests/match-browser.cjs` `node tests/ring-browser.cjs`, `node tests/spell-browser.cjs` and `node tests/pwa-browser.cjs`. They cover layout, special grades, reset safety, complete offline undo, timer, effects, skins, locale rendering, installability, sharing and applying an update without losing the save. For a local Edge check, set `VG_BROWSER_CHANNEL=msedge`. The GitHub workflow installs its own Chromium test runtime.

## Rule references

- [Sunrise Egg](https://cf-vanguard.com/cardlist/?cardno=D-SD01%2F004), [Bastion Prime](https://cf-vanguard.com/cardlist/?cardno=D-BT04%2FSP10) and [Chronodragon Nextage](https://cf-vanguard.com/cardlist/?cardno=D-SS03%2F017) illustrate the starter, ordinary G4 and Stride shortcuts.
- [Griphogila official card](https://en.cf-vanguard.com/cardlist/?cardno=BCS2023%2FVGS04) — printed grade 10, power 13000 and Twin Drive.
- [Griphogila Vartex official card](https://cf-vanguard.com/cardlist/?cardno=D-BT13%2F016&expansion=254&view=text) — printed grade 11, power 18000 and Twin Drive.

- [Official comprehensive rules](https://cf-vanguard.com/howto/rule/) — hit determination §10.7.1.2; equality hits.
- [Official Over Trigger text](https://cf-vanguard.com/cardlist/?cardno=D-PR%2F001) — +100,000,000 for the turn, with card-specific additional effects handled manually.
- [Official energy timing Q&A Q10116](https://cf-vanguard.com/cardlist/?cardno=DZ-SS16%2F025) — Energy Generator resolves at the start of the Ride phase, before riding.
