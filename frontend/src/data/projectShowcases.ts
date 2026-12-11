/**
 * 项目详情页的系统界面展示内容，按项目 ID 索引。
 * 目前仅智能审校平台提供界面截图与模块化内容。
 *
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, ProjectShowcase } from '../types/content'

const base = '/showcase/intelligent-proofreading'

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
  },
}
