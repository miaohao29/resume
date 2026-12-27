/**
 * 具身智能全栈技能数据：能力矩阵分组、独立能力卡备选方案与全栈能力链路
 * @author 苗灏
 * @email hao.miao@cumt.edu.cn
 */
import type { Capability, CapabilityGroup, Locale, Profile } from '../types/content'

/** 核心「算法与建模」卡片在能力列表中的下标 */
export const CORE_CAPABILITY_INDEX = 3

/** 方案 A：把核心卡片中的「具身智能」分组替换为感知 / 决策 / 仿真操作三组 */
export function withEnhancedCoreGroups(profile: Profile, locale: Locale): Profile {
  return {
    ...profile,
    capabilities: profile.capabilities.map((capability, index) => {
      if (index !== CORE_CAPABILITY_INDEX || !capability.groups) return capability
      const embodiedLabels = locale === 'zh-CN' ? ['具身智能'] : ['Embodied AI']
      const groups = capability.groups
      const existingIndex = groups.findIndex((group) => embodiedLabels.includes(group.label))
      const nextGroups =
        existingIndex >= 0
          ? [...groups.slice(0, existingIndex), ...embodiedSkillGroups[locale], ...groups.slice(existingIndex + 1)]
          : [...groups, ...embodiedSkillGroups[locale]]
      return { ...capability, groups: nextGroups }
    }),
  }
}

/** 方案 B：在核心卡片之前插入一张独立的「具身智能与机器人」能力卡 */
export function withStandaloneCard(profile: Profile, locale: Locale): Profile {
  const capabilities = [...profile.capabilities]
  capabilities.splice(CORE_CAPABILITY_INDEX, 0, embodiedStandaloneCard[locale])
  return { ...profile, capabilities }
}

/** 方案 B 下核心卡片的新下标 */
export const STANDALONE_CORE_INDEX = CORE_CAPABILITY_INDEX + 1

/** 方案 A：核心能力卡中的具身智能分组（感知 / 决策 / 仿真操作） */
export const embodiedSkillGroups: Record<Locale, CapabilityGroup[]> = {
  'zh-CN': [
    {
      label: '具身感知',
      items: [
        '多传感器融合',
        '卡尔曼滤波 / EKF',
        '粒子滤波',
        'RGB-D 点云',
        'FPFH / ICP',
        'ORB-SLAM3',
        'Cartographer',
        'SLAM Toolbox',
        '占用栅格',
        'Costmap',
        'A* / RRT*',
        'DWA / TEB',
        'Nav2',
        'AMCL',
      ],
    },
    {
      label: '具身决策',
      items: [
        'VLA',
        'OpenVLA',
        'π0.5',
        'VLN',
        'VLX',
        'World Models',
        'Multi-Agent',
        'Q-Learning',
        'DQN',
        'PPO',
        'SAC',
        'TD3',
        'Actor-Critic',
        'GAE',
        'BC',
        'ACT',
        'Diffusion Policy',
        'DAgger',
        'IRL',
      ],
    },
    {
      label: '仿真操作',
      items: [
        'Isaac Sim',
        'Isaac Lab',
        'MuJoCo',
        'Gazebo',
        'USD / 域随机化',
        '系统辨识',
        'Real2Sim',
        'Sim-to-Real',
        'LeRobot',
        '示教数据',
        'FK / IK',
        '构型空间规划',
        '轨迹优化',
        '灵巧手',
      ],
    },
  ],
  'en-US': [
    {
      label: 'Perception',
      items: [
        'Sensor Fusion',
        'Kalman / EKF',
        'Particle Filter',
        'RGB-D Point Cloud',
        'FPFH / ICP',
        'ORB-SLAM3',
        'Cartographer',
        'SLAM Toolbox',
        'Occupancy Grid',
        'Costmap',
        'A* / RRT*',
        'DWA / TEB',
        'Nav2',
        'AMCL',
      ],
    },
    {
      label: 'Embodied RL/IL',
      items: [
        'VLA',
        'OpenVLA',
        'π0.5',
        'VLN',
        'VLX',
        'World Models',
        'Multi-Agent',
        'Q-Learning',
        'DQN',
        'PPO',
        'SAC',
        'TD3',
        'Actor-Critic',
        'GAE',
        'BC',
        'ACT',
        'Diffusion Policy',
        'DAgger',
        'IRL',
      ],
    },
    {
      label: 'Sim & Manipulation',
      items: [
        'Isaac Sim',
        'Isaac Lab',
        'MuJoCo',
        'Gazebo',
        'USD / Domain Randomization',
        'System Identification',
        'Real2Sim',
        'Sim-to-Real',
        'LeRobot',
        'Demonstration Data',
        'FK / IK',
        'C-Space Planning',
        'Trajectory Optimization',
        'Dexterous Hand',
      ],
    },
  ],
}

