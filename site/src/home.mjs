import { hub } from './hub.mjs';
import { DOCS, ORG, rel } from './layout.mjs';

export function home(out) {
  const to = (target) => rel(out, target);
  return `<section class="hero"><div class="wide">
<div>
  <h1><span>不同厂家的机器人，</span><span>用同一种方式接入</span></h1>
  <p>OUSIF 是开放的无人系统接口标准，附带可以直接运行的连接器。机器狗、人形机器人、无人机和无人车按同一种格式登记、上报状态，每一步都留下可以核对的记录。</p>
  <div class="go"><a class="button" href="${to('devices/index.html')}">接入一台设备</a><a class="button plain" href="${to('api.html')}">查看接口</a></div>
  <p class="state">当前版本 {{release}}，代码开源。真机目前只读：连接器接收状态，不发送指令。</p>
</div>
<figure>${hub('zh', { platform: to('api.html'), simulated: '#reach', dog: to('devices/agibot-d1-ultra.html'), humanoid: to('devices/agibot-x2.html'), yours: to('devices/new-device.html') })}
<figcaption>白点的方向就是数据的方向：状态从设备流向连接器，再到平台。反方向没有数据。</figcaption></figure>
</div></section>

<section class="band"><div class="wide start">
<div><h2>从你的工作开始</h2><p class="lead">手册按角色分工，每一步都有命令、应该看到的结果和出错时的处理方法。</p></div>
<ul class="roles">
<li><b>硬件工程师</b><p style="margin:0">检查设备、查固件版本、接线、设置地址，确认现场怎么停。</p><span><a href="${to('devices/agibot-d1-ultra.html#s3')}">D1 Ultra</a><a href="${to('devices/agibot-x2.html#s3')}">灵犀 X2</a></span></li>
<li><b>部署工程师</b><p style="margin:0">准备实验室电脑，启动连接器。机器人到之前，可以先用假数据演练一遍。</p><span><a href="${to('devices/lab-setup.html')}">实验室电脑准备</a><a href="${to('devices/profile-tool.html')}">生成 Profile</a></span></li>
<li><b>软件开发者</b><p style="margin:0">{{operations}} 个接口分成 {{groups}} 类，列出参数、返回码和常见错误。</p><span><a href="${to('api.html')}">接口</a><a href="${to('conformance.html')}">一致性测试</a></span></li>
<li><b>设备厂商</b><p style="margin:0">给新型号做适配：要准备哪些资料，代码从哪里开始写，怎么提交。</p><span><a href="${to('devices/new-device.html')}">接入新型号</a></span></li>
</ul>
</div></section>

<section class="band navy"><div class="wide">
<h2>真机按五个阶段接入</h2><p class="lead">前一个阶段通过，才进入下一个。停止设备始终靠现场的遥控器、APP 或急停。</p>
<ol class="stages">
<li class="now"><h3>桌面核对</h3><p>型号、固件、地址和停止方法写进设备 Profile，校验显示 PASS。</p><em>现在能做</em></li>
<li class="now"><h3>只读连通</h3><p>连续 10 分钟在线，断线 20 秒内显示离线，停止指令被拒绝。</p><em>现在能做</em></li>
<li><h3>静态动作</h3><p>站立、趴下、播报。每个动作 10 次，回执与实际一致。</p><em>还不能做</em></li>
<li><h3>低速移动</h3><p>空场内移动，测出停止距离和时间。</p><em>还不能做</em></li>
<li><h3>场景联调</h3><p>多台设备配合，任意一台异常时全部停止。</p><em>还不能做</em></li>
</ol>
<p style="margin:36px 0 0"><a href="${to('devices/index.html#s4')}">每个阶段的完整通过标准</a></p>
</div></section>

<section class="band" id="reach"><div class="wide">
<h2>哪些设备能接，接到什么程度</h2>
<div class="scroll c4"><table>
<thead><tr><th>设备</th><th>现在的状态</th><th>读到什么</th><th>从哪里开始</th></tr></thead>
<tbody>
<tr><td><strong>智元 D1 Ultra</strong>，机器狗</td><td>真机只读程序已完成，用模拟 SDK 测试通过，还没有在真机上运行过</td><td>电量、控制模式、姿态、速度、位置</td><td><a href="${to('devices/agibot-d1-ultra.html')}">接入手册</a></td></tr>
<tr><td><strong>智元灵犀 X2</strong>，人形机器人</td><td>真机只读程序已完成，用模拟 ROS 2 测试通过，还没有在真机上运行过</td><td>电量、电池温度、系统模式、故障码</td><td><a href="${to('devices/agibot-x2.html')}">接入手册</a></td></tr>
<tr><td><strong>大疆无人机</strong></td><td>只有模拟适配器，按公开的 Cloud API 映射</td><td>模拟的位置、电量、告警</td><td><a href="${ORG}/ousif-connector-core/tree/main/adapters/dji-cloud">代码</a></td></tr>
<tr><td><strong>美团配送</strong></td><td>只有模拟适配器</td><td>模拟的订单和交接流程</td><td><a href="${ORG}/ousif-connector-core/tree/main/adapters/delivery-workflow">代码</a></td></tr>
<tr><td><strong>其他型号</strong></td><td>需要先写边缘代理</td><td>由厂商接口决定</td><td><a href="${to('devices/new-device.html')}">接入新型号</a></td></tr>
</tbody></table></div>
</div></section>

<section class="band" style="padding-top:0"><div class="wide">
<h2>现在做到哪一步</h2>
<div class="three">
<div><h3>可以使用</h3><ul>
<li>接口规范：{{operations}} 个操作、设备 Profile 格式和示例</li>
<li>连接器和控制台：设备登记、状态上报、审计记录</li>
<li>真机只读接入（在 main 分支，随 0.10.0 发布）</li>
<li><a href="${to('conformance.html')}">一致性测试</a>：检查一个实现是否符合规范</li>
</ul></div>
<div><h3>只有模拟</h3><ul>
<li>指令下发、控制租约、远程操作和多机场景</li>
<li>授权、离线协同和风险减量</li>
<li><a href="${to('insurance.html')}">保险中台</a>：只使用合成数据，没有接入保险公司</li>
</ul></div>
<div><h3>还没有</h3><ul>
<li>让真机动作的控制代码</li>
<li>设备证书和双向认证（mTLS）</li>
<li>多节点部署和大规模压力测试</li>
<li>正式的产品认证</li>
</ul></div>
</div>
<p style="margin:32px 0 0">标准草案和会议材料见 <a href="${DOCS}/standards/2027/README.md">2027 年标准草案</a>，参与方式见<a href="${to('community.html')}">社区</a>。</p>
</div></section>`;
}

