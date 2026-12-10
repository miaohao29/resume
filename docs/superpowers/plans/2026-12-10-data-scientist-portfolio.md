# 苗灏个人品牌履历网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个可直接部署的 React + Flask 中英双语个人品牌履历网站，突出数据科学、算法工程与系统工程能力，并展示 5 个已上线项目。

**Architecture:** 前后端分离。React/Vite/TypeScript 负责响应式页面、交互和视觉效果；Flask 应用工厂负责版本化 JSON 内容 API。内容文件作为稳定数据源，前端保留基础内容快照作为 API 不可用时的降级展示；生产环境由 Nginx 托管前端并反向代理 Flask。

**Tech Stack:** React 18、TypeScript、Vite、React Router、原生 CSS、Flask、pytest、JSON、Nginx、Gunicorn。

---

## 文件结构与职责

最终项目结构：

```text
resume/
├─ frontend/
│  ├─ package.json
│  ├─ vite.config.ts
│  ├─ tsconfig.json
│  ├─ index.html
│  └─ src/
│     ├─ main.tsx
│     ├─ app/App.tsx
│     ├─ app/router.tsx
│     ├─ types/content.ts
│     ├─ services/api.ts
│     ├─ services/contentService.ts
│     ├─ data/fallbackContent.ts
│     ├─ hooks/useLocale.ts
│     ├─ hooks/useReducedMotion.ts
│     ├─ components/layout/SiteHeader.tsx
│     ├─ components/layout/SiteFooter.tsx
│     ├─ components/visual/NetworkBackdrop.tsx
│     ├─ components/hero/HeroSection.tsx
│     ├─ components/capability/CapabilityMatrix.tsx
│     ├─ components/experience/ExperienceTimeline.tsx
│     ├─ components/project/ProjectCard.tsx
│     ├─ components/project/ProjectLab.tsx
│     ├─ components/project/ProjectDetail.tsx
│     ├─ components/education/EducationSection.tsx
│     ├─ components/contact/ContactSection.tsx
│     ├─ pages/HomePage.tsx
│     ├─ pages/ProjectDetailPage.tsx
│     └─ styles/global.css
├─ backend/
│  ├─ requirements.txt
│  ├─ run.py
│  ├─ app/__init__.py
│  ├─ app/config.py
│  ├─ app/schemas/response.py
│  ├─ app/repositories/content_repository.py
│  ├─ app/services/content_service.py
│  ├─ app/routes/health.py
│  ├─ app/routes/profile.py
│  ├─ app/routes/projects.py
│  └─ app/data/
│     ├─ profile.zh-CN.json
│     ├─ profile.en-US.json
│     └─ projects.json
├─ deploy/nginx.conf
└─ tests/
   └─ backend/test_api.py
```

---

### Task 1: 建立前后端骨架与最小可运行验证

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/tsconfig.json`
- Create: `frontend/index.html`
- Create: `frontend/src/main.tsx`
- Create: `frontend/src/app/App.tsx`
- Create: `backend/requirements.txt`
- Create: `backend/run.py`
- Create: `backend/app/__init__.py`
- Create: `backend/app/config.py`
- Create: `tests/backend/test_api.py`

- [ ] **Step 1: 创建前端 Vite 配置与入口**

`frontend/package.json` 声明 React、React DOM、React Router、TypeScript、Vite 依赖和 `dev/build/preview` 脚本；`main.tsx` 挂载 `App`；`App.tsx` 先渲染最小根容器。

- [ ] **Step 2: 创建 Flask 应用工厂**

`create_app(test_config=None)` 创建 Flask 实例，读取配置，注册 `/api/v1/health` 蓝图；`run.py` 使用 `create_app().run(host="0.0.0.0", port=5000, debug=True)` 支持 Windows 启动。

- [ ] **Step 3: 添加健康检查测试**

`tests/backend/test_api.py` 使用 Flask test client 请求 `/api/v1/health`，断言 HTTP 200、`success is True`、`data.status == "ok"`。

- [ ] **Step 4: 运行最小验证**

运行：`python -m pytest tests/backend/test_api.py -q`。

预期：测试通过。运行：`npm install` 与 `npm run build`（工作目录 `frontend`），预期生成 `frontend/dist`。

---

### Task 2: 实现版本化内容仓储与 Profile/Project API

**Files:**
- Create: `backend/app/schemas/response.py`
- Create: `backend/app/repositories/content_repository.py`
- Create: `backend/app/services/content_service.py`
- Create: `backend/app/routes/profile.py`
- Create: `backend/app/routes/projects.py`
- Create: `backend/app/data/profile.zh-CN.json`
- Create: `backend/app/data/profile.en-US.json`
- Create: `backend/app/data/projects.json`
- Modify: `backend/app/__init__.py`
- Modify: `tests/backend/test_api.py`

- [ ] **Step 1: 写 API 行为测试**

测试以下行为：

```python
def test_profile_returns_public_contact_only(client):
    response = client.get('/api/v1/profile?locale=zh-CN')
    assert response.status_code == 200
    data = response.get_json()['data']
    assert data['contact']['email'] == 'hao.miao@cumt.edu.cn'
    assert 'phone' not in data['contact']

