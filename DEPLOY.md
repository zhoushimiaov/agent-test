# 部署说明书 · DEPLOY

> 给接手本仓库的 AI / 协作者。按顺序照做即可，不要自行简化步骤。
> 最后核对时间：2026-12-18。

---

## 0. 先记住三件事

1. **三个部署目标互相独立**，推 GitHub ≠ 部署 Cloudflare Pages。
   | 目标 | 地址 | 触发方式 |
   |---|---|---|
   | GitHub Pages | https://agentest.shimiao.work | `git push` 到 `main` **自动**构建 |
   | Cloudflare Pages | https://zoo-test.pages.dev | **手动** `wrangler pages deploy`（未接 Git） |
   | Cloudflare Worker | https://zoo-jev.zhoushimiao.workers.dev | `worker/**` 变更会触发 CI，但**当前 CI 必然失败**（见 §3.3） |

2. **`index.html` 全是生成的，不要手改。** 根 `index.html` 与每个栏目下的 `index.html` 都由 `build.mjs` 产出。改内容 = 改 `build.mjs` 的数据 + 跑 `node build.mjs`。

3. **任何密钥都不进仓库。** `TYPESAFE_API_KEY` 只从环境变量读；`.env`、`.wrangler/`、`worker/node_modules/` 一律不提交。

---

## 1. 仓库基本事实

| 项 | 值 |
|---|---|
| 远端 | `https://github.com/zhoushimiaov/agent-test.git`（public） |
| 默认分支 | `main`（不要用 `master`） |
| 提交身份 | `zhoushimiaov <zhoushimiaov@users.noreply.github.com>` |
| 本地路径 | `H:\.agents\.zcode\test\agent-test` |
| 静态产物 | 根 `index.html`、`assets/`、`playground/`、`viewer/`、11 个栏目目录 |

栏目目录（新增栏目时这里会变）：
`pelican-bicycle` `jellyfish-float` `penguin-ski-jump` `whale-over-city` `elephant-tightrope`
`octopus-drummer` `rhino-orbit` `lion-fire-hoop` `roadster` `sht-tmd` `forest-cabin`

---

## 2. 推送 GitHub 的完整流程

### 2.1 提交前必做：先 fetch，再 rebase

这个仓库**常有其他会话/其他人同时提交**（历史上多次遇到远端领先、PR 合并）。直接 `git push` 会被拒。

```bash
cd "H:/.agents/.zcode/test/agent-test"

git fetch origin main
git log --oneline HEAD..origin/main    # 有输出 = 远端有新提交，必须先 rebase
git rebase origin/main
```

### 2.2 冲突处理（几乎必然发生在生成文件上）

冲突通常只出现在这些**生成文件**里：根 `index.html`、各栏目 `index.html`、`scores.json`、`build.mjs` 的版本数组。

处理原则：

- **`build.mjs` 的版本数组**：两边条目**都要保留**（不要二选一）。例如远端加了 `opus-5.5`、本地加了 `minimax-m4-3d`，结果是两条并存。
- **任何 `index.html` / `scores.json`**：不要手工合并。取任一侧让 rebase 通过，然后**重新生成**：

```bash
# 解决 build.mjs 冲突后：
node --check build.mjs
git add build.mjs
GIT_EDITOR=true git rebase --continue

# 然后无条件重新生成一遍（关键步骤，别跳过）
node build.mjs
```

`node build.mjs` 是幂等的：会重建所有栏目页、首页、并在每个版本页注入/刷新「返回首页」按钮。

### 2.3 提交

```bash
git add -A

# 提交前自查：确认没有密钥、没有 .wrangler、没有 node_modules
git status --short
git diff --cached --name-only | grep -Ei '\.env$|wrangler/|node_modules|TYPESAFE' && echo "!! 停，清理后再提交"

git -c user.name="zhoushimiaov" \
    -c user.email="zhoushimiaov@users.noreply.github.com" \
    commit -m "简短说明这次改了什么"
```

### 2.4 推送

```bash
git push origin HEAD:main
```

