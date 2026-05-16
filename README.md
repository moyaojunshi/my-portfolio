# 我的作品集

一个简单的个人作品集展示网站，支持展示博客、视频和演示文稿。

## 功能特性

- 📝 Markdown 博客渲染
- 🎬 视频嵌入展示
- 📊 PPT/演示文稿展示
- 🔍 按类型筛选
- 📱 响应式设计

## 部署到 GitHub Pages

### 1. 创建仓库

在 GitHub 上创建一个新仓库，然后：

```bash
cd my-portfolio
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

### 2. 启用 GitHub Pages

1. 进入仓库 **Settings**
2. 点击左侧菜单的 **Pages**
3. 在 **Build and deployment** 部分：
   - Source: 选择 **GitHub Actions**
4. 保存

### 3. 触发部署

推送代码到 `main` 分支后，GitHub Actions 会自动部署。

### 4. 查看部署状态

- 进入仓库的 **Actions** 标签页
- 点击最新的 workflow run
- 等待部署完成后，会显示部署的 URL

## 本地预览

直接用浏览器打开 `index.html` 即可预览。

## 自定义内容

- 修改 `js/main.js` 中的 `portfolioItems` 来添加/修改作品
- 在 `content/blog/` 目录下添加 Markdown 博客文件
