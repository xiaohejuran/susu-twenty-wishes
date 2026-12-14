# 二十岁的生日贺卡

六幕互动贺卡，使用 React、Canvas 和 Web Audio。首次拆开礼物时开始播放原创音乐，顶部可以开关伴奏。

## 预览和更新

使用 Node.js 22。运行 `npm ci`、`npm run build` 和 `node verify.mjs`。双击 dist/index.html 或运行 `node preview.mjs`，在浏览器访问 http://127.0.0.1:4267/ 。

修改 public/content.js 中的姓名、祝福、图片路径和相片说明。照片保存在 public/photos，缩略图保存在 public/mini，头像在 public/art/portrait.webp。建议使用去掉位置和拍摄信息的 WebP 图片。路径以 ./ 开头，适配项目子目录。

GitHub Pages 发布源选择 GitHub Actions。推送到 main 后自动构建，检查页面资源，再发布 dist。可在 Actions 的 Publish birthday card 查看运行情况。不要直接编辑 dist，重新构建会覆盖生成的文件。

字体 Ma Shan Zheng 的许可见 public/art/OFL.txt。照片仅用于本贺卡，未经授权请勿转载。
