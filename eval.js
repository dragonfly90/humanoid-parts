// 机器人评测集与数据集，整理于 2027 年 1 月。数字来自各论文摘要，使用率来自 NVIDIA 对 1,162 篇 ICLR 2027 投稿的统计
// 使用率：名称 | 篇数
const USE=[
["LIBERO",562],
["RoboTwin 系列",301],
["LIBERO-Plus",215],
["RoboCasa",138],
["RoboDojo",25],
["RoboLab",18],
["MolmoSpaces",9]
];
// 评测：名称 | 年份 | 方式 sim/real/both | 规模 | 测什么 | 现状 | 论文 | 项目页
const EVALS=[
["LIBERO",2023,"sim","130 个任务，4 组","桌面操作，最通用的入门对比","接近满分，头部模型平均 98% 以上","https://arxiv.org/abs/2306.03310","https://libero-project.github.io"],
["RoboTwin 2.0",2025,"sim","50 个双臂任务，5 种机器人","双臂协作，以及换场景后是否还稳","用随机场景训练时已接近饱和；只用干净数据训练、在随机场景测试更有参考价值","https://arxiv.org/abs/2506.18088","https://robotwin-platform.github.io"],
["LIBERO-Plus",2025,"sim","在 LIBERO 上加 7 类扰动","换视角、光线、摆放、指令后是否还稳","较好的模型已到 88% 以上","https://arxiv.org/abs/2510.13626",""],
["RoboCasa365",2026,"sim","365 个任务，2,500 个厨房环境","家务和移动操作；前身 RoboCasa 为 100 个任务","有统一规则的排行榜","https://arxiv.org/abs/2603.04356","https://robocasa.ai"],
["RoboDojo",2026,"both","42 个仿真任务，18 个真机任务","泛化、记忆、精度、长流程、开放指令","区分度高：2026 年 11 月最好的纯策略模型在仿真榜上为 35%","https://arxiv.org/abs/2607.04434","https://robodojo-benchmark.com/leaderboard"],
["RoboLab",2026,"sim","120 个任务，3 档难度","视觉、流程和关系理解","区分度高","https://arxiv.org/abs/2604.09860","https://research.nvidia.com/labs/srl/projects/robolab/leaderboard.html"],
["MolmoSpaces",2026,"sim","23 万多个室内环境，13 万个物体","大范围场景变化下的操作和导航","区分度高","https://arxiv.org/abs/2602.11337",""],
["HumanoidBench",2024,"sim","带灵巧手的人形机器人","全身行走加操作，专为人形机器人设计","论文发布时，主流强化学习算法多数任务做不好","https://arxiv.org/abs/2403.10506","https://humanoid-bench.github.io"],
["BEHAVIOR-1K",2024,"sim","1,000 种日常活动，50 个场景","长流程家务，含软物体和液体","论文称对当时最好的方法仍是难题","https://arxiv.org/abs/2403.09227","https://behavior.stanford.edu"],
["CALVIN",2021,"sim","按语言指令连续完成 5 个任务","长流程的语言理解","接近满分，平均可连续完成 4.75 个","https://arxiv.org/abs/2112.03227","http://calvin.cs.uni-freiburg.de"],
["SimplerEnv（SIMPLER）",2024,"sim","复刻常见真机实验场景","用仿真预估真机表现","部分测试常见 80% 以上，使用在减少","https://arxiv.org/abs/2405.05941","https://simpler-env.github.io"],
["ManiSkill3",2024,"sim","12 类任务环境","大规模并行仿真和强化学习","","https://arxiv.org/abs/2410.00425","https://maniskill.ai"],
["Meta-World",2019,"sim","50 个操作任务","多任务和元强化学习","","https://arxiv.org/abs/1910.10897","https://metaworld.farama.org"],
["RLBench",2019,"sim","100 个任务","视觉操作、少样本模仿学习","","https://arxiv.org/abs/1909.12271","https://github.com/stepjam/RLBench"],
["RoboArena",2025,"real","7 所高校的真机，任务不固定","两个模型双盲对比，汇总成排名","","https://arxiv.org/abs/2506.18123","https://robo-arena.github.io"],
["RoboChallenge",2025,"real","首个测试集 Table30，30 个桌面任务","在线提交模型，由主办方在真机上测试","","https://arxiv.org/abs/2510.17950","https://robochallenge.ai"]
];
// 训练数据集：名称 | 年份 | 轨迹数 | 覆盖范围 | 是否含人形 | 论文 | 项目页
const SETS=[
["Open X-Embodiment",2023,"","22 种机器人，527 种技能，21 家机构合并而成","","https://arxiv.org/abs/2310.08864","https://robotics-transformer-x.github.io"],
["AgiBot World",2025,"超 100 万条","217 个任务，5 类场景；来自智元机器人","","https://arxiv.org/abs/2503.06669","https://opendrivelab.com/AgiBot-World/"],
["RoboMIND",2024,"10.7 万条","479 个任务，4 种机器人，另有 5,000 条失败示范","含双灵巧手人形机器人","https://arxiv.org/abs/2412.13877","https://x-humanoid-robomind.github.io"],
["DROID",2024,"7.6 万条","350 小时，564 个场景，84 个任务","","https://arxiv.org/abs/2403.12945","https://droid-dataset.github.io/droid/"],
["BridgeData V2",2023,"6 万条","24 个环境，同一款低成本机械臂","","https://arxiv.org/abs/2308.12952","https://rail-berkeley.github.io/bridgedata"],
["Humanoid Everyday",2025,"1.03 万条","260 个任务，含触觉、激光雷达和边走边操作","全部为人形机器人","https://arxiv.org/abs/2510.08807","https://humanoideveryday.github.io"]
];
