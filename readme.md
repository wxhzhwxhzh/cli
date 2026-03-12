# CLI Hub ⚡

一个简洁、现代的命令行速查工具，支持多分类浏览、一键复制、收藏和搜索。纯静态页面，无需后端，开箱即用。

![Static Badge](https://img.shields.io/badge/纯静态-无需后端-brightgreen)
![Static Badge](https://img.shields.io/badge/License-MIT-blue)

---

## 功能特性

- 🗂 **多分类命令库** — 涵盖 Git、NPM/PNPM、Docker、UV、Linux、SSH、SCP/rsync、tmux 共 8 大类
- 🔍 **实时搜索** — 按命令或描述关键词即时过滤，带防抖优化
- 📋 **一键复制** — 点击任意卡片自动复制命令到剪贴板
- ⭐ **收藏功能** — 收藏常用命令，状态持久化保存到 localStorage
- 🌗 **深浅主题** — 支持手动切换，自动跟随系统偏好
- 📱 **移动端适配** — 响应式布局，侧边栏可折叠

---

## 快速开始

项目为纯静态页面，直接用浏览器打开 `index.html` 即可运行，无需任何构建工具或服务器。

```bash
git clone https://github.com/yourname/cli-hub.git
cd cli-hub
open index.html   # macOS
# 或直接双击 index.html
```

如需本地服务器环境（解决部分浏览器剪贴板 API 限制）：

```bash
# 使用 Python
python3 -m http.server 8080

# 使用 Node.js
npx serve .
```

然后访问 `http://localhost:8080`。

---

## 项目结构

```
cli-hub/
├── index.html   # 页面结构与侧边栏入口
├── style.css    # 样式，含浅色/深色主题变量
└── app.js       # 命令数据、渲染逻辑、交互事件
```

---

## 添加自定义命令

打开 `app.js`，在 `commands` 数组中追加对象即可：

```js
{ cmd: "your command", desc: "命令描述", cat: "分类名" }
```

`cat` 字段对应侧边栏的分类 key，现有分类：`git` `npm` `docker` `uv` `linux` `ssh` `scp` `tmux`。

如需新增分类，还需同步更新：
1. `app.js` — `categoryTitles` 映射表
2. `index.html` — 侧边栏添加对应 `<button data-cat="...">`
3. `style.css` — 可选：为新分类图标添加颜色变量

---

## 技术栈

| 依赖 | 用途 |
|------|------|
| [jQuery 3.7](https://jquery.com/) | DOM 操作与事件处理 |
| [Font Awesome 6](https://fontawesome.com/) | 图标库 |
| [Fira Code](https://fonts.google.com/specimen/Fira+Code) | 命令等宽字体 |
| [Inter](https://fonts.google.com/specimen/Inter) | UI 正文字体 |

---

## License

MIT