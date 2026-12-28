// 产业链版数据。
// 环节：mat 材料 | motor 电机与驱动 | trans 减速器与丝杠 | bear 轴承与制动 | sense 传感器 | chip 计算与芯片 | power 电源与散热 | link 线缆与交互 | act 关节与灵巧手 | robot 整机
// 依据：官 = 厂家官网或公告；媒 = 媒体或行业网站；研 = 研究报告或其转述；视 = 小红书视频整理，未找到其他佐证
const LINKS={mat:'材料',motor:'电机与驱动',trans:'减速器与丝杠',bear:'轴承与制动',sense:'传感器',chip:'计算与芯片',power:'电源与散热',link:'线缆与交互',act:'关节与灵巧手',robot:'整机'};
const HG='https://humanoid.guide/humanoid-actuator-supplier-landscape/';
const K36='https://www.36kr.com/p/4052425916536450';
const HD='https://finance.ifeng.com/c/8ydyfzeB4k9';
const QZ='https://www.qianzhan.com/analyst/detail/220/260629-cc89acf2.html';
const SCR='https://pdf.dfcfw.com/pdf/H3_AP202506271698187795_1.pdf';
const OM='https://www.cls.cn/detail/2252663';
const XHS='https://www.rednote.com/discovery/item/6b2fddad000000000c00cea2';
// 厂家 | 环节 | 国家或地区 | 产品 | 公开信息 | 来源 | 依据
const FIRMS=`
金力永磁|mat|中国|钕铁硼磁体、磁组件|2026 年前三季度机器人与工业伺服电机业务收入 4.28 亿元；人形机器人磁组件为小批量交付|https://stock.10jqka.com.cn/20261210/c682719413.shtml|媒
中科三环|mat|中国|钕铁硼磁体|被列入主要上市磁材企业|https://m.gelonghui.com/p/4590472|研
Proterial|mat|日本|钕铁硼磁体|原日立金属，开发不含重稀土的烧结磁体|https://magneticsmag.com/proterial-develops-heavy-rare-earth-free-neo-sintered-magnet-for-ev-motors-also-new-soft-magnetic-material-for-motor-cores/|媒
宝武镁业|mat|中国|镁合金壳体|机器人镁合金壳体被列为关键产品方向|https://finance.eastmoney.com/a/202607033792922927.html|媒
明泰铝业|mat|中国|铝板带、机器人本体铝材|称有产品供给人形机器人领域|https://news.10jqka.com.cn/20261110/c681629274.shtml|媒
中复神鹰|mat|中国|碳纤维|机器人用途处于示范和送样阶段|https://news.10jqka.com.cn/20260903/c679541392.shtml|媒
Victrex|mat|英国|PEEK、塑料齿轮|官网提供机器人用 PEEK 齿轮方案|https://www.victrex.com/gears|官
Syensqo|mat|比利时|PEEK|原索尔维特种聚合物业务|https://www.humanoidsdaily.com/news/peek-humanoid-robots-barclays-kingfa-hype|媒
金发科技|mat|中国|改性塑料|称与宇树、云深处、智元合作开发材料|https://www.cls.cn/detail/2198735|媒
Covestro|mat|德国|聚碳酸酯、TPU|官网有人形机器人材料专页|https://solutions.covestro.com/en/highlights/articles/stories/2026/humanoid-robotics-material-solutions|官
Avient|mat|美国|Dyneema 高强纤维|2022 年从 DSM 收购，可做腱绳材料|https://www.policemag.com/news/maker-of-dyneema-sells-protective-material-business-to-avient|媒
Carl Stahl|mat|德国|微型钢丝绳|提供灵巧手腱绳组件|https://humanoidroboticstechnology.com/company/carl-stahl-technocables/|媒
Vibram|mat|意大利|橡胶脚掌|与 Agility 共同设计 Digit 脚垫|https://www.agilityrobotics.com/videos/vibram-x-agility-robotics|官
Kollmorgen|motor|美国|无框力矩电机|关节电机的传统高端供应商|https://www.kollmorgen.com/en-us/products/motors/direct-drive/tbm2g-series-frameless|官
TQ-RoboDrive|motor|德国|无框力矩电机|技术源自德国航空航天中心|https://tq-group.com/en/products/tq-robodrive|官
步科股份|motor|中国|无框力矩电机、驱动器|2026 年前三季度机器人行业收入约 4.24 亿元，占营收 56.55%（含移动和协作机器人）；无框力矩电机出货约 22 万台|https://stock.10jqka.com.cn/20261109/c681604496.shtml|媒
maxon|motor|瑞士|空心杯电机、无框电机|Reachy 2 关节中有公开记录|${HG}|媒
FAULHABER|motor|德国|空心杯电机|与 maxon 同为欧洲主要供应商|${QZ}|研
鸣志电器|motor|中国|空心杯电机|国产主要厂商之一|${QZ}|研
兆威机电|motor|中国|空心杯电机、微型传动|国产主要厂商之一|${QZ}|研
Elmo|motor|以色列|伺服驱动器|展示多轴小型驱动方案|https://control.com/news/automate-2026-elmo-motion-control-spotlights-multi-axis-compactness/|媒
Synapticon|motor|德国|关节驱动器|官网有人形机器人专页|https://www.synapticon.com/en/applications/humanoids|官
Copley Controls|motor|美国|微型伺服驱动器|可装入机器人关节|https://www.therobotreport.com/copley-controls-releases-nano-servo-drives-for-mobile-robots/|媒
Harmonic Drive|trans|日本|谐波减速器|全球龙头，2025 年产能约 214 万台|https://humanoid.guide/humanoid-joint-actuator-cost/|媒
绿的谐波|trans|中国|谐波减速器|2026 年前三季度营收 5.91 亿元，同比增长 45.30%，人形机器人收入未单列；据报道供货智元、优必选|https://m.gelonghui.com/news/5344485|研
来福谐波|trans|中国|谐波减速器|2025 年中国机器人谐波出货第二，约 21.4%|${HD}|媒
Nabtesco|trans|日本|谐波减速器、关节执行器|提供人形机器人关节用产品|https://humanoidroboticstechnology.com/articles/nabtesco-compact-precision-drives-for-humanoid-robots/|媒
Neugart|trans|德国|行星减速器|精密行星减速器厂商|https://m.gelonghui.com/p/5452572|研
纽氏达特|trans|中国|行星减速器|国产主要厂商之一|https://m.gelonghui.com/p/5452572|研
中大力德|trans|中国|行星减速器、智能执行单元|2026 年上半年精密减速器收入约 1.3 亿元，智能执行单元约 2.5 亿元|https://m.gelonghui.com/news/5304069|研
GSA / Rollvis|trans|瑞士|行星滚柱丝杠|2023 年在中国市场合计约 56%；据报道是 Tesla（特斯拉）Optimus 早期来源|${SCR}|研
Ewellix|trans|瑞典|行星滚柱丝杠|2022 年起属舍弗勒|https://humanoid.guide/planetary-roller-screws-humanoid-robots/|媒
南京工艺|trans|中国|行星滚柱丝杠|较早布局的国产厂商|${SCR}|研
五洲新春|trans|中国|行星滚柱丝杠、轴承|2026 年上半年机器人零部件收入约 2000 万元，处于客户验证和小批量交付阶段|https://data.eastmoney.com/report/info/AP202609011828885971.html|研
双林股份|trans|中国|反向式行星滚柱丝杠、直线关节|小红书视频称已获定点、处于小批量阶段；另有报道称 2025 年 6 月交付首批样品，尚未获正式定点|https://xueqiu.com/1552777661/360756924|媒
新剑传动|trans|中国|行星滚柱丝杠|据报道在建年产百万根产线|https://humanoid.guide/planetary-roller-screws-humanoid-robots/|媒
KSS|trans|日本|微型滚珠丝杠|轴径小至 1.8 毫米|https://www.directindustry.com/prod/kss/product-25921-379071.html|媒
NSK|trans|日本|微型滚珠丝杠、轴承|灵巧手用丝杠计划 2027 年上市|https://www.nsk.com/content/dam/nsk/common/virtualexpo/robot/pdf/10_Extra_Small_Ball_Screws_EN.pdf|官
THK|bear|日本|交叉滚子轴承、滚珠丝杠|交叉滚子轴承传统供应商|https://humanoid.guide/bearings-humanoid-robot-joints/|媒
IKO|bear|日本|交叉滚子轴承|官网介绍人形机器人用定制件|https://ikont.com/technical-resources/technology-blog/custom-motion-components-help-humanoids-get-to-work/|官
SKF|bear|瑞典|轴承|被列为欧洲主要供应商|${HG}|媒
人本股份|bear|中国|轴承|2024 年资料称交叉滚子轴承可小批量供货|https://news.pedaily.cn/202405/533924.shtml|媒
国机精工|bear|中国|精密轴承|具备交叉滚子轴承技术和产品|https://news.pedaily.cn/202405/533924.shtml|媒
鸿元轴承|bear|中国|机器人轴承|称为多家国内机器人企业供货|https://news.qq.com/rain/a/20260423A07PCE00|媒
Kendrion|bear|荷兰|关节制动器|官网有机器人制动专页|https://kendrion.com/en/industries/robotics/brake-technology|官
mayr|bear|德国|关节制动器|有机器人关节专用系列|https://www.mayr.com/en/products/safety-brakes/industrial-brakes/roba-servostop-cobot~40645|官
Miki Pulley|bear|日本|关节制动器|被列为机器人制动供应商|https://humanoid.guide/humanoid-robot-joint-brakes/|媒
蓝点触控|sense|中国|六维力传感器|赛迪口径 2025 年中国人形机器人市场超 80%|https://news.pedaily.cn/202608/568352.shtml|研
坤维科技|sense|中国|六维力、关节扭矩传感器|份额因口径而异：赛迪 9.2%，睿工业 53%|https://news.mydrivers.com/1/1118/1118942.htm|研
宇立仪器|sense|中国|六维力传感器|赛迪口径 3.3%|https://news.pedaily.cn/202608/568352.shtml|研
ATI|sense|美国|六维力传感器|早期进口主力，2007 年推出人形机器人用型号|https://news.thomasnet.com/fullstory/six-axis-force-torque-sensor-is-suited-for-humanoid-robots-807901|媒
Sensodrive|sense|德国|关节扭矩传感器|德国航空航天中心衍生公司|https://www.dlr.de/de/rm/technologie-transfer/ausgruendungen/sensodrive|官
FUTEK|sense|美国|拉压力、扭矩传感器|官网有人形机器人传感器专页|https://www.futek.com/applications/humanoid-robot-sensors|官
HBK|sense|丹麦|力与扭矩传感器|官网有机器人方案页|https://www.hbkworld.com/en/solutions/industries/robotics|官
RLS|sense|斯洛文尼亚|磁编码器|用于 PAL Robotics 平台；Renishaw 关联公司|https://www.rls.si/eng/applications/humanoid|官
Netzer|sense|以色列|电容编码器|被列为关节编码器供应商|https://humanoid.guide/joint-encoders-torque-sensing-humanoid-robots/|媒
Heidenhain|sense|德国|编码器|有机器人关节用双编码器|https://www.therobotreport.com/heidenhain-introduces-dual-encoder-for-robots/|媒
禾赛科技|sense|中国|激光雷达|宇树 2026 年春晚机器人搭载其 JT128|https://post.smzdm.com/p/a7g744dl/|媒
速腾聚创|sense|中国|激光雷达|2026 年上半年机器人业务销量 28.26 万台（含非人形）|https://www.nbd.com.cn/articles/2026-07-10/4467108.html|媒
RealSense|sense|美国|深度相机|2025 年 7 月从英特尔独立|https://www.therobotreport.com/intel-spins-out-realsense-as-standalone-company/|媒
奥比中光|sense|中国|深度相机|用于 Reachy 2|https://www.orbbec.com/news/bringing-vision-to-embodied-ai-how-orbbecs-gemini-336-powers-reachy-2s-real-world-perception-across-top-global-research-labs/|官
Stereolabs|sense|法国|深度相机|官网有人形机器人参考方案|https://www.stereolabs.com/machine/humanoid-robot|官
豪威集团|sense|中国|图像传感器|展示过人形机器人多相机方案|https://www.eenewseurope.com/en/omnivision-and-nvidia-demo-humanoid-robots-with-multi-camera-sensing|媒
Xsens|sense|荷兰|惯性测量单元|官网有人形机器人专页|https://www.xsens.com/humanoid-robots|官
Bosch Sensortec|sense|德国|惯性测量单元|有面向机器人的型号|https://www.bosch-sensortec.com/products/motion-sensors/imus/bmi088/|官
Tekscan|sense|美国|触觉、压力传感器|足底薄膜传感器用于 NAO|https://tekscan.com/applications/force-sensors-robotics|官
帕西尼感知|sense|中国|触觉传感器、灵巧手|多维触觉产品线|https://humanoid.guide/product/dexh13/|媒
福莱新材|sense|中国|柔性触觉传感器|据报道已批量供货|https://www.qianzhan.com/analyst/detail/220/260706-37c122a4.html|研
汉威科技|sense|中国|柔性触觉传感器|通过子公司能斯达布局|https://finance.ifeng.com/c/8v5Pgs5i9wS|媒
NVIDIA|chip|美国|AI 计算平台|Atlas、Digit 计划采用其新一代平台|https://www.theregister.com/2025/08/25/nvidia_touts_jetson_thor_kit/|媒
Qualcomm|chip|美国|AI 计算平台|宣布与 Figure 合作下一代计算架构|https://www.qualcomm.com/news/releases/2026/01/qualcomm-introduces-a-full-suite-of-robotics-technologies-power|官
地瓜机器人|chip|中国|AI 计算平台|与宇树推出教育方案|https://m.gelonghui.com/p/7230333|媒
Intel|chip|美国|运动控制处理器|发布机器人边缘计算平台|https://newsroom.intel.com/artificial-intelligence/intel-core-ultra-series-3-for-edge-ai-robotics|官
STMicroelectronics|chip|瑞士|微控制器、电机控制|官网有人形机器人参考指南|https://www.st.com/en/applications/robotics/humanoid-robots.html|官
TI|chip|美国|微控制器、电池管理芯片|官网有人形机器人电池管理方案|https://ti.com/solution/humanoid-robot-bms|官
NXP|chip|荷兰|实时通信与运动控制芯片|提供人形机器人参考设计|https://www.electronicsforu.com/electronics-projects/motor-and-motion-control-for-humanoids|媒
兆易创新|chip|中国|微控制器|有带 EtherCAT 接口的型号|https://www.gigadevice.com/about/blog/best-network-protocol-for-robot-control|官
Infineon|chip|德国|功率器件、麦克风|有人形机器人电机控制方案|https://www.mouser.com/new/infineon/infineon-motor-control-for-humanoid-robots/|媒
英诺赛科|chip|中国|氮化镓功率器件|与卓益得合作关节模组|https://en.prnasia.com/story/archive/5124786_HK24786_0|官
EPC|chip|美国|氮化镓功率器件|推出人形机器人关节逆变板|https://www.electronicspecifier.com/industries/robotics/epcs-gan-power-ics-a-new-era-of-robotic-agility/|媒
Micron|chip|美国|内存与存储|将人形机器人列为需求方向|https://www.micron.com/about/blog/applications/industrial/the-rise-of-smarter-robots-and-why-memory-is-becoming-their-superpower-2|官
宁德时代|power|中国|锂电池|据报道设有人形机器人专项团队|https://paper.people.com.cn/zgnyb/pc/content/202508/25/content_30099935.html|媒
亿纬锂能|power|中国|锂电池|据报道设有专项团队|https://paper.people.com.cn/zgnyb/pc/content/202508/25/content_30099935.html|媒
欣旺达|power|中国|锂电池|据报道设有专项团队|https://paper.people.com.cn/zgnyb/pc/content/202508/25/content_30099935.html|媒
Vicor|power|美国|电源转换模块|有机器人电源方案|https://www.digikey.com/en/product-highlight/v/vicor/powering-robots-that-move|媒
金升阳|power|中国|电源转换模块|有面向机器人的系列|https://www.mornsun-power.com/html/news-detail/product-news/649.html|官
歌尔股份|power|中国|散热模组、麦克风、扬声器|研报称已向头部机器人客户出货|https://pdf.dfcfw.com/pdf/H3_AP202508101724944922_1.pdf|研
TE Connectivity|link|爱尔兰|连接器、充电接口|官网有人形机器人专页|https://www.te.com/en/industries/iot-connectivity/applications/humanoids.html|官
Molex|link|美国|连接器|推出人形机器人关节用混合连接器|https://www.molex.com/en-us/industries-applications/humanoid-robotics/humanoid-robotics-connectors|官
Hirose|link|日本|连接器|有人形机器人产品组合|https://www.mouser.in/new/hirose/hirose-humanoid-robotics|媒
igus|link|德国|柔性电缆|有人形机器人专页|https://www.igus.com/robotics/humanoid-robot|官
Aptiv|link|瑞士|高柔线束|介绍人形机器人互连方案|https://www.aptiv.com/en/insights/article/interconnect-solutions-for-humanoid-robotics-high-flex-cables-cable-assemblies-and-mini-connectors|官
LEONI|link|德国|线束与电缆|2025 年起由立讯精密控股|https://news.qq.com/rain/a/20260529A046OQ00|媒
Beckhoff|link|德国|EtherCAT 控制与通信|用于 Dexterity 的双臂机器人|https://www.robotics247.com/article/how-beckhoff-automations-ethercat-and-controllers-power-dexteritys-mech-superhumanoid-robot|媒
移远通信|link|中国|无线与算力模组|用于开源人形机器人 OriginMan|https://damodev.csdn.net/6a4380db10ee7a33f284eb6d.html|媒
瑞声科技|link|中国|麦克风、扬声器、灵巧手|展示机器人感知方案|https://www.qbitai.com/2026/03/393883.html|媒
Samsung Display|link|韩国|OLED 面部显示屏|展示过人形机器人头部屏幕|https://www.koreaherald.com/article/10817979|媒
LG Display|link|韩国|OLED 面部显示屏|展示过人形机器人屏幕|https://www.koreatimes.co.kr/path/A2026121311190003774|媒
三花智控|act|中国|关节执行器总成|据报道为 Tesla（特斯拉）Optimus 供应商，未获确认|${HG}|媒
拓普集团|act|中国|关节执行器、灵巧手电机|2026 年上半年机器人执行器收入约 1405 万元，同比增长 83.43%；据报道为 Tesla（特斯拉）Optimus 供应商，未获确认|https://www.cls.cn/detail/2466856|媒
泉智博|act|中国|一体化关节模组|智元参投；称客户含智元、乐聚、松延动力|https://finance.eastmoney.com/a/202607033793932654.html|媒
Schaeffler|act|德国|关节执行器、轴承、丝杠|英国 Humanoid 的优先供应商；与 Neura 合作|https://www.schaeffler.com/en/technology-innovation/technology/humanoid-robots/|官
Hyundai Mobis|act|韩国|关节执行器|签约为 Atlas 量产供货|${HG}|媒
因时机器人|act|中国|灵巧手、微型电缸|2026 年展示 22 自由度直驱手|https://stock.10jqka.com.cn/20260930/c680418692.shtml|媒
灵心巧手|act|中国|灵巧手|连杆、绳驱等多路线并行|https://m.gelonghui.com/p/6490118|媒
Shadow Robot|act|英国|灵巧手|20 个主动自由度的研究用手|https://shadowrobot.com/wp-content/uploads/2025/09/shadow_dexterous_hand_e_technical_specification.pdf|官
智元机器人|robot|中国|人形机器人|2025 年出货约 5168 台，全球约 39%|${OM}|研
宇树科技|robot|中国|人形机器人|2025 年全球约 32%；自研关节执行器|${OM}|研
优必选|robot|中国|人形机器人|2025 年全球约 7%，主攻工厂场景|${OM}|研
Tesla|robot|美国|人形机器人|特斯拉，自行设计执行器，外包制造|${HG}|媒
Figure|robot|美国|人形机器人|强调垂直整合|${HG}|媒
Boston Dynamics|robot|美国|人形机器人|现代汽车集团旗下，执行器来自 Hyundai Mobis|${HG}|媒
Agility Robotics|robot|美国|人形机器人|舍弗勒为少数股东|https://heise.de/-11068017|媒
Apptronik|robot|美国|人形机器人|自研直线执行器|${HG}|媒
Neura Robotics|robot|德国|人形机器人|与舍弗勒共同开发关键部件|https://heise.de/-11068017|媒
Humanoid|robot|英国|人形机器人|舍弗勒为其优先执行器供应商|${HG}|媒
恒立液压|trans|中国|行星滚柱丝杠、电动缸|小红书视频称已取得北美客户丝杠及电机加工份额并稳定交付，未找到公司公告佐证|${XHS}|视
北特科技|trans|中国|行星滚柱丝杠、滚珠丝杠|机器人收入未单列|${XHS}|视
贝斯特|trans|中国|行星滚柱丝杠|2026 年上半年样品收入 22.30 万元，约占营收 0.03%，仍在样品阶段|https://stcn.com/article/detail/3998673.html|媒
雷赛智能|motor|中国|无框力矩电机、关节模组、灵巧手|2026 年无框力矩电机在手订单超过 100 万台，公司预计全年交付 80 万至 90 万台；机器人业务约占营收一成|https://wallstreetcn.com/articles/3783774|媒
卧龙电驱|motor|中国|电机、关节模组、灵巧手|2026 年上半年机器人组件及系统收入 3.25 亿元，占营收 4.35%（含工业机器人）|https://www.cls.cn/detail/2475480|媒
昊志机电|motor|中国|主轴、转台、机器人功能部件|2026 年上半年机器人核心功能部件收入 1725.91 万元，约占营收 1.5%；增长主要来自主轴|https://stcn.com/article/detail/4030865.html|媒
伟创电气|motor|中国|空心杯电机、无框力矩电机、低压伺服|2026 年上半年具身智能收入约 0.3 亿元，同比增长 344%|https://data.eastmoney.com/report/info/AP202608261828447435.html|研
拓邦股份|motor|中国|空心杯电机及模组|2026 年 3 月称收到小批试产订单，预计下半年批量供货；小红书视频称已批量交付|https://news.10jqka.com.cn/20260303/c675050465.shtml|媒
鼎智科技|motor|中国|空心杯电机、线性执行器、旋转关节模组|2026 年上半年直流电机及组件收入 4023.65 万元，其中机器人项目占 38%，已由送样转为批量生产|https://data.eastmoney.com/report/info/AP202609021828916693.html|研
江苏雷利|motor|中国|空心杯电机、精密齿轮箱、丝杆|2026 年上半年机器人零部件收入 1784 万元，占营收 0.77%；空心杯电机处于送样和小批量阶段|https://wap.eastmoney.com/a/202609123872722236.html|媒
长盈精密|act|中国|人形机器人精密零组件|2026 年上半年交付零组件约 86 万件，1 至 8 月超过 110 万件|https://finance.eastmoney.com/a/202609053866029425.html|媒
双环传动|trans|中国|精密齿轮、减速器|机器人减速器收入未单列|${XHS}|视
国茂股份|trans|中国|减速机、传动设备|人形机器人收入未披露|${XHS}|视
丰立智能|trans|中国|小模数齿轮、谐波减速器|2025 年精密减速器及零部件收入 1.43 亿元，占营收 28.56%；2026 年上半年公司亏损|https://wap.stockstar.com/detail/RB2026090200023104|媒
安培龙|sense|中国|六维力、力矩、拉压力传感器|2026 年 9 月称部分机器人客户已批量交付，收入占比较低|https://www.caiwennews.com/article/1635210.shtml|媒
柯力传感|sense|中国|称重与力传感器|通过投资灵巧手企业推进传感融合|${XHS}|视
东华测试|sense|中国|六维力传感器|公司称处于小批量试制阶段，采用人工贴片|https://www.jiemian.com/article/11997828.html|媒
凌云股份|sense|中国|汽车零部件、六维力传感器|传感器的机器人收入未单列|${XHS}|视
华培动力|sense|中国|六维力传感器、关节模组|由子公司布局，相关产品尚未形成收入|${XHS}|视
中科创达|chip|中国|智能系统、机器人算力平台|推出面向人形机器人的算力平台|${XHS}|视
瑞芯微|chip|中国|端侧 SoC、AI 协处理器|人形机器人收入未单列|${XHS}|视
全志科技|chip|中国|机器人 SoC|目前主要用于扫地机器人，不是人形机器人|https://www.fxbaogao.com/detail/5325517|媒
云天励飞|chip|中国|AI 推理芯片|可用于服务机器人|${XHS}|视
寒武纪|chip|中国|AI 芯片|人形机器人收入未披露|${XHS}|视
长盛轴承|bear|中国|自润滑轴承|2026 年 7 月公告称具身智能零部件收入占主营不足 1%|https://stock.10jqka.com.cn/20260703/c677938671.shtml|媒
苏轴股份|bear|中国|滚针轴承|机器人收入未单列|${XHS}|视
力星股份|bear|中国|轴承钢球、滚子、陶瓷球|机器人收入未单列|${XHS}|视
南方精工|bear|中国|精密轴承、单向离合器|机器人收入未单列|${XHS}|视
爱柯迪|mat|中国|铝合金结构件|2026 年上半年获具身智能结构件新业务约 5 亿元（全生命周期），部分项目小批量交付|https://m.gelonghui.com/news/5309155|研
旭升集团|mat|中国|执行器壳体、躯干和胸腔结构件|2026 年 9 月称处于样件交付、验证和小批量准备阶段，规模较小|https://stock.10jqka.com.cn/20260908/c679694589.shtml|媒
肇民科技|mat|中国|PEEK、PPS 精密注塑件|2026 年 11 月称多款人形机器人零件正逐步量产，营收占比较小|https://wap.eastmoney.com/a/202611123929794317.html|媒
文灿股份|mat|中国|铝合金压铸结构件|机器人收入未披露|${XHS}|视
中研股份|mat|中国|PEEK 材料|机器人应用仍需客户验证，收入未单列|${XHS}|视
汇川技术|motor|中国|伺服电机、关节模组、编码器|小红书视频称部分产品已向头部客户批量交付，收入规模较小|${XHS}|视
禾川科技|motor|中国|伺服、编码器、关节模组、灵巧手|2026 年 9 月称人形机器人零部件已有订单，但规模不大|https://finance.eastmoney.com/a/202609183878661340.html|媒
埃斯顿|motor|中国|工业机器人、伺服系统|人形机器人收入未单列|${XHS}|视
信捷电气|motor|中国|伺服、PLC、运动控制|人形机器人收入未单列|${XHS}|视
奥普光电|sense|中国|编码器、光电测控|编码器和机器人收入未单列|${XHS}|视
`.trim().split('\n').map(l=>{const [n,k,c,p,i,u,g]=l.split('|');return{n,k,c,p,i,u,g}});

