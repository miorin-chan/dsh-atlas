# DeepSeek Harness Atlas

[简体中文](README.zh.md)

DeepSeek Harness Atlas, a guide to the modular improvement plan for DeepSeek Harness (DSH).

This one installation brings two plugins together:

- [Universe](https://github.com/miorin-chan/dsh-atlas-universe) adds **Plugins → Universe**,
  where you discover features, manage plugins and check for compatible updates.
- [Profile](https://github.com/miorin-chan/dsh-atlas-profile) adds **Settings → Atlas**,
  where you adjust plugin preferences.

## Install from source

If you already installed Universe or Profile separately, uninstall them first.
Then run `pnpm install --frozen-lockfile` in this checkout and select this directory in **Plugins → Add plugin**.
Keep the directory in place while linked.

The bundle appears as **Modular Improvement Plan** in **Plugins**.
Its switch turns both plugins on or off, and its page has a switch for each one.

## Limits

- Universe shows Profile as disabled even while it runs, and does not check either plugin for updates.
  Update this bundle to update both.
- If you switch Universe off on the bundle's page, Profile offers to install it.
  Switch it back on there instead.
- If you installed separate copies after all, DSH refuses to uninstall them while this bundle is on.
  Disable this bundle, uninstall the copies, then enable it again.

[Project documentation](docs/README.md)
