<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass for Antigravity">
</p>

<p align="center">
  <a href="README.md">简体中文</a> &nbsp;·&nbsp; <strong>English</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-antigravity/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-antigravity/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass for Antigravity

**Keep usage beside your conversation in Antigravity Desktop.** Press `Ctrl + Shift + U` to check context consumption, available model quotas and reset times when the client provides them.

The light and dark themes share a layout. Enhanced mode adds long-paste cards, task indicators and reading controls.

[**Download ZIP**](https://github.com/ModelPass/modelpass-antigravity/archive/refs/heads/main.zip)　·　[Quick start](#quick-start)　·　[Usage preview](docs/rail.png)　·　[Window overview](docs/panel.png)

<p align="center">
  <img src="docs/compare.png" alt="The same sample conversation in light and dark modes, with colors from the theme palette." width="100%">
  <br><sub>The same sample conversation in light and dark modes, with colors from the theme palette.</sub>
</p>

## Quick start

Extract the ZIP. Open [preview.html](preview.html) in a browser to switch palettes. To explore the usage panel, open [tests/window.html](tests/window.html), click **载入增强版** and press `Ctrl + Shift + U` in a wide window. The lab uses sample data and requires no sign-in.

### Follow usage while you work

![Usage rail in the local lab with simulated values](docs/rail.png)

| Question | Where to look |
| --- | --- |
| How much context remains? | The rail shows context usage, turn counts and input or output metrics when the client exposes them. |
| When can I use a model again? | Look for availability and reset times in the model quota groups. |
| How do I make reading easier? | Press `Alt + Shift + M` for reading mode and reduced motion. |

Available fields depend on the client, account and window size. The panel does not invent quota values. This package targets Antigravity Desktop and does not include a VSIX extension.

## Run in Antigravity

> **Compatibility**　Version 0.2.0 has passed mount, refresh and cleanup tests in isolated Electron fixtures. Signed-in workspaces, live account quotas and long conversations remain unverified. Message counts cover only the user messages currently rendered in the page.

Use Node.js 22.14 or later. Save your work, quit Antigravity completely including the system tray, and exit other theme tools. The launchers open a random loopback debugging port. Local processes could use it to read or control the app. Only run the code on a trusted computer. Never forward the port.

| Mode | Windows | From the project root |
| --- | --- | --- |
| Theme and JS | `Launch.cmd` | `npm start` |
| Temporary CSS only | `Lightweight.cmd` | `npm run start:lite` |
| Mount, check, remove | `Verify.cmd` | `node scripts/session.mjs --launch --full --verify` |
| Check install path | Use the command on the right | `node scripts/session.mjs` |

Confirm with `y` in an interactive terminal. Full mode runs local JavaScript that changes styles, input handling, paste behavior and page events. It leaves `app.asar` intact and does not force the client to quit.

**Restore the client**　Save drafts and in-memory attachments before pressing `Ctrl + C` to request cleanup. Quit the app completely to close the debugging port. If typing or pasting behaves unexpectedly, restart from the original icon or use CSS-only mode.

<details>
<summary>Verification and troubleshooting</summary>

- The self-check stops at the first-run setup screen. Regular launches wait up to 45 seconds. Changes to the install path or the app UI can prevent recognition.
- `local-verification.json` records workspace recognition, CSS, core, panel, performance module, status frames and cleanup results. It contains no conversation text or quota values. The check cannot establish a performance gain.
- Check that the app itself provides usage data. Percentages on the lab page are examples.

</details>

<details>
<summary>Local installation, updates and rollback</summary>

You can launch directly from an extracted copy. For an optional user installation, run the commands below in the source directory. Upgrade from a fresh copy. Append `--home <existing-test-folder>` for an isolated trial.

| Command | Result |
| --- | --- |
| `npm run install-theme` | Install to `~/.modelpass/modelpass-antigravity` and leave existing installations intact. |
| `npm run update-theme` | Verify a new build, back up the previous version and switch. |
| `node scripts/manage.mjs undo` | Restore the previous version. |
| `npm run uninstall-theme` | Move the installation to a backup. |

### Optional workflow prompt

Read [prompts](prompts) first. `node scripts/manage.mjs prompt-zh` or `node scripts/manage.mjs prompt-en` backs up and updates `~/.gemini/config/GEMINI.md`. Use `node scripts/manage.mjs prompt-undo` to restore it. Removing the theme leaves this file in place.

</details>

## Customize and test

Explore the [palette](src/palette.json), [host selectors](src/host.css), [enhanced styles](src/pass.css), [panel](src/panel.js) and [module manifest](src/engine/manifest.json). Run `npm run build` and `npm run check` after editing. Save drafts before reloading. The integrity manifest detects build differences but cannot verify publisher identity.

`npm run bench` runs the fixture or prints its path. With Playwright Core and Chrome or Edge available, `npm run bench -- --compare` toggles `40-selector-optimizer.js` across four pairs of runs with the same CSS. Each run warms up five times and samples 30 layouts. These results describe the sample page only.

## License and credits

ModelPass develops and maintains this project under the [Apache License 2.0](LICENSE). See [CHANGES.md](CHANGES.md) for modifications and incorporated material, and [NOTICE](NOTICE) for copyright notices.

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-ui">ModelPass UI</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