export function homeEn(out) {
  const to = (target) => rel(out, target);
  return `<section class="hero"><div class="wide">
<div>
  <h1>One way to connect robots from different makers</h1>
  <p>OUSIF is an open interface standard for unmanned systems with a connector that is ready to run. Robot dogs, humanoids, drones and vehicles register and report their state in the same format, and every step leaves a record that can be checked.</p>
  <div class="go"><a class="button" href="${to('en/devices/index.html')}">Connect a device</a><a class="button plain" href="${ORG}/ousif-protocol-spec/blob/main/README.en.md">Read the specification</a></div>
  <p class="state">Current version {{release}}, open source. Physical devices are read-only today: the connector receives their state and sends no command.</p>
</div>
<figure>${hub('en', { platform: `${ORG}/ousif-protocol-spec/blob/main/README.en.md`, simulated: `${ORG}/ousif-connector-core/tree/main/adapters`, dog: to('en/devices/agibot-d1-ultra.html'), humanoid: to('en/devices/agibot-x2.html'), yours: to('en/devices/new-device.html') })}
<figcaption>The white dots show which way the data goes: from the device to the connector and on to the platform. Nothing goes back.</figcaption></figure>
</div></section>
<section class="band"><div class="wide start">
<div><h2>Start with your job</h2><p class="lead">The manuals are divided by role. Every step has its command, the expected result and what to do when it fails.</p></div>
<ul class="roles">
<li><b>Hardware engineer</b><p style="margin:0">Check the device and its firmware, wire it, set the addresses and confirm how to stop it on site.</p><span><a href="${to('en/devices/agibot-d1-ultra.html#s3')}">D1 Ultra</a><a href="${to('en/devices/agibot-x2.html#s3')}">Lingxi X2</a></span></li>
<li><b>Deployment engineer</b><p style="margin:0">Prepare the lab computer, start the connector and rehearse with simulated data before the robot arrives.</p><span><a href="${to('en/devices/lab-setup.html')}">Lab computer</a><a href="${to('en/devices/profile-guide.html')}">Device Profile</a></span></li>
<li><b>Device vendor</b><p style="margin:0">Adapt a new model: what to prepare, where the code starts and how to submit it.</p><span><a href="${to('en/devices/new-device.html')}">New models</a></span></li>
</ul>
</div></section>`;
}
