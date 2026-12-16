# Installing & Updating Recruitment Factory

Choose the path that matches how you work.

---

## Option 1 — Non-Technical Recruiters (Browser, Zero Terminal)

Best for **Claude Cowork / Claude Desktop** users who want a personalized plugin with their own name, company, benefits, ATS, and LinkedIn / Sales Navigator settings.

1. Open **https://myk-d.github.io/recruitment-factory/** in your browser.
2. Fill in your details once (your data never leaves your browser — all rendering and ZIP packaging runs locally).
3. Click **Download `.plugin`** (or **Download Antigravity `.zip`**).
4. Drag and drop the `.plugin` file into **Claude Cowork / Claude Desktop → Plugins**.

### Updating later (1 click)
- Reopen **https://myk-d.github.io/recruitment-factory/** — your settings are already saved in your browser.
- When a new version is available, click **Download Updated `.plugin`** in the top banner and drop the new file into Claude.
- **If browser storage was cleared or you switched laptops:** click **Import `.plugin` or JSON** and select your previous `.plugin` file. Your settings are embedded safely inside it (no secrets) and restore automatically.

---

## Option 2 — Claude Code / Cowork Marketplace (Universal Plugin)

Best if you want automatic updates directly inside Claude without building a custom `.plugin`.

- **Claude Code:**
  ```text
  /plugin marketplace add myk-d/recruitment-factory
  /plugin install recruitment-factory@recruitment-factory
  ```
- **Claude Cowork / Desktop:** Add `myk-d/recruitment-factory` as a plugin marketplace and install **recruitment-factory**, or download `recruitment-factory.plugin` from [GitHub Releases](https://github.com/myk-d/recruitment-factory/releases).

---

## Option 3 — Agent-Guided Install (Paste into Claude Code or Antigravity)

Paste this prompt into **Claude Code** or **Antigravity**:

> Install `recruitment-factory` from `https://github.com/myk-d/recruitment-factory` following `INSTALL.md`.

### Steps for the agent

1. Clone the repository (or `git pull` if already cloned):
   ```bash
   git clone https://github.com/myk-d/recruitment-factory ~/recruitment-factory
   ```
2. Verify tests pass:
   ```bash
   npm --prefix ~/recruitment-factory test
   ```
3. Optional — link the `recruiterf` CLI globally:
   ```bash
   npm --prefix ~/recruitment-factory link
   ```
4. **For Antigravity:**
   - Universal plugin: copy `~/recruitment-factory/plugins/antigravity-recruitment-factory/` to `~/.gemini/config/plugins/recruitment-factory/`.
   - Custom company plugin: run `recruiterf setup` (opens browser form) or `recruiterf update <profile-dir> --install`.
5. **For Claude Code / Cowork custom builds:**
   - Run `recruiterf setup` to fill in the profile in the browser and download `<company>-recruiting.plugin`, or run `recruiterf update <profile-dir>` to regenerate all targets in `dist/`.
   - Note: Claude Desktop / Cowork requires the user to drag-and-drop the `.plugin` file (or click **Update** in the Plugins UI) for the final installation step.