如果又被拒（远端在你 rebase 之后又有新提交）：回到 §2.1 再来一遍，**不要用 `--force`**。

### 2.5 推送后确认

```bash
# 1) 等 GitHub Pages 构建到你的提交
until [ "$(gh api repos/zhoushimiaov/agent-test/pages/builds/latest --jq .status)" = "built" ]; do sleep 5; done
gh api repos/zhoushimiaov/agent-test/pages/builds/latest --jq '{status,commit}'
# commit 应等于 git rev-parse HEAD

# 2) 抽验线上
curl -s -o /dev/null -w "%{http_code}\n" "https://agentest.shimiao.work/"
curl -s -o /dev/null -w "%{http_code}\n" "https://agentest.shimiao.work/<栏目>/"
```

`push` 到 `main` 会连带触发两个 workflow：

- **pages build and deployment** — GitHub Pages 自身构建，成功即上线 `agentest.shimiao.work`。
- **Agent Test Code Checks** — 语法/一致性检查，失败不阻断 Pages，但**必须看一眼**，失败要修。

---

## 3. 触发 Cloudflare 部署

### 3.1 关键前提：Cloudflare Pages 没有接 Git

`zoo-test` 项目的 **Git Provider = No**。因此：

> **`git push` 不会更新 zoo-test.pages.dev。** 必须手动执行下面的命令，否则 Pages 上永远是上次手动部署的旧版本。

### 3.2 Cloudflare Pages（静态站）

**必须先解决账号歧义**：这台机器上 wrangler 登录了 **两个** Cloudflare 账号，非交互模式下不指定 account 会直接报错 `More than one account available`。

```bash
export CLOUDFLARE_ACCOUNT_ID=99b3f22469a88bbd3abffceadc561362   # Zhoushimiao@gmail.com's Account
```

**不要直接部署仓库根目录**——`worker/node_modules` 有 156 MB，会被一起上传。先暂存纯净的静态产物：

```bash
cd "H:/.agents/.zcode/test/agent-test"

STAGE="$(mktemp -d)"
cp index.html "$STAGE/"
cp -r assets playground viewer "$STAGE/"
for d in pelican-bicycle jellyfish-float penguin-ski-jump whale-over-city \
         elephant-tightrope octopus-drummer rhino-orbit lion-fire-hoop \
         roadster sht-tmd forest-cabin; do
  cp -r "$d" "$STAGE/"
done
du -sh "$STAGE"      # 约 14 MB；如果上百 MB 说明拷错了东西
```

> 更稳妥的做法：只拷「含 `index.html` 的目录」，避免新增栏目后忘记同步列表。
> ```bash
> for d in */; do [ -f "$d/index.html" ] && cp -r "$d" "$STAGE/"; done
> ```

部署：

```bash
export CLOUDFLARE_ACCOUNT_ID=99b3f22469a88bbd3abffceadc561362
npx wrangler pages deploy "$STAGE" \
  --project-name zoo-test \
  --branch main \
  --commit-dirty=true
```

输出末尾会给一个预览 URL（形如 `https://fba9a0be.zoo-test.pages.dev`）和部署 ID。生产地址固定是 `https://zoo-test.pages.dev`。

**验证（注意 308）**：Pages 会把 `xxx.html` **308 重定向**到无扩展名的 `xxx`。浏览器无感，但用 curl 检查状态码**必须加 `-L`**，否则会误判成失败。

```bash
B=https://zoo-test.pages.dev
for u in "" "pelican-bicycle/" "roadster/" "sht-tmd/" "forest-cabin/" "playground/" "assets/site.css"; do
  printf "%-24s " "/$u"; curl -s -o /dev/null -w "%{http_code}\n" -L --max-time 25 "$B/$u"
done
# 单个版本页要跟跳转：
curl -s -o /dev/null -w "%{http_code} -> %{url_effective}\n" -L "$B/pelican-bicycle/<slug>.html"
```

部署完记得清掉临时目录：`rm -rf "$STAGE"`。

### 3.3 Cloudflare Worker（Jev 评分接口）