// 集中度：名称 | 百分比 | 谁占 | 口径 | 来源
const SHARES=[
['稀土永磁制造',94,'中国','全球烧结永磁体产量，2024 年，IEA 数据（转引）','https://www.skillings.net/?p=101182'],
['六维力传感器',92.8,'蓝点触控、坤维、宇立','中国人形机器人市场，2025 年，赛迪','https://news.pedaily.cn/202608/568352.shtml'],
['空心杯电机',85,'maxon、FAULHABER 等欧洲厂商','全球市场，约数，前瞻产业研究院',QZ],
['人形机器人整机',78,'智元、宇树、优必选','全球出货量，2025 年，Omdia（39%＋32%＋7%）',OM],
['柔性触觉传感器',57.1,'前五名均为海外企业','全球市场，前瞻产业研究院','https://www.qianzhan.com/analyst/detail/220/260706-37c122a4.html'],
['行星滚柱丝杠',56,'Rollvis、GSA','中国市场，2023 年，券商研报（29%＋27%）',SCR],
['谐波减速器',40,'Harmonic Drive（哈默纳科）','全球市场，2024 年，约数；绿的谐波约 12% 居次',HD]
];

// 供货关系：供应商 | 整机厂 | 内容 | 1 = 当事方公布 | 来源
const DEALS=[
['Schaeffler','Humanoid（英国）','关节执行器，优先供应商',1,HG],
['Schaeffler','Neura Robotics','共同开发并供应执行器',1,'https://heise.de/-11068017'],
['Hyundai Mobis','Boston Dynamics','电动 Atlas 量产用执行器',1,HG],
['Vibram','Agility Robotics','Digit 的脚垫',1,'https://www.agilityrobotics.com/videos/vibram-x-agility-robotics'],
['奥比中光','Pollen Robotics','Reachy 2 的深度相机',1,'https://www.orbbec.com/news/bringing-vision-to-embodied-ai-how-orbbecs-gemini-336-powers-reachy-2s-real-world-perception-across-top-global-research-labs/'],
['Qualcomm','Figure','下一代计算架构合作',1,'https://www.qualcomm.com/news/releases/2026/01/qualcomm-introduces-a-full-suite-of-robotics-technologies-power'],
['禾赛科技','宇树科技','2026 年春晚机器人的激光雷达',0,'https://post.smzdm.com/p/a7g744dl/'],
['三花智控、拓普集团','Tesla','Optimus 的关节执行器',0,HG],
['绿的谐波','智元、优必选','谐波减速器',0,HG],
['GSA / Rollvis','Tesla','Optimus 早期的滚柱丝杠',0,HG],
['泉智博','智元、乐聚等','一体化关节模组',0,'https://finance.eastmoney.com/a/202607033793932654.html']
];

// 成本占比（价值量）：部件 | 约占 %。来源为小红书视频整理的产业链常见估算，合计 105%，部分重叠
const COSTS=[['行星滚柱丝杠',20],['无框力矩电机',16],['灵巧手总成',14],['谐波减速器',14],['六维力（力矩）传感器',11],['空心杯电机',9],['AI 芯片与控制器',7],['精密轴承',5],['轻量化结构件',5],['编码器',4]];
