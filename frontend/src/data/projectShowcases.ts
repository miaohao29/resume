/**
 * 项目详情页的系统界面展示内容，按项目 ID 索引。
 * 目前智能审校平台、智能体平台与 IFRS9 系统提供界面截图与模块化内容。
 *
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, ProjectShowcase } from '../types/content'

const base = '/showcase/intelligent-proofreading'
const agentBase = '/showcase/agent-platform'
const ifrs9 = '/showcase/ifrs9-system'

export const projectShowcases: Record<Locale, Record<string, ProjectShowcase>> = {
  'zh-CN': {
    'intelligent-proofreading': {
      intro:
        '以下界面截取自真实运行的智能审校平台。页面内容较长，这里只保留系统首页、四大业务模块与典型工作流，功能清单按需展开。',
      shots: [
        {
          id: 'overview',
          label: '首页概览',
          src: `${base}/overview.jpg`,
          thumb: `${base}/overview.thumb.jpg`,
          caption: '智能审校平台首页：左侧四大业务导航、顶部工作区与首页概览。',
        },
        {
          id: 'modules',
          label: '四大业务模块',
          src: `${base}/modules.jpg`,
          thumb: `${base}/modules.thumb.jpg`,
          caption: '合规审查、文稿审校、智能演示与学术智库共享解析引擎与大模型能力。',
        },
        {
          id: 'features',
          label: '功能模块',
          src: `${base}/feature-group.jpg`,
          thumb: `${base}/feature-group.thumb.jpg`,
          caption: '以合规审查为例：审查依据、待审文件、审查任务、以库审文、一致检查与依据问答。',
        },
        {
          id: 'workflow',
          label: '典型工作流',
          src: `${base}/workflow.jpg`,
          thumb: `${base}/workflow.thumb.jpg`,
          caption: '各模块遵循「准备资料 → 上传整理 → 执行任务 → 导出成果」的通用范式。',
        },
      ],
      modules: [
        {
          name: '合规审查',
          scope: '核安全领域技术文件',
          description:
            '以审查依据库为比对基准，对核安全相关技术文件开展技术、管理与文本三维度的自动化合规审查，输出可追溯的结构化结论。',
          dimensions: [
            { label: '技术维度', text: '法规、标准与技术要求一致性核查' },
            { label: '管理维度', text: '制度程序与管理要求符合性验证' },
            { label: '文本维度', text: '错别字、语法及语义错误识别' },
          ],
        },
        {
          name: '文稿审校',
          scope: '论文、专著、专利等著作文献',
          description:
            '以撰写规范为依据，对著作文献开展撰写要求、格式版式、语句通顺、一致性与文本质量等多维度审校，助力学术文稿规范化。',
          dimensions: [
            { label: '撰写规范', text: '按学科撰写要求逐条合规性检查' },
            { label: '格式版式', text: '字体、行距、标题层级与图表格式校验' },
            { label: '语言质量', text: '语句通顺、术语规范与全文一致性审查' },
          ],
        },
        {
          name: '智能演示',
          scope: '审查结果与学术内容',
          description:
            '从审查结论、论文内容或自定义大纲一键生成专业 PPT，支持模板管理、大纲编辑与多模型协作，快速产出答辩与汇报演示文稿。',
          dimensions: [
            { label: '内容来源', text: '审查结果、论文摘要或自定义大纲' },
            { label: '模板驱动', text: 'PPT 模板与 Skill 配置管理' },
            { label: '一键生成', text: '五步向导完成 .pptx 文件输出' },
          ],
        },
        {
          name: '学术智库',
          scope: '研究课题与文献知识库',
          description:
            '以研究课题为单位管理原始资料与 AI 整理笔记，支持文献检索、引用网络、文献问答与自动化文献调研，构建个人学术知识库。',
          dimensions: [
            { label: '资料整理', text: 'raw 原始资料 AI 整理为 wiki 笔记' },
            { label: '文献问答', text: '基于课题知识库的可追溯问答' },
            { label: '文献调研', text: '自动化检索、归纳与研究线索发现' },
          ],
        },
      ],
      groups: [
        {
          name: '合规审查',
          summary: '审查依据入库 → 文件解析 → 多维审查 → 报告导出',
          features: [
            {
              name: '审查依据',
              description: '上游法规、标准、制度与技术要求的入库、版本管理与维护，支持版本追溯与权威性标记。',
              tags: ['数据源头', '版本管理'],
            },
            {
              name: '待审文件',
              description: '多格式文件（PDF/Word）上传与结构化解析，支持文字、表格、公式的提取与页码标注。',
              tags: ['PDF 解析', 'Word 解析'],
            },
            {
              name: '审查任务',
              description: '创建并管理审查任务，并行执行以库审文、一致检查与文本检查，汇总多维审查结论。',
              tags: ['任务编排', '并行审查'],
            },
            {
              name: '以库审文',
              description: '基于审查依据进行语义级法规、技术、管理符合性判断，输出三级结论与依据条款。',
              tags: ['RAG', 'LLM 推理'],
            },
            {
              name: '一致检查',
              description: '检测文档内部跨章节参数矛盾与引用冲突，进行全局一致性验证。',
              tags: ['信息抽取', '规则引擎'],
            },
            {
              name: '依据问答',
              description: '基于审查依据库进行智能问答，辅助审查人员快速检索法规条款与技术要求。',
              tags: ['文献检索', '智能问答'],
            },
          ],
        },
        {
          name: '文稿审校',
          summary: '撰写规范维护 → 文稿入库 → 多维审校 → 修订导出',
          features: [
            {
              name: '撰写规范',
              description: '学科撰写要求与格式规范文件的入库管理，支持按学位评定分委员会与学科分类组织。',
              tags: ['撰写要求', '格式规范'],
            },
            {
              name: '待校文稿',
              description: '待校文稿的文件夹管理与文件上传，支持 PDF/Word 解析与版式元数据提取。',
              tags: ['文件管理', '结构化解析'],
            },
            {
              name: '校对任务',
              description: '按学科规范执行撰写要求、格式版式、语句通顺、一致性与文本检查，生成审校报告。',
              tags: ['多维校对', 'PDF 高亮'],
            },
            {
              name: '术语词库',
              description: '按学科分类管理专业术语，支持标准写法、别名与领域标注，辅助术语规范审校。',
              tags: ['术语管理', '批量导入'],
            },
            {
              name: '规范问答',
              description: '基于撰写规范进行智能问答，帮助用户快速理解格式与撰写要求，支持数字人播报。',
              tags: ['规范检索', '智能问答'],
            },
          ],
        },
        {
          name: '智能演示',
          summary: '模板管理 → 内容编排 → 大纲编辑 → PPT 生成',
          features: [
            {
              name: 'PPT 模板',
              description: '管理演示模板与 Skill 配置，支持上传、编辑、发布与版本切换。',
              tags: ['模板管理', 'Skill 配置'],
            },
            {
              name: '创建演示',
              description: '五步向导：内容来源 → 大纲编辑 → 设计确认 → 生成设置 → 下载 .pptx。',
              tags: ['大纲生成', '多模型'],
            },
            {
              name: 'PPT 任务',
              description: '查看与管理所有演示生成任务，支持编辑、下载、取消与删除。',
              tags: ['任务管理', '批量导出'],
            },
          ],
        },
        {
          name: '学术智库',
          summary: '课题创建 → 资料上传 → AI 整理 → 问答与调研',
          features: [
            {
              name: '研究课题',
              description: '按模板创建与管理研究课题，汇总笔记、资料与整理状态，一键进入研读工作台。',
              tags: ['课题管理', '模板分类'],
            },
            {
              name: '研读工作台',
              description: '统一浏览 raw 原始资料与 wiki 文献笔记，支持资料上传、AI 整理、页面编辑与预览。',
              tags: ['资料整理', 'Markdown 笔记'],
            },
            {
              name: '文献问答',
              description: '基于课题知识库进行可追溯智能问答，支持会话历史与数字人口型播报。',
              tags: ['RAG', '数字人播报'],
            },
            {
              name: '文献检索',
              description: '在 wiki 笔记与原始资料中全文检索，快速定位相关段落与引用。',
              tags: ['全文检索', '跨源搜索'],
            },
            {
              name: '引用网络',
              description: '可视化展示文献笔记间的引用关系，发现知识关联与研究线索。',
              tags: ['知识图谱', '关联分析'],
            },
            {
              name: '文献调研',
              description: '配置检索策略后自动执行文献调研任务，归纳研究结论并写入知识库。',
              tags: ['自动调研', '研究线索'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '合规审查流程',
          steps: [
            { title: '文献入库', description: '导入法规、标准、制度等上游依据，建立向量索引。' },
            { title: '文件上传', description: '上传待审查技术文件，自动解析文本、表格与公式。' },
            { title: '多维审查', description: '以库审文、一致检查、文本检查并行执行。' },
            { title: '报告导出', description: '汇总审查结论，支持结构化报告导出与在线预览。' },
          ],
        },
        {
          name: '文稿审校流程',
          steps: [
            { title: '规范维护', description: '配置学科撰写要求与格式规范，建立审校依据库。' },
            { title: '文稿入库', description: '上传待校文稿，完成结构化解析与版式信息提取。' },
            { title: '多维审校', description: '撰写规范、格式版式、语句通顺等模块按需执行。' },
            { title: '修订确认', description: '逐条确认审校意见，导出审校报告与修订稿。' },
          ],
        },
        {
          name: '智能演示流程',
          steps: [
            { title: '准备素材', description: '从审查结果、论文内容导入或粘贴自定义大纲。' },
            { title: '编辑大纲', description: '在 Markdown 编辑器中调整章节结构与要点。' },
            { title: '选择模板', description: '确认视觉风格、PPT 模板与生成所用大模型。' },
            { title: '下载演示', description: '等待生成完成，下载 .pptx 演示文稿。' },
          ],
        },
        {
          name: '学术智库流程',
          steps: [
            { title: '创建课题', description: '按模板新建研究课题，配置目录布局与 Skill。' },
            { title: '上传资料', description: '上传 PDF/Word 等原始资料，支持 Web 剪藏与文件夹批量导入。' },
            { title: 'AI 整理', description: '触发资料整理，生成结构化 wiki 文献笔记。' },
            { title: '问答调研', description: '文献问答、检索与自动化文献调研，构建个人知识库。' },
          ],
        },
      ],
    },
    'agent-platform': {
      intro:
        '以下界面截取自部署在中国科学院上海应用物理研究所的 TMSR 智能体平台。平台以钍基熔盐堆科研智能体工作台的形式运行，这里保留首页、核心功能与应用场景、Agent 仓库与 MCP 空间四个界面。',
      shots: [
        {
          id: 'overview',
          label: '首页概览',
          src: `${agentBase}/overview.jpg`,
          thumb: `${agentBase}/overview.thumb.jpg`,
          caption: '平台首页：左侧为智能体开发、资源仓库与平台运营导航，主视觉是钍基熔盐堆科研智能体工作台。',
        },
        {
          id: 'features',
          label: '核心功能与应用场景',
          src: `${agentBase}/features.jpg`,
          thumb: `${agentBase}/features.thumb.jpg`,
          caption:
            '核心功能覆盖科研问答、知识库、智能体配置与智能体空间，并按堆物理、材料、热工与燃料循环划分应用场景。',
        },
        {
          id: 'agent-repo',
          label: 'Agent 仓库',
          src: `${agentBase}/agent-repo.jpg`,
          thumb: `${agentBase}/agent-repo.thumb.jpg`,
          caption: 'Agent 仓库浏览同租户共享的智能体，管理我的 Agent 并完成发布与审核，示例为 MuJoCo 仿真调度智能体。',
        },
        {
          id: 'mcp',
          label: 'MCP 空间',
          src: `${agentBase}/mcp.jpg`,
          thumb: `${agentBase}/mcp.thumb.jpg`,
          caption: 'MCP 空间统一管理本地与公共 MCP 服务，示例为接入 5 个工具的 MuJoCo 仿真网关 sim-gateway。',
        },
      ],
      modules: [
        {
          name: '科研问答',
          scope: '熔盐堆课题 · 多轮追问',
          description:
            '围绕堆物理、热工、材料与燃料循环持续追问，结合所内知识给出可核对的回答，并标注所内文献与外部资料来源。',
          dimensions: [
            { label: '问答形态', text: '面向课题的多轮问答与资料核对' },
            { label: '知识来源', text: '所内知识库与外部来源引用标注' },
            { label: '任务方式', text: '即时对话与自动任务并行' },
          ],
        },
        {
          name: '知识库',
          scope: '论文 · 实验报告 · 设计文件',
          description:
            '将论文、实验报告与设计文件切片入库，支撑后续检索与问答；知识库按课题组织，可绑定到不同的领域智能体。',
          dimensions: [
            { label: '资料入库', text: '多格式文档解析、切片与向量化' },
            { label: '检索方式', text: '语义检索并定位到原文出处' },
            { label: '知识组织', text: '按课题划分知识范围与权限' },
          ],
        },
        {
          name: '智能体配置',
          scope: '按课题生成领域智能体',
          description:
            '用自然语言生成面向课题的智能体，配置提示词、知识范围与可用工具，调试评估后发布到智能体空间供所内共享。',
          dimensions: [
            { label: '生成方式', text: '自然语言生成提示词与配置' },
            { label: '能力绑定', text: '模型、知识库、MCP 工具与记忆' },
            { label: '质量保障', text: '评估、调试与版本发布' },
          ],
        },
        {
          name: '智能体空间',
          scope: '所内共享与复用',
          description:
            '集中管理已发布的领域智能体，所内共享与复用已有智能体与工具，覆盖堆物理、材料、热工与燃料循环等方向。',
          dimensions: [
            { label: '空间管理', text: '创建、导入与共享智能体' },
            { label: '应用方向', text: '堆物理、材料、热工与燃料循环' },
            { label: '复用方式', text: '直接对话或复制后按课题改造' },
          ],
        },
      ],
      groups: [
        {
          name: '智能体开发',
          summary: '描述需求 → 生成配置 → 调试 → 版本发布',
          features: [
            {
              name: '智能体生成',
              description: '用自然语言描述业务逻辑，自动生成 Prompt 与配置，支持提示词模板与大模型选择。',
              tags: ['自然语言', 'Prompt 生成'],
            },
            {
              name: '智能体配置',
              description: '配置基本信息、模型与提示词、工具与技能、运行策略与高级设置。',
              tags: ['配置管理', '资源绑定'],
            },
            {
              name: '智能体调试',
              description: '在调试面板直接对话验证，支持参数调整与多轮测试。',
              tags: ['实时调试', '多轮对话'],
            },
            {
              name: '版本管理',
              description: '记录每次发布的版本，支持历史回溯与版本对比。',
              tags: ['版本控制', '历史回溯'],
            },
            {
              name: 'A2A 协作',
              description: '基于 Agent-to-Agent 协议编排多智能体协作，构建分布式任务链路。',
              tags: ['A2A', '多智能体'],
            },
          ],
        },
        {
          name: '知识与记忆',
          summary: '创建知识库 → 导入文档 → 解析分块 → 检索与记忆',
          features: [
            {
              name: '知识库管理',
              description: '创建知识库、绑定向量模型并配置文档权限，支持多知识库并行。',
              tags: ['知识库', '权限'],
            },
            {
              name: '文档解析',
              description: '支持 20+ 文档格式导入，自动解析、分块与向量化。',
              tags: ['多格式', '分块管理'],
            },
            {
              name: '知识检索',
              description: '语义检索与多路召回，回答时引用知识库来源。',
              tags: ['混合检索', '来源引用'],
            },
            {
              name: '记忆管理',
              description: '两层记忆体系沉淀用户偏好与任务上下文，支持记忆检索与清理。',
              tags: ['分层记忆', '长期上下文'],
            },
            {
              name: '互联网知识',
              description: '多搜索源融合，实时信息与私有知识结合。',
              tags: ['联网搜索', '实时信息'],
            },
          ],
        },
        {
          name: '工具与生态',
          summary: '检索 MCP → 安装启用 → Skill 配置 → 市场复用',
          features: [
            {
              name: 'MCP 空间',
              description: '统一管理仓库、我的 MCP 与审核中心，支持按名称或标签检索服务。',
              tags: ['MCP', '审核'],
            },
            {
              name: '工具接入',
              description: '支持容器化部署与远程链接两种接入方式，配置参数后即可调用。',
              tags: ['容器化', '远程链接'],
            },
            {
              name: 'Skill 管理',
              description: '创建与上架 Skill，运行时按需披露，降低上下文占用。',
              tags: ['Skill', '渐进披露'],
            },
            {
              name: '资源仓库',
              description: '资源发布、审核与安装复用，支持开发者与管理员视图。',
              tags: ['资源复用', '审核流程'],
            },
            {
              name: '智能体市场',
              description: '按研究与分析、内容创作等分类浏览，一键下载安装到智能体空间。',
              tags: ['智能体市场', '一键安装'],
            },
          ],
        },
        {
          name: '平台治理',
          summary: '模型接入 → 分权分域 → 评估监控 → 私有化部署',
          features: [
            {
              name: '模型管理',
              description: '统一接入 LLM、Embedding、VLM、STT、TTS，兼容 OpenAI 协议。',
              tags: ['多模型', 'OpenAI 兼容'],
            },
            {
              name: '分权分域',
              description: '多租户隔离与 RBAC 权限体系，支持资源级精细管控。',
              tags: ['多租户', 'RBAC'],
            },
            {
              name: '评估中心',
              description: '创建评测集与评估器，批量运行并生成评估报告。',
              tags: ['评估', '评测集'],
            },
            {
              name: '定时任务',
              description: '在对话中创建自动化任务，按计划执行并保留运行历史。',
              tags: ['自动化', '运行历史'],
            },
            {
              name: '私有化部署',
              description: '提供 Docker 与 Kubernetes 部署方式及离线镜像包。',
              tags: ['Docker', 'Kubernetes'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '智能体生成流程',
          steps: [
            { title: '描述需求', description: '用自然语言说明智能体要解决的问题与使用对象。' },
            { title: '生成配置', description: '生成助手检索已安装资源，输出提示词与智能体配置。' },
            { title: '绑定资源', description: '选择大模型，并按需启用工具、技能与知识库。' },
            { title: '调试发布', description: '对话调试通过后保存版本并发布到智能体空间。' },
          ],
        },
        {
          name: '知识库构建流程',
          steps: [
            { title: '创建知识库', description: '新建知识库并选择向量模型与可见范围。' },
            { title: '导入文档', description: '上传 PDF、Word 等文档，支持批量导入。' },
            { title: '解析分块', description: '自动解析文本并分块、向量化入库。' },
            { title: '检索问答', description: '智能体回答时检索知识库并标注来源。' },
          ],
        },
        {
          name: 'MCP 工具接入流程',
          steps: [
            { title: '检索服务', description: '在 MCP 仓库按名称或标签检索所需服务。' },
            { title: '安装启用', description: '选择容器化部署或远程链接完成安装。' },
            { title: '配置测试', description: '填写参数并执行测试，确认工具返回结果。' },
            { title: '绑定智能体', description: '在智能体配置中启用该工具并生效。' },
          ],
        },
        {
          name: '评估与发布流程',
          steps: [
            { title: '创建评测集', description: '定义问题集与期望输出，准备评估数据。' },
            { title: '配置评估器', description: '选择内置评估器或由 AI 生成评估规则。' },
            { title: '执行评估', description: '批量运行智能体并生成评估报告。' },
            { title: '发布观察', description: '发布上线后通过监控与运行记录持续观察。' },
          ],
        },
      ],
    },
    'ifrs9-system': {
      intro:
        '以下界面截取自 IFRS9 系统真实运行的构建版本。系统覆盖原始数据、执行计算、结果数据与用户日志四个区域，这里保留首页与执行计算入口，其余功能按需展开。',
      shots: [
        {
          id: 'overview',
          label: '首页概览',
          src: `${ifrs9}/overview.jpg`,
          thumb: `${ifrs9}/overview.thumb.jpg`,
          caption:
            'IFRS9 系统首页：左侧为原始数据、执行计算、结果数据、用户管理与日志管理导航，页面展示数据管理、计算模式与智能分析三项核心能力。',
        },
        {
          id: 'calculate',
          label: '执行计算',
          src: `${ifrs9}/calculate.jpg`,
          thumb: `${ifrs9}/calculate.thumb.jpg`,
          caption:
            '执行计算页统一管理 TOTAL 全流程与 ECL、PD、LGD、TF-S、TF-M 单环节任务，支持查看状态、执行时间并单独触发计算。',
        },
      ],
      modules: [
        {
          name: '原始数据管理',
          scope: '时点 · 核销 · 参数 · 系数',
          description:
            '按月上传融资租赁时点数据、核销数据、参数数据与系数数据，统一完成校验、版本与上线状态管理，为 ECL、PD、LGD 计算提供唯一数据源。',
          dimensions: [
            { label: '时点数据', text: '资产余额、逾期期次、五级分类等月度快照' },
            { label: '核销与参数', text: '核销明细、PD/LGD/ECL 参数文件的版本管理' },
            { label: '系数数据', text: '减值叠加系数与业务线调整系数在线维护' },
          ],
        },
        {
          name: '计算引擎',
          scope: 'TOTAL · ECL · PD · LGD · TF',
          description:
            '将原 Excel 计算逻辑拆分为 ECL、PD、LGD、TF-S、TF-M 五个独立环节，支持单环节重算与 TOTAL 顺序编排，计算状态与执行时间实时回写。',
          dimensions: [
            { label: '任务编排', text: 'TOTAL 依次执行五个子环节，支持部分成功状态' },
            { label: '指标计算', text: '三阶段 ECL、迁移矩阵 PD 与回收率 LGD' },
            { label: '过程可追溯', text: '任务状态、执行时间与操作日志留痕' },
          ],
        },
        {
          name: '结果数据管理',
          scope: 'ECL · PD · LGD · TF · 年度末',
          description:
            '按计算类型管理结果文件，支持在线查询、下载与年度末数据维护，计算结果可直接用于月度拨备与审计核对。',
          dimensions: [
            { label: '结果查询', text: 'ECL、PD、LGD、TF 与年度末分栏查看' },
            { label: '文件导出', text: '结果文件下载与按时间留档' },
            { label: '年度末', text: '年度末数据单独上传与管理' },
          ],
        },
        {
          name: '用户与日志',
          scope: '账号 · 角色 · 审计',
          description:
            '提供账号、角色与权限管理，记录登录与操作日志，满足内控与外部审计对计算过程和结果调整的追溯要求。',
          dimensions: [
            { label: '账号与角色', text: '用户、角色与账号状态管理' },
            { label: '登录日志', text: '登录时间、IP 与登录结果记录' },
            { label: '操作日志', text: '计算、参数调整等关键操作留痕' },
          ],
        },
      ],
      groups: [
        {
          name: '原始数据',
          summary: '上传 → 校验 → 版本管理 → 上线',
          features: [
            {
              name: '时点数据',
              description: '按月导入资产时点快照，覆盖融资余额、逾期期次、五级分类等计算字段。',
              tags: ['月度快照', '数据校验'],
            },
            {
              name: '核销数据',
              description: '维护核销明细，作为 ECL 阶段判断与损失测算的输入。',
              tags: ['核销明细', '计算输入'],
            },
            {
              name: '参数数据',
              description: '管理 PD、LGD、ECL 计算所需参数文件，支持上传、下载、删除与上线。',
              tags: ['参数版本', '模型上线'],
            },
            {
              name: '系数数据',
              description: '维护减值叠加系数与业务线调整系数，支持在线修改计算参数。',
              tags: ['调整系数', '在线配置'],
            },
            {
              name: '文件管理',
              description: '模型与参数文件统一上传、下载、删除和状态标记，保留历史版本。',
              tags: ['文件管理', '版本留痕'],
            },
          ],
        },
        {
          name: '计算引擎',
          summary: '选择计算类型 → 执行 → 状态跟踪 → 结果落库',
          features: [
            {
              name: 'TOTAL 计算',
              description: '按 ECL → LGD → PD → TF-S → TF-M 顺序执行，汇总整体成功、部分成功或失败状态。',
              tags: ['全流程编排', '状态回写'],
            },
            {
              name: 'ECL 计算',
              description: '按逾期阶段与五级分类划分三阶段，逐期折现汇总预期信用损失并叠加减值系数。',
              tags: ['三阶段', '逐期折现'],
            },
            {
              name: 'PD 计算',
              description: '基于月度逾期期次转移矩阵计算违约概率，按业务线分别输出结果。',
              tags: ['迁移矩阵', '分业务线'],
            },
            {
              name: 'LGD 计算',
              description: '基于 90+ 违约清单与融资余额回收数据，按 24 个月观察窗口滚动计算违约损失率。',
              tags: ['回收率', '观察窗口'],
            },
            {
              name: 'TF 计算',
              description: '分别计算 TF-S 与 TF-M 迁移矩阵，为 PD 与阶段判断提供中间结果。',
              tags: ['迁移矩阵', '中间结果'],
            },
            {
              name: '状态管理',
              description: '任务状态（初始/执行/成功/失败）与执行时间实时更新，支持单环节重跑。',
              tags: ['任务状态', '单环节重跑'],
            },
          ],
        },
        {
          name: '结果与报表',
          summary: '结果生成 → 在线查询 → 文件导出 → 年度末',
          features: [
            {
              name: 'ECL 结果',
              description: '查看与下载 ECL 计算结果，覆盖统计结果与减值明细。',
              tags: ['ECL', '结果文件'],
            },
            {
              name: 'PD / LGD 结果',
              description: '按计算类型查询 PD、LGD 结果并导出，用于拨备核对与审计留档。',
              tags: ['PD/LGD', '结果导出'],
            },
            {
              name: 'TF 与年度末',
              description: '管理迁移矩阵结果与年度末数据，支持上传、下载与更新。',
              tags: ['TF', '年度末'],
            },
            {
              name: '结果留档',
              description: '单次计算产出多文件、多 sheet 结果，按时间留档用于审计核对。',
              tags: ['结果留档', '审计核对'],
            },
          ],
        },
        {
          name: '权限与审计',
          summary: '登录 → 权限校验 → 操作留痕 → 审计查询',
          features: [
            {
              name: '用户管理',
              description: '用户新增、修改、删除与密码重置，支持头像与账号状态管理。',
              tags: ['账号管理', '状态管理'],
            },
            {
              name: '角色权限',
              description: '按角色分配模块权限，控制原始数据、结果数据与用户管理入口。',
              tags: ['角色权限', '模块授权'],
            },
            {
              name: '登录日志',
              description: '记录登录时间、IP 与登录结果，支持异常登录排查。',
              tags: ['登录审计', 'IP 记录'],
            },
            {
              name: '操作日志',
              description: '记录计算、参数调整与数据操作，支撑审计追溯。',
              tags: ['操作审计', '过程追溯'],
            },
            {
              name: '会话安全',
              description: '验证码、密码长度校验、登录失败次数限制与账号停用。',
              tags: ['验证码', '安全策略'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '月度计提流程',
          steps: [
            { title: '数据准备', description: '上传当月时点、核销、参数与系数数据并确认上线版本。' },
            { title: '执行计算', description: '触发 TOTAL 全流程或按需执行单个计算环节。' },
            { title: '结果核对', description: '检查 ECL、PD、LGD、TF 结果与任务状态。' },
            { title: '结果导出', description: '下载结果文件，用于月度拨备与审计留档。' },
          ],
        },
        {
          name: '参数更新流程',
          steps: [
            { title: '参数上传', description: '更新 PD、LGD、ECL 参数文件并标记上线。' },
            { title: '影响测算', description: '单独重跑相关计算环节，测算参数更新的影响。' },
            { title: '结果对比', description: '对比更新前后的结果差异并确认合理性。' },
            { title: '版本留档', description: '保留参数版本与结果文件，供后续审计追溯。' },
          ],
        },
        {
          name: '单环节重算流程',
          steps: [
            { title: '选择环节', description: '在 ECL、PD、LGD、TF-S、TF-M 中选择需要重算的环节。' },
            { title: '执行计算', description: '仅触发该环节计算，避免全流程重复运行。' },
            { title: '状态确认', description: '查看成功或失败状态与执行时间。' },
            { title: '结果更新', description: '刷新对应结果文件并完成核对。' },
          ],
        },
        {
          name: '业务线扩展流程',
          steps: [
            { title: '需求确认', description: '确认新增业务线或计算口径调整要求。' },
            { title: '参数准备', description: '补充业务线参数、模型与系数配置。' },
            { title: '试算验证', description: '执行试算并核对各业务线结果。' },
            { title: '上线运行', description: '发布参数并纳入月度计提流程。' },
          ],
        },
      ],
    },
  },
  'en-US': {
    'intelligent-proofreading': {
      intro:
        'Screens are captured from the running Intelligent Proofreading Platform. The original homepage is long, so only the overview, the four business modules, and the core workflows are kept here; the full feature list expands on demand.',
      shots: [
        {
          id: 'overview',
          label: 'Homepage overview',
          src: `${base}/overview.jpg`,
          thumb: `${base}/overview.thumb.jpg`,
          caption: 'Platform homepage with the four business sections in the sidebar and the workspace on top.',
        },
        {
          id: 'modules',
          label: 'Four business modules',
          src: `${base}/modules.jpg`,
          thumb: `${base}/modules.thumb.jpg`,
          caption:
            'Compliance review, manuscript proofreading, intelligent presentation, and academic knowledge base share the parsing engine and LLM capabilities.',
        },
        {
          id: 'features',
          label: 'Feature modules',
          src: `${base}/feature-group.jpg`,
          thumb: `${base}/feature-group.thumb.jpg`,
          caption:
            'Compliance review as an example: review basis, pending documents, review tasks, basis-grounded review, consistency check, and basis Q&A.',
        },
        {
          id: 'workflow',
          label: 'Typical workflows',
          src: `${base}/workflow.jpg`,
          thumb: `${base}/workflow.thumb.jpg`,
          caption:
            'Every module follows the same pattern: prepare materials → upload and organize → run tasks → export results.',
        },
      ],
      modules: [
        {
          name: 'Compliance Review',
          scope: 'Technical documents in nuclear safety',
          description:
            'Automated compliance review of nuclear-safety technical documents across technical, management, and textual dimensions, grounded in a review-basis library with traceable structured conclusions.',
          dimensions: [
            { label: 'Technical', text: 'Consistency with regulations, standards, and technical requirements' },
            { label: 'Management', text: 'Conformity of procedures and management requirements' },
            { label: 'Textual', text: 'Typos, grammar, and semantic errors' },
          ],
        },
        {
          name: 'Manuscript Proofreading',
          scope: 'Papers, monographs, and patents',
          description:
            'Proofreads academic works against writing guidelines across writing requirements, formatting, sentence fluency, consistency, and text quality.',
          dimensions: [
            { label: 'Guidelines', text: 'Clause-by-clause checks against discipline-specific requirements' },
            { label: 'Formatting', text: 'Fonts, line spacing, heading levels, and figure/table formats' },
            { label: 'Language', text: 'Fluency, terminology, and full-text consistency' },
          ],
        },
        {
          name: 'Intelligent Presentation',
          scope: 'Review results and academic content',
          description:
            'Generates professional decks from review conclusions, paper content, or a custom outline, with template management, outline editing, and multi-model collaboration.',
          dimensions: [
            { label: 'Source', text: 'Review results, paper abstracts, or custom outlines' },
            { label: 'Templates', text: 'PPT template and Skill configuration management' },
            { label: 'One-click', text: 'A five-step wizard produces a .pptx file' },
          ],
        },
        {
          name: 'Academic Knowledge Base',
          scope: 'Research projects and literature library',
          description:
            'Manages raw materials and AI-organized notes per research project, with literature search, citation networks, literature Q&A, and automated literature research.',
          dimensions: [
            { label: 'Organization', text: 'Raw materials turned into wiki notes by AI' },
            { label: 'Q&A', text: 'Traceable answers grounded in the project knowledge base' },
            { label: 'Research', text: 'Automated retrieval, synthesis, and research leads' },
          ],
        },
      ],
      groups: [
        {
          name: 'Compliance Review',
          summary: 'Ingest references → parse files → multi-dimensional review → export report',
          features: [
            {
              name: 'Review Basis',
              description:
                'Ingestion, versioning, and maintenance of upstream regulations, standards, and technical requirements, with version tracing and authority marks.',
              tags: ['Data Source', 'Versioning'],
            },
            {
              name: 'Pending Documents',
              description:
                'Multi-format upload (PDF/Word) and structured parsing that extracts text, tables, and formulas with page references.',
              tags: ['PDF Parsing', 'Word Parsing'],
            },
            {
              name: 'Review Tasks',
              description:
                'Creates and manages review tasks, running basis-grounded review, consistency checks, and text checks in parallel, then aggregates conclusions.',
              tags: ['Orchestration', 'Parallel Review'],
            },
            {
              name: 'Basis-Grounded Review',
              description:
                'Semantic-level compliance judgment against the review basis across regulations, technology, and management, with three-level conclusions and cited clauses.',
              tags: ['RAG', 'LLM Reasoning'],
            },
            {
              name: 'Consistency Check',
              description:
                'Detects cross-chapter parameter conflicts and citation clashes inside a document, verifying global consistency.',
              tags: ['Extraction', 'Rule Engine'],
            },
            {
              name: 'Basis Q&A',
              description:
                'Intelligent Q&A over the review-basis library so reviewers can quickly retrieve clauses and technical requirements.',
              tags: ['Retrieval', 'Q&A'],
            },
          ],
        },
        {
          name: 'Manuscript Proofreading',
          summary: 'Maintain guidelines → ingest manuscripts → multi-dimensional proofreading → confirm revisions',
          features: [
            {
              name: 'Writing Guidelines',
              description:
                'Ingestion and management of discipline-specific writing and formatting requirements, organized by degree committee and discipline.',
              tags: ['Writing Rules', 'Formatting Rules'],
            },
            {
              name: 'Pending Manuscripts',
              description:
                'Folder management and upload for manuscripts, with PDF/Word parsing and layout metadata extraction.',
              tags: ['File Management', 'Structured Parsing'],
            },
            {
              name: 'Proofreading Tasks',
              description:
                'Runs writing, formatting, fluency, consistency, and text checks by discipline and produces a review report.',
              tags: ['Multi-dimensional', 'PDF Highlighting'],
            },
            {
              name: 'Terminology Library',
              description:
                'Discipline-specific terminology with standard forms, aliases, and domain tags to support terminology checks.',
              tags: ['Terminology', 'Batch Import'],
            },
            {
              name: 'Guidelines Q&A',
              description:
                'Answers questions about formatting and writing requirements from the guidelines, with digital-human narration.',
              tags: ['Guideline Search', 'Q&A'],
            },
          ],
        },
        {
          name: 'Intelligent Presentation',
          summary: 'Template management → content authoring → outline editing → deck generation',
          features: [
            {
              name: 'PPT Templates',
              description:
                'Manages presentation templates and Skill configuration, with upload, editing, publishing, and version switching.',
              tags: ['Templates', 'Skill Config'],
            },
            {
              name: 'Create Presentation',
              description:
                'A five-step wizard: content source → outline editing → design confirmation → generation settings → download .pptx.',
              tags: ['Outline Generation', 'Multi-model'],
            },
            {
              name: 'PPT Tasks',
              description:
                'Views and manages all generation tasks, with editing, downloading, canceling, and deleting.',
              tags: ['Task Management', 'Batch Export'],
            },
          ],
        },
        {
          name: 'Academic Knowledge Base',
          summary: 'Create project → upload materials → AI organization → Q&A and research',
          features: [
            {
              name: 'Research Projects',
              description:
                'Creates and manages research projects from templates, aggregating notes, materials, and organization status with one-click entry to the reading workspace.',
              tags: ['Project Management', 'Templates'],
            },
            {
              name: 'Reading Workspace',
              description:
                'Browses raw materials and wiki notes in one place, with upload, AI organization, page editing, and preview.',
              tags: ['Organization', 'Markdown Notes'],
            },
            {
              name: 'Literature Q&A',
              description:
                'Traceable Q&A grounded in the project knowledge base, with session history and digital-human narration.',
              tags: ['RAG', 'Digital Human'],
            },
            {
              name: 'Literature Search',
              description:
                'Full-text search across wiki notes and raw materials to locate relevant passages and citations quickly.',
              tags: ['Full-text Search', 'Cross-source'],
            },
            {
              name: 'Citation Network',
              description:
                'Visualizes citation relations between notes to reveal knowledge connections and research leads.',
              tags: ['Knowledge Graph', 'Relation Analysis'],
            },
            {
              name: 'Literature Research',
              description:
                'Runs automated literature research with configurable retrieval strategies and synthesizes conclusions into the knowledge base.',
              tags: ['Automated Research', 'Research Leads'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Compliance Review Flow',
          steps: [
            {
              title: 'Ingest References',
              description: 'Import upstream regulations, standards, and procedures to build the vector index.',
            },
            {
              title: 'Upload Files',
              description: 'Upload the technical document and parse text, tables, and formulas automatically.',
            },
            {
              title: 'Multi-dimensional Review',
              description: 'Run basis-grounded review, consistency checks, and text checks in parallel.',
            },
            {
              title: 'Export Report',
              description: 'Aggregate conclusions and export a structured report with online preview.',
            },
          ],
        },
        {
          name: 'Proofreading Flow',
          steps: [
            {
              title: 'Maintain Guidelines',
              description: 'Configure discipline writing and formatting rules to build the review basis.',
            },
            {
              title: 'Ingest Manuscripts',
              description: 'Upload manuscripts and complete structured parsing and layout extraction.',
            },
            {
              title: 'Multi-dimensional Proofreading',
              description: 'Run writing, formatting, and fluency checks as needed.',
            },
            {
              title: 'Confirm Revisions',
              description: 'Confirm each comment and export the report and revised manuscript.',
            },
          ],
        },
        {
          name: 'Presentation Flow',
          steps: [
            {
              title: 'Prepare Materials',
              description: 'Import review results or paper content, or paste a custom outline.',
            },
            { title: 'Edit Outline', description: 'Adjust chapter structure and key points in the Markdown editor.' },
            {
              title: 'Select Template',
              description: 'Confirm the visual style, PPT template, and generation model.',
            },
            { title: 'Download Deck', description: 'Wait for generation and download the .pptx file.' },
          ],
        },
        {
          name: 'Knowledge Base Flow',
          steps: [
            { title: 'Create Project', description: 'Start a research project from a template with layout and Skill settings.' },
            {
              title: 'Upload Materials',
              description: 'Upload PDF/Word sources with web clipping and batch folder import.',
            },
            { title: 'AI Organization', description: 'Trigger organization to produce structured wiki notes.' },
            {
              title: 'Q&A and Research',
              description: 'Use literature Q&A, search, and automated research to build a personal knowledge base.',
            },
          ],
        },
      ],
    },
    'agent-platform': {
      intro:
        'Screens are captured from the running Agent Platform. The system is broad, so only the homepage, agent development, agent space, and the MCP tool space are kept here; the remaining capabilities expand on demand.',
      shots: [
        {
          id: 'overview',
          label: 'Homepage overview',
          src: `${agentEn}/overview.jpg`,
          thumb: `${agentEn}/overview.thumb.jpg`,
          caption:
            'Platform homepage: the sidebar covers agent development, knowledge base, MCP tools, models, and memory, with quick entries for chat, quick setup, and agent space.',
        },
        {
          id: 'relation',
          label: 'Agent orchestration',
          src: `${agentEn}/relation.jpg`,
          thumb: `${agentEn}/relation.thumb.jpg`,
          caption: 'Agent call relationship: the assistant, its tools, and collaborating agents in one orchestration view.',
        },
        {
          id: 'space',
          label: 'Agent space',
          src: `${agentEn}/space.jpg`,
          thumb: `${agentEn}/space.thumb.jpg`,
          caption: 'Agent Space manages created and published agents, with create, import, share, and chat actions.',
        },
        {
          id: 'mcp',
          label: 'MCP tool space',
          src: `${agentEn}/mcp.jpg`,
          thumb: `${agentEn}/mcp.thumb.jpg`,
          caption: 'MCP Space manages local and public MCP services with repository search, installation, and a review center.',
        },
      ],
      modules: [
        {
          name: 'Agent Development',
          scope: 'Zero-code · natural language',
          description:
            'Describe business logic in natural language; the generation assistant retrieves installed tools, skills, and knowledge bases, produces the prompt and full configuration, and publishes after debugging.',
          dimensions: [
            { label: 'Generation', text: 'Natural-language descriptions become prompts and configuration' },
            { label: 'Resource binding', text: 'Models, tools, skills, and knowledge enabled on demand' },
            { label: 'Delivery', text: 'Debugging, versioning, and publishing' },
          ],
        },
        {
          name: 'Knowledge & Memory',
          scope: 'RAG retrieval · layered memory',
          description:
            'Imports 20+ document formats with automatic chunking and vectorization, grounds agents with traceable hybrid retrieval, and keeps user preferences and task context across conversations through two-layer memory.',
          dimensions: [
            { label: 'Ingestion', text: 'Multi-format parsing, chunk management, and vectorization' },
            { label: 'Retrieval', text: 'Semantic retrieval with knowledge-base citations' },
            { label: 'Memory', text: 'User-level and user-agent-level memory' },
          ],
        },
        {
          name: 'Tools & Ecosystem',
          scope: 'MCP · Skills · agent market',
          description:
            'Ships MCP tooling and progressive Skill disclosure, supporting public-repository installation, custom development, review, and reuse of community agents through the agent market.',
          dimensions: [
            { label: 'MCP tools', text: 'Repository search, installation, and containerized deployment' },
            { label: 'Skills', text: 'Disclosed on demand to save context' },
            { label: 'Agent market', text: 'Category browsing and one-click installation' },
          ],
        },
        {
          name: 'Platform Governance',
          scope: 'Multi-tenant · evaluation · private deployment',
          description:
            'Provides multi-agent collaboration, scheduled tasks, runtime monitoring, evaluation, and role-scoped administration, with Docker and Kubernetes private deployment.',
          dimensions: [
            { label: 'Collaboration', text: 'A2A protocol and multi-agent orchestration' },
            { label: 'Security', text: 'Tenant isolation, RBAC, and sandboxed execution' },
            { label: 'Operations', text: 'Evaluation center, monitoring, and run history' },
          ],
        },
      ],
      groups: [
        {
          name: 'Agent Development',
          summary: 'Describe requirements → generate configuration → debug → publish versions',
          features: [
            {
              name: 'Agent Generation',
              description:
                'Turns natural-language business descriptions into prompts and configuration, with prompt templates and model selection.',
              tags: ['Natural Language', 'Prompt Generation'],
            },
            {
              name: 'Agent Configuration',
              description:
                'Configures basic information, model and prompt, tools and skills, run strategy, and advanced settings.',
              tags: ['Configuration', 'Resource Binding'],
            },
            {
              name: 'Agent Debugging',
              description: 'Validates behavior in the debug panel with parameter tweaks and multi-turn tests.',
              tags: ['Live Debugging', 'Multi-turn'],
            },
            {
              name: 'Version Management',
              description: 'Records every published version with history rollback and version comparison.',
              tags: ['Versioning', 'Rollback'],
            },
            {
              name: 'A2A Collaboration',
              description: 'Orchestrates multi-agent collaboration over the Agent-to-Agent protocol.',
              tags: ['A2A', 'Multi-agent'],
            },
          ],
        },
        {
          name: 'Knowledge & Memory',
          summary: 'Create knowledge → import documents → parse chunks → retrieve and remember',
          features: [
            {
              name: 'Knowledge Base Management',
              description: 'Creates knowledge bases, binds embedding models, and configures document permissions.',
              tags: ['Knowledge Base', 'Permissions'],
            },
            {
              name: 'Document Parsing',
              description: 'Imports 20+ document formats with automatic parsing, chunking, and vectorization.',
              tags: ['Multi-format', 'Chunking'],
            },
            {
              name: 'Knowledge Retrieval',
              description: 'Combines semantic retrieval and multi-path recall, citing knowledge sources in answers.',
              tags: ['Hybrid Retrieval', 'Citations'],
            },
            {
              name: 'Memory Management',
              description: 'Two-layer memory keeps user preferences and task context with search and cleanup.',
              tags: ['Layered Memory', 'Long Context'],
            },
            {
              name: 'Web Knowledge',
              description: 'Fuses multiple search sources, combining real-time information with private knowledge.',
              tags: ['Web Search', 'Real-time'],
            },
          ],
        },
        {
          name: 'Tools & Ecosystem',
          summary: 'Search MCP → install and enable → configure Skills → reuse from the market',
          features: [
            {
              name: 'MCP Space',
              description: 'Manages the repository, my MCP services, and the review center with search by name or tag.',
              tags: ['MCP', 'Review'],
            },
            {
              name: 'Tool Integration',
              description: 'Supports containerized deployment and remote links, callable once parameters are configured.',
              tags: ['Containerized', 'Remote Link'],
            },
            {
              name: 'Skill Management',
              description: 'Creates and publishes Skills, disclosed on demand at runtime to reduce context usage.',
              tags: ['Skills', 'Progressive Disclosure'],
            },
            {
              name: 'Resource Repository',
              description: 'Publishes, reviews, and installs reusable resources with developer and admin views.',
              tags: ['Reuse', 'Review Flow'],
            },
            {
              name: 'Agent Market',
              description: 'Browses agents by category and installs them into the agent space in one click.',
              tags: ['Agent Market', 'One-click Install'],
            },
          ],
        },
        {
          name: 'Platform Governance',
          summary: 'Model access → role scoping → evaluation and monitoring → private deployment',
          features: [
            {
              name: 'Model Management',
              description: 'Unifies LLM, Embedding, VLM, STT, and TTS access with OpenAI-compatible providers.',
              tags: ['Multi-model', 'OpenAI Compatible'],
            },
            {
              name: 'Tenant & RBAC',
              description: 'Provides tenant isolation and role-based access control down to individual resources.',
              tags: ['Multi-tenant', 'RBAC'],
            },
            {
              name: 'Evaluation Center',
              description: 'Creates evaluation sets and evaluators, runs batches, and produces reports.',
              tags: ['Evaluation', 'Evaluation Sets'],
            },
            {
              name: 'Scheduled Tasks',
              description: 'Creates automation from chat, runs it on schedule, and keeps run history.',
              tags: ['Automation', 'Run History'],
            },
            {
              name: 'Private Deployment',
              description: 'Offers Docker and Kubernetes deployment with offline image packages.',
              tags: ['Docker', 'Kubernetes'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Agent Generation Flow',
          steps: [
            { title: 'Describe Requirements', description: 'Explain the problem and target users in natural language.' },
            {
              title: 'Generate Configuration',
              description: 'The assistant retrieves installed resources and produces the prompt and configuration.',
            },
            { title: 'Bind Resources', description: 'Select models and enable tools, skills, and knowledge as needed.' },
            { title: 'Debug and Publish', description: 'Validate in conversation, save the version, and publish to the agent space.' },
          ],
        },
        {
          name: 'Knowledge Base Flow',
          steps: [
            { title: 'Create Knowledge Base', description: 'Create a knowledge base with an embedding model and visibility scope.' },
            { title: 'Import Documents', description: 'Upload PDF, Word, and other documents with batch import.' },
            { title: 'Parse and Chunk', description: 'Parse text, split chunks, and vectorize them into the index.' },
            { title: 'Retrieve and Answer', description: 'Agents retrieve knowledge and cite sources when answering.' },
          ],
        },
        {
          name: 'MCP Integration Flow',
          steps: [
            { title: 'Search Services', description: 'Find MCP services in the repository by name or tag.' },
            { title: 'Install and Enable', description: 'Install through containerized deployment or a remote link.' },
            { title: 'Configure and Test', description: 'Fill in parameters and run a test call to verify the response.' },
            { title: 'Bind to Agent', description: 'Enable the tool in the agent configuration and publish.' },
          ],
        },
        {
          name: 'Evaluation and Release Flow',
          steps: [
            { title: 'Create Evaluation Set', description: 'Define questions and expected outputs as evaluation data.' },
            { title: 'Configure Evaluators', description: 'Choose built-in evaluators or generate rules with AI.' },
            { title: 'Run Evaluation', description: 'Batch-run the agent and produce an evaluation report.' },
            { title: 'Release and Observe', description: 'Monitor runs and feedback after publishing.' },
          ],
        },
      ],
    },
    'ifrs9-system': {
      intro:
        'Screens are captured from the running build of the IFRS9 System. The system covers raw data, calculations, results, and user/log management; the homepage and calculation entry are kept here, and the remaining functions expand on demand.',
      shots: [
        {
          id: 'overview',
          label: 'Homepage overview',
          src: `${ifrs9}/overview.jpg`,
          thumb: `${ifrs9}/overview.thumb.jpg`,
          caption:
            'IFRS9 System homepage: navigation for raw data, calculations, results, user management, and logs, with cards for data management, calculation modes, and intelligent analysis.',
        },
        {
          id: 'calculate',
          label: 'Calculation entry',
          src: `${ifrs9}/calculate.jpg`,
          thumb: `${ifrs9}/calculate.thumb.jpg`,
          caption:
            'The calculation page manages the TOTAL workflow plus standalone ECL, PD, LGD, TF-S, and TF-M tasks, with status, execution time, and per-step execution.',
        },
      ],
      modules: [
        {
          name: 'Raw Data Management',
          scope: 'Point-in-time · write-off · parameters · coefficients',
          description:
            'Uploads monthly point-in-time, write-off, parameter, and coefficient data for leasing assets, with validation, versioning, and online status management as the single source for ECL, PD, and LGD calculations.',
          dimensions: [
            { label: 'Point-in-time', text: 'Monthly snapshots of balance, delinquency bucket, and five-category classification' },
            { label: 'Write-off & parameters', text: 'Versioned write-off details and PD/LGD/ECL parameter files' },
            { label: 'Coefficients', text: 'Online maintenance of impairment overlays and business-line adjustments' },
          ],
        },
        {
          name: 'Calculation Engine',
          scope: 'TOTAL · ECL · PD · LGD · TF',
          description:
            'Splits the former Excel logic into five independent steps (ECL, PD, LGD, TF-S, TF-M), supporting per-step reruns and TOTAL orchestration with status and execution time written back in real time.',
          dimensions: [
            { label: 'Orchestration', text: 'TOTAL runs the five steps in order and supports partial success' },
            { label: 'Metrics', text: 'Three-stage ECL, transition-matrix PD, and recovery-based LGD' },
            { label: 'Traceability', text: 'Task status, execution time, and operation logs' },
          ],
        },
        {
          name: 'Result Management',
          scope: 'ECL · PD · LGD · TF · year-end',
          description:
            'Manages result files by calculation type with online queries, downloads, and year-end data maintenance, so outputs feed monthly provisioning and audit reconciliation directly.',
          dimensions: [
            { label: 'Queries', text: 'Separate views for ECL, PD, LGD, TF, and year-end results' },
            { label: 'Export', text: 'Result downloads and time-stamped archiving' },
            { label: 'Year-end', text: 'Separate upload and maintenance of year-end data' },
          ],
        },
        {
          name: 'Users & Logs',
          scope: 'Accounts · roles · audit',
          description:
            'Provides account, role, and permission management plus login and operation logs, meeting internal-control and external-audit traceability requirements for calculations and result adjustments.',
          dimensions: [
            { label: 'Accounts & roles', text: 'Users, roles, and account status management' },
            { label: 'Login logs', text: 'Login time, IP, and result records' },
            { label: 'Operation logs', text: 'Traces of calculations, parameter changes, and data operations' },
          ],
        },
      ],
      groups: [
        {
          name: 'Raw Data',
          summary: 'Upload → validate → version → publish',
          features: [
            {
              name: 'Point-in-Time Data',
              description: 'Imports monthly asset snapshots covering financing balance, delinquency bucket, and five-category classification.',
              tags: ['Monthly Snapshot', 'Validation'],
            },
            {
              name: 'Write-Off Data',
              description: 'Maintains write-off details as inputs for ECL stage assessment and loss measurement.',
              tags: ['Write-Off', 'Input Data'],
            },
            {
              name: 'Parameter Data',
              description: 'Manages PD, LGD, and ECL parameter files with upload, download, deletion, and publishing.',
              tags: ['Parameter Version', 'Model Publishing'],
            },
            {
              name: 'Coefficient Data',
              description: 'Maintains impairment overlays and business-line adjustment coefficients online.',
              tags: ['Adjustment', 'Online Config'],
            },
            {
              name: 'File Management',
              description: 'Unified upload, download, deletion, and status marking for model and parameter files with version history.',
              tags: ['File Management', 'Versioning'],
            },
          ],
        },
        {
          name: 'Calculation Engine',
          summary: 'Select type → execute → track status → persist results',
          features: [
            {
              name: 'TOTAL Calculation',
              description: 'Runs ECL → LGD → PD → TF-S → TF-M in order and aggregates success, partial success, or failure.',
              tags: ['Orchestration', 'Status Write-Back'],
            },
            {
              name: 'ECL Calculation',
              description: 'Classifies three stages by delinquency and five-category classification, discounts period by period, and applies impairment coefficients.',
              tags: ['Three Stages', 'Discounting'],
            },
            {
              name: 'PD Calculation',
              description: 'Computes probability of default from monthly delinquency-bucket transition matrices by business line.',
              tags: ['Transition Matrix', 'By Business Line'],
            },
            {
              name: 'LGD Calculation',
              description: 'Rolls forward loss given default from the 90+ default list and financing-balance recovery data over a 24-month window.',
              tags: ['Recovery Rate', 'Observation Window'],
            },
            {
              name: 'TF Calculation',
              description: 'Computes TF-S and TF-M transition matrices as intermediate results for PD and stage assessment.',
              tags: ['Transition Matrix', 'Intermediate Results'],
            },
            {
              name: 'Status Management',
              description: 'Updates task status (initial/running/success/failure) and execution time in real time, with per-step reruns.',
              tags: ['Task Status', 'Per-Step Rerun'],
            },
          ],
        },
        {
          name: 'Results & Reports',
          summary: 'Generate → query → export → year-end',
          features: [
            {
              name: 'ECL Results',
              description: 'Views and downloads ECL results, covering summary statistics and impairment details.',
              tags: ['ECL', 'Result Files'],
            },
            {
              name: 'PD / LGD Results',
              description: 'Queries and exports PD and LGD results by calculation type for provisioning checks and audit archiving.',
              tags: ['PD/LGD', 'Export'],
            },
            {
              name: 'TF & Year-End',
              description: 'Manages transition-matrix results and year-end data with upload, download, and update.',
              tags: ['TF', 'Year-End'],
            },
            {
              name: 'Result Archiving',
              description: 'Each run produces multiple files and sheets archived by time for audit reconciliation.',
              tags: ['Archiving', 'Audit'],
            },
          ],
        },
        {
          name: 'Permissions & Audit',
          summary: 'Sign in → permission check → operation trace → audit query',
          features: [
            {
              name: 'User Management',
              description: 'Creates, updates, and deletes users, resets passwords, and manages avatars and account status.',
              tags: ['Accounts', 'Status'],
            },
            {
              name: 'Role Permissions',
              description: 'Assigns module permissions by role to gate raw data, results, and user-management entries.',
              tags: ['Roles', 'Module Access'],
            },
            {
              name: 'Login Logs',
              description: 'Records login time, IP, and result for anomaly investigation.',
              tags: ['Login Audit', 'IP Records'],
            },
            {
              name: 'Operation Logs',
              description: 'Traces calculations, parameter changes, and data operations for audit review.',
              tags: ['Operation Audit', 'Traceability'],
            },
            {
              name: 'Session Security',
              description: 'Captcha, password-length validation, login-failure limits, and account suspension.',
              tags: ['Captcha', 'Security Policy'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Monthly Provisioning Flow',
          steps: [
            { title: 'Prepare Data', description: 'Upload the month’s point-in-time, write-off, parameter, and coefficient data and confirm the published versions.' },
            { title: 'Run Calculations', description: 'Trigger the TOTAL flow or run individual calculation steps on demand.' },
            { title: 'Check Results', description: 'Review ECL, PD, LGD, and TF results together with task status.' },
            { title: 'Export Results', description: 'Download result files for monthly provisioning and audit archiving.' },
          ],
        },
        {
          name: 'Parameter Update Flow',
          steps: [
            { title: 'Upload Parameters', description: 'Update PD, LGD, and ECL parameter files and mark them as published.' },
            { title: 'Impact Analysis', description: 'Rerun the affected calculation steps to measure the impact of the update.' },
            { title: 'Compare Results', description: 'Compare results before and after the update and confirm they are reasonable.' },
            { title: 'Archive Versions', description: 'Keep parameter versions and result files for later audit tracing.' },
          ],
        },
        {
          name: 'Single-Step Rerun Flow',
          steps: [
            { title: 'Choose a Step', description: 'Select ECL, PD, LGD, TF-S, or TF-M for recalculation.' },
            { title: 'Run the Step', description: 'Run only that step instead of repeating the whole workflow.' },
            { title: 'Confirm Status', description: 'Check success or failure status and execution time.' },
            { title: 'Refresh Results', description: 'Refresh the corresponding result files and complete the check.' },
          ],
        },
        {
          name: 'Business-Line Expansion Flow',
          steps: [
            { title: 'Confirm Requirements', description: 'Confirm the new business line or calculation-logic change.' },
            { title: 'Prepare Parameters', description: 'Add business-line parameters, models, and coefficients.' },
            { title: 'Trial Calculation', description: 'Run a trial calculation and verify results for each business line.' },
            { title: 'Go Live', description: 'Publish the parameters and include them in the monthly provisioning flow.' },
          ],
        },
      ],
    },
  },
}