**现状：CI 是坏的。** `.github/workflows/deploy-worker.yml` 只在 `worker/**` 变更时触发，但它需要两个仓库 secret：

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

而当前仓库 **Actions secrets 数量为 0**，所以每次触发都在「Verify deployment credentials」这一步失败（历史上两次运行均为 `failure`）。**这不是代码问题，是没配 secret。**

两条路，二选一：

**A. 配好 secret，让 CI 自动部署（推荐长期方案）**
```bash
gh secret set CLOUDFLARE_API_TOKEN --repo zhoushimiaov/agent-test
gh secret set CLOUDFLARE_ACCOUNT_ID --repo zhoushimiaov/agent-test   # 99b3f22469a88bbd3abffceadc561362
```
配好后，改动 `worker/**` 并推到 `main` 即自动部署，且工作流末尾会做 CORS 预检冒烟（要求 `OPTIONS /score` 返回 204）。

**B. 手动部署（不依赖 CI）**
```bash
cd "H:/.agents/.zcode/test/agent-test/worker"
npm ci
npx wrangler deploy            # 本机 OAuth 登录态即可，无需 API Token
```

密钥（**只能走 secret，不能写进 `wrangler.toml`**）：
```bash
npx wrangler secret put TYPESAFE_API_KEY
```

冒烟验证（应返回 `204`）：
```bash
curl -s -o /dev/null -w "%{http_code}\n" -X OPTIONS \
  "https://zoo-jev.zhoushimiao.workers.dev/score" \
  -H "Origin: https://agentest.shimiao.work" \
  -H "Access-Control-Request-Method: POST"
```

> 改了 Worker 的 CORS 白名单（`ALLOWED_ORIGINS`）时，**记得把 `https://zoo-test.pages.dev` 加进去**，否则 Pages 域名下的 playground 调不通评分接口。

---

## 4. 常见坑（都踩过）

| 现象 | 原因 / 处理 |
|---|---|
| `push` 被拒 `non-fast-forward` | 远端领先。`git fetch` + `git rebase origin/main`，不要 `--force` |
| rebase 冲突在 `*/index.html` | 生成文件。取一侧通过后 **重跑 `node build.mjs`** |
| `wrangler` 报 `More than one account available` | 未设 `CLOUDFLARE_ACCOUNT_ID` |
| Pages 上传几百 MB / 很慢 | 误把仓库根或 `worker/node_modules` 一起部署了 |
| curl 检查页面得到 `308` | Pages 的 `.html` → 无扩展名跳转，加 `-L` |
| 缩略图 404，但页面有卡片 | `thumbs/<slug>.webp` 没提交或被误删。`git checkout -- <file>` 恢复 |
| 改了页面但线上没变 | 只推了 GitHub。Pages 要手动 `wrangler pages deploy`（§3.2） |
| Deploy Cloudflare Worker 一片红 | 仓库没配 Actions secrets（§3.3） |
| 评分脚本报 `HTTP 451` | 区域封锁。需要代理，且**光有 `NODE_USE_ENV_PROXY=1` 不够**，见下 |

评分脚本的正确调用方式（本机代理端口 7897）：

```bash
HTTPS_PROXY=http://127.0.0.1:7897 \
HTTP_PROXY=http://127.0.0.1:7897 \
NODE_USE_ENV_PROXY=1 \
TYPESAFE_API_KEY=... \
node jev-score.mjs          # 或 jev-score-<category>.mjs
```

---

## 5. 一次性检查清单

推送前：
- [ ] `git fetch origin main` 并 rebase 过
- [ ] `node --check build.mjs`
- [ ] `node build.mjs` 跑过（生成的页面是最新的）
- [ ] `git status` 里没有 `.env` / `.wrangler/` / `node_modules`
- [ ] 新增版本页有对应的 `thumbs/<slug>.webp`

推送后：
- [ ] Pages build 的 commit == `git rev-parse HEAD`
- [ ] 首页与改动的栏目页线上 200
- [ ] （若改了静态站）手动部署了 Cloudflare Pages 并验证
- [ ] （若改了 `worker/**`）Worker 预检返回 204
