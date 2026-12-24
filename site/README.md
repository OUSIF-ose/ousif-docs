# OUSIF 网站

> https://ousif.usys.fun/new/ 的源代码。手册和说明写在 Markdown 里，构建成静态网页，不需要数据库，也不从其他服务器加载任何内容。

## 内容在哪里改

| 要改什么 | 改哪里 |
| --- | --- |
| 设备手册 | [`../devices/`](../devices/README.md)，中英文一起改。网站直接使用这些文件，不另存一份。新型号的手册放进去，会自动出现在“型号手册”里 |
| 厂商信息表的 Word 版 | 改 `../devices/vendor-form*.md`，再运行 `npm run vendor-form` 重新生成 |
| 部署、一致性测试、设备智能体、保险、社区、下载 | [`pages/`](pages/) |
| 首页 | `src/home.mjs`，首页的连接图在 `src/hub.mjs` |
| 接口页 | 由规范的 `openapi.yaml` 自动生成；中文说明在 `src/api-zh.mjs` |
| Profile 生成和校验工具 | `src/tool-page.mjs`、`src/profile-tool.mjs`。规则来自规范的 `device-profile.schema.json`；设备类型、接口类型和状态的选项来自 `../devices/profile-guide.md` 和 `../devices/state-fields.md` 的表 |
| 菜单、页头和页脚 | `src/layout.mjs` |
| 颜色和排版 | `src/site.css`，颜色按 [品牌说明](../BRAND.md) |

发布新版本后，改 `package.json` 里的 `ousif.release`，页面上的版本号会一起更新。规范的版本由 `package.json` 里的 `@ousif/protocol-spec` 固定。规范升级后，接口说明有变化的地方会让构建失败，并列出要更新的中文。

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
