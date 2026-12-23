# 模块化改良计划

[English](README.md)

DeepSeek Harness Atlas，DeepSeek Harness（DSH）模块化改良计划的导览。

装这一个，就有了两个插件：

- [万物](https://github.com/miorin-chan/dsh-atlas-universe)：在「插件 → 万物」发现功能、管理插件、检查兼容的更新。
- [配置](https://github.com/miorin-chan/dsh-atlas-profile)：在「设置 → 模块化改良计划」调整插件偏好。

## 从源码安装

已经单独装过万物或配置的，先把它们卸载。
然后在本目录运行 `pnpm install --frozen-lockfile`，再从「插件 → 添加插件」选择本目录。
链接期间请保留该目录。

它在「插件」页显示为「模块化改良计划」。
卡片上的开关同时控制两个插件，详情页里可以逐个开关。

## 已知限制

- 万物会把运行中的配置标为「已停用」，也不检查这两个插件的版本。
  更新本插件即可同时更新它们。
- 在详情页停用万物后，配置会提示安装万物。
  请回到详情页重新启用，不必再装一份。
- 如果又单独装了万物或配置，本插件启用期间 DSH 不允许卸载它们。
  先停用本插件，卸载后再启用。

[项目文档](docs/README.md)
