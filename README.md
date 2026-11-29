# agent-test

智能体 / 大模型能力测试合集。用一组经典、直观的任务横向对比不同模型的实际输出效果,按「大类栏目 → 模型版本」归档,可在线查看。

🔗 在线地址:https://agentest.shimiao.work

> 导航页(首页 + 栏目页)采用 Vercel 浅色设计语言,正文字体为思源黑 / Noto Sans SC Extra Light,整体风格偏优雅、简洁。所有页面共用一张样式表 `assets/site.css`,由 `build.mjs` 统一生成。栏目页卡片缩略图为各版本的真实渲染截图(如 `pelican-bicycle/thumbs/`)。

## 栏目

<!--category-stats:start-->

| 栏目 | 目录 | 考点 | 版本数 | 状态 | 最高分 |
| --- | --- | --- | ---: | --- | ---: |
| [鹈鹕骑车](pelican-bicycle/) | `pelican-bicycle/` | 经典的大模型创意基准 —— 让模型实现「一只骑自行车的鹈鹕」,考验空间想象与前端功力。 | 31 | Jev 已评分 | 97 |
| [水母漂浮](jellyfish-float/) | `jellyfish-float/` | 半透明材质的层叠、触手的柔体摆动,以及水下光线的衰减与散射。 | 11 | Jev 已评分 | 88 |
| [企鹅滑雪跳台](penguin-ski-jump/) | `penguin-ski-jump/` | 斜坡与腾空的抛物线、落地缓冲,以及 3D 相机跟随与投影阴影的实时变化。 | 13 | Jev 已评分 | 85 |
| [鲸鱼在城市上空游泳](whale-over-city/) | `whale-over-city/` | 超现实的尺度对比,以及鲸身与云层之间正确的前后遮挡(z 轴层叠)关系。 | 13 | Jev 已评分 | 81 |
| [大象走钢丝](elephant-tightrope/) | `elephant-tightrope/` | 重量感与平衡杆的配重、钢丝受力下垂的张力曲线,反差越大越见功力。 | 9 | Jev 已评分 | 86 |
| [章鱼打架子鼓](octopus-drummer/) | `octopus-drummer/` | 八条腕到各鼓件的合理分配与节奏协调 —— 最能拉开模型差距的难点。 | 10 | Jev 已评分 | 91 |
| [犀牛绕地球](rhino-orbit/) | `rhino-orbit/` | 环绕轨道的运动曲线、犀牛与地球的尺度关系,以及公转节奏的表达。 | 11 | Jev 已评分 | 86 |
| [狮子跳火圈](lion-fire-hoop/) | `lion-fire-hoop/` | 起跳到落地的抛物线轨迹、火圈的粒子效果,以及穿圈与落地时机的配合。 | 12 | Jev 已评分 | 66 |
| [太空飞车](roadster/) | `roadster/` | Roadster 车身还原、Starman 坐姿、地球与星空的光影,以及冷气推进/起降的物理表现。 | 9 | Jev 已评分 | 33 |
| [上海中心阻尼器](sht-tmd/) | `sht-tmd/` | 阻尼器构造按图纸还原(吊索/门架/斜撑/慧眼雕塑)、塔楼 120° 扭转,与摆振减振的工程物理。 | 6 | Jev 已评分 | 70 |
| [森林小屋](forest-cabin/) | `forest-cabin/` | 实木叠梁与石基座的构造还原、空间比例,以及光线穿过木构时的室内氛围。 | 1 | Jev 已评分 | 66 |

<!--category-stats:end-->

完整、自动生成的栏目统计见 [`CATEGORY-STATS.md`](CATEGORY-STATS.md)。

### 🦩🚲 鹈鹕骑车 (`pelican-bicycle/`)
经典 LLM 创意基准:实现「一只骑自行车的鹈鹕」。现有 31 个模型版本,栏目页为 Jev 评分排行榜。