def test_projects_returns_five_projects(client):
    response = client.get('/api/v1/projects?locale=zh-CN')
    assert response.status_code == 200
    assert len(response.get_json()['data']) == 5

def test_project_detail_returns_not_found(client):
    response = client.get('/api/v1/projects/missing?locale=zh-CN')
    assert response.status_code == 404
    assert response.get_json()['error']['code'] == 'PROJECT_NOT_FOUND'
```

- [ ] **Step 2: 编写中英文履历 JSON**

Profile 内容覆盖身份、简介、9 项能力、从 DOCX 提取的工作经历、教育背景和公开联系方式。联系方式只保留邮箱与 Gitee。两份语言文件保持相同字段结构。

- [ ] **Step 3: 编写 5 个项目 JSON**

使用稳定 ID：`intelligent-proofreading`、`agent-platform`、`fuzzy-matching`、`residual-value-management`、`ifrs9-system`。每个项目填充背景、职责、技术栈、架构流程、亮点、成果、源码证据；无可靠数字时使用明确的定性成果，不编造指标。

- [ ] **Step 4: 实现仓储与服务层**

`ContentRepository` 负责按文件路径读取 JSON 并按修改时间缓存；`ContentService` 负责 locale 规范化、项目筛选和项目详情查询。路由只负责 HTTP 参数解析与统一响应。

- [ ] **Step 5: 运行后端测试**

运行：`python -m pytest tests/backend/test_api.py -q`。

预期：健康检查、个人资料、项目列表、项目详情和 404 测试全部通过。

---

### Task 3: 建立前端类型、API 服务和降级数据

**Files:**
- Create: `frontend/src/types/content.ts`
- Create: `frontend/src/services/api.ts`
- Create: `frontend/src/services/contentService.ts`
- Create: `frontend/src/data/fallbackContent.ts`
- Create: `frontend/src/hooks/useLocale.ts`
- Create: `frontend/src/hooks/useReducedMotion.ts`
- Modify: `frontend/src/app/App.tsx`

- [ ] **Step 1: 定义与后端一致的 TypeScript 类型**

定义 `Locale`、`Profile`、`Capability`、`Experience`、`ProjectSummary`、`ProjectDetail`、`ApiResponse<T>`，项目详情字段与 `projects.json` 完全一致。

- [ ] **Step 2: 实现 API 请求封装**

`api.ts` 使用 `fetch`，统一处理 HTTP 错误；`contentService.ts` 暴露 `getProfile(locale)`、`getProjects(locale)`、`getProject(id, locale)`。请求失败时由上层切换至 `fallbackContent.ts`，不吞掉项目详情不存在错误。

- [ ] **Step 3: 添加前端降级快照**

`fallbackContent.ts` 保存与后端内容一致的最小完整履历和 5 个项目摘要，保证 Flask 暂停时首页仍可展示核心品牌内容。

- [ ] **Step 4: 实现语言与动效偏好 Hook**

`useLocale` 从 `localStorage` 读取 `zh-CN/en-US`，默认 `zh-CN`；`useReducedMotion` 监听 `window.matchMedia('(prefers-reduced-motion: reduce)')`。

- [ ] **Step 5: 运行 TypeScript 构建验证**

运行：`npm run build`（工作目录 `frontend`）。

预期：类型检查和 Vite 构建通过。

---

### Task 4: 实现设计系统、布局和首屏品牌区

**Files:**
- Create: `frontend/src/components/layout/SiteHeader.tsx`
- Create: `frontend/src/components/layout/SiteFooter.tsx`
- Create: `frontend/src/components/visual/NetworkBackdrop.tsx`
- Create: `frontend/src/components/hero/HeroSection.tsx`
- Create: `frontend/src/styles/global.css`
- Modify: `frontend/src/app/App.tsx`

- [ ] **Step 1: 定义深色未来科技设计令牌**

在 `global.css` 中定义黑曜背景、深蓝层级、荧光青、电紫、边框、文字、容器宽度和响应式断点；使用 CSS Grid 背景、渐变光晕和细边框，避免依赖外部图片和大型动画库。

- [ ] **Step 2: 实现导航和语言切换**

Header 提供品牌标识、首页区块锚点、语言切换按钮和移动端菜单；所有按钮使用原生语义元素并提供键盘焦点样式。

- [ ] **Step 3: 实现轻量背景网络**

`NetworkBackdrop` 使用 CSS pseudo-element 与少量静态节点/连线表达数据流；减少动效模式下关闭动画，不使用持续高频 Canvas 绘制。

- [ ] **Step 4: 实现 Hero**

展示中英文姓名、专家定位、能力标签、项目和联系 CTA，以及“数据 → 算法 → 系统 → 价值”的流程视觉。

- [ ] **Step 5: 在浏览器中验证首屏**

启动后端 `python backend/run.py`，启动前端 `npm run dev -- --host 0.0.0.0`，验证桌面宽度和移动宽度下无横向溢出。

---

### Task 5: 实现能力、经历、教育和联系方式区块

**Files:**
- Create: `frontend/src/components/capability/CapabilityMatrix.tsx`
- Create: `frontend/src/components/experience/ExperienceTimeline.tsx`
- Create: `frontend/src/components/education/EducationSection.tsx`
- Create: `frontend/src/components/contact/ContactSection.tsx`
- Modify: `frontend/src/app/App.tsx`
- Modify: `frontend/src/styles/global.css`

- [ ] **Step 1: 实现能力矩阵**

渲染 9 项能力，算法开发使用主色和更高视觉权重；卡片支持 hover、focus-visible 和 reduced-motion。

- [ ] **Step 2: 实现工作经历时间轴**

从 profile 数据渲染时间、组织、角色、职责与成果，桌面端显示时间轴，移动端转为单列卡片。

- [ ] **Step 3: 实现教育背景**

使用独立区块显示学校、专业、学历和时间。

- [ ] **Step 4: 实现联系方式**

显示邮箱与 Gitee；邮箱复制使用 `navigator.clipboard.writeText`，复制成功后只显示短暂状态，不展示手机号；Gitee 使用新窗口并设置安全 `rel`。

- [ ] **Step 5: 运行构建验证**

运行：`npm run build`。预期通过，且页面源码中不存在手机号。

---

### Task 6: 实现 5 个项目实验室与项目详情页

**Files:**
- Create: `frontend/src/components/project/ProjectCard.tsx`
- Create: `frontend/src/components/project/ProjectLab.tsx`
- Create: `frontend/src/components/project/ProjectDetail.tsx`
- Create: `frontend/src/pages/HomePage.tsx`
- Create: `frontend/src/pages/ProjectDetailPage.tsx`
- Create: `frontend/src/app/router.tsx`
- Modify: `frontend/src/app/App.tsx`
- Modify: `frontend/src/styles/global.css`

- [ ] **Step 1: 配置路由**

配置 `/` 首页和 `/projects/:projectId` 项目详情页；详情页通过 `projectId` 和 locale 请求数据，找不到项目显示可返回首页的错误状态。

- [ ] **Step 2: 实现项目卡片与实验室列表**

按顺序展示 5 个项目，显示项目名称、类别、上线状态、技术标签、摘要和源码入口。桌面端采用不规则网格，移动端单列。

- [ ] **Step 3: 实现统一项目详情**

详情页展示背景、目标、个人职责、技术栈分组、架构流程、核心亮点、成果、源码目录和 Gitee 链接。代码证据使用 `<details>` 折叠，避免首屏过长。

- [ ] **Step 4: 实现架构流程视觉**

使用语义化节点卡片和箭头连接表达数据采集、处理、算法、服务、部署等流程；移动端允许横向滚动，节点文本保持可读。

- [ ] **Step 5: 运行构建并验证所有项目入口**

运行：`npm run build`；打开首页逐一访问 5 个项目详情 URL，确认无 404、无空内容和无布局溢出。

---

### Task 7: 性能、部署配置与最终验证

**Files:**
- Create: `deploy/nginx.conf`
- Modify: `frontend/vite.config.ts`
- Modify: `backend/requirements.txt`
- Create: `frontend/.env.example`
- Create: `backend/.env.example`

- [ ] **Step 1: 配置 API 地址与生产构建**

使用 `VITE_API_BASE_URL` 配置 API 根地址，开发环境默认 `/api/v1`；Vite 开启生产压缩和资源哈希，避免硬编码云服务器域名。

- [ ] **Step 2: 编写 Nginx 配置**

配置 `frontend/dist` 静态托管、SPA fallback 到 `index.html`、`/api/` 反向代理 Flask、静态资源缓存和 gzip。

- [ ] **Step 3: 补充生产依赖与环境示例**

`requirements.txt` 包含 Flask、flask-cors、gunicorn、pytest；`.env.example` 只包含非敏感配置名称，不写真实凭据。

- [ ] **Step 4: 执行完整验证**

运行：

```powershell
python -m pytest tests/backend -q
Set-Location frontend
npm run build
```

启动 Flask 后请求 `/api/v1/health`、`/api/v1/profile?locale=en-US`、5 个项目详情接口，确认状态码和字段完整。

- [ ] **Step 5: 执行安全内容检查**

搜索前端源码、后端 JSON 和构建产物，确认手机号未出现；确认 Gitee 链接和邮箱存在；确认 5 个固定项目 ID 均存在。

- [ ] **Step 6: 完成部署说明**

在现有源代码中补充必要的启动脚本或配置注释，不额外创建 README；Windows 使用 Python/ npm 启动，Linux 使用 Gunicorn + Nginx。
