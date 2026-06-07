# 古典智慧文库

这是一个可直接部署到 GitHub Pages 的静态网页。

现在包含两套互相独立的页面：

- `mobile.html`：专门给手机使用的阅读 App 版。
- `classics.html`：桌面网页版。
- `index.html`：自动判断设备，手机进入 `mobile.html`，电脑进入 `classics.html`。

## 发布到 GitHub Pages

1. 新建一个 GitHub 仓库，例如 `classics-library`。
2. 把本文件夹里的这些文件全部上传到仓库根目录：
   - `index.html`
   - `mobile.html`
   - `mobile.js`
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
