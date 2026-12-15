# eight-steps-remotion

Remotion recreation of **「八步流程 · 巡游连线」** — 8 glowing green pill nodes strung along curved links in dark space, with the camera touring down the chain.

- 规格：**1920×1080 / 60fps / 450 帧 / 7.5s**，无音轨（参考片本身没有声音）
- 参考片：8 个节点 `Aroll → Broll → 动效 → 花字 → 音乐 → 音效 → 调色 → 输出`，节点为绿色渐变胶囊（2px 亮绿描边 + 外发光），节点之间用发光线连接；顶部 `CONTENT WORKFLOW` 衬线标题随镜头下潜淡出

![preview](docs/preview.jpg)

## 运行 / 渲染

```bash
npm install
npm run studio    # Remotion Studio，合成名 WorkflowTour
npm run render    # npx remotion render src/index.ts WorkflowTour out/workflow-tour.mp4
```

本机 Chrome 不在默认路径时追加：

```bash
npx remotion render src/index.ts WorkflowTour out/workflow-tour.mp4   --browser-executable="C:/Program Files/Google/Chrome/Application/chrome.exe"
```

## 结构

| 文件 | 作用 |
| --- | --- |
| `src/theme.ts` | 画布尺寸/帧率、配色、**8 个节点的世界坐标**、**相机关键帧**（`CAM`：`[t, cx, cy, scale]`） |
| `src/Film.tsx` | 相机采样、世界层变换、节点 3D 姿态（`rotateY` 由屏幕横向偏移决定）、贝塞尔连线、巡游光点、标题视差淡出 |
| `src/Root.tsx` | 合成注册（`WorkflowTour`） |

## 改内容

- 换节点文案：改 `theme.ts` 里 `NODES[].label`（`serif: true` 的节点用衬线斜体，中文节点用黑体）
- 改走位：同时改 `NODES[].x/y` 与 `CAM` 关键帧，相机应贴着节点链移动，节点间距约 320–380px
- 改配色：`COLORS` 与 `Film.tsx` 里胶囊的 `linear-gradient` 色标

## 说明

- 连线为三次贝塞尔（控制点带 0.34 的纵向偏移），跨节点曲率与参考片一致
- 参考片字体（Didot 风格衬线）本机没有，标题用 Georgia 近似；行内中文用微软雅黑
- 参考片无音轨，本工程同样不含音频
