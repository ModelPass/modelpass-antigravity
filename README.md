<p align="center">
  <img src="docs/banner.png" width="100%" alt="ModelPass for Antigravity">
</p>

<p align="center">
  <strong>简体中文</strong> &nbsp;·&nbsp; <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="docs/license-badge.svg" alt="Apache-2.0"></a>
  <a href="https://github.com/ModelPass/modelpass-antigravity/actions/workflows/check.yml"><img src="https://github.com/ModelPass/modelpass-antigravity/actions/workflows/check.yml/badge.svg?branch=main" alt="GitHub Actions"></a>
  <a href="package.json"><img src="docs/version.svg" alt="v0.2.0"></a>
</p>

# ModelPass for Antigravity

**在 Antigravity Desktop 里，把用量放到对话旁边。** 按 `Ctrl + Shift + U` 展开侧栏，查看当前会话用了多少上下文、各模型还剩多少额度，以及下一次重置时间。

浅色和深色主题使用同一套排版。增强版还支持长文本卡片、任务状态提示和阅读模式。

[**下载 ZIP**](https://github.com/ModelPass/modelpass-antigravity/archive/refs/heads/main.zip)　·　[快速上手](#快速上手)　·　[用量栏预览](docs/rail.png)　·　[窗口概览](docs/panel.png)

<p align="center">
  <img src="docs/compare.png" alt="同一段示例对话的浅色与深色预览。上方色点来自主题色板。" width="100%">
  <br><sub>同一段示例对话的浅色与深色预览。上方色点来自主题色板。</sub>
</p>

## 快速上手

解压后先用浏览器打开 [preview.html](preview.html) 切换配色。想看看用量栏，打开 [tests/window.html](tests/window.html)，点击「载入增强版」，在宽窗口按 `Ctrl + Shift + U`。演示数据固定，无需登录。

### 在对话中查看用量

![本机试验页的额度侧栏，使用模拟数据](docs/rail.png)

| 你想知道什么 | 查看位置 |
| --- | --- |
| 当前对话离上限还有多远？ | 侧栏中的上下文占比，以及宿主提供的轮次、输入和输出统计。 |
| 什么时候能继续使用某个模型？ | 模型额度分组中的可用比例与重置时间。 |
| 如何减少干扰？ | 按 `Alt + Shift + M` 打开概览，选择「舒展阅读」或「减少动效」。 |

侧栏依赖 Antigravity 提供的会话与模型字段。可见内容因版本、账号、窗口宽度而异。没有数据时不会估算额度。此包适用于桌面客户端，不提供 VSIX 扩展。

## 在 Antigravity 中启用

> **使用范围**　0.2.0 已在独立 Electron 模拟窗口验证加载、刷新与撤销。登录后的工作区、真实额度和长会话性能尚未验收。概览的消息计数只覆盖当前页面已渲染的用户消息。

准备 Node.js 22.14 或以上版本，解压后可以直接运行。保存工作，完全退出 Antigravity（包括托盘），并关闭其他主题工具。启动器会打开随机本机调试端口，同机程序可能借此读取或控制应用。仅在可信电脑上使用，不要转发端口。

| 模式 | Windows | 在项目根目录执行 |
| --- | --- | --- |
| 完整主题与 JS | `Launch.cmd` | `npm start` |
| 仅临时加载 CSS | `Lightweight.cmd` | `npm run start:lite` |
| 加载、自检并撤销 | `Verify.cmd` | `node scripts/session.mjs --launch --full --verify` |
| 只检查安装路径 | 在终端运行右侧命令 | `node scripts/session.mjs` |

在交互终端输入 `y` 确认。完整模式会运行本地 JS，调整样式、输入、粘贴与页面事件。脚本不会强制结束应用或改写 `app.asar`。

**退出与还原**　先保存草稿和长文本附件，再按 `Ctrl + C` 请求撤销。完全退出客户端才能关闭调试端口。出现输入法或粘贴异常时，用原图标重新打开，或改用轻量模式。

<details>
<summary>自检结果与常见问题</summary>

- 遇到首次使用引导页时，自检会提示并退出。普通启动最多等待 45 秒。客户端路径、版本或页面结构变化都可能影响匹配。
- `local-verification.json` 记录窗口识别、样式、核心、面板、性能模块、状态帧组与撤销结果。自检不记录对话正文或配额，也不测量长期性能。
- 找不到模型用量时，先确认客户端本身能显示这些指标。试验页中的百分比是样例值。

</details>

<details>
<summary>安装到用户目录、升级与回滚</summary>

解压后可直接运行。需要保留本地副本时，在源码根目录执行下表命令。更新时请从新版本的独立目录运行。可追加 `--home <已存在的测试目录>` 做隔离演练。

| 命令 | 操作 |
| --- | --- |
| `npm run install-theme` | 安装到 `~/.modelpass/modelpass-antigravity`，保留已有同名目录。 |
| `npm run update-theme` | 校验新构建，备份旧版并切换。 |
| `node scripts/manage.mjs undo` | 恢复更新前的备份。 |
| `npm run uninstall-theme` | 移出安装目录并保留备份。 |

### 可选的工作流提示词

先审阅 [prompts](prompts)。`node scripts/manage.mjs prompt-zh` 或 `prompt-en` 会备份并写入 `~/.gemini/config/GEMINI.md`。执行 `node scripts/manage.mjs prompt-undo` 可还原。卸载主题不会自动改写提示词。

</details>

## 修改主题与复测

从[基础色板](src/palette.json)、[窗口映射](src/host.css)、[增强样式](src/pass.css)、[概览面板](src/panel.js)和[模块清单](src/engine/manifest.json)开始。改完执行 `npm run build`，再执行 `npm run check`。运行中的增强版会检查本地构建版本，重新加载前请保存草稿。完整性清单用于发现构建不同步，无法认证发布者。

`npm run bench` 可以启动样例测试或显示试验页路径。开发环境有 Playwright Core 和 Chrome 或 Edge 时，可运行 `npm run bench -- --compare`。脚本在相同主题下交替开关 `40-selector-optimizer.js`，进行四组对照，每次预热 5 轮、采样 30 轮。结果只反映样例布局耗时。

## 许可与来源

ModelPass 开发和维护本项目，采用 [Apache License 2.0](LICENSE) 发布。具体改动和引用范围见[修改记录](CHANGES.md)，版权声明见 [NOTICE](NOTICE)。

---

<p align="center">
  <a href="https://github.com/ModelPass/modelpass-ui">ModelPass UI</a> &nbsp;·&nbsp; <a href="https://github.com/ModelPass/modelpass-codex">ModelPass for Codex</a>
</p>
