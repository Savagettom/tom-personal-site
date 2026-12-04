# Tom Wang Personal Site

Tom Wang 的个人网站，中英双语，单页。首页的主角是一条双轨时间线：上面是自己做过的事，下面是做投资的经历，活动和文章是时间线上的点。

## 改内容

所有文字、日期和链接都在 `src/content.js`，改这一个文件就够了：

- `tracks`：时间线上的横杠。`track` 写 `build`（自己做）或 `invest`（做投资），`end` 写 `null` 表示还在进行。
- `events`、`writing`：时间线上的点，按日期自动落位，计数也是自动的。
- 每段文字可以是一个字符串，也可以是 `{ zh, en }`。

## 图片和 logo

照片在 `src/assets/images`，logo 在 `src/assets/logos`（统一处理成黑色透明底），都在 `src/content.js` 顶部引入。没有 logo 的条目用 `mark` 写一个字。

## 换头像

头像是 `src/assets/images/portrait.webp`：黑白抠像，底下一个出租车黄（`#ffb800`）的圆，背景透明，头顶略高出圆。换照片时导出同样结构的透明底图片（宽 520px 左右）替换这个文件即可。

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

网站由 Vite + React 构建，Vercel 从 `main` 分支自动部署到 [tomwang.me](https://tomwang.me)。

结构：`src/App.jsx` 是页面骨架，`src/components` 里是时间线、点阵头像和小组件，样式在 `src/styles.css`。
