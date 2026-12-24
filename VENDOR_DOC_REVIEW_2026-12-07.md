# 智元官网开发资料对照与保姆级指南修订记录

> 文档编号：OUSIF-VENDOR-REVIEW-2026-12-07｜适用修订：V1.1 → V1.2｜核对日期：2026-12-07
>
> 范围：《OUSIF 灵犀 X2 与 D1 Ultra 接入部署及“马戏表演”示范操作说明书》。原始 V1.1 保留作基线，本记录不替代厂商随附手册、合同或书面确认。

## 一、修订原则

1. 官网公开资料用于补充开发步骤和澄清边界，不自动覆盖本机随附手册、实际型号、固件、APP、导览包和合同。
2. 文档只把可核实的官方事实改写为操作要求；未做实机验证的绑定继续标记为 `REVIEW_REQUIRED` 或模拟语义。
3. 不把 `initRobot SUCCESS`、模式迁移 `SUCCESS`、适配器 `ACCEPTED`、模拟 `SUCCEEDED` 混写为设备执行完成。
4. 不将 HighLevel、LowLevel、关节控制、自动导航、自动回充或无人值守写成已获本项目许可。
5. 保持 OUSIF 公开环境 `simulation=true、live=false`，不通过修订文档开启真实控制。

## 二、逐项差异与修订

| 编号 | 主题 | 官网可核实内容 | V1.2 修订动作 | 来源 |
| --- | --- | --- | --- | --- |
| R-01 | X2 开发入口 | 官方 SDK 页面指向 `x2-aimdk.agibot.com` | 将入口拆为 X2 官网资料入口、AimDK 在线文档与 LinkCraft 平台，避免只留一个主页 | O-01、O-07 |
| R-02 | 开机方式 | 当前开机指南列出吊起、平躺、坐下三种方式，未把平趴列为独立流程 | 标题改为“三种启动方式”；旧资料中的平趴不作为默认流程，若本机手册另有规定，按厂商交付版本单独确认 | O-04 |
| R-03 | 启动前置 | 电量要求为大于 2 格（大于 50%），初始化期间不得操作；起身动作有场地和姿态限制 | 保留现有 >50% 与 ≥1 m 安全底线，并补充初始化不得操作及动作禁忌，不用网络参数替代现场姿态 | O-04 |
| R-04 | 关机流程 | 推荐先阻尼再零力矩，确认稳定后长按关机；LED1～4 依次熄灭 | 补充状态确认和指示灯核验，禁止以页面停止代替真实关机 | O-05 |
| R-05 | 开发者模式名称 | 当前模式包括 `Develop_Audio_Linux`、`Develop_Audio_ROS`、`Develop_Nav`、`Develop_MC` | 将笼统的 `Develop_Motion` 改为按固件支持情况核对这些模式，不把开发模式当成普通业务状态 | O-06 |
| R-06 | 模式迁移完成判定 | `MigrateSystemState` 返回 `SUCCESS` 仅表示接受请求，目标模式和 `IN_READY` 需另行查询确认 | 增加轮询和 `IN_MOVE` 阻断；未完成迁移不得接续导览或动作 | O-06 |
| R-07 | 开发模式适用型号 | 容器开发仅旗舰版／旗舰焕新版适用；EDU 无开发计算单元，应使用外部上位机／外接算力包；不得把运控计算单元 PC1 当开发运行环境 | 按实际型号分路径，禁止把旗舰版容器步骤直接套给 EDU | O-02、O-03 |
| R-08 | 容器开发 | v1.2.0 起机上二开须在容器内构建与运行；SDK 目录 bind-mount 同步；旧构建目录可能记录不存在的 cmake 路径 | 增加镜像源检查、清理旧构建产物、构建进入容器和版本恢复步骤；不复制可能与本机不兼容的整段 Dockerfile | O-03 |
| R-09 | 数据留存 | `$HOME` 默认跨固件留存，但 `$HOME/aimdk*` 由系统自动管理；恢复出厂会清除用户数据；v1.0 旧目录需手动恢复 | 将“备份”细化为源码、依赖、构建产物、配置和 `$HOME/aimdk*` 分别处理，升级后重新核验 | O-02 |
| R-10 | X2 群控与平台版本 | LinkCraft 手册要求固件 v0.8.23+、同一局域网、设备绑定和站立模式；其他资料中的设备数量口径不同 | 不把 5 台或 10 台当作安全上限；本示范仍为两台，数量以实际平台、固件和现场审批为准 | O-07 |
| R-11 | D1 SDK 配置路径 | `sdk_config.yaml` 位于 `/opt/export/config/`，`target_ip` 是用户主机地址，默认端口 43988；`initRobot` 另有 dog_ip | 明确 `local_ip`、`local_port`、`dog_ip` 三者，禁止把 `target_ip` 误当作机器狗地址；配置文件路径写入正文 | O-09、O-10、O-11、O-13 |
| R-12 | 配置重置与网络初始化 | 设备或运控更新后配置会重置；`SDK_CLIENT_IP` 绑定失败可导致遥控器不可用 | 增加升级后重新配置和遥控器恢复门禁，不把 SDK_CLIENT_IP 当普通联网参数直接修改 | O-09、O-11 |
| R-13 | 官方 Demo 构建 | 官方提供 C++ 与 Python 示例、架构识别、库目录和 CMake 配置 | 用可执行构建／运行步骤替换“编译官方示例”的笼统描述；入口脚本以实际交付 examples 为准 | O-12 |
| R-14 | 首次 SDK 验收 | 提供 `checkConnection()`、`getBatteryPower()`、`getCurrentCtrlmode()`、`getRPY()`、`getQuaternion()` 等只读接口 | 将“Ping 通”改为“网络→版本→库→通信→状态”五步检查，只读通过后才评估动作 | O-13 |
| R-15 | 控制模式与频率 | HighLevel 与 LowLevel 不能同时使用；状态分别为 50 Hz 和 500 Hz；控制常用 20–50 Hz | 明确 HighLevel only，禁止将 20 Hz 模拟远遥等同于设备最佳或唯一频率，禁止并行 LowLevel | O-08 |
| R-16 | 控制权切换 | SDK 与遥控器不能并行；官方给出固件 ≥0.2.5、D1 Ultra APP ≥2.4.5 的切换流程与尾灯状态 | 把绝对化“不可接管”改为“不得并行；按版本执行切换并确认尾灯常绿／资源释放”；不把强行终止当成唯一恢复方式 | O-14 |
| R-17 | 低电风险 | SDK FAQ 提示无电池保护，控制权切换文档另说明低电时可自动切换遥控器 | 不把低电切换当作安全保证；要求按本机固件实测，设置独立低电阈值、提前收车和失电处置 | O-08、O-14 |
| R-18 | 后空翻 | 官方 `backflip()` 用于媒体展示／产品演示，并明确高频使用会加速电机和关节磨损 | 增加禁止连续循环、高动态专项审核和按场地限制次数；保留模拟动作与真实方法分离 | O-13 |
| R-19 | 参数与变体 | 官网不同页面对 X2 变体、自由度和群控能力有不同口径 | 以实际交付型号、固件和选配件为准，不把其他版本数值作为本机验收门槛 | O-01、O-02、O-07 |
| R-20 | D1 函数拼写与状态 | HighLevel 文档列出 `standUP()`、`lieDown()`、`passive()`、`move(vx,vy,yaw_rate)` 等接口和错误码 | 使用官方函数拼写做参考说明；不把参考签名自动映射为 OUSIF 实机命令，继续保留厂商方法 `null` 的边界 | O-13 |

