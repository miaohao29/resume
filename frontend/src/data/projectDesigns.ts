/**
 * 项目详情页的方案设计内容，按项目 ID 索引。
 * 当前收录 VLA 模型后训练与模型开发的 RGB-D 四通道输入方案。
 *
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Locale, ProjectDesign } from '../types/content'

export const projectDesigns: Record<Locale, Record<string, ProjectDesign>> = {
  'zh-CN': {
    'vla-post-training': {
      eyebrow: 'DESIGN / RGB-D',
      heading: 'RGB-D 四通道输入方案',
      intro:
        'π0.5 是 3.3B 参数的视觉-语言-动作模型，头部与双腕三个视角共享同一个 SigLIP 视觉塔。为了让模型在接触前获得几何信息，方案不改动模型主体，只在 SigLIP patch-embedding 处把深度并联为 RGB 的第 4 个通道：视觉 token 数、推理延迟与预训练先验都保持不变。',
      metrics: [
        { value: '768', label: '视觉 TOKEN', note: '3 视角 × 256，与原生 π0.5 一致' },
        { value: '+0.23M', label: '新增参数', note: '深度核 14×14×1×1152 + bias' },
        { value: '≈ 0', label: '推理延迟增量', note: '30 Hz 闭环不受影响' },
        { value: '3 路', label: 'RGB-D 相机', note: '头部 + 左腕 + 右腕同步采集' },
      ],
      decisionsHeading: '关键设计',
      cards: [
        {
          name: '四通道早期融合',
          scope: 'SigLIP patch-embedding',
          description:
            '每个视角的 [R, G, B, D] 送入同一视觉塔，patch embedding 从 3 通道扩为 4 通道，深度不占用额外视觉 token。',
          dimensions: [
            { label: '结构改动', text: '仅 1 个 Conv2d 的输入通道' },
            { label: 'token 代价', text: '0，768 → 768' },
            { label: '兜底路径', text: '删除深度源即退回 RGB-only' },
          ],
        },
        {
          name: '预训练先验保留',
          scope: '权重注入',
          description:
            '深度卷积核以 RGB 三通道核的通道均值 × α 初始化（默认 0.1）；α=0 时 step-0 前向与原生 π0.5 逐位一致，可作为严格单测。',
          dimensions: [
            { label: '初始化', text: 'RGB 核通道均值 × α' },
            { label: '等价性', text: 'α=0 时输出逐位一致' },
            { label: '可回滚', text: 'install / uninstall 幂等' },
          ],
        },
        {
          name: '深度编码',
          scope: '物理值 → 模型输入',
          description:
            '米制深度裁剪到 0.05–2.0 m，对数映射后反转归一化到 [-1, 1]：+1 表示最近，-1 表示最远或无效，与 resize_with_pad 的填充语义一致。',
          dimensions: [
            { label: '无效值', text: '0 → -1，不做空洞填补' },
            { label: '分辨率', text: '640×480，与 RGB 像素级对齐' },
            { label: '存储', text: 'uint16 毫米 PNG 旁路' },
          ],
        },
        {
          name: '数据时间对齐',
          scope: '采集 → 转换 → 训练',
          description:
            'RGB 与深度按半帧周期容差做最近邻匹配，逐帧记录有效像素占比与对齐时差；转换产物保持 LeRobot v2.1 结构不变。',
          dimensions: [
            { label: '对齐精度', text: '头部 -14.1 ms / 腕部 ~0.07 ms' },
            { label: '实测有效率', text: '头部 96% / 右腕 72% / 左腕 51%' },
            { label: '旁路设计', text: 'depth/ 目录独立，可整体回滚' },
          ],
        },
      ],
      optionsHeading: '方案选型',
      optionsSummary: '9 个候选方案 · 加权评分 4.35 最高',
      options: [
        {
          id: 'S1',
          name: 'RGB-D 四通道早期融合',
          approach: '深度作为 RGB 第 4 通道，patch-embedding 并联 1 通道深度卷积',
          score: '4.35',
          verdict: '推荐：零 token、先验保留、0.23M 新参数',
          recommended: true,
        },
        {
          id: 'S0',
          name: 'RGB-only 基线',
          approach: '原生 π0.5 直接微调',
          score: '4.25',
          verdict: '对照组：用于量化深度增益',
        },
        {
          id: 'S7',
          name: '伪深度 warm-start',
          approach: 'Depth Anything V2 估深度后走 S1',
          score: '4.15',
          verdict: '冷启动：先让深度核响应几何边缘',
        },
        {
          id: 'S8',
          name: '深度辅助监督',
          approach: '加深度预测头与辅助 loss，推理不用深度',
          score: '3.68',
          verdict: '可选：作为训练正则，不满足输入诉求',
        },
        {
          id: 'S2',
          name: '深度独立视图',
          approach: '3 路深度复制成 3 通道，新增 3 个 image key',
          score: '3.65',
          verdict: '兜底：token 768→1536，注意力约 3.2×',
        },
        {
          id: 'S5',
          name: '深度 → 文本关系',
          approach: '把「A 比 B 近」等序数关系写进 prompt',
          score: '3.63',
          verdict: '不采用：信息损失大，插入任务基本无效',
        },
        {
          id: 'S6',
          name: '伪彩色视图',
          approach: '深度上色后作为第 4 个视图',
          score: '3.43',
          verdict: '不采用：多 256 token，无预训练先验',
        },
        {
          id: 'S3',
          name: '独立深度编码器',
          approach: '小 ViT/CNN 编码深度后与 RGB token 交叉注意力',
          score: '2.88',
          verdict: '不采用：新增模块随机初始化，6 万帧不足',
        },
        {
          id: 'S4',
          name: 'VQ-VAE 深度 token',
          approach: '深度量化成离散码本索引',
          score: '2.83',
          verdict: '不采用：多一阶段训练且丢几何细节',
        },
      ],
      implementationHeading: '关键实现',
      implementationSummary: '4 组 · 14 项',
      groups: [
        {
          name: '模型补丁',
          summary: 'openpi 运行时替换工厂函数，不改原文件',
          features: [
            {
              name: 'DepthSiglipModule',
              description:
                '在 SigLIP patch-embedding 处并联 1 通道深度卷积并与 RGB 分支相加，视觉 token 数保持不变。',
              tags: ['JAX / Flax', '四通道'],
            },
            {
              name: 'inputs_spec 扩展',
              description: 'Pi0Config 图像输入由 [B,224,224,3] 改为 4，避免 lazy_init 建出 3 输入通道卷积。',
              tags: ['Pi0Config', '输入规格'],
            },
            {
              name: '深度核注入',
              description:
                '加载 pi05_base 时把 (14,14,3,1152) 卷积核沿通道均值 × α 补成 4 通道，再交给原生 loader。',
              tags: ['WeightLoader', 'α = 0.1'],
            },
            {
              name: '增广隔离',
              description:
                '几何增广对 RGB-D 同步执行，光度增广仅作用于 RGB 三通道，深度跳过 ColorJitter。',
              tags: ['数据增广', '同步'],
            },
          ],
        },
        {
          name: '数据链路',
          summary: '采集 → 转换 → 索引 → 读取',
          features: [
            {
              name: '16 位 PNG 旁路',
              description:
                '深度以 uint16 毫米 PNG 挂在 LeRobot v2.1 root 的 depth/ 目录，无损且不改动 features 与视频编码。',
              tags: ['uint16', '无损存储'],
            },
            {
              name: '半帧容差匹配',
              description:
                '按最近邻与 ≤16.7 ms 容差匹配 RGB 与深度帧，连续复用同一深度帧时标记 reused。',
              tags: ['时间戳', '对齐审计'],
            },
            {
              name: '数据索引',
              description:
                '多个 v2.1 root 聚合为 manifest + anchors，按整条 session 划分验证集，避免数据泄漏。',
              tags: ['manifest', 'val 划分'],
            },
            {
              name: '读端注入',
              description:
                'raw_item 按 (episode_index, frame_index) 注入 observation.images.<cam>_depth。',
              tags: ['Pi05DepthDataset', '旁路读取'],
            },
          ],
        },
        {
          name: '训练配方',
          summary: 'LoRA + 深度核联合训练',
          features: [
            {
              name: 'LoRA 微调',
              description: '视觉塔与 LLM 使用 r=16 LoRA，在 6 万帧单任务数据下降低过拟合风险。',
              tags: ['LoRA', 'r = 16'],
            },
            {
              name: '深度核独立参数组',
              description:
                '深度核从零学习，学习率放大 5–10×，其余超参与 RGB-only 基线保持一致。',
              tags: ['param group', 'lr × 10'],
            },
            {
              name: '分阶段验证',
              description:
                'P0 RGB 基线 → P1 采数验证 → P2 结构单测 → P3 训练 → P4 消融，先量化基线再引入深度。',
              tags: ['P0–P4', '消融实验'],
            },
          ],
        },
        {
          name: '部署闭环',
          summary: '服务 → 仿真 → 真机共用一套协议',
          features: [
            {
              name: '统一请求协议',
              description:
                'state[26] + 3 路图像 + 3 路深度 + prompt，深度在服务端融合，客户端不依赖补丁库。',
              tags: ['WebSocket', '协议统一'],
            },
            {
              name: '深度开关一致性',
              description:
                '服务端 depth_enabled 与真机桥不一致时拒绝连接；深度缺失时整通道填 -1，平滑退化为 RGB-only。',
              tags: ['安全检查', '降级'],
            },
            {
              name: '仿真与真机',
              description:
                'MuJoCo 仿真与 ROS 2 真机共用同一策略服务，真机 Observation 末尾追加 3 路 16UC1 PNG 与时间差。',
              tags: ['MuJoCo', 'ROS 2'],
            },
          ],
        },
      ],
      risksHeading: '关键坑与对策',
      risksSummary: '8 项高频风险',
      risks: [
        {
          title: '填充值语义反转',
          handling:
            'resize_with_pad 用 -1 填黑边，深度必须反转归一化：远/无效 = -1，否则黑边会被当成贴在镜头前的墙。',
        },
        {
          title: '光度增广污染深度',
          handling: '深度跳过所有色彩增广；几何增广必须让 RGB-D 共享同一随机参数。',
        },
        {
          title: '通道判定写死 3',
          handling: 'is_channels_first 改为判断 3 或 4，避免 4 通道图像被误判为 HWC。',
        },
        {
          title: '深度与 RGB 不同源',
          handling: '只用同源模组并开启 align_to_color；无法像素对齐时退回深度独立视图方案。',
        },
        {
          title: '腕部近距盲区',
          handling: '先实测每路有效像素占比，低于 30% 的视角恒填 -1，不破坏 4 通道结构。',
        },
        {
          title: '时间戳错位',
          handling: '复用 alignment_delta_ns 网格，深度进入同一 grid，超差帧标记 reused。',
        },
        {
          title: 'h264 存深度',
          handling:
            'h264/yuv420p 为 8 bit 有损且色度下采样，改用 16 位 PNG 或 gray12le/HEVC 无损。',
        },
        {
          title: '归一化统计混用',
          handling:
            '使用固定 z_near/z_far 解析归一化，不依赖跨相机数据集统计，避免深度通道饱和。',
        },
      ],
    },
  },
  'en-US': {
    'vla-post-training': {
      eyebrow: 'DESIGN / RGB-D',
      heading: 'Four-Channel RGB-D Input',
      intro:
        'π0.5 is a 3.3B vision-language-action model whose head and dual-wrist views share a single SigLIP vision tower. To give the policy geometric cues before contact, the design leaves the model body untouched and fuses depth as a fourth RGB channel at the SigLIP patch embedding, keeping the vision-token count, inference latency, and pretrained priors unchanged.',
      metrics: [
        { value: '768', label: 'VISION TOKENS', note: '3 views × 256, identical to native π0.5' },
        { value: '+0.23M', label: 'NEW PARAMETERS', note: '14×14×1×1152 depth kernel + bias' },
        { value: '≈ 0', label: 'LATENCY OVERHEAD', note: '30 Hz closed loop unaffected' },
        { value: '3', label: 'RGB-D CAMERAS', note: 'Head + left wrist + right wrist' },
      ],
      decisionsHeading: 'Key decisions',
      cards: [
        {
          name: 'Four-channel early fusion',
          scope: 'SigLIP patch embedding',
          description:
            'Each view feeds [R, G, B, D] into the same vision tower; the patch embedding grows from 3 to 4 input channels without extra vision tokens.',
          dimensions: [
            { label: 'Structural change', text: 'One Conv2d input channel' },
            { label: 'Token cost', text: 'Zero, 768 → 768' },
            { label: 'Fallback', text: 'Remove a depth source to return to RGB-only' },
          ],
        },
        {
          name: 'Preserved pretrained priors',
          scope: 'Weight injection',
          description:
            'The depth kernel is initialized from the channel mean of the RGB kernel × α (default 0.1); at α=0 the step-0 forward pass is bit-identical to native π0.5.',
          dimensions: [
            { label: 'Initialization', text: 'RGB kernel channel mean × α' },
            { label: 'Equivalence', text: 'Bit-identical output at α=0' },
            { label: 'Rollback', text: 'Idempotent install / uninstall' },
          ],
        },
        {
          name: 'Depth encoding',
          scope: 'Physical value → model input',
          description:
            'Metric depth is clipped to 0.05–2.0 m, log-mapped, and inverse-normalized to [-1, 1]: +1 is nearest, -1 is farthest or invalid, matching resize_with_pad padding semantics.',
          dimensions: [
            { label: 'Invalid values', text: '0 → -1, no hole filling' },
            { label: 'Resolution', text: '640×480, pixel-aligned with RGB' },
            { label: 'Storage', text: 'uint16 millimeter PNG sidecar' },
          ],
        },
        {
          name: 'Temporal alignment',
          scope: 'Capture → conversion → training',
          description:
            'RGB and depth frames are nearest-neighbor matched within half a frame period, with per-frame valid ratio and alignment delta recorded; the LeRobot v2.1 layout stays unchanged.',
          dimensions: [
            { label: 'Measured delta', text: 'Head -14.1 ms / wrists ~0.07 ms' },
            { label: 'Valid ratio', text: 'Head 96% / right wrist 72% / left 51%' },
            { label: 'Sidecar design', text: 'Independent depth/ directory, fully reversible' },
          ],
        },
      ],
      optionsHeading: 'Option selection',
      optionsSummary: '9 candidates · weighted score up to 4.35',
      options: [
        {
          id: 'S1',
          name: 'RGB-D four-channel early fusion',
          approach:
            'Depth as the fourth RGB channel, with one parallel depth convolution at patch embedding',
          score: '4.35',
          verdict: 'Recommended: zero tokens, preserved priors, 0.23M new parameters',
          recommended: true,
        },
        {
          id: 'S0',
          name: 'RGB-only baseline',
          approach: 'Fine-tune native π0.5 directly',
          score: '4.25',
          verdict: 'Control: quantifies the depth gain',
        },
        {
          id: 'S7',
          name: 'Pseudo-depth warm start',
          approach: 'Estimate depth with Depth Anything V2, then apply S1',
          score: '4.15',
          verdict: 'Cold start: teach the depth kernel to respond to geometric edges',
        },
        {
          id: 'S8',
          name: 'Depth auxiliary supervision',
          approach: 'Add a depth head and auxiliary loss; no depth at inference',
          score: '3.68',
          verdict: 'Optional: regularizer only, does not consume depth input',
        },
        {
          id: 'S2',
          name: 'Depth as extra views',
          approach: 'Replicate each depth map to 3 channels and add three image keys',
          score: '3.65',
          verdict: 'Fallback: tokens 768→1536, attention ≈3.2×',
        },
        {
          id: 'S5',
          name: 'Depth-to-text relations',
          approach: 'Encode ordinal relations such as "A is closer than B" in the prompt',
          score: '3.63',
          verdict: 'Rejected: heavy information loss, ineffective for insertion',
        },
        {
          id: 'S6',
          name: 'False-color view',
          approach: 'Colorize depth and add it as a fourth view',
          score: '3.43',
          verdict: 'Rejected: 256 extra tokens and no pretrained prior',
        },
        {
          id: 'S3',
          name: 'Separate depth encoder',
          approach: 'Encode depth with a small ViT/CNN and cross-attend with RGB tokens',
          score: '2.88',
          verdict: 'Rejected: randomly initialized modules with only 60k frames',
        },
        {
          id: 'S4',
          name: 'VQ-VAE depth tokens',
          approach: 'Quantize depth into discrete codebook indices',
          score: '2.83',
          verdict: 'Rejected: extra training stage and lost geometric detail',
        },
      ],
      implementationHeading: 'Key implementation',
      implementationSummary: '4 groups · 14 items',
      groups: [
        {
          name: 'Model patch',
          summary: 'Runtime factory replacement inside openpi, original files untouched',
          features: [
            {
              name: 'DepthSiglipModule',
              description:
                'A parallel one-channel depth convolution is added to the RGB patch embedding and summed, keeping the vision-token count unchanged.',
              tags: ['JAX / Flax', '4-channel'],
            },
            {
              name: 'inputs_spec extension',
              description:
                'Pi0Config image inputs change from [B,224,224,3] to 4, so lazy_init no longer builds a 3-channel convolution.',
              tags: ['Pi0Config', 'Input spec'],
            },
            {
              name: 'Depth-kernel injection',
              description:
                'When loading pi05_base, the (14,14,3,1152) kernel is expanded along its channel mean × α into four channels before the native loader runs.',
              tags: ['WeightLoader', 'α = 0.1'],
            },
            {
              name: 'Augmentation isolation',
              description:
                'Geometric augmentation runs jointly on RGB-D, while photometric augmentation touches only RGB; depth skips ColorJitter.',
              tags: ['Augmentation', 'Synchronized'],
            },
          ],
        },
        {
          name: 'Data pipeline',
          summary: 'Capture → conversion → indexing → loading',
          features: [
            {
              name: '16-bit PNG sidecar',
              description:
                'Depth lives as uint16 millimeter PNGs under depth/ in each LeRobot v2.1 root, lossless and without touching features or video encoding.',
              tags: ['uint16', 'Lossless'],
            },
            {
              name: 'Half-frame matching',
              description:
                'RGB and depth frames are nearest-neighbor matched with a ≤16.7 ms tolerance; repeated depth frames are flagged as reused.',
              tags: ['Timestamp', 'Alignment audit'],
            },
            {
              name: 'Dataset index',
              description:
                'Multiple v2.1 roots are aggregated into manifest + anchors, with validation split by whole session to avoid leakage.',
              tags: ['manifest', 'Validation split'],
            },
            {
              name: 'Loader injection',
              description:
                'raw_item injects observation.images.<cam>_depth by (episode_index, frame_index).',
              tags: ['Pi05DepthDataset', 'Sidecar loading'],
            },
          ],
        },
        {
          name: 'Training recipe',
          summary: 'Joint LoRA + depth-kernel training',
          features: [
            {
              name: 'LoRA fine-tuning',
              description:
                'The vision tower and LLM use r=16 LoRA, reducing overfitting risk on ~60k frames of single-task data.',
              tags: ['LoRA', 'r = 16'],
            },
            {
              name: 'Dedicated depth group',
              description:
                'The depth kernel learns from scratch with a 5–10× higher learning rate; all other hyperparameters match the RGB-only baseline.',
              tags: ['Param group', 'lr × 10'],
            },
            {
              name: 'Staged validation',
              description:
                'P0 RGB baseline → P1 capture validation → P2 structural unit tests → P3 training → P4 ablations; quantify the baseline before adding depth.',
              tags: ['P0–P4', 'Ablation'],
            },
          ],
        },
        {
          name: 'Deployment loop',
          summary: 'One protocol for serving, simulation, and the real robot',
          features: [
            {
              name: 'Unified request protocol',
              description:
                'state[26] + 3 images + 3 depth maps + prompt; depth is fused server-side, so clients do not depend on the patch library.',
              tags: ['WebSocket', 'Protocol'],
            },
            {
              name: 'Depth switch consistency',
              description:
                'The policy refuses connections when depth_enabled differs from the robot bridge; missing depth fills the whole channel with -1 and degrades gracefully to RGB-only.',
              tags: ['Safety check', 'Graceful fallback'],
            },
            {
              name: 'Simulation and real robot',
              description:
                'MuJoCo and the ROS 2 robot share one policy server; the real-robot Observation appends three 16UC1 PNGs and depth deltas.',
              tags: ['MuJoCo', 'ROS 2'],
            },
          ],
        },
      ],
      risksHeading: 'Pitfalls & mitigations',
      risksSummary: '8 common risks',
      risks: [
        {
          title: 'Inverted padding semantics',
          handling:
            'resize_with_pad pads with -1, so depth must be inverse-normalized: far/invalid = -1, otherwise padding is treated as a wall in front of the lens.',
        },
        {
          title: 'Photometric augmentation leaks into depth',
          handling:
            'Depth skips all color augmentation; geometric augmentation must share the same random parameters across RGB-D.',
        },
        {
          title: 'Channels hard-coded to 3',
          handling:
            'Change is_channels_first to accept 3 or 4 so four-channel images are not mistaken for HWC.',
        },
        {
          title: 'RGB and depth from different sensors',
          handling:
            'Use a co-located module with align_to_color; fall back to depth-as-extra-view when pixel alignment is impossible.',
        },
        {
          title: 'Wrist near-range blind zone',
          handling:
            'Measure the valid-pixel ratio per view first; views below 30% get a constant -1 channel without breaking the 4-channel structure.',
        },
        {
          title: 'Timestamp misalignment',
          handling:
            'Reuse the alignment_delta_ns grid, put depth into the same grid, and flag out-of-tolerance frames as reused.',
        },
        {
          title: 'Depth stored as h264',
          handling:
            'h264/yuv420p is 8-bit lossy with chroma subsampling; use 16-bit PNG or lossless gray12le/HEVC instead.',
        },
        {
          title: 'Mixed normalization statistics',
          handling:
            'Use fixed z_near/z_far analytic normalization instead of cross-camera dataset statistics to avoid depth saturation.',
        },
      ],
    },
  },
}
