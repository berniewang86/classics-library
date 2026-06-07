# 古典智慧文库

这是一个可直接部署到 GitHub Pages 的静态网页。

## 发布到 GitHub Pages

1. 新建一个 GitHub 仓库，例如 `classics-library`。
2. 把本文件夹里的这些文件全部上传到仓库根目录：
   - `index.html`
   - `classics.html`
   - `classics.js`
   - `manifest.webmanifest`
   - `service-worker.js`
   - `app-icon.svg`
   - `.nojekyll`
3. 打开仓库的 `Settings`。
4. 进入 `Pages`。
5. 在 `Build and deployment` 里选择：
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
6. 保存后等待一两分钟，GitHub 会给出一个网址。

手机访问这个网址后，可以在浏览器菜单里选择“添加到主屏幕”。