/** 方案 B：新增的独立能力卡片 */
export const embodiedStandaloneCard: Record<Locale, Capability> = {
  'zh-CN': {
    name: '具身智能与机器人',
    technologies: [
      'ROS 2',
      'Nav2',
      'Cartographer',
      'SLAM Toolbox',
      'ORB-SLAM3',
      '多传感器融合',
      '点云处理',
      '路径规划',
      '强化学习',
      '模仿学习',
      'Isaac Sim / Lab',
      'MuJoCo',
      'Sim-to-Real',
      '运动学与操作规划',
    ],
  },
  'en-US': {
    name: 'Embodied AI & Robotics',
    technologies: [
      'ROS 2',
      'Nav2',
      'Cartographer',
      'SLAM Toolbox',
      'ORB-SLAM3',
      'Sensor Fusion',
      'Point Cloud',
      'Path Planning',
      'Reinforcement Learning',
      'Imitation Learning',
      'Isaac Sim / Lab',
      'MuJoCo',
      'Sim-to-Real',
      'Kinematics & Manipulation',
    ],
  },
}

export interface FullStackStage {
  index: string
  title: string
  question: string
  items: string[]
}

/** 首页「具身智能全栈」区块：从感知到操作的六段能力链路 */
export const fullStackStages: Record<Locale, FullStackStage[]> = {
  'zh-CN': [
    {
      index: '01',
      title: '感知与状态估计',
      question: '我在哪、周围有什么？',
      items: ['多传感器融合', '卡尔曼滤波 / EKF', '粒子滤波', 'NIS 门控'],
    },
    {
      index: '02',
      title: '3D 视觉与 SLAM',
      question: '如何从像素恢复空间并定位？',
      items: ['RGB-D 点云', 'FPFH / ICP', 'ORB-SLAM3', 'Cartographer'],
    },
    {
      index: '03',
      title: '建图与导航',
      question: '地图怎么建、路怎么走？',
      items: ['占用栅格', 'Costmap', 'A* / RRT*', 'DWA / TEB', 'Nav2'],
    },
    {
      index: '04',
      title: '决策与学习',
      question: '规则写不尽时怎么选动作？',
      items: ['强化学习 PPO / SAC', '模仿学习 BC / ACT', 'DAgger', 'Sim-to-Real'],
    },
    {
      index: '05',
      title: '仿真与迁移',
      question: '仿真里学会的真机能不能用？',
      items: ['Isaac Sim / Lab', '域随机化', '系统辨识', 'Real2Sim'],
    },
    {
      index: '06',
      title: '运动学与操作',
      question: '走到跟前怎么把活干完？',
      items: ['FK / IK', '构型空间规划', '抓取点估计', '灵巧手'],
    },
  ],
  'en-US': [
    {
      index: '01',
      title: 'Perception & State Estimation',
      question: 'Where am I and what is around me?',
      items: ['Sensor Fusion', 'Kalman / EKF', 'Particle Filter', 'NIS Gating'],
    },
    {
      index: '02',
      title: '3D Vision & SLAM',
      question: 'How do pixels become space and pose?',
      items: ['RGB-D Point Cloud', 'FPFH / ICP', 'ORB-SLAM3', 'Cartographer'],
    },
    {
      index: '03',
      title: 'Mapping & Navigation',
      question: 'How to build the map and plan the path?',
      items: ['Occupancy Grid', 'Costmap', 'A* / RRT*', 'DWA / TEB', 'Nav2'],
    },
    {
      index: '04',
      title: 'Decision & Learning',
      question: 'How to act when rules run out?',
      items: ['RL PPO / SAC', 'Imitation BC / ACT', 'DAgger', 'Sim-to-Real'],
    },
    {
      index: '05',
      title: 'Simulation & Transfer',
      question: 'Will a policy learned in sim work on the real robot?',
      items: ['Isaac Sim / Lab', 'Domain Randomization', 'System Identification', 'Real2Sim'],
    },
    {
      index: '06',
      title: 'Kinematics & Manipulation',
      question: 'How to finish the task at the target?',
      items: ['FK / IK', 'C-Space Planning', 'Grasp Estimation', 'Dexterous Hand'],
    },
  ],
}