| # | 版本 | 来源 / 说明 | 文件 |
| --- | --- | --- | --- |
| 01 | Gemini 3.8 Flash | 海岸飞车 | `gemini-3.8-flash.html` |
| 02 | GLM 5.3 Flash | 落日骑行 | `glm-5.3-flash.html` |
| 03 | GLM 5.3 | Three.js 3D | `glm-5.3-3d.html` |
| 04 | Tierflow-Pro 自动路由 | glm/qwen/ds | `tierflow-pro-router.html` |
| 05 | Tierflow-Pro 自动路由 | glm/qwen/ds · 3D | `tierflow-pro-router-3d.html` |
| 06 | MiMo 2.6 Pro | 小米 MiMo | `mimo-2.6-pro.html` |
| 07 | Qwen 3.8 Max | Tabbit · SVG | `qwen-3.8-max-tabbit.html` |
| 08 | Qwen 3.8 Max | Qoder WorkCN | `qwen-3.8-max-qoder.html` |
| 09 | DeepSeek 4.1 Flash | SVG 动画 | `deepseek-4.1-flash.html` |
| 10 | K2.8 Preview | 预览版 | `k2.8-preview.html` |
| 11 | K3 | 小浣熊 Raccoon | `k3-raccoon.html` |
| 12 | K3 | Crush | `k3-crush.html` |
| 13 | K3 | SVG 动画 · 鹈鹕兜风 | `k3-svg.html` |
| 14 | K3 | Three.js 3D 场景 | `k3-3d.html` |
| 15 | Claude Sonnet 5.5 | Tabbit | `sonnet-5.5-tabbit.html` |
| 16 | Claude Haiku 5.5 | Tabbit | `haiku-5.5-tabbit.html` |
| 17 | Muse Spark 1.3 | Muse | `muse-spark-1.3.html` |
| 18 | Space-Bunny | 匿名模型 | `space-bunny.html` |
| 19 | HY4 | 伪 3D 视角 · SVG 动画 | `hy4.html` |
| 20 | Gemma 4 | SVG 动画 | `gemma4.html` |
| 21 | GPT-6 | Luna · SVG 动画 | `gpt6-luna.html` |
| 22 | Ling 3.1 Flash | SVG 动画 | `ling-3.1-flash.html` |
| 23 | SenseNova 6.8 Flash | 商汤小浣熊 · SVG 动画 | `sensenova-6.8-flash.html` |
| 24 | Solar Mini 4 | SVG 动画 | `solar-mini-4.html` |
| 25 | Claude Opus 4.8 | SVG + SMIL 动画 | `opus-4.8.html` |
| 26 | GPT-5.6 Terra Ultra | SVG 动画 | `gpt5.6-terra-ultra.html` |
| 27 | LongCat 2.5 Preview | Three.js 3D | `longcat2.5-preview.html` |
| 28 | Gemini 4 Argon | Canvas 2D | `gemini4argon.html` |
| 29 | DeepSeek V4.1 Flash 261017 | SVG 动画 | `deepseek-4.1-flash-261017.html` |
| 30 | DeepSeek V4.1 Flash 261017 | Three.js 3D | `deepseek-4.1-flash-261017-3d.html` |
| 31 | Claude Opus 5.5 | SVG + SMIL 动画 | `opus-5.5.html` |

鹈鹕骑车栏目页已变为 **Jev 评分排行榜**:30 个已评分版本由 TypeSafe 的 System One 判定模型(`jev-1.13.0`)按 4 个加权维度打分 —— 鹈鹕还原 30 / 单车结构 25 / 骑行姿态 25 / 场景构图 20,合成 0–100 总分后降序排列,卡片带名次徽标、分数徽标与各维度迷你条。Claude Opus 5.5 尚未评分,暂列末位。详见下方「用 Jev 给版本打分」。

### 🦏 犀牛绕地球 (`rhino-orbit/`)
让模型实现「一头犀牛绕地球公转」。现有 11 个模型版本,技术方案自选(Three.js 3D、动画 SVG、Canvas 2D 混合),栏目页是 Jev 评分排行榜。

| # | 版本 | 来源 / 说明 | 文件 |
| --- | --- | --- | --- |
| 1 | K3 | SVG 动画 | `k3.html` |
| 2 | Gemini 3.8 Flash | Three.js 3D | `gemini-3.8-flash.html` |
| 3 | DeepSeek 4.1 Flash | Three.js 3D | `deepseek-4.1-flash.html` |
| 4 | GLM-5.3 | Three.js 3D | `glm-5.3.html` |
| 5 | Ling 3.1 Flash | Canvas 2D | `ling-3.1-flash.html` |
| 6 | MiMo 2.6 Flash | Three.js 3D | `mimo-2.6-flash.html` |
| 7 | GLM 5.3 Flash | SVG 动画 | `glm-5.3-flash.html` |
| 8 | Claude Opus 4.8 | Three.js 3D | `opus-4.8.html` |
| 9 | Qwen 3.8 Flash Next | Canvas 2D | `qwen-3.8-flash-next.html` |
| 10 | Agnes 3.0 Flash | Three.js 3D | `agnes-3.0-flash.html` |
| 11 | Gemini 4 Argon | Three.js 3D | `gemini4argon.html` |

