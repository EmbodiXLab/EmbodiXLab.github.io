# Intelligence Lab — Monochrome Robotics

## 本地运行
安装 Node.js 22，进入项目根目录，运行 `npm install`、`npm run dev`，打开 http://localhost:4321 。正式构建使用 `npm run build`，预览使用 `npm run preview`。

## 发布到 GitHub Pages
1. 创建公开仓库 `USERNAME.github.io`（USERNAME 为 GitHub 用户名）。也支持普通项目仓库。
2. 将压缩包内全部文件上传至仓库根目录（包含隐藏的 `.github/workflows/deploy.yml`），默认分支 main。
3. Settings → Pages → Build and deployment → Source → GitHub Actions。
4. Actions 成功后访问 `https://USERNAME.github.io/`（项目仓库则加仓库名路径）。以后提交修改自动部署。

## 网页维护（无需 Markdown）
页面底部 Content editor 链接进入 `/editor/`。选择栏目，新增/修改/删除条目，保存本地草稿，下载对应 JSON 文件，替换 `src/data/` 中同名文件并提交。该编辑器没有登录或仓库写入功能；公开访问者只能编辑自己浏览器中的草稿。不要填写秘密或私人信息。清除浏览器存储会丢失草稿，请及时导出。

图片/视频选择文件后可下载清理过文件名的媒体，并得到相对路径；将文件上传到 `public/images/` 或 `public/videos/`，在条目的 image/video 字段填写对应路径。大型视频建议使用外部直接视频文件 URL，非视频平台观看页面。links 字段是 JSON 数组，如 `[{"label":"Paper","url":"https://example.com"}]`，请替换示例链接。正文为纯文本（换行保留），不是 Markdown 或 HTML。ID 必须唯一，使用小写英文、数字和连字符；更改 ID 会改变页面地址。order 控制排序，featured 控制首页展示。

## 目录
- src/data: site、research、projects、publications、people、news、join 的 JSON 数据。
- src/pages: 独立栏目及详情路由。
- src/components、src/layouts、src/styles: 组件和设计。
- public/images/robot.svg: 原创概念性机器人矢量图，可替换真实机器人照片（同步更新首页路径和说明）。

## 上线核对
实验室名称暂定；科研指标为 PI 自述，并非团队统计；项目包含研究方向、构想和稿件，未视为正式发布；论文与团队成员列表尚待补齐。未连接 GitHub、未部署。当前交付环境未安装 Astro，实际构建须在本地或 GitHub Actions 验证。

## 图片版本
public/images 下新增 7 张 WebP 概念图片，来自 AI 生成的视觉设计稿裁切。首页主图为工业机械臂，研究及项目图片为较小尺寸缩略图。它们并非真实实验照片。可在编辑器中替换 image 路径并导出 JSON，或直接替换文件。首页主图位于 public/images/hero.webp。
