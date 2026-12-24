# OUSIF 网站

> https://ousif.usys.fun/new/ 的源代码。手册和说明写在 Markdown 里，构建成静态网页，不需要数据库，也不从其他服务器加载任何内容。

## 内容在哪里改

| 要改什么 | 改哪里 |
| --- | --- |
| 设备手册 | [`../devices/`](../devices/README.md)，中英文一起改。网站直接使用这些文件，不另存一份。新型号的手册放进去，会自动出现在“型号手册”里 |
| 厂商信息表的 Word 版 | 改 `../devices/vendor-form*.md`，再运行 `npm run vendor-form` 重新生成 |
| 参考实现与部署、一致性测试、版本与路线图、设备智能体、保险、社区、下载 | [`pages/`](pages/) |
| 首页 | `src/home.mjs`：中文和英文共用一个结构，文字写在文件开头的 `TEXT` 里。从上到下是横幅和参考架构图、常用入口、关键数字、接口规则、三项成果、版本动态、设备生态、接入阶段、能力成熟度、按角色的入口和社区 |
| 首页的图标和设备图形 | `src/icons.mjs`，全部是页面内的 SVG |
| 接口页 | 由规范的 `openapi.yaml` 自动生成；中文说明在 `src/api-zh.mjs` |
| Profile 生成和校验工具 | `src/tool-page.mjs`、`src/profile-tool.mjs`。规则来自规范的 `device-profile.schema.json`；设备类型、接口类型和状态的选项来自 `../devices/profile-guide.md` 和 `../devices/state-fields.md` 的表 |
| 菜单、页头和页脚 | `src/layout.mjs` |
| 颜色和排版 | `src/site.css`，颜色按 [品牌说明](../BRAND.md) |

发布新版本后，改 `package.json` 里的 `ousif`：`release` 是版本号，`released` 是发布日期，`evidence` 是这个版本的测试结果，数字抄自发布页上的测试报告。页面上的版本号和数字会一起更新。同时在 `pages/roadmap.md` 的版本表里加一行，并更新 `src/home.mjs` 里 `TEXT` 的 `pill` 和 `releases`：最新版本的名称和要点、“接下来”和“更早的版本”，中文和英文各一份。规范的版本由 `package.json` 里的 `@ousif/protocol-spec` 固定。规范升级后，接口说明有变化的地方会让构建失败，并列出要更新的中文。

## 在自己电脑上看

需要 Node.js 24 或更高版本。

```bash
cd site
npm ci
npm test          # 构建到 dist/，并检查链接、锚点和搜索索引
npm run preview   # 打开 http://127.0.0.1:4173/
```

`npm test` 在每个 PR 里自动运行。页面之间都用相对链接，所以 `dist/` 放在任何路径下都能用。

## 上线

见[部署说明](deploy/README.md)。服务器上已有的 `documents/`、`examples/`、`skills/`、`content/` 不在本仓库里，上线脚本不会动它们。

## 许可

本目录的代码采用 [Apache-2.0](LICENSE)。文档内容采用仓库根目录的 CC BY 4.0，标志按[品牌说明](../BRAND.md)使用。
