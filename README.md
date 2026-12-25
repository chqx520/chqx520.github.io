# chqx520 的技术笔记

[博客](https://chqx520.github.io/) · [新建文章](https://github.com/chqx520/chqx520.github.io/new/main/content/posts) · [管理文章](content/posts/) · [上传图片](https://github.com/chqx520/chqx520.github.io/upload/main/static/images) · [发布状态](https://github.com/chqx520/chqx520.github.io/actions)

## 只用浏览器写作

1. 登录 GitHub，点击上方「新建文章」，填写英文文件名，例如 linux-pipes.md。文件名决定网址，发布后尽量保留。
2. 复制下面的模板，从第一行的三个短横线开始。替换标题、日期、简介、分类和标签。日期用当天或过去的日期。请保留数组格式。
3. 点击 Preview 检查 Markdown，再点 Edit 继续。这里显示 GitHub 排版，页首参数可能呈现为表格。站点目录、主题和公式以发布后的网页为准。
4. 点击 Commit changes，选择直接提交到 main，再确认。Actions 中 Publish blog 变绿后打开博客，必要时刷新。修改旧文时进入「管理文章」，点文件和铅笔，编辑并同样提交。
5. 保存草稿时将 draft 改为 true，发布时改回 false。公开仓库的历史、草稿和图片任何人都能读到，切勿提交隐私、密钥或未获准公开的题解。

````markdown
---
title: "替换为文章标题"
date: 2026-12-25
description: "一句话说明这篇笔记解决的问题。"
categories: ["学习笔记"]
tags: ["Linux", "Shell"]
draft: false
---

## 问题

在这里写正文。二至四级标题会生成目录。

## 示例

```bash
echo hello
```

行内公式 $a^2+b^2=c^2$，独立公式用两行双美元符号包围。

$$
\sum_{i=1}^{n}i=\frac{n(n+1)}{2}
$$
````

## 图片与分类

先在新标签页打开「上传图片」，拖入图片，例如 pipes-01.png，提交到 main。在文章里写 `![管道示意图](/images/pipes-01.png)`。GitHub 预览若不显示，检查仓库文件及大小写，在博客上验证。也可以将文章中的路径写成完整的 https://chqx520.github.io/images/pipes-01.png 以便 GitHub 预览已部署的图片。

建议每篇使用一个分类，如学习笔记、CTF WP、个人项目。标签可以有多个。分类与标签页自动生成。按 / 搜索正文。美元金额可写成反斜杠加美元符号。

## 维护

Hugo 版本、Linux 压缩包校验值和 Actions 版本在 .github/workflows/pages.yml。站点配置在 hugo.toml，模板在 layouts，样式在 static/style.css。无需安装 CMS 或配置个人令牌。发布失败可在 Actions 打开红色任务，先检查文章开头的引号、冒号后的空格和日期。修复后重新提交。恢复旧文可通过文件 History 找到旧版本，复制原文回当前版本再提交。
