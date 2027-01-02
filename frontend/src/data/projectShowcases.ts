/**
 * 项目详情页的系统界面展示内容，按项目 ID 索引。
 * 目前智能审校平台、智能体平台与 IFRS9 系统提供界面截图与模块化内容。
 *
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, ProjectShowcase } from '../types/content'

const showcaseBase = `${import.meta.env.BASE_URL}showcase`
const base = `${showcaseBase}/intelligent-proofreading`
const agentBase = `${showcaseBase}/agent-platform`
const robotBase = `${showcaseBase}/robot-agent`
const ifrs9 = `${showcaseBase}/ifrs9-system`
const rv = `${showcaseBase}/residual-value-management`
const fuzzy = `${showcaseBase}/fuzzy-matching`
const risk = `${showcaseBase}/risk-strategy-mining`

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
    'robot-agent': {
      eyebrow: "EMBODIED AI / CONTROL CONSOLE",
      heading: "Agent 控制台与任务闭环",
      modulesHeading: "四个核心环节",
      intro: "以下截图取自 RobotAgent 最新 Web 控制台（仿真后端、可写模式）的在线运行画面：第三视角主视图与 head / left / right 三路辅助画面均为 MuJoCo 仿真渲染，不是真机相机实拍。驾驶舱把任务下发、主视图与三路画面、双臂遥测、场景物体、关节角与手动控制放在同一屏；任务中心与操作日志写入 PostgreSQL，任务详情可展开多轮迭代时间线、工具入参与返回内容。",
      shots: [
        {
          id: "overview",
          label: "驾驶舱总览",
          src: `${robotBase}/overview.jpg`,
          thumb: `${robotBase}/overview.thumb.jpg`,
          caption: "驾驶舱总览：顶部标识仿真后端、可写模式、PostgreSQL 与事件流状态；任务下发区下方是第三视角主视图（可拖拽旋转、滚轮缩放、双击复位）+ head / left / right 三路辅助画面 + 右侧常驻臂状态与当前任务信息。"
        },
        {
          id: "detail",
          label: "任务详情时间线",
          src: `${robotBase}/detail.jpg`,
          thumb: `${robotBase}/detail.thumb.jpg`,
          caption: "任务详情：展示执行模式、规划轮数与耗时，并按「门禁 → 各轮规划与工具调用 → 迭代 → 收尾」时间线展开工具入参、返回内容、内部阶段轨迹与失败原因。"
        },
        {
          id: "telemetry",
          label: "遥测与手动控制",
          src: `${robotBase}/telemetry.jpg`,
          thumb: `${robotBase}/telemetry.thumb.jpg`,
          caption: "遥测与手动控制：运行指标下方展示左右臂 TCP、夹爪开度、场景物体坐标与数据时效、q14 关节角，以及夹爪 / 整机 / TCP 移动的手动动作按钮，动作串行执行。"
        },
        {
          id: "tasks",
          label: "任务与日志",
          src: `${robotBase}/tasks.jpg`,
          thumb: `${robotBase}/tasks.thumb.jpg`,
          caption: "任务中心支持状态筛选、搜索、分页、备注与删除；操作日志按动作 / 任务 / 系统 / 连接类型与级别筛选。任务、工具步骤及事件统一写入 PostgreSQL 并启用逻辑删除。"
        }
      ],
      modules: [
        {
          name: "规划与安全门禁",
          scope: "LLM Function Calling · 多轮反馈 · 多阶段顺序任务",
          description: "大模型只把自然语言翻译为受约束的工具调用，不直接生成底层关节指令。参数先通过 JSON Schema 与工具预检查，再经过运行门禁；执行结果可回到规划器，支撑有限轮次的后续规划与成功配方复用。多阶段顺序任务一次输出全部工具，漏阶段自动补全重试。",
          dimensions: [
            {
              label: "工具集",
              text: "15 个注册工具，默认向模型暴露 11 个任务工具"
            },
            {
              label: "执行控制",
              text: "串行执行、失败即停、取消、人工审批与回待机"
            },
            {
              label: "经验复用",
              text: "成功工具序列写入配方记忆，漏阶段自动补全重试"
            }
          ]
        },
        {
          name: "感知与内腔规划",
          scope: "开集检测 · 深盒四层识别 · 多视角",
          description: "瓶盒合并词表一次推理，结合深度反投影测量瓶体与盒沿 / 盒底。深盒场景用四层识别与复测分离盒瓶点云：L1 三维内腔 ROI 与视线过内开口约束剔除盒沿外壁点，L2 干净实测学习瓶高瓶径先验并优先按 track_id 关联，L3 透明瓶 RGB 回退与指长下探判据，L4 多视角转颈融合与腕部盒口复测兜底。放置目标从固定盒心偏置改为内腔自由空间：扣除盒内障碍与夹爪占用，在可行域内选择可达、远离盒壁的位置。",
          dimensions: [
            {
              label: "空间表达",
              text: "RIM / floor / cavity / EDT 最大内切圆与失败归因"
            },
            {
              label: "深盒识别",
              text: "L1–L4 四层识别与复测，盒沿污染与深盒漏检分开处理"
            },
            {
              label: "实例跟踪",
              text: "全局 IoU、中心位移与单实例续号，关联包含 / 遮挡关系"
            }
          ]
        },
        {
          name: "技能与动态复核",
          scope: "17 步状态机 · 四判据 · IK 可行性评分",
          description: "抓放流程拆为抓取 1–8 步与放置 9–17 步，顶抓 / 侧抓共用同一套技能接口。候选生成加入 OBB 与 IK 可行性、pinocchio 可操作度评分，抓取前经过夹持力 / 外参自检闸门；右臂虎口横向偏置修复右手盒内抓瓶碰倒。运动、抓取、转运和放置阶段周期读取位姿与夹爪反馈，偏差在子目标复核点处理，卡滞超时即失败。",
          dimensions: [
            {
              label: "结果判据",
              text: "夹持宽度、抬升漂移、回正残差、落点与终测倾角"
            },
            {
              label: "异常处理",
              text: "先纠偏，再重抓 / 重测落点；不可达或粘连明确拒绝"
            },
            {
              label: "过程证据",
              text: "run_id、action_id、阶段观测、监控事件与返回码落盘"
            }
          ]
        },
        {
          name: "双后端控制台",
          scope: "FastAPI · WebSocket · PostgreSQL",
          description: "Web 层只依赖统一 Backend 协议，可切换 SimBackend 与 RealBackend，而前端、路由和任务编排保持一致。控制台采用驾驶舱布局：第三视角主视图 + 三路辅助相机 + 右侧常驻关键信息；任务详情展示多轮迭代时间线、工具入参与返回内容。真机模式提供后台帧缓存、实测 TCP / 夹爪与感知快照；所有写操作在全局串行锁内执行。",
          dimensions: [
            {
              label: "实时状态",
              text: "第三视角主视图 + 三路画面、TCP、q14、夹爪、物体 age_ms 与帧陈旧标记"
            },
            {
              label: "安全边界",
              text: "默认本机监听、只读模式、任务开关、token 与软件停止"
            },
            {
              label: "持久审计",
              text: "web_tasks / web_task_steps / web_logs 补齐基础字段并启用逻辑删除"
            }
          ]
        }
      ],
      groups: [
        {
          name: "任务编排与证据",
          summary: "自然语言 → 工具规划 → 门禁 → 串行执行 → 结果与证据",
          features: [
            {
              name: "Function Calling",
              description: "工具注册表动态生成模型描述，参数经 JSON Schema 子集校验和工具 pre_check。",
              tags: [
                "Schema",
                "运行门禁"
              ]
            },
            {
              name: "多轮规划与配方",
              description: "把工具执行反馈加入后续规划，限制最大轮数与连续失败；多阶段顺序任务一次输出全部工具，漏阶段自动补全重试，成功序列可作为相似任务参考。",
              tags: [
                "执行反馈",
                "多阶段任务",
                "Recipe Memory"
              ]
            },
            {
              name: "审批与取消",
              description: "非只读工具可逐项进行 HIL 审批；任务支持取消、协作式停止与失败后的恢复工具。",
              tags: [
                "HIL",
                "Cancellation"
              ]
            },
            {
              name: "动作证据",
              description: "每次调用记录参数、门禁、耗时、返回码、阶段观测和监控事件，按 run 与 action 保存。",
              tags: [
                "可追溯",
                "JSON artifacts"
              ]
            }
          ]
        },
        {
          name: "感知与场景理解",
          summary: "联合观测 → 深盒四层识别 → 几何测量 → 时序 / 跨视角稳定 → 实例与记忆",
          features: [
            {
              name: "瓶盒联合观测",
              description: "合并词表单次推理，盒与瓶复用同帧检测和深度；退化估计不再冒充有效目标。",
              tags: [
                "YOLO-World",
                "Depth"
              ]
            },
            {
              name: "深盒四层识别",
              description: "L1 三维内腔 ROI 与视线过内开口约束分离盒瓶点云，剔除盒沿外壁点；L2 干净实测学习瓶高瓶径先验并优先按 track_id 关联；L3 透明瓶 RGB 回退与指长下探判据；L4 多视角转颈融合与腕部盒口复测兜底。",
              tags: [
                "Cavity ROI",
                "Bottle prior",
                "Wrist retry"
              ]
            },
            {
              name: "内腔自由空间",
              description: "盒沿栅格经过闭运算、填洞与障碍扣减，EDT 求最大可行内切圆并输出太窄 / 开口异常等原因。",
              tags: [
                "EDT",
                "Placement"
              ]
            },
            {
              name: "主动观察",
              description: "多帧结果不稳定时触发颈部左 / 中 / 右视角并融合规划量；可选腕部近距离补测，结束后回到原位。",
              tags: [
                "Multi-view",
                "Wrist retry"
              ]
            },
            {
              name: "轨迹与物体记忆",
              description: "跨帧 track_id、inside / on_rim / above / outside 关系和遮挡报告；物体名称、尺寸、位置与抓取经验可复用。",
              tags: [
                "Track ID",
                "Memory"
              ]
            }
          ]
        },
        {
          name: "抓放技能与真机通路",
          summary: "候选评分 → 抓取 → 回正 → 转运 → 放置 → 验收；仿真与真机同接口",
          features: [
            {
              name: "17 步抓放",
              description: "支持完整 pick_place，也可拆成 pick 与 place，通过 held 工作记忆传递目标、臂侧和状态。",
              tags: [
                "Pick / Place",
                "Top / Side"
              ]
            },
            {
              name: "候选与抓取闸门",
              description: "OBB 候选生成、IK 可行性与 pinocchio 可操作度评分接入 PickPhase；抓取前做夹持力 / 外参自检闸门，右臂虎口横向偏置修复盒内抓瓶碰倒。",
              tags: [
                "OBB",
                "Pinocchio",
                "Jaw offset"
              ]
            },
            {
              name: "倾角测量与回正",
              description: "腕部瓶盖平面拟合失败时退化为瓶身圆柱 PCA，分步纯旋转回正并复测。",
              tags: [
                "Tilt",
                "Verification"
              ]
            },
            {
              name: "分阶段监控",
              description: "按阶段和子目标检查位姿、漂移与卡滞，必要时纠偏、重抓或重新选择落点。",
              tags: [
                "Correction",
                "Stall detect"
              ]
            },
            {
              name: "真机与仿真",
              description: "arm_action → bridge → 纳博特 moveJ、Revo1 / DH116 手部驱动；仿真启用 MuJoCo 动力学（锁定关节重力补偿、夹爪开口网格标定、按真机限速分段），第三视角走独立子进程渲染通道。",
              tags: [
                "ROS 2",
                "MoveJ",
                "MuJoCo"
              ]
            }
          ]
        },
        {
          name: "Web 控制台与数据",
          summary: "Backend 协议 → REST / WebSocket → 驾驶舱实时状态 → PostgreSQL",
          features: [
            {
              name: "双后端切换",
              description: "SimBackend 与 RealBackend 实现同一协议；真实物体只来自感知结果，不使用仿真真值兜底。",
              tags: [
                "sim / real",
                "Protocol"
              ]
            },
            {
              name: "驾驶舱布局",
              description: "第三视角主视图 + head / left / right 三路辅助画面 + 右侧常驻臂状态与当前任务；主视图支持拖拽旋转、滚轮缩放与双击复位。",
              tags: [
                "Cockpit",
                "Third-person"
              ]
            },
            {
              name: "任务详情时间线",
              description: "按「门禁 → 各轮规划与工具调用 → 迭代 → 收尾」展示多轮迭代时间线、工具入参 / 返回内容、内部阶段轨迹与失败原因。",
              tags: [
                "Timeline",
                "Trace"
              ]
            },
            {
              name: "任务中心与日志",
              description: "任务提交、状态筛选、关键字搜索、分页、备注与删除；操作日志按类型与级别筛选，WebSocket 推送任务开始、步骤和结束事件。",
              tags: [
                "Task steps",
                "WebSocket"
              ]
            },
            {
              name: "持久化与安全",
              description: "web_tasks / web_task_steps / web_logs 补齐 id / is_delete / create_time / update_time 并启用逻辑删除；默认只读，对外监听需配置 token。",
              tags: [
                "PostgreSQL",
                "Soft delete",
                "Audit"
              ]
            }
          ]
        }
      ],
      workflows: [
        {
          name: "自然语言抓放链路",
          steps: [
            {
              title: "规划与校验",
              description: "LLM 选择工具并生成参数，Schema、预检查与运行门禁拦截非法调用。"
            },
            {
              title: "感知与选点",
              description: "同帧测量瓶、盒与内腔自由空间，完成时效、可达性和空间可行性检查。"
            },
            {
              title: "执行与复核",
              description: "17 步状态机串行执行，分阶段读取位姿 / 夹爪并处理偏差、卡滞与重试。"
            },
            {
              title: "验收与留证",
              description: "检查夹持、抬升、回正和落点，保存工具结果、阶段证据与运行摘要。"
            }
          ]
        },
        {
          name: "遮挡与不稳定观测处理",
          steps: [
            {
              title: "发现不稳定",
              description: "深盒点云被盒沿污染、多帧几何极差或内腔开口异常时标记原因，不静默采用不可靠结果。"
            },
            {
              title: "分层识别与补视角",
              description: "L1 三维内腔 ROI 与视线过内开口约束分离盒瓶点云；预算允许时执行颈部三视角融合，配置开启时再进行腕部盒口复测兜底。"
            },
            {
              title: "重新规划落点",
              description: "在融合后的自由域内按可达性和余量选点，腕部复测还会核对盒心是否为同一目标。"
            },
            {
              title: "回位与验收",
              description: "观察结束必须回原位；释放后检查落点位于自由区域，并结合 track_id 与包含关系复核。"
            }
          ]
        },
        {
          name: "Web 任务与审计链路",
          steps: [
            {
              title: "提交任务",
              description: "在 allow_task 开放后提交自然语言指令（支持多阶段顺序任务），写操作由全局锁串行化并经过原有安全门禁。"
            },
            {
              title: "实时跟踪",
              description: "WebSocket 推送任务状态与工具步骤，驾驶舱同步刷新第三视角 / 三路画面、TCP、夹爪、物体与相机状态。"
            },
            {
              title: "查看详情",
              description: "在任务详情时间线中查看各轮规划、工具入参 / 返回、内部阶段轨迹与失败原因，失败任务可按状态快速筛选。"
            },
            {
              title: "日志追溯",
              description: "任务、步骤与操作日志逻辑删除并持久化到 PostgreSQL，文件侧动作证据补充阶段观测与门禁细节。"
            }
          ]
        }
      ]
    },
    'agent-platform': {
      modulesHeading: '四个核心模块',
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
          summary: '模型配置 → 知识库配置 → 智能体配置 → 评估发布',
          features: [
            {
              name: '模型配置',
              description: '接入大语言模型与向量模型，统一管理服务商、地址与参数。',
              tags: ['多模型', '参数配置'],
            },
            {
              name: '知识库配置',
              description: '创建知识库、绑定向量模型并配置文档可见范围。',
              tags: ['知识库', '权限'],
            },
            {
              name: '智能体配置',
              description: '配置提示词、模型、知识范围、可用工具与记忆。',
              tags: ['提示词', '工具绑定'],
            },
            {
              name: '记忆配置',
              description: '配置用户级与智能体级记忆，沉淀长期上下文。',
              tags: ['分层记忆', '长期上下文'],
            },
            {
              name: '智能体评估',
              description: '创建评测集与评估器，批量运行并生成评估报告。',
              tags: ['评测集', '评估报告'],
            },
            {
              name: '工作流编排',
              description: '可视化编排多智能体与工具的执行链路。',
              tags: ['工作流', '编排'],
            },
          ],
        },
        {
          name: '知识与记忆',
          summary: '资料入库 → 切片索引 → 检索问答 → 记忆沉淀',
          features: [
            {
              name: '知识库管理',
              description: '按课题创建与维护知识库，管理文档与切片。',
              tags: ['知识库', '课题'],
            },
            {
              name: '资料入库',
              description: '论文、实验报告与设计文件解析后切片入库。',
              tags: ['文档解析', '切片'],
            },
            {
              name: '知识检索',
              description: '语义检索并定位原文出处，支撑回答核对。',
              tags: ['语义检索', '来源定位'],
            },
            {
              name: '记忆管理',
              description: '分层记忆保存长期上下文，支持检索与清理。',
              tags: ['记忆', '上下文'],
            },
            {
              name: '自动任务',
              description: '把重复问答与资料核对配置为自动任务。',
              tags: ['自动化', '定时执行'],
            },
          ],
        },
        {
          name: '资源仓库',
          summary: 'Agent 仓库 → MCP 仓库 → Skill 仓库 → 资源管理',
          features: [
            {
              name: 'Agent 仓库',
              description: '浏览同租户共享智能体，管理我的 Agent 并完成发布与审核。',
              tags: ['智能体仓库', '审核'],
            },
            {
              name: 'MCP 仓库',
              description: '统一管理本地与公共 MCP 服务，支持远程链接与容器化部署。',
              tags: ['MCP', '远程链接'],
            },
            {
              name: 'Skill 仓库',
              description: '创建、上架与复用 Skill，运行时按需披露。',
              tags: ['Skill', '渐进披露'],
            },
            {
              name: '资源管理',
              description: '统一管理已安装资源与使用权限。',
              tags: ['资源治理', '权限'],
            },
            {
              name: '科研工具接入',
              description: '接入检索、计算与业务工具，如 MuJoCo 仿真网关。',
              tags: ['工具接入', '仿真'],
            },
          ],
        },
        {
          name: '平台运营',
          summary: '运营计费 → 装修中心 → 广场审核',
          features: [
            {
              name: '运营计费',
              description: '统计平台用量与费用，支撑资源核算。',
              tags: ['用量', '计费'],
            },
            {
              name: '装修中心',
              description: '配置平台外观与品牌信息，适配所内门户。',
              tags: ['品牌', '外观'],
            },
            {
              name: '广场审核',
              description: '审核智能体广场的上架内容。',
              tags: ['审核', '上架'],
            },
            {
              name: '多租户与权限',
              description: '所内租户隔离与角色权限管理。',
              tags: ['多租户', 'RBAC'],
            },
            {
              name: '私有化部署',
              description: '支持 Docker 与 Kubernetes 私有化部署及离线安装。',
              tags: ['Docker', 'Kubernetes'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '科研问答流程',
          steps: [
            { title: '选择入口', description: '从开始问答或智能体空间进入。' },
            { title: '提出问题', description: '围绕堆物理、材料、热工或燃料循环发起提问。' },
            { title: '多轮追问', description: '结合所内知识持续追问并核对资料。' },
            { title: '核对来源', description: '查看所内文献与外部来源引用。' },
          ],
        },
        {
          name: '知识库构建流程',
          steps: [
            { title: '创建知识库', description: '选择向量模型与课题范围。' },
            { title: '资料入库', description: '上传论文、实验报告与设计文件。' },
            { title: '切片索引', description: '解析文档并切片、向量化入库。' },
            { title: '绑定智能体', description: '在智能体配置中启用知识范围。' },
          ],
        },
        {
          name: '智能体生成与发布流程',
          steps: [
            { title: '描述课题需求', description: '说明智能体要解决的科研问题与使用对象。' },
            { title: '生成配置', description: '生成提示词与智能体配置。' },
            { title: '绑定资源', description: '选择模型、知识库、MCP 工具与记忆。' },
            { title: '评估发布', description: '调试与评估通过后发布到智能体空间。' },
          ],
        },
        {
          name: 'MCP 工具接入流程',
          steps: [
            { title: '添加服务', description: '选择远程链接或容器化部署方式。' },
            { title: '配置参数', description: '填写服务地址与鉴权信息。' },
            { title: '启用工具', description: '在 MCP 空间启用并测试工具。' },
            { title: '接入智能体', description: '在智能体配置中调用该工具。' },
          ],
        },
      ],
    },
    'ifrs9-system': {
      modulesHeading: '四个核心模块',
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
    'residual-value-management': {
      modulesHeading: '四个核心模块',
      intro:
        '以下界面截取自真实运行的残值管理系统「星值引擎」。系统覆盖残值评估、模型部署、预评模型、基础数据与权限审计，这里保留首页、评估工作台、专用模型部署与预评模型四个界面，完整功能按需展开。',
      shots: [
        {
          id: 'overview',
          label: '首页概览',
          src: `${rv}/overview.jpg`,
          thumb: `${rv}/overview.thumb.jpg`,
          caption: '首页概览：左侧按残值评估、模型部署、算法/数据/权限/日志组织导航，右侧说明系统定位与四项核心能力。',
        },
        {
          id: 'assessment',
          label: '残值评估',
          src: `${rv}/assessment.jpg`,
          thumb: `${rv}/assessment.thumb.jpg`,
          caption:
            '已上市车型评估：填写品牌、车系、车型、城市、上牌时间与行驶里程，右侧返回残值结果与 12–60 月残值率矩阵。',
        },
        {
          id: 'deploy-special',
          label: '专用模型部署',
          src: `${rv}/deploy-special.jpg`,
          thumb: `${rv}/deploy-special.thumb.jpg`,
          caption:
            '专用模型部署：按品牌/车系/车型管理模型，支持参数配置、灰度测试、上线/下线与模型文件上传。',
        },
        {
          id: 'pre-assessment',
          label: '预评模型',
          src: `${rv}/pre-assessment.jpg`,
          thumb: `${rv}/pre-assessment.thumb.jpg`,
          caption:
            '预评模型：按品牌/车系展示 R²、1 月/12 月残值、模型日期与状态，支持训练部署、参数配置与模型回滚。',
        },
      ],
      modules: [
        {
          name: '残值评估',
          scope: '已上市 · 未上市车型',
          description:
            '基于 PMML 残值模型与车辆基础数据，为业务人员提供自助评估入口：选择车辆与车况后返回残值结果和月度残值率矩阵，并可导出 PDF 报告。',
          dimensions: [
            { label: '已上市车型', text: '品牌 → 车系 → 车型级联选择，结合城市、上牌时间与里程评估' },
            { label: '未上市车型', text: '支持新车系与旧车系新车系，以指导价、预测车龄与里程测算' },
            { label: '结果输出', text: '12–60 月残值率矩阵、评估结果展示与 PDF 报告导出' },
          ],
        },
        {
          name: '模型部署',
          scope: '专用 · 通用 · 预评',
          description:
            '把离线训练的残值模型统一纳管：按应用范围上传模型、配置业务参数，并通过灰度测试、上线/下线与回滚控制模型在各品牌、车系和车型上的生效范围。',
          dimensions: [
            { label: '专用模型', text: '按品牌、车系或车型定制，服务单车型/单系列评估' },
            { label: '通用模型', text: '全品牌集成算法，覆盖跨品牌、跨车型与产品设计测算' },
            { label: '预评模型', text: '按车系训练，展示 R² 与 1/12 月残值，支持灰度与回滚' },
          ],
        },
        {
          name: '数据与参数',
          scope: '车辆主数据 · 系数',
          description:
            '统一维护品牌、车系、车型等基础数据，并提供上传、查询、模板下载与回滚；模型参数支持调整值、机构/个人折扣、新能源与营运系数配置。',
          dimensions: [
            { label: '基础数据', text: '品牌、车系、车型上传与同步，支持模板下载和按条件查询' },
            { label: '模型参数', text: '调整值、机构/个人折扣、新能源系数与营运车辆系数' },
            { label: '数据回滚', text: '上传批次可回滚，保留数据版本与操作记录' },
          ],
        },
        {
          name: '组织与审计',
          scope: '多组织 · 权限 · 日志',
          description:
            '面向公司、部门与多角色协作，提供功能级权限和全流程日志，满足分级使用、内控与审计追溯要求。',
          dimensions: [
            { label: '组织管理', text: '公司、部门、用户分级维护，支持启用/停用与归属调整' },
            { label: '角色权限', text: '角色-功能权限矩阵，页面与接口双重校验' },
            { label: '操作审计', text: '登录、评估、导出、操作、上传等 8 类日志可查询' },
          ],
        },
      ],
      groups: [
        {
          name: '残值评估',
          summary: '选择车辆 → 填写车况 → 模型推理 → 结果与报告',
          features: [
            {
              name: '已上市车型评估',
              description: '按品牌、车系、车型、城市、上牌时间与行驶里程评估，自动匹配专用或通用模型。',
              tags: ['车辆级联', 'PMML 推理'],
            },
            {
              name: '未上市车型评估',
              description: '支持新车系与旧车系新车系两条路径，用新车指导价、预测车龄与里程完成残值预测。',
              tags: ['未上市车型', '残值预测'],
            },
            {
              name: '残值率矩阵',
              description: '输出 12–60 月、多里程档位的残值率矩阵，辅助判断残值趋势与异常。',
              tags: ['月度矩阵', '趋势判断'],
            },
            {
              name: 'PDF 报告导出',
              description: '将车辆信息、评估结果与残值矩阵导出为 PDF，便于评审与留档。',
              tags: ['报告导出', '评审留档'],
            },
            {
              name: '第三方评估接口',
              description: '提供标准化的第三方评估 API，支持外部系统按车辆信息获取残值结果。',
              tags: ['开放接口', '对外输出'],
            },
          ],
        },
        {
          name: '模型部署',
          summary: '上传模型 → 参数配置 → 灰度测试 → 上线/回滚',
          features: [
            {
              name: '专用模型部署',
              description: '按品牌、车系或车型上传 PMML 模型，维护应用对象、模型名称与生效状态。',
              tags: ['专用模型', 'PMML'],
            },
            {
              name: '通用模型部署',
              description: '管理覆盖全品牌的集成算法模型，支持算法选择、模型上传与状态切换。',
              tags: ['通用模型', '全品牌'],
            },
            {
              name: '预评模型',
              description: '按车系训练与部署预评模型，展示 R²、1 月/12 月残值、模型日期与上线状态。',
              tags: ['模型训练', 'R² 监控'],
            },
            {
              name: '参数配置',
              description: '配置调整值、机构/个人折扣、新能源系数与营运系数，参数变化即时作用于评估结果。',
              tags: ['业务参数', '折扣系数'],
            },
            {
              name: '灰度与回滚',
              description: '支持灰度测试、上线、下线与按日期回滚，控制模型切换风险。',
              tags: ['灰度发布', '模型回滚'],
            },
          ],
        },
        {
          name: '数据与参数',
          summary: '模板下载 → 数据上传 → 校验同步 → 版本回滚',
          features: [
            {
              name: '基础数据上传',
              description: '上传品牌、车系、车型等基础数据，系统完成校验、解析与入库。',
              tags: ['Excel 上传', '数据校验'],
            },
            {
              name: '车型查询',
              description: '按品牌、车系与车型名称查询车辆主数据，查看创建与修改时间。',
              tags: ['主数据', '条件查询'],
            },
            {
              name: '品牌系数',
              description: '按品牌与算法维护残值系数，支持查询、更新与历史版本回滚。',
              tags: ['品牌系数', '算法维度'],
            },
            {
              name: '模板与回滚',
              description: '提供标准上传模板，上传批次可回滚，降低误操作影响。',
              tags: ['模板下载', '批次回滚'],
            },
          ],
        },
        {
          name: '组织与审计',
          summary: '公司/部门 → 用户/角色 → 权限矩阵 → 日志审计',
          features: [
            {
              name: '公司与部门',
              description: '维护公司、部门层级及归属关系，支持组织调整与启停。',
              tags: ['组织架构', '分级管理'],
            },
            {
              name: '用户与角色',
              description: '管理用户账号、角色与数据权限，支持账号启停和审核人配置。',
              tags: ['RBAC', '账号管理'],
            },
            {
              name: '权限矩阵',
              description: '按模块与操作配置角色权限，前端页面与后端接口同步校验。',
              tags: ['功能权限', '接口鉴权'],
            },
            {
              name: '日志审计',
              description: '覆盖登录、评估、导出、操作、用户、公司部门、数据上传与预评估 8 类日志。',
              tags: ['审计日志', '全流程追溯'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '残值评估流程',
          steps: [
            { title: '选择车辆', description: '按品牌、车系、车型逐级选择，并指定城市与上牌时间。' },
            { title: '填写车况', description: '输入行驶里程，未上市车型补充新车指导价与预测车龄。' },
            { title: '模型推理', description: '系统匹配专用/通用模型，加载 PMML 完成残值计算。' },
            { title: '结果与报告', description: '展示残值结果与月度矩阵，按需导出 PDF 报告。' },
          ],
        },
        {
          name: '模型上线流程',
          steps: [
            { title: '上传模型', description: '按品牌、车系或车型上传 PMML 模型文件并登记应用对象。' },
            { title: '配置参数', description: '设置调整值、机构/个人折扣与新能源、营运系数。' },
            { title: '灰度测试', description: '对小范围用户开放，验证模型输出与业务预期。' },
            { title: '上线或回滚', description: '确认后上线生效；异常时下线并按日期回滚。' },
          ],
        },
        {
          name: '预评模型流程',
          steps: [
            { title: '选择车系', description: '按品牌与车系确定训练范围，检查样本量与 R²。' },
            { title: '训练部署', description: '触发模型训练并生成对应日期的预评模型。' },
            { title: '参数配置', description: '维护车系系数、阈值与残值率上下限。' },
            { title: '灰度上线', description: '灰度测试通过后上线，持续观察 1 月/12 月残值。' },
          ],
        },
        {
          name: '数据维护流程',
          steps: [
            { title: '下载模板', description: '按数据类型下载标准 Excel 模板。' },
            { title: '上传数据', description: '上传品牌、车系、车型或系数数据，系统校验格式。' },
            { title: '同步生效', description: '解析入库并刷新评估页面可选范围。' },
            { title: '异常回滚', description: '发现数据问题时按批次回滚到上一版本。' },
          ],
        },
      ],
    },
    'fuzzy-matching': {
      eyebrow: 'SYSTEM / ARCHITECTURE',
      heading: '系统架构',
      modulesHeading: '四个核心模块',
      intro:
        '以下展示反欺诈模糊匹配系统的 SOA 分层架构与匹配算法链路（图源：系统设计文档）。系统面向电话、单位名称、公司地址、居住地址与户籍地址 5 类字段提供单条、批量与两两匹配能力，算法按数据类型分流，并依托 Redis 多级缓存与异步落库支撑高并发调用。',
      shots: [
        {
          id: 'architecture',
          label: 'SOA 系统架构',
          src: `${fuzzy}/architecture.jpg`,
          thumb: `${fuzzy}/architecture.thumb.jpg`,
          caption:
            'SOA 分层架构：应用层（Web / API）→ 服务层（单条与批量匹配、地址匹配引擎）→ 业务层（名称、地址、号码、缓存与日志）→ 数据层（MySQL、Redis），模块解耦、单一职责并通过异步处理支撑批量任务。',
        },
        {
          id: 'algorithm',
          label: '匹配算法链路',
          src: `${fuzzy}/algorithm.jpg`,
          thumb: `${fuzzy}/algorithm.thumb.jpg`,
          caption:
            '算法链路：数据输入 → 类型判定 → 分类处理。号码走精确匹配；名称走 N-gram 候选集、前置判别与五算法并行；地址走标准化、候选集、前置判别、五算法并行与数字核验，最终输出匹配结果。',
        },
      ],
      modules: [
        {
          name: '匹配接口',
          scope: '单条 · 批量 · 两两',
          description:
            '对电话、单位名称、公司地址、居住地址与户籍地址 5 类字段提供单条、批量与两两匹配接口，统一字段白名单、长度校验与异常兜底，批量任务支持部分成功返回。',
          dimensions: [
            { label: '接口入口', text: '/fuzzy、/fuzzy/single、/fuzzy/batch、/fuzzy/pair' },
            { label: '批量策略', text: '按数据量动态分片 20/50/100/200 条，并发分片数按 CPU 核数 - 2 计算' },
            { label: '返回口径', text: '命中 ID 与概率、决策结果、错误明细；部分成功返回 207' },
          ],
        },
        {
          name: '名称智能匹配',
          scope: 'N-gram · 候选集 · 五算法',
          description:
            '单位名称经预处理、有效性校验与 N-gram 倒排索引召回候选，再对候选执行五类相似度算法加权打分，按文本长度自适应权重并以 91 分阈值决策。',
          dimensions: [
            { label: '候选召回', text: '2-gram 倒排索引，至少命中一半 N-gram 才进入候选集' },
            { label: '相似度融合', text: 'ratio、partial_ratio、token_set、token_sort、WRatio 按文本长度加权' },
            { label: '有效性过滤', text: '企业、机关、学校、医院、银行等后缀白名单，过滤无效名称' },
          ],
        },
        {
          name: '地址标准化核验',
          scope: '解析 · 索引 · 数字核验',
          description:
            '地址先做繁简转换、特殊字符清理与关键词标准化，再解析为省、市、区县、乡镇、村居、道路、小区、详址八级结构；按层级索引逐级交集召回候选，最后用门牌数字核验修正得分。',
          dimensions: [
            { label: '结构化解析', text: '内置全国省市区县与乡镇街道数据，输出 8 个地址字段' },
            { label: '逐级筛选', text: '按省 → 市 → 区县 → 乡镇 → 村居连续交集，遇空字段即停止' },
            { label: '数字核验', text: '数字缺失或重叠率低于 70% 扣 19 分，地址阈值为 88' },
          ],
        },
        {
          name: '性能与数据同步',
          scope: '缓存 · 并发 · 一致性',
          description:
            'Redis 同时承载匹配值缓存、N-gram 倒排与地址索引，配合分布式锁与异步批量落库；后台任务在启动时全量加载、运行期定期双向增量同步，并通过 Pub/Sub 广播缓存版本。',
          dimensions: [
            { label: '多级缓存', text: '值缓存、倒排索引、地址字段索引与候选集结果缓存' },
            { label: '并发控制', text: 'Redis 分布式锁 + 双重检查，避免并发重复建档' },
            { label: '数据一致性', text: '启动全量同步 + 定时增量同步 + 唯一键去重批量插入' },
          ],
        },
      ],
      groups: [
        {
          name: '匹配算法',
          summary: '类型判定 → 预处理 → 候选召回 → 混合打分 → 决策',
          features: [
            {
              name: '电话精确匹配',
              description: '去除 +86 与非数字字符后精确比对，命中直接复用既有 ID，未命中生成新 ID 建档。',
              tags: ['号码清洗', '精确匹配'],
            },
            {
              name: 'N-gram 候选召回',
              description: '以 2-gram 倒排索引召回潜在单位，至少匹配一半 N-gram 才进入候选，避免全量比对。',
              tags: ['倒排索引', '候选集'],
            },
            {
              name: '五算法动态加权',
              description: 'ratio、partial、token_set、token_sort 与 WRatio 按平均文本长度选择权重，短文本偏重 WRatio，长文本偏重 ratio。',
              tags: ['多算法', '动态权重'],
            },
            {
              name: '地址数字核验',
              description: '地址匹配叠加门牌数字校验，数字缺失或重叠不足 70% 时扣 19 分，降低同路不同号误配。',
              tags: ['数字核验', '误配控制'],
            },
            {
              name: '名称有效性过滤',
              description: '按有限公司、集团、政府、学校、医院、银行等后缀白名单判断名称可建档性，过滤个体、自营等噪声。',
              tags: ['白名单', '噪声过滤'],
            },
            {
              name: '两两实时比对',
              description: '两两接口跳过落库，直接对两条文本执行同一套预处理与混合匹配，返回概率与决策。',
              tags: ['pair 接口', '实时比对'],
            },
          ],
        },
        {
          name: '服务与性能',
          summary: '动态分片 → 线程池并发 → 缓存命中 → 异步落库',
          features: [
            {
              name: '动态批量分片',
              description: '按记录数选择 20/50/100/200 条分片，并发分片数按 CPU 核数 - 2 计算，兼顾吞吐与稳定。',
              tags: ['批处理', '动态分片'],
            },
            {
              name: '线程池并发',
              description: '全局线程池上限 8 个线程，单条任务 30 秒超时，分片异常隔离并返回错误明细。',
              tags: ['ThreadPool', '超时隔离'],
            },
            {
              name: 'Redis 多级缓存',
              description: '匹配结果、候选集与地址索引全部落 Redis；地址解析器本地缓存重复地址的解析结果。',
              tags: ['Redis', '缓存命中'],
            },
            {
              name: '分布式锁',
              description: '基于 Redis 的锁装饰器保证同一名称、号码或候选集在并发请求下只写入一次。',
              tags: ['并发安全', '幂等'],
            },
            {
              name: '异步批量落库',
              description: '匹配结果先返回，新增记录交由数据库线程池批量插入，唯一键冲突自动跳过。',
              tags: ['异步', '批量插入'],
            },
            {
              name: '健康检查',
              description: '/health 汇总 Redis、MySQL、线程池与运行时长状态，便于部署后巡检。',
              tags: ['可观测', '运维'],
            },
          ],
        },
        {
          name: '数据与部署',
          summary: '缓存预热 → 增量同步 → 缓存广播 → 生产部署',
          features: [
            {
              name: '五张业务表',
              description: '单位名称、电话、公司地址、居住地址与户籍地址五张表，地址表拆分 8 个结构化字段并设置唯一键。',
              tags: ['MySQL', '唯一约束'],
            },
            {
              name: '启动全量同步',
              description: '服务启动时清空并重建 Redis 缓存，按字段类型全量加载数据库记录并初始化 ID 生成器。',
              tags: ['缓存预热', '全量同步'],
            },
            {
              name: '定时增量同步',
              description: '后台线程默认每 10 小时执行一次双向增量同步（回溯 2 小时），比对数据库与缓存记录数并补齐缺失数据。',
              tags: ['增量同步', '一致性校验'],
            },
            {
              name: '缓存更新广播',
              description: '通过 Redis Pub/Sub 发布缓存版本，多实例订阅后感知缓存更新。',
              tags: ['Pub/Sub', '多实例'],
            },
            {
              name: '业务 ID 生成',
              description: '按 G + 字段前缀 + 日期 + 7 位序号生成主键，7 位序号含机器号，单机每天上限 100 万。',
              tags: ['ID 生成', '多机部署'],
            },
            {
              name: '生产部署',
              description: 'Nginx + Gunicorn(gevent) + Supervisor + Logrotate，提供 Linux 一键部署脚本与手工部署步骤。',
              tags: ['Nginx', 'Gunicorn'],
            },
            {
              name: '接口回归测试',
              description: 'apiTest.py 覆盖单条、批量、两两与健康检查接口，支持部署后快速回归验证。',
              tags: ['接口测试', '回归验证'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '单条匹配流程',
          steps: [
            { title: '字段校验', description: '校验字段类型、字符串类型与长度范围（名称 5–50、地址 7–100、号码 7–20）。' },
            { title: '数据预处理', description: '清理特殊字符与停用词、繁转简；地址解析为八级结构，号码仅保留数字。' },
            { title: '候选召回', description: '号码查缓存；名称走 N-gram 倒排；地址按行政区划索引逐级交集。' },
            { title: '混合打分', description: '对候选执行五算法加权，名称阈值 91、地址阈值 88；地址叠加数字核验扣分。' },
            { title: '建档返回', description: '命中返回既有 ID；未命中生成新 ID，异步写入 MySQL 并更新 Redis 索引。' },
          ],
        },
        {
          name: '批量匹配流程',
          steps: [
            { title: '请求校验', description: '校验记录数组与字段白名单，统计总量与非法字段。' },
            { title: '动态分片', description: '按记录数确定分片大小与最大并发分片数。' },
            { title: '并发处理', description: '线程池逐条匹配，单条 30 秒超时，失败记录单独收集。' },
            { title: '结果汇总', description: '汇总成功与失败数量，全部成功返回 200，部分成功返回 207。' },
            { title: '异步落库', description: '收集新增记录批量插入，按唯一键跳过重复数据。' },
          ],
        },
        {
          name: '数据同步流程',
          steps: [
            { title: '启动预热', description: '清空 Redis 并按字段类型全量加载 MySQL 数据。' },
            { title: '定时同步', description: '同步线程定期执行双向增量同步，补齐新增记录。' },
            { title: '一致性校验', description: '比对数据库与缓存记录数，异常时记录日志并在下一轮重试。' },
            { title: '缓存广播', description: '发布缓存版本消息，通知多实例更新。' },
          ],
        },
      ],
    },
    'risk-strategy-mining': {
      intro:
        '以下界面截取自真实运行的风险策略挖掘平台。页面只保留工作台、挖掘工作台、任务详情与候选规则四个界面，功能清单按需展开。',
      shots: [
        {
          id: 'overview',
          label: '工作台概览',
          src: `${risk}/overview.jpg`,
          thumb: `${risk}/overview.thumb.jpg`,
          caption: '工作台：用户、部门、角色与菜单规模，最近操作审计与平台版本信息。',
        },
        {
          id: 'workbench',
          label: '挖掘工作台',
          src: `${risk}/workbench.jpg`,
          thumb: `${risk}/workbench.thumb.jpg`,
          caption: '挖掘工作台按「数据 → 特征 → 挖掘 → 组合 → 汇总」分段配置，任务参数以快照冻结，保证结果可复现。',
        },
        {
          id: 'detail',
          label: '任务详情与最优组合',
          src: `${risk}/detail.jpg`,
          thumb: `${risk}/detail.thumb.jpg`,
          caption: '任务完成后输出结果摘要与最优组合：逐条规则累计命中率、Lift、召回与边际增益，并附特征重要性、组合权衡与精确率-召回率曲线。',
        },
        {
          id: 'candidates',
          label: '候选规则明细',
          src: `${risk}/candidates.jpg`,
          thumb: `${risk}/candidates.thumb.jpg`,
          caption: '候选规则池标注单特征、交叉特征与树模型来源，展示命中数、命中率、坏率、Lift、精确率、召回率与 F1，支持按表达式与来源筛选。',
        },
      ],
      modules: [
        {
          name: '数据管理',
          scope: '样本接入与质量画像',
          description:
            '上传 CSV/TSV/XLSX/JSON 样本，自动完成编码探测、字段元数据登记、质量画像与样本快照，为后续挖掘提供统一口径。',
          dimensions: [
            { label: '数据集接入', text: '多格式上传、编码与分隔符探测、字段类型识别' },
            { label: '质量画像', text: '缺失、常量、近似唯一与高缺失字段自动标记' },
            { label: '样本快照', text: '目标列与坏率统计，大样本按参数采样并记录种子' },
          ],
        },
        {
          name: '特征工程',
          scope: '变量分析、分箱与衍生',
          description:
            '对候选变量做分箱与区分度分析，按 IV 阈值筛选特征，并通过冻结特征集锁定特征列表、衍生规格与统计口径。',
          dimensions: [
            { label: '变量分析', text: 'IV、KS、AUC、PSI 与分箱明细' },
            { label: '特征衍生', text: '交叉（乘/除）、比率、多项式与对数四类衍生' },
            { label: '特征集冻结', text: '不可变版本，供挖掘与评估共用同一口径' },
          ],
        },
        {
          name: '规则挖掘',
          scope: '单特征、交叉与树模型规则',
          description:
            '按单特征、交叉特征与树模型三条路径生成候选规则，树路径自动转为 AND 条件，候选池经训练集复评、去重与截断后收敛。',
          dimensions: [
            { label: '单特征规则', text: '分箱阈值与「为缺失」分支，输出方向与阈值' },
            { label: '交叉特征规则', text: '多变量组合，按 Lift 与命中数过滤低效组合' },
            { label: '树模型规则', text: 'DT / RF / GBDT / 卡方 / 信息增益五种准则' },
          ],
        },
        {
          name: '评估与策略',
          scope: '组合评分、策略版本与报告',
          description:
            '组合搜索以高 Lift 规则为种子逐层扩展，按五类目标输出排名与 PR 曲线；验证后的组冻结为策略版本，支持发布、回滚与报告导出。',
          dimensions: [
            { label: '多目标排名', text: 'F1 / TOP_LIFT / COMPOSITE / MAX_LIFT / MIN_HIT' },
            { label: '规则评估', text: '训练 / 测试 / OOT 指标与周期稳定性' },
            { label: '策略沉淀', text: '策略卡版本发布、回滚、版本差异与 ABTest' },
          ],
        },
      ],
      groups: [
        {
          name: '数据管理',
          summary: '上传 → 编码探测 → 质量画像 → 样本快照',
          features: [
            {
              name: '数据集上传',
              description: '支持 CSV/TSV/XLSX/JSON，自动探测编码、分隔符与字段类型，登记行数、列数、目标列与文件指纹。',
              tags: ['多格式', '编码探测'],
            },
            {
              name: '数据质量画像',
              description: '统计缺失率、常量列、近似唯一列与高缺失字段，给出质量分与清洗建议，问题字段可在挖掘前直接剔除。',
              tags: ['质量分', '缺失分析'],
            },
            {
              name: '样本快照',
              description: '记录目标列、坏率与采样参数；样本超过阈值时自动采样并保留随机种子，保证重跑口径一致。',
              tags: ['目标列', '可复现'],
            },
          ],
        },
        {
          name: '特征工程',
          summary: '变量分析 → 分箱 → 衍生 → 特征集冻结',
          features: [
            {
              name: '变量分析',
              description: '对候选变量计算 IV、KS、AUC、PSI 与分箱明细，按 IV 阈值与最大特征数筛选入模变量。',
              tags: ['IV / KS', '分箱'],
            },
            {
              name: '特征衍生',
              description: '支持交叉（乘/除）、比率、多项式与对数四类衍生方式，衍生规格随特征集一起冻结。',
              tags: ['特征衍生', '规格冻结'],
            },
            {
              name: '特征集冻结',
              description: '冻结特征列表、衍生规格与统计口径，形成不可变版本，挖掘与评估引用同一版本以保证结果可比较。',
              tags: ['版本化', '口径一致'],
            },
          ],
        },
        {
          name: '规则挖掘',
          summary: '单特征 → 交叉 → 树模型 → 候选池收敛',
          features: [
            {
              name: '单特征规则',
              description: '按分箱阈值生成 FR 规则，并补充「为缺失」分支，输出规则方向、阈值与命中样本数。',
              tags: ['单特征', 'FR 规则'],
            },
            {
              name: '交叉特征规则',
              description: '多变量组合生成交叉规则，按 Lift 双向阈值、最小命中数与最大候选数过滤低效组合。',
              tags: ['交叉特征', '规则过滤'],
            },
            {
              name: '树模型规则',
              description: '用 numpy 实现深度受限 CART，支持决策树、随机森林、GBDT、卡方与信息增益五种准则，叶路径自动转为 AND 条件规则。',
              tags: ['CART', 'DT / RF / GBDT'],
            },
            {
              name: '候选池收敛',
              description: '训练集复评、表达式去重、Lift 双向阈值与最大候选数截断，抑制过拟合候选进入组合搜索。',
              tags: ['去重', '过拟合抑制'],
            },
          ],
        },
        {
          name: '评估与策略',
          summary: '组合排名 → 规则评估 → 策略版本 → 报告',
          features: [
            {
              name: '组合排名',
              description: '以高 Lift 规则为种子逐层 OR 扩展，自动剔除被覆盖的冗余规则，按五类目标排名并输出组合散点与 PR 曲线。',
              tags: ['多目标', 'PR 曲线'],
            },
            {
              name: '规则增益矩阵',
              description: '两两计算「在策略 A 之后叠加策略 B 还能多拦截多少坏样本」，用增量 Lift 与增量召回确定规则上线顺序。',
              tags: ['增量 Lift', '上线顺序'],
            },
            {
              name: '规则评估',
              description: '在训练、测试与 OOT 集上复核指标，检查规则相关性与周期稳定性，沉淀可上线策略。',
              tags: ['训练 / 测试', '稳定性'],
            },
            {
              name: '策略版本与报告',
              description: '策略卡发布、回滚与版本差异；生成画像、挖掘、评估与策略报告，支持 HTML 预览与多格式异步导出。',
              tags: ['版本管理', 'HTML / PDF'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: '规则挖掘全流程',
          steps: [
            { title: '选择数据与特征', description: '选择就绪数据集与冻结特征集，填写任务名称与任务类型。' },
            { title: '配置挖掘参数', description: '设置 IV 阈值、Lift 双向阈值、缺失处理、采样、衍生、切分比例与随机种子。' },
            { title: '执行规则挖掘', description: '依次执行单特征、交叉与树模型挖掘，候选池经训练集复评、去重与截断收敛。' },
            { title: '组合搜索与排名', description: '从高 Lift 种子逐层扩展组合，按目标函数排名并生成 PR 曲线与组合散点。' },
            { title: '结果汇总', description: '输出最优组合、候选规则明细、树模型重要性与测试集指标，参数快照随任务落库。' },
          ],
        },
        {
          name: '策略沉淀流程',
          steps: [
            { title: '选定组合', description: '从组合排名中选定目标组合，核对累计命中率、Lift 与边际增益。' },
            { title: '规则评估', description: '在训练 / 测试 / OOT 上复核指标与稳定性，检查规则相关性与增量贡献。' },
            { title: '冻结版本', description: '把组合冻结为策略卡版本，记录版本差异与预期影响。' },
            { title: '发布与回溯', description: '发布策略版本并支持回滚，配套 ABTest 实验与报告导出。' },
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
    'robot-agent': {
      eyebrow: "EMBODIED AI / CONTROL CONSOLE",
      heading: "Agent Console & Task Loop",
      modulesHeading: "Four core layers",
      intro: "These screens come from the latest RobotAgent web console running live with the simulation backend in writable mode: the third-person main view and the head / left / right auxiliary views are MuJoCo simulation renders, not real-camera footage. The cockpit puts task dispatch, the main and three auxiliary views, dual-arm telemetry, scene objects, joint angles, and manual controls on one screen; tasks and logs persist in PostgreSQL, and task details expand into a multi-round iteration timeline with tool arguments and results.",
      shots: [
        {
          id: "overview",
          label: "Cockpit overview",
          src: `${robotBase}/overview.jpg`,
          thumb: `${robotBase}/overview.thumb.jpg`,
          caption: "Cockpit overview: the top bar shows the simulation backend, writable mode, PostgreSQL, and event-stream status. Below task dispatch are the third-person main view (drag to orbit, wheel to zoom, double-click to reset), head / left / right auxiliary views, and the always-visible arm state and current-task column."
        },
        {
          id: "detail",
          label: "Task detail timeline",
          src: `${robotBase}/detail.jpg`,
          thumb: `${robotBase}/detail.thumb.jpg`,
          caption: "Task detail: execution mode, planning rounds, and duration, followed by a gate → planning rounds and tool calls → iterations → wrap-up timeline with tool arguments, results, internal stage trace, and failure reasons."
        },
        {
          id: "telemetry",
          label: "Telemetry and manual control",
          src: `${robotBase}/telemetry.jpg`,
          thumb: `${robotBase}/telemetry.thumb.jpg`,
          caption: "Telemetry and manual control: below the run metrics are dual-arm TCP poses, gripper openings, scene-object coordinates with freshness, q14 joint angles, and serialized manual actions for grippers, whole-body standby, and TCP moves."
        },
        {
          id: "tasks",
          label: "Tasks and logs",
          src: `${robotBase}/tasks.jpg`,
          thumb: `${robotBase}/tasks.thumb.jpg`,
          caption: "The task center supports status filters, search, pagination, notes, and deletion; operation logs filter by action / task / system / connection kind and level. Tasks, tool steps, and events persist in PostgreSQL with logical deletion."
        }
      ],
      modules: [
        {
          name: "Planning and Safety Gates",
          scope: "Function Calling · multi-turn feedback · multi-stage tasks",
          description: "The LLM only translates intent into constrained tool calls and never emits low-level joint commands. Arguments pass JSON Schema and tool pre-checks before runtime gates; execution results can return to the planner for a bounded number of follow-up turns and successful recipe reuse. Multi-stage sequential tasks emit all tools in one plan, and missing stages are auto-completed and retried.",
          dimensions: [
            {
              label: "Toolset",
              text: "15 registered tools, with 11 task tools exposed by default"
            },
            {
              label: "Execution",
              text: "Sequential execution, fail-fast, cancellation, human approval, and standby return"
            },
            {
              label: "Experience",
              text: "Successful sequences become recipes; missing stages are auto-completed and retried"
            }
          ]
        },
        {
          name: "Perception and Interior Planning",
          scope: "Open vocabulary · deep-box 4-layer recognition · multi-view",
          description: "A merged bottle/box vocabulary runs in one inference pass, while depth back-projection measures the bottle, rim, and floor. Deep-box scenes use a four-layer recognition and re-measurement flow to separate bottle and box point clouds: L1 3D cavity ROI and line-of-sight through the opening reject outer-rim points; L2 learns bottle height/diameter priors from clean measurements and prefers track_id association; L3 adds transparent-bottle RGB fallback and finger-depth reach criteria; L4 fuses neck views and uses wrist re-measurement at the box opening as a fallback. Placement moves beyond a fixed box-center offset: obstacles and gripper occupancy are removed from interior free space, and reachable goals with wall clearance are selected.",
          dimensions: [
            {
              label: "Geometry",
              text: "RIM / floor / cavity / EDT maximum inscribed circle with failure reasons"
            },
            {
              label: "Deep-box recognition",
              text: "L1–L4 recognition and re-measurement, separating rim contamination from deep-box misses"
            },
            {
              label: "Instances",
              text: "Global IoU, center gates, and single-instance re-identification with containment and occlusion"
            }
          ]
        },
        {
          name: "Skills and Staged Verification",
          scope: "17 steps · four criteria · IK feasibility scoring",
          description: "Pick-and-place is split into pick steps 1–8 and place steps 9–17, with top and side grasps sharing the same skill interface. Candidate generation adds OBB proposals plus IK feasibility and pinocchio manipulability scoring, and grasp pre-checks cover grip force and extrinsics; a right-arm jaw lateral offset fixes bottles knocked over by right-hand in-box grasps. Motion, grasping, transfer, and placement stages periodically read pose and gripper feedback, handle deviations at substep checkpoints, and fail on stall timeout.",
          dimensions: [
            {
              label: "Criteria",
              text: "Grasp width, lift drift, tilt residual, drop point, and final tilt"
            },
            {
              label: "Exceptions",
              text: "Correct first, then re-grasp or re-plan; explicitly reject unreachable or unresolved contents"
            },
            {
              label: "Evidence",
              text: "run_id, action_id, stage observations, monitor events, and return codes persisted"
            }
          ]
        },
        {
          name: "Dual-backend Console",
          scope: "FastAPI · WebSocket · PostgreSQL",
          description: "The web layer depends only on a unified Backend protocol, switching between SimBackend and RealBackend without changing the frontend, routes, or task pipeline. The console uses a cockpit layout — third-person main view, three auxiliary cameras, and an always-visible key-info column — with a task-detail timeline showing multi-round iterations plus tool arguments and results. Real mode adds background frame caching, measured TCP/gripper state, and perception snapshots; all writes execute inside a global serial lock.",
          dimensions: [
            {
              label: "Live state",
              text: "Third-person main view + three streams, TCP, q14, grippers, object age_ms, and stale-frame markers"
            },
            {
              label: "Safety",
              text: "Loopback by default, read-only mode, task switch, token auth, and software stop"
            },
            {
              label: "Audit",
              text: "web_tasks / web_task_steps / web_logs with base columns and logical deletion"
            }
          ]
        }
      ],
      groups: [
        {
          name: "Orchestration and Evidence",
          summary: "Instruction → plan → gates → sequential execution → result and evidence",
          features: [
            {
              name: "Function Calling",
              description: "The registry generates model tool descriptions; arguments pass JSON Schema validation and tool pre_check.",
              tags: [
                "Schema",
                "Runtime gates"
              ]
            },
            {
              name: "Multi-turn and Recipes",
              description: "Tool feedback informs later planning with turn limits and consecutive-failure stops; multi-stage sequential tasks emit all tools at once and auto-complete missing stages, and successful sequences become recipes.",
              tags: [
                "Feedback",
                "Multi-stage tasks",
                "Recipe memory"
              ]
            },
            {
              name: "Approval and Cancellation",
              description: "Non-read-only tools support HIL approval, cooperative cancellation, and recovery after failure.",
              tags: [
                "HIL",
                "Cancellation"
              ]
            },
            {
              name: "Action Evidence",
              description: "Each call records arguments, gates, elapsed time, return code, stage observations, and monitor events by run and action.",
              tags: [
                "Traceability",
                "JSON artifacts"
              ]
            }
          ]
        },
        {
          name: "Perception and Scene Understanding",
          summary: "Joint observation → deep-box 4-layer recognition → geometry → temporal / cross-view stability → instances and memory",
          features: [
            {
              name: "Joint Detection",
              description: "One merged-vocabulary inference lets bottle and box share the same frame and depth; degenerate estimates are rejected.",
              tags: [
                "YOLO-World",
                "Depth"
              ]
            },
            {
              name: "Deep-box 4-layer Recognition",
              description: "L1 3D cavity ROI and line-of-sight through the opening separate bottle and box point clouds and reject outer-rim points; L2 learns bottle height/diameter priors from clean measurements with track_id-first association; L3 adds transparent-bottle RGB fallback and finger-depth reach criteria; L4 fuses neck views and uses wrist re-measurement at the box opening as a fallback.",
              tags: [
                "Cavity ROI",
                "Bottle prior",
                "Wrist retry"
              ]
            },
            {
              name: "Interior Free Space",
              description: "Rim grids undergo closing, hole filling, and obstacle subtraction; EDT finds the largest feasible inscribed circle and diagnoses openings or narrow spaces.",
              tags: [
                "EDT",
                "Placement"
              ]
            },
            {
              name: "Active Observation",
              description: "Unstable multi-frame results trigger left/center/right neck views and fusion; optional wrist close-range measurement returns to the original pose.",
              tags: [
                "Multi-view",
                "Wrist retry"
              ]
            },
            {
              name: "Tracks and Memory",
              description: "Cross-frame track IDs, inside/on-rim/above/outside relations, and occlusion reports combine with named object geometry and grasp experience.",
              tags: [
                "Track ID",
                "Memory"
              ]
            }
          ]
        },
        {
          name: "Skills and Robot Paths",
          summary: "Candidate scoring → grasp → correct tilt → transfer → place → verify; shared sim/real interfaces",
          features: [
            {
              name: "17-step Pick-and-place",
              description: "Runs full pick_place or separate pick and place, carrying target, arm, and state through held working memory.",
              tags: [
                "Pick / Place",
                "Top / Side"
              ]
            },
            {
              name: "Candidate and Grasp Gates",
              description: "OBB proposals, IK feasibility, and pinocchio manipulability scoring feed into PickPhase; grasp pre-checks cover grip force and extrinsics, and a right-arm jaw lateral offset fixes bottles knocked over by right-hand in-box grasps.",
              tags: [
                "OBB",
                "Pinocchio",
                "Jaw offset"
              ]
            },
            {
              name: "Tilt Correction",
              description: "Fits the wrist-camera cap plane, falls back to bottle-axis cylinder PCA, corrects in bounded rotation steps, and remeasures.",
              tags: [
                "Tilt",
                "Verification"
              ]
            },
            {
              name: "Staged Monitoring",
              description: "Checks pose, drift, and stalls by stage and subgoal, then corrects, re-grasps, or reselects the placement point.",
              tags: [
                "Correction",
                "Stall detect"
              ]
            },
            {
              name: "Real Robot and Sim",
              description: "arm_action → bridge → Nabote moveJ and Revo1 / DH116 hand drivers; simulation runs MuJoCo dynamics with locked-joint gravity compensation, grid-calibrated gripper opening, and real-robot speed limits, while the third-person view renders in a separate subprocess channel.",
              tags: [
                "ROS 2",
                "MoveJ",
                "MuJoCo"
              ]
            }
          ]
        },
        {
          name: "Console and Data",
          summary: "Backend protocol → REST / WebSocket → cockpit live state → PostgreSQL",
          features: [
            {
              name: "Backend Switching",
              description: "SimBackend and RealBackend implement one protocol; real object lists come only from perception, never simulation ground truth.",
              tags: [
                "sim / real",
                "Protocol"
              ]
            },
            {
              name: "Cockpit Layout",
              description: "Third-person main view plus head / left / right auxiliary streams and an always-visible arm-state and current-task column; the main view supports drag-to-orbit, wheel zoom, and double-click reset.",
              tags: [
                "Cockpit",
                "Third-person"
              ]
            },
            {
              name: "Task Detail Timeline",
              description: "Shows a gate → planning rounds and tool calls → iterations → wrap-up timeline with multi-round iterations, tool arguments and results, internal stage trace, and failure reasons.",
              tags: [
                "Timeline",
                "Trace"
              ]
            },
            {
              name: "Task Center and Logs",
              description: "Submit tasks, filter by status, search, paginate, add notes, and delete; operation logs filter by kind and level, and WebSocket pushes start, step, and finish events.",
              tags: [
                "Task steps",
                "WebSocket"
              ]
            },
            {
              name: "Persistence and Safety",
              description: "web_tasks / web_task_steps / web_logs carry id / is_delete / create_time / update_time with logical deletion; read-only is default and tokens are required for external exposure.",
              tags: [
                "PostgreSQL",
                "Soft delete",
                "Audit"
              ]
            }
          ]
        }
      ],
      workflows: [
        {
          name: "Natural-language Pick-and-place",
          steps: [
            {
              title: "Plan and Validate",
              description: "The LLM selects tools and generates arguments; schema, pre-checks, and runtime gates reject invalid calls."
            },
            {
              title: "Perceive and Select",
              description: "Measures bottle, box, and interior free space in one frame, then checks freshness, reachability, and spatial feasibility."
            },
            {
              title: "Execute and Monitor",
              description: "The 17-step state machine runs sequentially while staged pose/gripper checks handle deviations, stalls, and retries."
            },
            {
              title: "Verify and Record",
              description: "Checks grasp, lift, tilt, and placement, then saves tool results, stage evidence, and the run summary."
            }
          ]
        },
        {
          name: "Occlusion and Unstable Observation",
          steps: [
            {
              title: "Detect Instability",
              description: "Rim-contaminated deep-box point clouds, large multi-frame geometry spread, or abnormal cavity openings produce explicit reasons instead of silently accepting unreliable results."
            },
            {
              title: "Layer and Add Views",
              description: "L1 3D cavity ROI and line-of-sight through the opening separate bottle and box point clouds; within budget, fuse three neck views and, when enabled, fall back to wrist re-measurement at the box opening."
            },
            {
              title: "Re-plan the Goal",
              description: "Select a new reachable point with wall clearance inside the fused free-space domain."
            },
            {
              title: "Return and Verify",
              description: "Observation poses must be restored; after release, verify the point lies in free space and review track and containment evidence."
            }
          ]
        },
        {
          name: "Web Task and Audit Flow",
          steps: [
            {
              title: "Submit a Task",
              description: "Once allow_task is enabled, natural-language tasks (including multi-stage sequential tasks) enter the global serial lock and existing safety gates."
            },
            {
              title: "Track in Real Time",
              description: "WebSocket pushes task status and tool steps while the cockpit refreshes third-person / auxiliary views, TCP, gripper, object, and camera state."
            },
            {
              title: "Inspect Details",
              description: "Review each planning round, tool arguments and results, internal stage trace, and failure reasons in the task-detail timeline; failed tasks can be isolated with status filters."
            },
            {
              title: "Trace Logs",
              description: "Tasks, steps, and operation logs persist in PostgreSQL with logical deletion, while file-based action evidence adds stage observations and gate details."
            }
          ]
        }
      ]
    },
    'agent-platform': {
      modulesHeading: 'Four core modules',
      intro:
        'Screens are captured from the TMSR Agent Platform deployed at the Shanghai Institute of Applied Physics, CAS, where it runs as a thorium molten-salt reactor research agent workbench. Four interfaces are kept here: the homepage, core features and scenarios, the Agent repository, and the MCP space.',
      shots: [
        {
          id: 'overview',
          label: 'Homepage overview',
          src: `${agentBase}/overview.jpg`,
          thumb: `${agentBase}/overview.thumb.jpg`,
          caption:
            'Platform homepage: the sidebar groups agent development, resource repositories, and platform operations; the hero presents the thorium molten-salt reactor research workbench.',
        },
        {
          id: 'features',
          label: 'Features and scenarios',
          src: `${agentBase}/features.jpg`,
          thumb: `${agentBase}/features.thumb.jpg`,
          caption:
            'Core features cover research Q&A, knowledge base, agent configuration, and agent space, with scenarios organized by reactor physics, materials, thermal hydraulics, and fuel cycle.',
        },
        {
          id: 'agent-repo',
          label: 'Agent repository',
          src: `${agentBase}/agent-repo.jpg`,
          thumb: `${agentBase}/agent-repo.thumb.jpg`,
          caption:
            'The Agent repository browses tenant-shared agents, manages my agents, and supports publishing and review; the example is a MuJoCo simulation dispatch agent.',
        },
        {
          id: 'mcp',
          label: 'MCP space',
          src: `${agentBase}/mcp.jpg`,
          thumb: `${agentBase}/mcp.thumb.jpg`,
          caption:
            'MCP space manages local and public MCP services; the example is the MuJoCo simulation gateway sim-gateway exposing five tools.',
        },
      ],
      modules: [
        {
          name: 'Research Q&A',
          scope: 'Reactor research · multi-turn',
          description:
            'Answers follow-up questions across reactor physics, thermal hydraulics, materials, and the fuel cycle, grounding each answer in institute knowledge and citing internal and external sources.',
          dimensions: [
            { label: 'Interaction', text: 'Multi-turn Q&A and document cross-checking' },
            { label: 'Sources', text: 'Institute knowledge with citation labels' },
            { label: 'Modes', text: 'Live chat plus automated tasks' },
          ],
        },
        {
          name: 'Knowledge Base',
          scope: 'Papers · reports · design documents',
          description:
            'Chunks papers, experiment reports, and design documents into knowledge bases for retrieval and Q&A; knowledge bases are organized by project and bound to domain agents.',
          dimensions: [
            { label: 'Ingestion', text: 'Multi-format parsing, chunking, and vectorization' },
            { label: 'Retrieval', text: 'Semantic search with original passage lookup' },
            { label: 'Organization', text: 'Knowledge scope and permissions by project' },
          ],
        },
        {
          name: 'Agent Configuration',
          scope: 'Project-specific domain agents',
          description:
            'Generates project-specific agents from natural language, configures prompts, knowledge scope, and tools, then publishes evaluated agents to the agent space for institute-wide reuse.',
          dimensions: [
            { label: 'Generation', text: 'Natural-language prompts and configuration' },
            { label: 'Capabilities', text: 'Models, knowledge, MCP tools, and memory' },
            { label: 'Quality', text: 'Evaluation, debugging, and versioned releases' },
          ],
        },
        {
          name: 'Agent Space',
          scope: 'Institute-wide sharing',
          description:
            'Manages published domain agents for sharing and reuse across reactor physics, materials, thermal hydraulics, and the fuel cycle.',
          dimensions: [
            { label: 'Management', text: 'Create, import, and share agents' },
            { label: 'Directions', text: 'Reactor physics, materials, thermal hydraulics, fuel cycle' },
            { label: 'Reuse', text: 'Chat directly or duplicate and adapt per project' },
          ],
        },
      ],
      groups: [
        {
          name: 'Agent Development',
          summary: 'Model config → Knowledge config → Agent config → Evaluate and publish',
          features: [
            {
              name: 'Model Configuration',
              description: 'Connects LLMs and embedding models with centralized provider, endpoint, and parameter management.',
              tags: ['Multi-model', 'Parameters'],
            },
            {
              name: 'Knowledge Configuration',
              description: 'Creates knowledge bases, binds embedding models, and sets document visibility.',
              tags: ['Knowledge Base', 'Permissions'],
            },
            {
              name: 'Agent Configuration',
              description: 'Configures prompts, models, knowledge scope, tools, and memory.',
              tags: ['Prompt', 'Tool Binding'],
            },
            {
              name: 'Memory Configuration',
              description: 'Sets user-level and agent-level memory to retain long-term context.',
              tags: ['Layered Memory', 'Long Context'],
            },
            {
              name: 'Agent Evaluation',
              description: 'Builds evaluation sets and evaluators, runs batches, and reports results.',
              tags: ['Evaluation Sets', 'Reports'],
            },
            {
              name: 'Workflow Orchestration',
              description: 'Visually orchestrates multi-agent and tool execution flows.',
              tags: ['Workflow', 'Orchestration'],
            },
          ],
        },
        {
          name: 'Knowledge & Memory',
          summary: 'Ingest → index chunks → retrieve and answer → retain memory',
          features: [
            {
              name: 'Knowledge Base Management',
              description: 'Creates and maintains knowledge bases by project, with documents and chunks.',
              tags: ['Knowledge Base', 'Project'],
            },
            {
              name: 'Document Ingestion',
              description: 'Parses and chunks papers, experiment reports, and design documents.',
              tags: ['Parsing', 'Chunking'],
            },
            {
              name: 'Knowledge Retrieval',
              description: 'Semantic search that locates original passages for verification.',
              tags: ['Semantic Search', 'Source Lookup'],
            },
            {
              name: 'Memory Management',
              description: 'Layered memory retains long-term context with search and cleanup.',
              tags: ['Memory', 'Context'],
            },
            {
              name: 'Automated Tasks',
              description: 'Turns repetitive Q&A and document checks into scheduled tasks.',
              tags: ['Automation', 'Scheduling'],
            },
          ],
        },
        {
          name: 'Resource Repositories',
          summary: 'Agent repository → MCP repository → Skill repository → Resource management',
          features: [
            {
              name: 'Agent Repository',
              description: 'Browses tenant-shared agents and manages publishing and review for my agents.',
              tags: ['Agent Repository', 'Review'],
            },
            {
              name: 'MCP Repository',
              description: 'Manages local and public MCP services with remote links and containerized deployment.',
              tags: ['MCP', 'Remote Link'],
            },
            {
              name: 'Skill Repository',
              description: 'Creates, publishes, and reuses Skills with progressive disclosure at runtime.',
              tags: ['Skills', 'Disclosure'],
            },
            {
              name: 'Resource Management',
              description: 'Manages installed resources and access permissions in one place.',
              tags: ['Governance', 'Permissions'],
            },
            {
              name: 'Research Tooling',
              description: 'Connects retrieval, compute, and business tools such as the MuJoCo simulation gateway.',
              tags: ['Tooling', 'Simulation'],
            },
          ],
        },
        {
          name: 'Platform Operations',
          summary: 'Usage billing → Branding center → Marketplace review',
          features: [
            {
              name: 'Usage Billing',
              description: 'Tracks platform usage and cost for resource accounting.',
              tags: ['Usage', 'Billing'],
            },
            {
              name: 'Branding Center',
              description: 'Configures platform appearance and branding for the institute portal.',
              tags: ['Branding', 'Appearance'],
            },
            {
              name: 'Marketplace Review',
              description: 'Reviews listings published to the agent marketplace.',
              tags: ['Review', 'Listing'],
            },
            {
              name: 'Tenants & RBAC',
              description: 'Isolates tenants and manages role-based permissions.',
              tags: ['Multi-tenant', 'RBAC'],
            },
            {
              name: 'Private Deployment',
              description: 'Supports Docker and Kubernetes private deployment with offline packages.',
              tags: ['Docker', 'Kubernetes'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Research Q&A Flow',
          steps: [
            { title: 'Choose Entry', description: 'Start from chat or the agent space.' },
            { title: 'Ask a Question', description: 'Ask about reactor physics, materials, thermal hydraulics, or the fuel cycle.' },
            { title: 'Follow Up', description: 'Keep asking follow-ups grounded in institute knowledge and cross-check documents.' },
            { title: 'Verify Sources', description: 'Review citations to institute literature and external sources.' },
          ],
        },
        {
          name: 'Knowledge Base Flow',
          steps: [
            { title: 'Create Knowledge Base', description: 'Choose an embedding model and project scope.' },
            { title: 'Ingest Documents', description: 'Upload papers, experiment reports, and design documents.' },
            { title: 'Index Chunks', description: 'Parse documents, split chunks, and vectorize them.' },
            { title: 'Bind to Agent', description: 'Enable the knowledge scope in agent configuration.' },
          ],
        },
        {
          name: 'Agent Generation and Release Flow',
          steps: [
            { title: 'Describe the Project', description: 'Explain the research problem and target users.' },
            { title: 'Generate Configuration', description: 'Generate the prompt and agent configuration.' },
            { title: 'Bind Resources', description: 'Select models, knowledge, MCP tools, and memory.' },
            { title: 'Evaluate and Publish', description: 'Publish to the agent space after debugging and evaluation.' },
          ],
        },
        {
          name: 'MCP Integration Flow',
          steps: [
            { title: 'Add a Service', description: 'Choose a remote link or containerized deployment.' },
            { title: 'Configure Parameters', description: 'Fill in the endpoint and authentication details.' },
            { title: 'Enable the Tool', description: 'Enable and test the tool in MCP space.' },
            { title: 'Use in Agents', description: 'Invoke the tool from agent configuration.' },
          ],
        },
      ],
    },
    'ifrs9-system': {
      modulesHeading: 'Four core modules',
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
    'residual-value-management': {
      modulesHeading: 'Four core modules',
      intro:
        'Screens are captured from the running Residual Value Management System (StarVal Engine). The system covers residual evaluation, model deployment, pre-assessment models, master data, permissions, and audit; four screens are kept here — homepage, evaluation workbench, specialized model deployment, and pre-assessment models — with the full feature set expanding below.',
      shots: [
        {
          id: 'overview',
          label: 'Homepage overview',
          src: `${rv}/overview.jpg`,
          thumb: `${rv}/overview.thumb.jpg`,
          caption:
            'Homepage: navigation for evaluation, model deployment, algorithms, data, permissions, and logs; the landing page explains the system positioning and four core capabilities.',
        },
        {
          id: 'assessment',
          label: 'Residual evaluation',
          src: `${rv}/assessment.jpg`,
          thumb: `${rv}/assessment.thumb.jpg`,
          caption:
            'Marketed-vehicle evaluation: choose brand, series, model, city, registration date, and mileage; the right panel returns the residual value and a 12–60 month residual-rate matrix.',
        },
        {
          id: 'deploy-special',
          label: 'Specialized model deployment',
          src: `${rv}/deploy-special.jpg`,
          thumb: `${rv}/deploy-special.thumb.jpg`,
          caption:
            'Specialized model deployment: manage models by brand/series/model, with parameter configuration, canary testing, online/offline, and model upload.',
        },
        {
          id: 'pre-assessment',
          label: 'Pre-assessment models',
          src: `${rv}/pre-assessment.jpg`,
          thumb: `${rv}/pre-assessment.thumb.jpg`,
          caption:
            'Pre-assessment models: R², 1/12-month residual value, model date, and status per series; supports training/deployment, parameter configuration, and rollback.',
        },
      ],
      modules: [
        {
          name: 'Residual Evaluation',
          scope: 'Marketed · Unreleased vehicles',
          description:
            'Built on PMML residual models and vehicle master data, the evaluation workbench lets business users select a vehicle and its condition, then returns the residual value and monthly residual-rate matrix with PDF export.',
          dimensions: [
            { label: 'Marketed vehicles', text: 'Cascading brand → series → model selection, evaluated by city, registration date, and mileage' },
            { label: 'Unreleased vehicles', text: 'New-series and new-model-in-existing-series paths using guide price, predicted age, and mileage' },
            { label: 'Outputs', text: '12–60 month residual-rate matrix, on-screen result, and PDF report export' },
          ],
        },
        {
          name: 'Model Deployment',
          scope: 'Specialized · Universal · Pre-assessment',
          description:
            'Centralizes offline-trained residual models: upload by scope, configure business parameters, and control where each brand, series, or model takes effect through canary tests, online/offline, and rollback.',
          dimensions: [
            { label: 'Specialized', text: 'Tailored to a brand, series, or model for single-vehicle/series evaluation' },
            { label: 'Universal', text: 'Cross-brand integrated algorithms for cross-model prediction and product-design testing' },
            { label: 'Pre-assessment', text: 'Per-series models with R² and 1/12-month residual, canary release, and rollback' },
          ],
        },
        {
          name: 'Data & Parameters',
          scope: 'Vehicle master data · Coefficients',
          description:
            'Maintains brand, series, and model master data with upload, query, template download, and rollback; model parameters cover adjustment values, institutional/personal discounts, NEV, and operating-vehicle coefficients.',
          dimensions: [
            { label: 'Master data', text: 'Brand, series, and model upload/sync with template download and filtered queries' },
            { label: 'Model parameters', text: 'Adjustment values, institutional/personal discounts, NEV and operating-vehicle coefficients' },
            { label: 'Rollback', text: 'Upload batches can be rolled back with versions and operation records preserved' },
          ],
        },
        {
          name: 'Organization & Audit',
          scope: 'Multi-org · Permissions · Logs',
          description:
            'Supports companies, departments, and multiple roles with feature-level permissions and end-to-end logs for tiered usage, internal control, and audit traceability.',
          dimensions: [
            { label: 'Organization', text: 'Company, department, and user hierarchies with enable/disable and ownership changes' },
            { label: 'Roles', text: 'Role-feature permission matrix enforced on both pages and APIs' },
            { label: 'Audit', text: 'Eight log categories including login, evaluation, export, operation, and data upload' },
          ],
        },
      ],
      groups: [
        {
          name: 'Residual Evaluation',
          summary: 'Select vehicle → Enter condition → Model inference → Result and report',
          features: [
            {
              name: 'Marketed Vehicle Evaluation',
              description:
                'Evaluates by brand, series, model, city, registration date, and mileage, automatically matching specialized or universal models.',
              tags: ['Cascading select', 'PMML inference'],
            },
            {
              name: 'Unreleased Vehicle Evaluation',
              description:
                'Supports new-series and new-model-in-existing-series paths using guide price, predicted age, and mileage.',
              tags: ['Unreleased models', 'Residual forecast'],
            },
            {
              name: 'Residual-Rate Matrix',
              description:
                'Outputs a 12–60 month residual-rate matrix across mileage bands for trend and anomaly checks.',
              tags: ['Monthly matrix', 'Trend check'],
            },
            {
              name: 'PDF Report Export',
              description: 'Exports vehicle information, evaluation results, and the matrix to PDF for review and filing.',
              tags: ['Report export', 'Review filing'],
            },
            {
              name: 'Third-Party Evaluation API',
              description:
                'Provides a standardized API so external systems can obtain residual values from vehicle information.',
              tags: ['Open API', 'External output'],
            },
          ],
        },
        {
          name: 'Model Deployment',
          summary: 'Upload model → Configure parameters → Canary test → Release/rollback',
          features: [
            {
              name: 'Specialized Model Deployment',
              description:
                'Upload PMML models by brand, series, or model and maintain their scope, name, and activation status.',
              tags: ['Specialized', 'PMML'],
            },
            {
              name: 'Universal Model Deployment',
              description:
                'Manage cross-brand integrated algorithms with algorithm selection, model upload, and status switching.',
              tags: ['Universal', 'All brands'],
            },
            {
              name: 'Pre-Assessment Models',
              description:
                'Train and deploy per-series models showing R², 1/12-month residual value, model date, and release status.',
              tags: ['Training', 'R² monitoring'],
            },
            {
              name: 'Parameter Configuration',
              description:
                'Configure adjustment values, institutional/personal discounts, NEV, and operating-vehicle coefficients with immediate effect on results.',
              tags: ['Business parameters', 'Discounts'],
            },
            {
              name: 'Canary & Rollback',
              description:
                'Supports canary tests, online/offline switches, and date-based rollback to control release risk.',
              tags: ['Canary release', 'Model rollback'],
            },
          ],
        },
        {
          name: 'Data & Parameters',
          summary: 'Download template → Upload data → Validate/sync → Version rollback',
          features: [
            {
              name: 'Master Data Upload',
              description:
                'Upload brand, series, and model master data with validation, parsing, and persistence.',
              tags: ['Excel upload', 'Validation'],
            },
            {
              name: 'Vehicle Query',
              description:
                'Search vehicle master data by brand, series, and model, with created and modified timestamps.',
              tags: ['Master data', 'Filtered query'],
            },
            {
              name: 'Brand Coefficients',
              description:
                'Maintain residual coefficients by brand and algorithm, with updates and version rollback.',
              tags: ['Brand coefficients', 'Algorithm scope'],
            },
            {
              name: 'Templates & Rollback',
              description:
                'Standard upload templates and batch rollback reduce the impact of data mistakes.',
              tags: ['Template download', 'Batch rollback'],
            },
          ],
        },
        {
          name: 'Organization & Audit',
          summary: 'Company/department → Users/roles → Permission matrix → Audit logs',
          features: [
            {
              name: 'Companies & Departments',
              description:
                'Maintain company and department hierarchy with ownership, enable/disable, and organization changes.',
              tags: ['Org structure', 'Tiered management'],
            },
            {
              name: 'Users & Roles',
              description:
                'Manage accounts, roles, and data scopes with account enable/disable and approver settings.',
              tags: ['RBAC', 'Account management'],
            },
            {
              name: 'Permission Matrix',
              description:
                'Configure role permissions per module and action, enforced consistently across UI and APIs.',
              tags: ['Feature permissions', 'API authorization'],
            },
            {
              name: 'Audit Logs',
              description:
                'Covers login, evaluation, export, operation, user, company/department, data upload, and pre-assessment logs.',
              tags: ['Audit trail', 'Full traceability'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Residual Evaluation Flow',
          steps: [
            { title: 'Select Vehicle', description: 'Choose brand, series, and model step by step, then specify city and registration date.' },
            { title: 'Enter Condition', description: 'Enter mileage; unreleased vehicles also require guide price and predicted age.' },
            { title: 'Model Inference', description: 'The system matches a specialized/universal model and runs PMML inference.' },
            { title: 'Results & Report', description: 'Show the residual value and monthly matrix, and export a PDF report when needed.' },
          ],
        },
        {
          name: 'Model Release Flow',
          steps: [
            { title: 'Upload Model', description: 'Upload a PMML model by brand, series, or model and register its scope.' },
            { title: 'Configure Parameters', description: 'Set adjustment values, discounts, NEV, and operating-vehicle coefficients.' },
            { title: 'Canary Test', description: 'Release to a small user group and validate outputs against business expectations.' },
            { title: 'Release or Roll Back', description: 'Publish when confirmed; go offline and roll back by date if issues appear.' },
          ],
        },
        {
          name: 'Pre-Assessment Model Flow',
          steps: [
            { title: 'Select Series', description: 'Define the training scope by brand and series and check sample size and R².' },
            { title: 'Train & Deploy', description: 'Trigger training and generate a dated pre-assessment model.' },
            { title: 'Configure Parameters', description: 'Maintain series coefficients, thresholds, and residual-rate bounds.' },
            { title: 'Canary Release', description: 'Go live after canary tests and monitor 1/12-month residual values.' },
          ],
        },
        {
          name: 'Data Maintenance Flow',
          steps: [
            { title: 'Download Template', description: 'Download the standard Excel template for the target data type.' },
            { title: 'Upload Data', description: 'Upload brand, series, model, or coefficient data with format validation.' },
            { title: 'Validate & Sync', description: 'Parse and persist data, then refresh the selectable scope on evaluation pages.' },
            { title: 'Roll Back', description: 'Roll back to the previous version by batch when data issues are found.' },
          ],
        },
      ],
    },
    'fuzzy-matching': {
      eyebrow: 'SYSTEM / ARCHITECTURE',
      heading: 'System architecture',
      modulesHeading: 'Four core modules',
      intro:
        'The diagrams below come from the system design deck: the SOA layered architecture and the matching algorithm pipeline. The service exposes single, batch, and pairwise matching for five field types—phone, company name, company address, residential address, and household-registration address—routes each data type through a dedicated algorithm path, and relies on Redis multi-level caching plus asynchronous persistence for high-concurrency calls.',
      shots: [
        {
          id: 'architecture',
          label: 'SOA Architecture',
          src: `${fuzzy}/architecture.jpg`,
          thumb: `${fuzzy}/architecture.thumb.jpg`,
          caption:
            'SOA layers: application (web and API) → service (single and batch matching, address engine) → business (name, address, phone, cache, and logging) → data (MySQL, Redis). Modules stay decoupled and single-purpose, with asynchronous processing for batch jobs.',
        },
        {
          id: 'algorithm',
          label: 'Matching Pipeline',
          src: `${fuzzy}/algorithm.jpg`,
          thumb: `${fuzzy}/algorithm.thumb.jpg`,
          caption:
            'Pipeline: input → type routing → per-type processing. Phones run exact matching; names run N-gram candidate recall, pre-judgment, and five parallel algorithms; addresses run standardization, candidate recall, pre-judgment, five parallel algorithms, and numeric verification before the final result.',
        },
      ],
      modules: [
        {
          name: 'Matching APIs',
          scope: 'Single · Batch · Pairwise',
          description:
            'Single, batch, and pairwise endpoints cover five field types—phone, company name, company address, residential address, and household-registration address—with a shared field whitelist, length validation, and error isolation; batch calls can return partial success.',
          dimensions: [
            { label: 'Endpoints', text: '/fuzzy, /fuzzy/single, /fuzzy/batch, /fuzzy/pair' },
            { label: 'Batching', text: '20/50/100/200-record shards; concurrent shards = CPU cores − 2' },
            { label: 'Responses', text: 'Matched ID and probability, decision, error details; HTTP 207 on partial success' },
          ],
        },
        {
          name: 'Intelligent Name Matching',
          scope: 'N-gram · Candidates · Five metrics',
          description:
            'Company names are normalized, validated, and recalled through a 2-gram inverted index; candidates are scored by five similarity metrics with length-adaptive weights and a 91-point decision threshold.',
          dimensions: [
            { label: 'Recall', text: '2-gram inverted index; at least half of the N-grams must match' },
            { label: 'Scoring', text: 'ratio, partial_ratio, token_set, token_sort, and WRatio weighted by text length' },
            { label: 'Validation', text: 'Suffix whitelist for companies, agencies, schools, hospitals, and banks filters invalid names' },
          ],
        },
        {
          name: 'Address Standardization',
          scope: 'Parsing · Index · Numeric check',
          description:
            'Addresses are converted to simplified Chinese, cleaned, and normalized, then parsed into eight levels—province, city, county, town, village, road, community, and detail; hierarchical indexes narrow the candidates and house-number verification adjusts the score.',
          dimensions: [
            { label: 'Structured parsing', text: 'Built-in national province, city, county, and town data with eight output fields' },
            { label: 'Progressive filtering', text: 'Consecutive intersections province → city → county → town → village, stopping at the first empty field' },
            { label: 'Numeric check', text: 'Missing digits or an overlap below 70% subtract 19 points; the address threshold is 88' },
          ],
        },
        {
          name: 'Performance & Sync',
          scope: 'Cache · Concurrency · Consistency',
          description:
            'Redis holds match values, N-gram inverted indexes, and address indexes; distributed locks and asynchronous batch inserts protect concurrency, while startup full sync, periodic incremental sync, and Pub/Sub cache notifications keep instances consistent.',
          dimensions: [
            { label: 'Multi-level cache', text: 'Value cache, inverted index, address-field index, and candidate-set cache' },
            { label: 'Concurrency', text: 'Redis distributed locks with double-checked writes prevent duplicate records' },
            { label: 'Consistency', text: 'Startup full sync, scheduled incremental sync, and unique-key batch inserts' },
          ],
        },
      ],
      groups: [
        {
          name: 'Matching algorithms',
          summary: 'Type routing → preprocessing → candidate recall → hybrid scoring → decision',
          features: [
            {
              name: 'Exact phone matching',
              description: 'Strips +86 and non-digit characters, then compares exactly; hits reuse the existing ID, while misses create a new record.',
              tags: ['Phone cleanup', 'Exact match'],
            },
            {
              name: 'N-gram candidate recall',
              description: 'A 2-gram inverted index recalls potential companies; at least half of the N-grams must match before a candidate is scored, avoiding full scans.',
              tags: ['Inverted index', 'Candidate set'],
            },
            {
              name: 'Length-adaptive weighting',
              description: 'ratio, partial_ratio, token_set, token_sort, and WRatio are weighted by average text length: short text favors WRatio, long text favors ratio.',
              tags: ['Five metrics', 'Adaptive weights'],
            },
            {
              name: 'House-number verification',
              description: 'Address scoring adds a numeric check; missing digits or an overlap below 70% subtracts 19 points to reduce same-road wrong-number matches.',
              tags: ['Numeric check', 'False-match control'],
            },
            {
              name: 'Name validity filtering',
              description: 'A suffix whitelist (company, group, government, school, hospital, bank, and similar) decides whether a name can be stored, filtering noise such as sole proprietors.',
              tags: ['Whitelist', 'Noise filtering'],
            },
            {
              name: 'Pairwise comparison',
              description: 'The pairwise endpoint skips persistence and applies the same preprocessing and hybrid scoring to two texts, returning probability and decision.',
              tags: ['Pair endpoint', 'Real-time'],
            },
          ],
        },
        {
          name: 'Service & performance',
          summary: 'Dynamic sharding → thread pool → cache hits → async persistence',
          features: [
            {
              name: 'Dynamic batch sharding',
              description: 'Record volume selects 20/50/100/200-record shards, and concurrent shards are set to CPU cores minus two to balance throughput and stability.',
              tags: ['Batch', 'Dynamic shards'],
            },
            {
              name: 'Thread pool concurrency',
              description: 'The global pool caps at eight threads with a 30-second timeout per record; shard failures are isolated and returned as error details.',
              tags: ['ThreadPool', 'Timeout isolation'],
            },
            {
              name: 'Redis multi-level cache',
              description: 'Match results, candidate sets, and address indexes live in Redis; the address parser also caches repeated parsing results locally.',
              tags: ['Redis', 'Cache hits'],
            },
            {
              name: 'Distributed locks',
              description: 'A Redis lock decorator ensures the same name, phone number, or candidate set is written only once under concurrency.',
              tags: ['Concurrency safety', 'Idempotency'],
            },
            {
              name: 'Asynchronous batch persistence',
              description: 'Responses return before persistence; new records are batch-inserted by a database thread pool and unique-key conflicts are skipped.',
              tags: ['Async', 'Batch insert'],
            },
            {
              name: 'Health check',
              description: 'The /health endpoint reports Redis, MySQL, thread-pool, and uptime status for post-deployment inspection.',
              tags: ['Observability', 'Operations'],
            },
          ],
        },
        {
          name: 'Data & deployment',
          summary: 'Cache warm-up → incremental sync → cache broadcast → production deployment',
          features: [
            {
              name: 'Five business tables',
              description: 'Five tables cover company names, phones, company addresses, residential addresses, and household-registration addresses; address tables split eight structured fields and enforce unique keys.',
              tags: ['MySQL', 'Unique keys'],
            },
            {
              name: 'Startup full sync',
              description: 'On startup the service clears and rebuilds Redis, loads every field type from MySQL, and initializes the ID generator.',
              tags: ['Cache warm-up', 'Full sync'],
            },
            {
              name: 'Scheduled incremental sync',
              description: 'A background thread runs a bidirectional incremental sync every ten hours (looking back two hours), compares database and cache counts, and backfills missing data.',
              tags: ['Incremental sync', 'Consistency check'],
            },
            {
              name: 'Cache update broadcast',
              description: 'Redis Pub/Sub publishes cache versions so multiple instances observe updates.',
              tags: ['Pub/Sub', 'Multi-instance'],
            },
            {
              name: 'Business ID generation',
              description: 'IDs follow G + field prefix + date + seven-digit sequence, where the sequence carries the machine number and supports one million IDs per machine per day.',
              tags: ['ID generation', 'Multi-machine'],
            },
            {
              name: 'Production deployment',
              description: 'Nginx + Gunicorn (gevent) + Supervisor + Logrotate, with a one-click Linux deployment script and manual steps.',
              tags: ['Nginx', 'Gunicorn'],
            },
            {
              name: 'API regression tests',
              description: 'apiTest.py covers single, batch, pairwise, and health-check endpoints for quick post-deployment regression.',
              tags: ['API tests', 'Regression'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'Single-record matching flow',
          steps: [
            { title: 'Field validation', description: 'Validate field type, string type, and length ranges (names 5–50, addresses 7–100, phones 7–20).' },
            { title: 'Preprocessing', description: 'Clean special characters and stop words and convert to simplified Chinese; parse addresses into eight levels and keep digits only for phones.' },
            { title: 'Candidate recall', description: 'Phones check the cache; names use the N-gram inverted index; addresses intersect administrative indexes level by level.' },
            { title: 'Hybrid scoring', description: 'Score candidates with five weighted metrics; name threshold is 91 and address threshold is 88, with address numeric verification applied.' },
            { title: 'Persist or return', description: 'Return the existing ID on a hit; on a miss, create a new ID, persist asynchronously to MySQL, and update Redis indexes.' },
          ],
        },
        {
          name: 'Batch matching flow',
          steps: [
            { title: 'Request validation', description: 'Validate the record array and field whitelist, then count records and invalid fields.' },
            { title: 'Dynamic sharding', description: 'Choose shard size and maximum concurrent shards from the record count.' },
            { title: 'Concurrent processing', description: 'Match records in the thread pool with a 30-second timeout and collect failures separately.' },
            { title: 'Result aggregation', description: 'Summarize successes and failures; return 200 when all succeed and 207 on partial success.' },
            { title: 'Async persistence', description: 'Batch-insert new records and skip duplicates by unique key.' },
          ],
        },
        {
          name: 'Data sync flow',
          steps: [
            { title: 'Warm-up', description: 'Clear Redis and load all MySQL data by field type.' },
            { title: 'Scheduled sync', description: 'The sync thread runs bidirectional incremental sync and backfills new records.' },
            { title: 'Consistency check', description: 'Compare database and cache counts; log anomalies and retry on the next round.' },
            { title: 'Cache broadcast', description: 'Publish a cache version message so all instances refresh.' },
          ],
        },
      ],
    },
    'risk-strategy-mining': {
      intro:
        'Screens are captured from the running Risk Strategy Mining Platform. Only the dashboard, mining workbench, task detail, and candidate rules are kept here; the full feature list expands on demand.',
      shots: [
        {
          id: 'overview',
          label: 'Dashboard overview',
          src: `${risk}/overview.jpg`,
          thumb: `${risk}/overview.thumb.jpg`,
          caption: 'Dashboard: user, department, role, and menu counts, recent operations, and platform version.',
        },
        {
          id: 'workbench',
          label: 'Mining workbench',
          src: `${risk}/workbench.jpg`,
          thumb: `${risk}/workbench.thumb.jpg`,
          caption: 'The workbench configures the pipeline in stages (data → features → mining → combination → summary), with task parameters frozen as snapshots for reproducibility.',
        },
        {
          id: 'detail',
          label: 'Task detail and best rule set',
          src: `${risk}/detail.jpg`,
          thumb: `${risk}/detail.thumb.jpg`,
          caption: 'A completed run reports the summary and best rule set with per-rule cumulative hit rate, lift, recall, and marginal gain, plus feature importance, the hit-rate/lift trade-off, and the precision-recall curve.',
        },
        {
          id: 'candidates',
          label: 'Candidate rules',
          src: `${risk}/candidates.jpg`,
          thumb: `${risk}/candidates.thumb.jpg`,
          caption: 'Candidate rules are tagged by source (single feature, cross feature, tree), with hit count, hit rate, bad rate, lift, precision, recall, and F1, filterable by expression and source.',
        },
      ],
      modules: [
        {
          name: 'Data management',
          scope: 'Sample ingestion and quality profiling',
          description:
            'Upload CSV/TSV/XLSX/JSON samples and get encoding detection, field metadata, quality profiling, and a sample snapshot under one consistent definition.',
          dimensions: [
            { label: 'Dataset intake', text: 'Multi-format upload, encoding and delimiter detection, field typing' },
            { label: 'Quality profile', text: 'Flags missing, constant, near-unique, and high-missing fields' },
            { label: 'Sample snapshot', text: 'Target column and bad rate, with seeded sampling for large files' },
          ],
        },
        {
          name: 'Feature engineering',
          scope: 'Variable analysis, binning, and derivation',
          description:
            'Bin and score candidate variables, filter features by IV threshold, and freeze the feature list, derivation specs, and statistical definitions in a feature set.',
          dimensions: [
            { label: 'Variable analysis', text: 'IV, KS, AUC, PSI, and binning detail' },
            { label: 'Feature derivation', text: 'Cross (multiply/divide), ratio, polynomial, and log' },
            { label: 'Feature set freeze', text: 'Immutable version shared by mining and evaluation' },
          ],
        },
        {
          name: 'Rule mining',
          scope: 'Single-feature, cross-feature, and tree rules',
          description:
            'Generate candidates along three paths and turn tree leaf paths into AND conditions; the candidate pool converges through re-scoring, deduplication, and truncation.',
          dimensions: [
            { label: 'Single-feature rules', text: 'Bin thresholds and missing branches with direction and cutoff' },
            { label: 'Cross-feature rules', text: 'Multi-variable combinations filtered by lift and hit count' },
            { label: 'Tree rules', text: 'DT / RF / GBDT / chi-square / information-gain criteria' },
          ],
        },
        {
          name: 'Evaluation and strategy',
          scope: 'Rule-set scoring, strategy versions, and reports',
          description:
            'Rule-set search expands layer by layer from high-lift seeds and ranks five objectives with PR curves; validated sets freeze into strategy versions for release, rollback, and reporting.',
          dimensions: [
            { label: 'Multi-objective ranking', text: 'F1 / TOP_LIFT / COMPOSITE / MAX_LIFT / MIN_HIT' },
            { label: 'Rule evaluation', text: 'Train / test / OOT metrics and period stability' },
            { label: 'Strategy release', text: 'Strategy card versions, rollback, version diff, ABTest' },
          ],
        },
      ],
      groups: [
        {
          name: 'Data management',
          summary: 'Upload → encoding detection → quality profile → sample snapshot',
          features: [
            {
              name: 'Dataset upload',
              description: 'Supports CSV/TSV/XLSX/JSON with automatic encoding, delimiter, and field-type detection, recording row and column counts, target column, and file fingerprint.',
              tags: ['Multi-format', 'Encoding detection'],
            },
            {
              name: 'Data quality profile',
              description: 'Measures missing rates, constant columns, near-unique columns, and high-missing fields, scoring quality and flagging fields to drop before mining.',
              tags: ['Quality score', 'Missing analysis'],
            },
            {
              name: 'Sample snapshot',
              description: 'Records the target column, bad rate, and sampling parameters; oversized samples are sampled with a stored random seed so reruns stay consistent.',
              tags: ['Target column', 'Reproducible'],
            },
          ],
        },
        {
          name: 'Feature engineering',
          summary: 'Variable analysis → binning → derivation → frozen feature set',
          features: [
            {
              name: 'Variable analysis',
              description: 'Computes IV, KS, AUC, PSI, and binning detail for each candidate, then selects features by IV threshold and maximum feature count.',
              tags: ['IV / KS', 'Binning'],
            },
            {
              name: 'Feature derivation',
              description: 'Supports cross (multiply/divide), ratio, polynomial, and log derivations; derivation specs freeze together with the feature set.',
              tags: ['Derivation', 'Frozen specs'],
            },
            {
              name: 'Feature set freeze',
              description: 'Freezes the feature list, derivation specs, and definitions into an immutable version that mining and evaluation both reference.',
              tags: ['Versioned', 'Consistent definition'],
            },
          ],
        },
        {
          name: 'Rule mining',
          summary: 'Single feature → cross feature → tree models → candidate convergence',
          features: [
            {
              name: 'Single-feature rules',
              description: 'Builds FR rules from bin thresholds plus missing-value branches, with direction, cutoff, and hit counts.',
              tags: ['Single feature', 'FR rules'],
            },
            {
              name: 'Cross-feature rules',
              description: 'Combines multiple variables into cross rules and filters weak ones by two-sided lift thresholds, minimum hits, and a candidate cap.',
              tags: ['Cross feature', 'Rule filtering'],
            },
            {
              name: 'Tree rules',
              description: 'A numpy implementation of depth-limited CART supports decision trees, random forests, GBDT, chi-square, and information gain, converting leaf paths into AND conditions.',
              tags: ['CART', 'DT / RF / GBDT'],
            },
            {
              name: 'Candidate convergence',
              description: 'Training-set re-scoring, expression deduplication, two-sided lift thresholds, and truncation keep overfit candidates out of rule-set search.',
              tags: ['Deduplication', 'Overfit control'],
            },
          ],
        },
        {
          name: 'Evaluation and strategy',
          summary: 'Rule-set ranking → rule evaluation → strategy version → report',
          features: [
            {
              name: 'Rule-set ranking',
              description: 'Expands OR combinations layer by layer from high-lift seeds, drops rules already covered, ranks five objectives, and exports the combination scatter and PR curve.',
              tags: ['Multi-objective', 'PR curve'],
            },
            {
              name: 'Rule gain matrix',
              description: 'Quantifies how many more bad samples rule B catches after rule A, using incremental lift and recall to decide rollout order.',
              tags: ['Incremental lift', 'Rollout order'],
            },
            {
              name: 'Rule evaluation',
              description: 'Rechecks train, test, and OOT metrics, rule correlation, and period stability before a rule set is released.',
              tags: ['Train / test', 'Stability'],
            },
            {
              name: 'Strategy versions and reports',
              description: 'Strategy cards support release, rollback, and version diff; profile, mining, evaluation, and strategy reports render to HTML and export asynchronously in multiple formats.',
              tags: ['Versioning', 'HTML / PDF'],
            },
          ],
        },
      ],
      workflows: [
        {
          name: 'End-to-end mining run',
          steps: [
            { title: 'Select data and features', description: 'Pick a ready dataset and a frozen feature set, then name the task and choose its type.' },
            { title: 'Configure parameters', description: 'Set IV and two-sided lift thresholds, missing handling, sampling, derivation, split ratios, and random seed.' },
            { title: 'Run rule mining', description: 'Run single-feature, cross-feature, and tree mining in sequence; re-score, deduplicate, and truncate the candidate pool.' },
            { title: 'Search and rank rule sets', description: 'Expand combinations from high-lift seeds, rank objectives, and build PR curves and the combination scatter.' },
            { title: 'Summarize results', description: 'Report the best rule set, candidate detail, tree feature importance, and test metrics, with the parameter snapshot persisted.' },
          ],
        },
        {
          name: 'Strategy release flow',
          steps: [
            { title: 'Pick a rule set', description: 'Choose a target combination and check cumulative hit rate, lift, and marginal gain.' },
            { title: 'Evaluate rules', description: 'Recheck train/test/OOT metrics and stability, including rule correlation and incremental contribution.' },
            { title: 'Freeze a version', description: 'Freeze the combination into a strategy card version with version diff and expected impact.' },
            { title: 'Release and trace', description: 'Release the version with rollback support, backed by ABTest experiments and report export.' },
          ],
        },
      ],
    },
  },
}