## 三、保留不变的 OUSIF 边界

- S4 马戏表演仍为 9 个阶段、18 项模拟任务，X2 语音／姿势 cue 与 D1 模拟动作保持原逻辑。
- `jump`、`frontJump`、`backflip` 等公开函数存在，不表示本项目已审核函数签名、单位、前置状态或实机终态。
- `passive()` 不等同于硬件急停，`standUP()` 返回 0 也不自动等于现场动作验收通过。
- OUSIF `performance.*` 仍是模拟语义，不把 `backflip()` 直接映射为真实控制指令。
- 不新增生产 PKI、自动导航、自动回充、LowLevel 或无人值守声明。
- 真实设备接入仍需独立身份、授权、监管、场景、现场安全和实机证据。

## 四、当前软件与文档基线

- 当前公开连接器版本：`0.8.0-draft.0`。
- V1.1 原文基线：文档编号 `OUSIF-DEMO-X2-D1-001`，2026-12-06。
- V1.2 目标：同步官网开发步骤，保留原图片、原有章节、原生目录和验收记录，更新为同一软件版本。

## 五、官方来源

| 编号 | 来源 |
| --- | --- |
| O-01 | [智元官网：灵犀 X2 SDK 网址](https://www.agibot.com.cn/support/manuals/lingxi/x2/sdk) |
| O-02 | [AimDK_X2：选择开发模式与网络连接](https://x2-aimdk.agibot.com/zh-cn/latest/quick_start/prerequisites.html) |
| O-03 | [AimDK_X2：在容器中开发](https://x2-aimdk.agibot.com/zh-cn/latest/quick_start/container_dev.html) |
| O-04 | [AimDK_X2：开机指南](https://x2-aimdk.agibot.com/zh-cn/latest/operation_guide/start_up_guide.html) |
| O-05 | [AimDK_X2：关机指南](https://x2-aimdk.agibot.com/zh-cn/latest/operation_guide/shutdown.html) |
| O-06 | [AimDK_X2：系统模式与开发者模式](https://x2-aimdk.agibot.com/zh-cn/latest/Interface/system_state/index.html) |
| O-07 | [智元官网：灵创平台 LinkCraft 使用手册](https://www.agibot.com.cn/support/manuals/p17) |
| O-08 | [D1 Edu & Ultra SDK 开发指南 V0.2.7](https://agibottech.github.io/agibot_D1_Edu-Ultra/) |
| O-09 | [D1：网络连接](https://agibottech.github.io/agibot_D1_Edu-Ultra/3.3%E7%BD%91%E7%BB%9C%E8%BF%9E%E6%8E%A5.html) |
| O-10 | [D1：SDK 文件配置](https://agibottech.github.io/agibot_D1_Edu-Ultra/3.7SDK%E6%96%87%E4%BB%B6%E9%85%8D%E7%BD%AE.html) |
| O-11 | [D1：修改 SDK Demo 配置](https://agibottech.github.io/agibot_D1_Edu-Ultra/3.8%E4%BF%AE%E6%94%B9SDKDemo%E9%85%8D%E7%BD%AE.html) |
| O-12 | [D1：示例 Demo 运行步骤](https://agibottech.github.io/agibot_D1_Edu-Ultra/3.9%E7%A4%BA%E4%BE%8BDemo%E8%BF%90%E8%A1%8C%E6%AD%A5%E9%AA%A4.html) |
| O-13 | [D1：HighLevel 函数介绍](https://agibottech.github.io/agibot_D1_Edu-Ultra/4.1HighLevel%E5%87%BD%E6%95%B0%E4%BB%8B%E7%BB%8D.html) |
| O-14 | [D1：控制权切换功能](https://agibottech.github.io/agibot_D1_Edu-Ultra/5.4%E6%8E%A7%E5%88%B6%E6%9D%83%E5%88%87%E6%8D%A2%E5%8A%9F%E8%83%BD.html) |
| O-15 | [智元官网：D1 Ultra 产品与开发资料入口](https://www.agibot.com.cn/support/materials/kuotuo/d1-ultra) |

## 六、版本差异处理

- 旧版 V1.1 用户指南与当前网页冲突时，以本机随附版本和厂商书面答复为最终依据，不用网页猜测设备行为。
- 本记录公开后不表示相关接口已完成实机验证；如厂商后续发布新版本，应重新生成差异记录和文档摘要，而不是直接覆盖 V1.2 的验证记录。

## 七、V1.2 交付与验证记录

- [V1.2 Markdown](X2_D1_CIRCUS_DEMO_MANUAL_V1.2.md)，SHA-256：`f168430a991bc3d5ed89fda99db68ac560bb6f8d7a1988c2118180f4cd1d4b73`。
- [V1.2 正式 DOCX](OUSIF灵犀X2与D1Ultra接入部署及马戏表演示范操作说明书V1.2.docx)，SHA-256：`945c059d92fec4f3d4fcc1f3b305e44fc4df57e641c6d6429f580c52c75d99ea`。
- V1.1 原始 Markdown、DOCX 和正式文件名均保留，未覆盖历史基线。
- Word 原基线对比及全文件门禁均通过：20 个 XML 部件通过 XSD 与语义检查，完整门禁的生成内容检查为 6 项通过；基线校验仅执行了 1 处目录制表符机械修复，无遗留结构错误或警告。
- 11 个媒体文件与 V1.1 逐字节一致，页眉页脚 XML 一致；保留原生目录、章节、品牌末页和页码字段。
- 目录中 65 项旧页码已标为待刷新，并设置打开文档时更新域。打开 Word／WPS 后须全选并按 F9 更新目录及页码，打印前进行逐页视觉复核。
- 本机未提供 LibreOffice 渲染环境，未执行逐页 PDF 渲染和视觉验收；结构校验不等同于视觉验收。
- 本轮未执行真实设备连接、厂商 SDK 编译、实机动作或三地浏览器复测。文中 139 项跨仓库测试和三地各 85 项浏览器检查均为 2026-12-06 已发布软件基线，不计作本轮新增测试。
- 腾讯云和 NAS 线上服务未因本次文档修订而变更；公开演示仍保持设备 `simulation=true`、适配器 `live=false`，健康接口字段为 `simulation_only=true`。

<!-- OUSIF-ENGLISH-SECTION -->
## English scope note

This Chinese review record tracks 20 documentation corrections against 15 official Agibot sources. The V1.2 field manual corrects the three X2 startup procedures, asynchronous mode-migration readiness, container development paths, D1 SDK host-versus-dog addressing, read-only acceptance, controller handover and high-dynamic-action restrictions. It preserves the V1.1 originals and the simulated 9-stage, 18-task S4 scenario. Public demonstrations remain simulation-only with no live-device connection. The full English field manual and a full translation of this review record remain pending; English identifiers and safety boundaries must not be changed during translation.

## 补充更正（2026-12-24）

编写[设备接入手册](devices/README.md)时，用官方 SDK 仓库（提交 `b5fe0a8`）的头文件和动态库再次核对，发现以下问题：

| 位置 | 问题 | 正确写法 |
| --- | --- | --- |
| R-14，V1.2 手册第 401、899 行附近 | 沿用了官方手册的笔误 `checkConnection()` | `checkConnect()` |
| R-20，V1.2 手册第 161、403、895 行附近 | 沿用了官方手册的笔误 `standUP()`，并写成“官方拼写” | `standUp()` |
| X2 的低频 RPC | V1.2 手册和部署指南假设 X2 提供 HTTP JSON RPC，AimDK 1.1.0 官方文档里没有找到依据 | ROS 2 服务和话题 |

V1.2 手册的正文和 DOCX 有登记的 SHA-256，因此不修改原文；接入真机以设备接入手册为准。