犀牛绕地球使用一套该命题专属的评分维度 —— 犀牛造型 35 / 轨道运动 30 / 地球质感 20 / 场景氛围 15。按 `rhino-orbit/PROMPT.md` 的设计,这题**刻意不考写实尺度**(犀牛缩成小点会丢失细节、观感差),而是奖励抢眼、细节清晰的犀牛造型。由 `jev-score-rhino.mjs` 生成 `rhino-orbit/scores.json`,当前排行(满分 100):K3(86)> Gemini 3.8 Flash(84)> DeepSeek 4.1 Flash(82)> GLM-5.3 与 Ling 3.1 Flash(并列 76)> MiMo 2.6 Flash(74)> GLM 5.3 Flash(72)> Claude Opus 4.8 与 Qwen 3.8 Flash Next(并列 71)> Gemini 4 Argon(67)> Agnes 3.0 Flash(61)。靠前的版本几乎都胜在犀牛造型抢眼、细节清晰加上精致的地球与太空氛围(K3、DeepSeek、Gemini 的犀牛都做得又大又细);轨道运动项普遍偏弱 —— 多数版本把轨道画成清晰的倾斜椭圆,但很少表现出「近快远慢」的开普勒节奏。

> 第二批(K3、DeepSeek 4.1 Flash、Ling 3.1 Flash、MiMo 2.6 Flash、GLM 5.3 Flash、Qwen 3.8 Flash Next)是题目更新后新跑的一轮;与第一批重名的模型(Opus 4.8、GLM-5.3、Gemini 3.8 Flash)保留原来的版本,未覆盖。

### 🐘 大象走钢丝 (`elephant-tightrope/`)
让模型实现「一头大象走钢丝」。现有 9 个模型版本,技术方案自选(Three.js 3D、Canvas 2D、SVG 动画),栏目页为 Jev 评分排行榜。

| # | 版本 | 来源 / 说明 | 文件 |
| --- | --- | --- | --- |
| 01 | Gemini 3.8 Flash | Three.js 3D | `gemini-3.8-flash.html` |
| 02 | Nemotron 3 Ultra | Three.js 3D | `nemotron-3-ultra.html` |
| 03 | Tierflow-Pro | Three.js 3D | `tierflow-pro.html` |
| 04 | MiMo 2.6 Flash | Canvas 2D | `mimo-2.6-flash.html` |
| 05 | DeepSeek 4.1 Flash | Canvas 2D | `deepseek-4.1-flash.html` |
| 06 | Claude Opus 4 | SVG 动画 | `opus-4.html` |
| 07 | GLM 5.3 Flash | SVG 动画 | `glm-5.3-flash.html` |
| 08 | Ling 3.1 Flash | SVG 动画 | `ling-3.1-flash.html` |
| 09 | Gemini 4 Argon | Canvas 2D | `gemini4argon.html` |

### 🪼 水母漂浮 (`jellyfish-float/`)
让模型实现「一只在水中漂浮的水母」。现有 11 个模型版本,技术方案自选(Three.js 3D、Canvas 2D、CSS 动画),栏目页为 Jev 评分排行榜。

| # | 版本 | 来源 / 说明 | 文件 |
| --- | --- | --- | --- |
| 01 | Gemini 3.8 Flash | Three.js 3D | `gemini-3.8-flash.html` |
| 02 | Gemini 3.8 Flash | Three.js 3D · 25s | `gemini-3.8-flash-25s.html` |
| 03 | Gemini 3.8 Flash | Three.js 3D · 深海荧光 | `gemini-3.8-flash-bioluminescent.html` |
| 04 | DeepSeek 4.1 Flash | Three.js 3D | `deepseek-4.1-flash.html` |
| 05 | MiMo 2.6 Flash | Canvas 2D | `mimo-2.6-flash.html` |
| 06 | Claude Opus 4 | Canvas 2D | `opus-4.html` |
| 07 | GLM 5.3 Flash | Canvas 2D | `glm-5.3-flash.html` |
| 08 | Ling 3.1 Flash | Canvas 2D | `ling-3.1-flash.html` |
| 09 | Muse Spark | Canvas 2D | `muse-spark.html` |
| 10 | Tierflow-Pro | Canvas 2D | `tierflow-pro.html` |
| 11 | GPT-6 | Luna · CSS 动画 | `gpt6-luna.html` |

