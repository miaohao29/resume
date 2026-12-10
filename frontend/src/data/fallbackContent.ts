import type { Locale, Profile, Project } from '../types/content'
export const fallbackProfiles: Record<Locale, Profile> = { 'zh-CN': {
  "name": {"zh-CN": "苗灏", "en-US": "Miao Hao"},
  "title": "数据科学家 / 算法工程师 / 系统架构师",
  "summary": "从想法到生产：独立完成数据采集、清洗、建模，以及系统开发与部署，交付可运行、可管理的业务系统。",
  "capabilities": [
    {"name": "数据采集与清洗", "technologies": ["Python", "BeautifulSoup", "Requests", "Selenium", "Scrapy", "Pandas", "NumPy"]},
    {"name": "数据存储与查询", "technologies": ["MySQL", "PostgreSQL", "TiDB", "Hive", "Spark SQL", "Redis", "Elasticsearch"]},
    {"name": "数据可视化与报表", "technologies": ["Tableau", "Superset", "FineBI", "PPT", "Excel", "SQL", "Matplotlib", "ECharts"]},
    {"name": "算法与建模", "groups": [
      {"label": "机器学习", "items": ["scikit-learn", "LR", "SVC", "RF", "DT", "XGBoost", "LightGBM", "CatBoost"]},
      {"label": "深度学习", "items": ["PyTorch", "CNN", "RNN", "LSTM", "GRU", "Transformer", "BERT"]},
      {"label": "具身智能", "items": ["VLA", "OpenVLA", "π0.5", "强化学习"]},
      {"label": "大模型应用", "items": ["LangChain", "LangGraph", "DeepAgents", "RAG", "Harness Agent"]}
    ]},
    {"name": "模型部署与服务", "technologies": ["FastAPI", "Flask", "Docker", "Kubernetes", "ONNX", "Nginx"]},
    {"name": "系统开发与运维", "technologies": ["Python", "Vue 3", "Linux", "Git", "CI/CD", "Prometheus"]}
  ],
  "experience": [
    {
      "period": "2026.08 - 至今",
      "company": "双子智擎具身智能科技有限公司",
      "role": "高级数据挖掘工程师",
      "description": "负责具身遥操、数据采集、数据平台、算法设计、模型训练与部署。",
      "details": [
        "真机遥操：基于 PICO 与宇树遥操框架，控制机器人本体，开发遥操作脚本，优化 IK 算法。",
        "数据管理：打通采集接入、质检、标注、入库、版本管理与算法取数。",
        "算法开发：基于遥操数据开发适配 VLA、强化学习、世界模型以及 Harness Agent。",
        "模型平台：覆盖数据处理、模型选择、训练、评估、上线与用户管理。"
      ]
    },
    {
      "period": "2023.06 - 2026.06",
      "company": "斯泰兰蒂斯融资租赁有限公司",
      "role": "高级模型管理专家",
      "description": "负责风控模型、风控策略、残值管理、IFRS9、风险监控与系统开发。",
      "details": [
        "风控模型：主导开发 Pre-A 卡、A 卡、F 卡等全生命周期风控模型，实现风险精准识别与量化评估。",
        "风控策略：从 0 到 1 构建贷前、贷中、贷后全流程风控策略体系，涵盖准入策略、授信策略、监控策略等核心模块。",
        "残值管理：开发残值评估相关算法、策略模型，控制残值风险。",
        "资产拨备：IFRS9 计算、参数更新、模型更新及变化归因分析，控制信用风险。",
        "系统开发：残值管理系统、策略自动化开发系统、IFRS9 系统、反欺诈模糊匹配软件。",
        "监控体系：整合公司数据资源，组建数据管理中心，搭建租前、租中、租后的风险监控体系。",
        "团队建设：培训部门风控策略岗与风控模型岗的技术方法理论，解决团队遇见的难题，推动整个部门技术提升。"
      ]
    },
    {
      "period": "2021.05 - 2023.04",
      "company": "上海慧贤网络科技有限公司",
      "role": "高级数据分析师",
      "description": "负责算法模型、策略制定、数据仓库和业务风险监控。",
      "details": [
        "风控算法开发：基于业务场景特征，开发欺诈检测等风控算法模型，实现风险精准识别。",
        "策略制定与优化：根据业务风险特征，制定差异化风控策略，通过 A/B 测试和灰度测试持续优化策略效果。",
        "多模态风控技术：融合图像识别（宿舍打卡检测）、自然语言处理（文本信息提取）等多模态技术增强风控能力。",
        "数据分析与监控：搭建业务风险监控体系，建立日报、周报、月报机制，及时发现异常风险。"
      ]
    },
    {
      "period": "2018.08 - 2021.01",
      "company": "上海软科教育信息咨询有限公司",
      "role": "数据分析师",
      "description": "负责数据质量管理、评价模型开发、咨询报告与团队管理。",
      "details": [
        "评价模型开发：基于排名目的设计指标体系，开发大学排名评价模型，支撑教育决策。",
        "数据分析咨询：为政府、高校提供深度数据分析服务，撰写专业咨询报告。",
        "团队管理培养：管理 50+ 名实习生团队，建立人才培养体系，提升团队专业能力。"
      ]
    }
  ],
  "education": [
    {"period": "2015.09 - 2018.06", "school": "中国矿业大学", "degree": "理学硕士", "major": "运筹学与控制论"},
    {"period": "2010.09 - 2014.06", "school": "黄淮学院", "degree": "教育学学士", "major": "小学教育（数学方向）"}
  ],
  "contact": {"email": "hao.miao@cumt.edu.cn", "repository": "https://gitee.com/miaohao29/resume.git"}
}
, 'en-US': {
  "name": {"zh-CN": "苗灏", "en-US": "Miao Hao"},
  "title": "Data Scientist / Algorithm Engineer / Systems Architect",
  "summary": "From idea to production: I independently handle data collection, cleaning, and modeling, as well as system development and deployment, delivering operable and manageable business systems.",
  "capabilities": [
    {"name": "Data Collection & Cleaning", "technologies": ["Python", "BeautifulSoup", "Requests", "Selenium", "Scrapy", "Pandas", "NumPy"]},
    {"name": "Data Storage & Querying", "technologies": ["MySQL", "PostgreSQL", "TiDB", "Hive", "Spark SQL", "Redis", "Elasticsearch"]},
    {"name": "Data Visualization & Reporting", "technologies": ["Tableau", "Superset", "FineBI", "PPT", "Excel", "SQL", "Matplotlib", "ECharts"]},
    {"name": "Algorithms & Modeling", "groups": [
      {"label": "Machine Learning", "items": ["scikit-learn", "LR", "SVC", "RF", "DT", "XGBoost", "LightGBM", "CatBoost"]},
      {"label": "Deep Learning", "items": ["PyTorch", "CNN", "RNN", "LSTM", "GRU", "Transformer", "BERT"]},
      {"label": "Embodied AI", "items": ["VLA", "OpenVLA", "π0.5", "Reinforcement Learning"]},
      {"label": "LLM Applications", "items": ["LangChain", "LangGraph", "DeepAgents", "RAG", "Harness Agent"]}
    ]},
    {"name": "Model Deployment & Serving", "technologies": ["FastAPI", "Flask", "Docker", "Kubernetes", "ONNX", "Nginx"]},
    {"name": "System Development & Ops", "technologies": ["Python", "Vue 3", "Linux", "Git", "CI/CD", "Prometheus"]}
  ],
  "experience": [
    {
      "period": "2026.08 - Present",
      "company": "Shuangzi Zhiqing Embodied Intelligence Technology",
      "role": "Senior Data Mining Engineer",
      "description": "Leading embodied teleoperation, data collection, data platform, algorithm design, model training, and deployment.",
      "details": [
        "Robot teleoperation: Controlled the robot body with PICO and Unitree teleoperation frameworks, developed teleoperation scripts, and optimized IK algorithms.",
        "Data management: Built an end-to-end pipeline covering collection access, quality inspection, annotation, storage, versioning, and algorithm data retrieval.",
        "Algorithm development: Developed VLA, reinforcement learning, world model, and Harness Agent solutions on teleoperation data.",
        "Model platform: Covered data processing, model selection, training, evaluation, release, and user management."
      ]
    },
    {
      "period": "2023.06 - 2026.06",
      "company": "Stellantis Financial Leasing",
      "role": "Senior Model Management Expert",
      "description": "Responsible for risk models, risk strategies, residual value management, IFRS9, risk monitoring, and systems development.",
      "details": [
        "Risk models: Led the development of full-lifecycle risk models (Pre-A, A, and F cards) for precise risk identification and quantitative assessment.",
        "Risk strategy: Built a pre-loan, in-loan, and post-loan risk strategy system from 0 to 1, covering admission, credit, pricing, and monitoring modules.",
        "Residual value: Developed residual value evaluation algorithms and strategy models to control residual value risk.",
        "Asset provisioning: Handled IFRS9 calculation, parameter updates, model updates, and change attribution to control credit risk.",
        "Systems: Residual value management, strategy automation, IFRS9, and anti-fraud fuzzy matching systems.",
        "Monitoring: Consolidated company data resources, established a data management center, and built pre-lease, in-lease, and post-lease risk monitoring.",
        "Team building: Trained risk strategy and model teams on technical methods, resolved hard problems, and lifted the department's technical capability."
      ]
    },
    {
      "period": "2021.05 - 2023.04",
      "company": "Shanghai Huixian Network Technology",
      "role": "Senior Data Analyst",
      "description": "Responsible for algorithm models, strategy design, data warehouse, and business risk monitoring.",
      "details": [
        "Risk algorithms: Developed fraud detection and other risk models based on business scenario features for precise risk identification.",
        "Strategy design: Formulated differentiated risk strategies and continuously optimized them through A/B and gray-release testing.",
        "Multimodal risk control: Combined image recognition (dormitory check-in detection) and NLP (text information extraction) to strengthen risk control.",
        "Analysis & monitoring: Built a business risk monitoring system with daily, weekly, and monthly reports to detect anomalies in time."
      ]
    },
    {
      "period": "2018.08 - 2021.01",
      "company": "ShanghaiRanking Education Consulting",
      "role": "Data Analyst",
      "description": "Responsible for data quality, evaluation model development, consulting reports, and team management.",
      "details": [
        "Evaluation models: Designed indicator systems for ranking purposes and developed university ranking evaluation models to support education decisions.",
        "Data consulting: Provided in-depth data analysis and professional consulting reports for governments and universities.",
        "Team management: Managed a team of 50+ interns, established a talent development system, and improved team professionalism."
      ]
    }
  ],
  "education": [
    {"period": "2015.09 - 2018.06", "school": "China University of Mining and Technology", "degree": "Master of Science", "major": "Operations Research and Cybernetics"},
    {"period": "2010.09 - 2014.06", "school": "Huanghuai University", "degree": "Bachelor of Education", "major": "Primary Education (Mathematics)"}
  ],
  "contact": {"email": "hao.miao@cumt.edu.cn", "repository": "https://gitee.com/miaohao29/resume.git"}
}
 }
export const fallbackProjects: Record<Locale, Project[]> = {
  "zh-CN": [
    {"id":"intelligent-proofreading","title":"智能审校平台","category":"大模型应用","featured":true,"background":"面向文档智能审查与学术知识管理，构建以知识库为基准、以大模型为驱动的平台。","problem":"将合规审查、文稿审校、智能演示和学术智库流程自动化并保留依据溯源。","responsibilities":["主导 Flask + Vue 3 前后端架构与四大模块接口设计","实现 RAG 审查引擎、模型统一配置、学术智库和 PPT 生成"],"technologies":["Python","Flask","Vue 3","RAG","向量检索","Docker","Nginx"],"architecture":["文档解析与分块","向量索引与混合检索","大模型审查与依据溯源","报告导出与知识管理"],"highlights":["支持符合性、文本、跨章节一致性检查","结论可溯源至依据条款并支持 PDF 高亮定位","兼容 OpenAI、Azure 与本地模型"],"outcomes":["形成可私有化部署的文档智能审校与知识管理平台","覆盖审查、智库、演示和数字人播报场景"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"仓库为项目源码证据入口，敏感业务实现不直接公开。"}},
    {"id":"agent-platform","title":"TMSR 智能体平台","category":"智能体平台","featured":true,"background":"从 0 到 1 开发零代码智能体平台，用自然语言生成可运行智能体并统一管理模型、工具、技能、知识库、记忆和权限。","problem":"降低企业智能体构建门槛，同时满足多租户、私有化部署和安全执行要求。","responsibilities":["主导微服务架构设计与智能体编排","实现 RAG 知识库、MCP 工具接入、Skill/A2A 协作和仿真网关"],"technologies":["FastAPI","Next.js","PostgreSQL","Elasticsearch","Redis","MinIO","Docker","Kubernetes","FastMCP","MuJoCo"],"architecture":["配置与身份服务","智能体规划与执行","文档解析、向量化与混合检索","MCP 工具与安全沙箱","仿真网关与异步任务"],"highlights":["自然语言多轮澄清生成提示词与资源绑定","回答带来源引用并支持分层记忆","模型生成代码默认在 Docker 沙箱中执行"],"outcomes":["提供企业级零代码智能体构建、发布、评估与调用能力","支持私有化部署、多租户隔离和四级角色权限"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"仓库为项目源码证据入口，敏感业务实现不直接公开。"}},
    {"id":"fuzzy-matching","title":"反欺诈模糊匹配软件","category":"风控系统","featured":true,"background":"为反欺诈模型变量加工建设模糊匹配服务，部署至服务器并服务于风险识别流程。","problem":"在多源数据中实现高并发、低延迟的实体与文本匹配，支持反欺诈特征加工。","responsibilities":["负责匹配算法设计、服务开发与服务器部署","结合业务数据完成数据清洗、匹配规则和服务化落地"],"technologies":["Python","模糊匹配","数据清洗","服务部署","高并发服务"],"architecture":["数据接入","文本规范化与特征处理","模糊匹配算法","服务接口与结果返回"],"highlights":["面向反欺诈变量加工场景设计","兼顾匹配效果、并发能力与响应延迟"],"outcomes":["形成可部署的反欺诈模糊匹配软件","支持风险模型的数据加工流程"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"仓库为项目源码证据入口，敏感业务实现不直接公开。"}},
    {"id":"residual-value-management","title":"残值管理系统","category":"风控系统","featured":true,"background":"面向汽车融资租赁业务开发车辆残值评估、策略管理和存量资产评估系统。","problem":"将残值模型、策略模型、资产数据和用户管理统一到可管理的系统中，控制残值风险。","responsibilities":["从 0 到 1 设计开发残值管理系统","开发残值算法模型、策略模型、存量资产评估模型和数据采集程序"],"technologies":["Python","机器学习","SQL","数据采集","模型部署","Web 系统开发"],"architecture":["多源数据采集与清洗","残值算法模型","策略模型与风险校验","资产评估、用户和数据管理"],"highlights":["算法模型与策略模型协同控制风险","支持存量资产状态监控与价值评估","数据采集程序支持模型持续训练"],"outcomes":["完成残值评估从模型到系统的闭环","提升残值管理和资产风险控制的自动化水平"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"仓库为项目源码证据入口，敏感业务实现不直接公开。"}},
    {"id":"ifrs9-system","title":"IFRS9 系统","category":"金融风控","featured":true,"background":"将融资租赁业务 IFRS9 资产减值准备、参数更新和模型更新流程系统化。","problem":"替代 Excel 手工计算，降低操作风险并支持 ECL、PD、LGD 和宏观因子分析。","responsibilities":["负责 IFRS9 减值计算、模型参数更新与变化归因分析","从手工计算迁移到纯代码和系统实现"],"technologies":["Python","SQL","IFRS9","ECL","PD","LGD","统计分析"],"architecture":["资产与宏观数据接入","PD/LGD 参数计算","ECL 减值测算","变化归因与结果管理"],"highlights":["按 IFRS9 准则进行每月资产拨备计算","支持宏观经济因子、PD、LGD 与参数影响测算","将统计分析纳入系统计算流程"],"outcomes":["实现 IFRS9 计算流程系统化和可追溯","控制手工计算带来的操作风险"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"仓库为项目源码证据入口，敏感业务实现不直接公开。"}}
  ],
  "en-US": [
    {"id":"intelligent-proofreading","title":"Intelligent Proofreading Platform","category":"LLM Application","featured":true,"background":"A knowledge-base-grounded platform for intelligent document review and academic knowledge management.","problem":"Automate compliance review, manuscript proofreading, intelligent presentations, and research knowledge workflows with traceable evidence.","responsibilities":["Led Flask + Vue 3 architecture and interfaces for four modules","Built the RAG review engine, model management, academic library, and PPT generation"],"technologies":["Python","Flask","Vue 3","RAG","Vector Search","Docker","Nginx"],"architecture":["Document parsing and chunking","Vector indexing and hybrid retrieval","LLM review with evidence tracing","Report export and knowledge management"],"highlights":["Parallel compliance, text, and cross-section consistency checks","Evidence tracing with PDF highlight locations","OpenAI, Azure, and local model compatibility"],"outcomes":["Delivered a private-deployment document review and knowledge platform","Covered review, research library, presentation, and digital-human scenarios"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"Repository is the source evidence entry; sensitive implementation details are not exposed."}},
    {"id":"agent-platform","title":"TMSR Agent Platform","category":"Agent Platform","featured":true,"background":"A zero-code agent platform that generates runnable agents from natural language and manages models, tools, skills, knowledge, memory, and permissions.","problem":"Lower the barrier for enterprise agent development while meeting multi-tenant, private deployment, and secure execution requirements.","responsibilities":["Led microservice architecture and agent orchestration","Built RAG knowledge, MCP tools, Skill/A2A collaboration, and simulation gateway"],"technologies":["FastAPI","Next.js","PostgreSQL","Elasticsearch","Redis","MinIO","Docker","Kubernetes","FastMCP","MuJoCo"],"architecture":["Configuration and identity services","Agent planning and execution","Document parsing, vectorization, and hybrid retrieval","MCP tools and secure sandbox","Simulation gateway and async tasks"],"highlights":["Natural-language clarification binds prompts and resources","Source-cited answers with layered memory","Generated code runs in a Docker sandbox by default"],"outcomes":["Provided enterprise agent building, publishing, evaluation, and invocation","Supported private deployment, tenant isolation, and four-level roles"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"Repository is the source evidence entry; sensitive implementation details are not exposed."}},
    {"id":"fuzzy-matching","title":"Anti-Fraud Fuzzy Matching","category":"Risk System","featured":true,"background":"A fuzzy matching service for anti-fraud feature processing, deployed as a server-side service.","problem":"Match entities and text across multi-source data with high concurrency and low latency.","responsibilities":["Designed matching algorithms and deployed the service","Implemented data cleaning, matching rules, and service integration"],"technologies":["Python","Fuzzy Matching","Data Cleaning","Service Deployment","High-Concurrency Services"],"architecture":["Data ingestion","Text normalization and feature processing","Fuzzy matching algorithms","Service API and result delivery"],"highlights":["Designed for anti-fraud feature processing","Balances matching quality, concurrency, and latency"],"outcomes":["Delivered a deployable anti-fraud fuzzy matching service","Supported risk-model feature processing"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"Repository is the source evidence entry; sensitive implementation details are not exposed."}},
    {"id":"residual-value-management","title":"Residual Value Management System","category":"Risk System","featured":true,"background":"A vehicle residual-value evaluation, strategy, and asset-management system for automotive leasing.","problem":"Unify residual models, strategies, asset data, and user management into an operable system to control residual risk.","responsibilities":["Designed and developed the system from zero to one","Built residual algorithms, strategies, asset evaluation, and data collection"],"technologies":["Python","Machine Learning","SQL","Data Collection","Model Deployment","Web Development"],"architecture":["Multi-source collection and cleaning","Residual-value models","Strategy and risk validation","Asset, user, and data management"],"highlights":["Coordinated algorithm and strategy models","Monitored asset status and evaluated asset value","Supported continuous model training through data collection"],"outcomes":["Closed the loop from residual modeling to system delivery","Automated residual management and asset risk control"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"Repository is the source evidence entry; sensitive implementation details are not exposed."}},
    {"id":"ifrs9-system","title":"IFRS9 System","category":"Financial Risk","featured":true,"background":"A systematized workflow for IFRS9 impairment, parameter updates, and model updates in automotive leasing.","problem":"Replace manual Excel calculations and support ECL, PD, LGD, and macro-factor analysis with lower operational risk.","responsibilities":["Handled IFRS9 impairment, model parameter updates, and attribution analysis","Migrated manual calculations to code and a managed system"],"technologies":["Python","SQL","IFRS9","ECL","PD","LGD","Statistical Analysis"],"architecture":["Asset and macro data ingestion","PD/LGD parameter calculation","ECL impairment measurement","Attribution and result management"],"highlights":["Monthly impairment calculation under IFRS9","Macro factors, PD, LGD, and parameter impact analysis","Statistical analysis integrated into system computation"],"outcomes":["Systematized and traceable IFRS9 calculations","Reduced operational risk from manual processing"],"source_evidence":{"repository":"https://gitee.com/miaohao29/resume.git","note":"Repository is the source evidence entry; sensitive implementation details are not exposed."}}
  ]
}