> 其中 3 个是 Gemini 3.8 Flash 的不同产出(基础版、25s 版、深海荧光版),都保留以作对比。

## 目录结构

```
.
├── index.html              # 首页：大类栏目导航（由 build.mjs 生成）
├── build.mjs               # 站点生成器：栏目/版本数据 → 首页 + 各栏目 index.html
├── jev-score.mjs           # Jev 评分脚本(鹈鹕骑车)：调用 System One 判定模型给版本打分
├── jev-score-rhino.mjs     # Jev 评分脚本(犀牛绕地球)：该命题专属维度
├── assets/
│   └── site.css            # 共享样式表（Vercel 浅色设计语言）
├── pelican-bicycle/
│   ├── index.html          # 栏目页：Jev 评分排行榜（卡片带真实截图 + 分数）
│   ├── scores.json         # Jev 评分结果（由 jev-score.mjs 生成，build.mjs 读取）
│   ├── thumbs/             # 各版本缩略图（渲染截图）
│   └── <model>.html        # 各模型版本页面
├── <其他栏目>/
│   └── index.html          # 空栏目：版本征集中占位页
└── CNAME                   # 自定义域名
```

## 新增一个模型版本

1. 把 HTML 文件放进对应栏目目录,命名为 `<厂商>-<型号>.html`。
2. 用无头 Chrome 渲染一张缩略图到该栏目的 `thumbs/<同名>.png`。
3. 在 `build.mjs` 里把该版本加进对应栏目的 `versions` 数组(`[slug, 名称, 说明]`)。
4. 运行 `node build.mjs` 重新生成页面。

## 新增一个大类栏目

1. 在 `build.mjs` 的 `categories` 数组里加一个栏目对象(slug / title / emoji / blurb / exam)。
2. 运行 `node build.mjs`,会自动生成栏目目录与「版本征集中」占位页,并刷新首页卡片。

## 用 Jev 给版本打分

栏目页的排行榜由评分脚本生成(鹈鹕骑车用 `jev-score.mjs`、犀牛绕地球用 `jev-score-rhino.mjs`),调用 TypeSafe 的 **System One 判定模型**(Jev)为每个版本打分。Jev 是纯文本判定模型,看不到图像,因此评分流程是:先用视觉子代理把每个版本的真实渲染结果写成**中立、客观的文字描述**作为 `state`,再交给 Jev 按各维度的 `criteria`(分级评分标准)给出校准后的分级分数。

- 维度与权重各栏目自定义:鹈鹕骑车为鹈鹕还原 30 / 单车结构 25 / 骑行姿态 25 / 场景构图 20;犀牛绕地球为犀牛造型 35 / 轨道运动 30 / 地球质感 20 / 场景氛围 15(刻意不考写实尺度)。每维取 `分数 / 满级` 得到占比,按权重合成后四舍五入为 0–100 总分。
- 输出各栏目目录下的 `scores.json`(含 `model`、`weights`、`dimLabels`、按总分降序并带 `rank` 的 `results`)。该文件只含评分结果,可安全提交。
- `build.mjs` 读取 `scores.json`:存在时把栏目页渲染成排行榜(名次 + 分数徽标 + 维度迷你条 + 方法论说明),首页卡片显示「Jev 已评分」。

重新评分 / 新增版本后再评分:

```bash
export TYPESAFE_API_KEY=<你的密钥>          # 仅放环境变量，切勿提交
NODE_USE_ENV_PROXY=1 node jev-score.mjs     # 需走本机代理时必须加这个环境变量
node build.mjs                              # 用新 scores.json 重新生成页面
```

> ⚠️ 本机 `fetch`(undici)默认不读代理环境变量,会被 TypeSafe 以 HTTP 451(区域限制)拒绝;必须用 `NODE_USE_ENV_PROXY=1` 让 Node 走 `http_proxy/https_proxy`。`TYPESAFE_API_KEY` 只能存在于环境变量,不要写进代码或提交到仓库。

