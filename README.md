# dsh-model-list-layered · 模型列表分层

把输入框左上角「模型」菜单改成**供应商 → 模型**的分层选择：接了很多家供应商、每家又有很多模型时，不用再在一个长列表里滚半天。

## 交互

- 点「模型」→ 先列出已接入的供应商（右侧是该供应商的模型数量）→ 点一个供应商 → 列出它的模型 → 点模型即切换。
- 模型页顶部有「返回」行，`Esc` / `Shift+Tab` 也能退回供应商列表。
- 「推理等级」这一行仍按官方默认放在根菜单，选完模型后照旧在根菜单里选。
- 根菜单里除「模型」这一项外，其余与官方一致；下方多一行「启用模型列表优化」开关：
  - 开（默认）：上面的分层选择；
  - 关：完全回到官方的一屏平铺列表（供应商分组标题 + 搜索框）。

开关状态存在浏览器 `localStorage`（键 `dsh.model-list-layered.enabled`），只影响当前这个界面的浏览方式，不写进会话。

## 按模型过滤（设置页）

设置里新增「模型列表过滤」分区，列出宿主检测到的所有供应商和模型：

- 勾选才显示：取消勾选的供应商/模型不会出现在会话模型菜单和 `/model` 列表里，也就无法切换过去。供应商行可以整行勾选/取消，下面缩进的是它各自的模型。供应商只勾了一部分模型时显示半选状态。
- 每个供应商是一条圆角胶囊：左侧勾选框管显隐，右侧「可见数/总数」加箭头，点胶囊整条即下拉出模型面板（浮起卡片样式，行有 hover 高亮）；顶部还有「已隐藏 N / 共 M」汇总。**默认全部收起**（供应商多时一屏看全），当前会话正在用的那个供应商例外——它自动展开，并用主题自适应的浅色底 + 选中描边标出来。展开状态只是浏览偏好，不存盘、重新进入设置页即恢复默认。
- 顶部有「全选 / 全不选」。
- 当前正在用的模型即使被取消勾选，仍会显示在输入框的 trigger 上（保持状态可见），只是不会出现在可切换列表里。
- 勾选状态存在浏览器 `localStorage`（键 `dsh.model-list-layered.visibility`），刷新后保持，不写进会话、不影响会话内容。

## 实现要点（维护须知）

这不是一个「只加一个按钮」的插件，它在接管官方模型选择座位：

- 插槽 `conversation.input.model` 的子槽声明归注册者所有，官方选择器占着
  `conversation.input.model.options`（「启用智能体团队协作」就注册在这里）和
  `conversation.input.model.label`。要保住这两行，只能由本插件声明这两个子槽。
- 因此 `cordis.patch.yml` 把官方 `@deepseek-ai/dsh-client-ui-model-selection` 标成
  `disabled: true`，本插件用 `src/client/` 里那份源码（同一份目录服务、`/model`
  命令、座位组件）完整替代它。
- `src/client/` 是从官方包拷出来的源码，改动只有几处：分层 pane（`ModelSelect.tsx`）、
  「启用模型列表优化」开关（`LayeredToggle.tsx` + `layered.ts`）、两份须内联的依赖
  （`clsx.ts`、`weak-map-with-values.ts`，因为浏览器模块表不提供它们），以及一个跨版本
  兼容层 `prim-compat.ts`（见下）。

## 0.2.x 兼容

单个 `client.js` 覆盖 DSH `0.2.0-rc.1` 起的所有 0.2.x、0.3.x 与 0.4.x 子版本（`engines.dsh:
>=0.2.0-rc.1 <0.5.0`）。0.2.x 的 `conversation.input.model`
子槽分四个阶段演进，本插件统一「禁用官方 + 整包重提供座位」，自行声明
`label` / `options` / `pane` 三个子槽，因此各阶段都可用：

| 阶段 | 版本 | 宿主子槽 |
| --- | --- | --- |
| A | 0.2.0-rc.1/2、0.2.1-alpha.1~4 | 无 |
| B | 0.2.1-alpha.5、0.2.1-rc.1~5、0.2.2-alpha.2/3、0.2.2-rc.1 | label |
| C | 0.2.2-rc.2~rc.5 | label + options |
| D | 0.2.3-alpha.1~4 | label + options + pane |

跨版本的第二个坑是 primitives 包的部分符号在个别版本缺失；`prim-compat.ts`
按「宿主有就用宿主的、没有才回退到逐行复刻的实现」处理，不影响已具备该符号的版本：

| 符号 | 缺失版本 |
| --- | --- |
| `isMobileDevice` | 0.2.0-rc.1/2、0.2.1-alpha.1~rc.5 |
| `MenuGroup` / `observeStickyMenuGroups` | 0.2.0-rc.1 |
| `rankByName` | 0.2.3-alpha.1~4 |

分段经验证：A/B 两档的子槽可由插件自行声明——slot 的重复声明检查只在
**别人已经声明**时才报错，官方 entry 禁用后不存在冲突（0.2.0-rc.1 的 slots
包已实测）。

## 构建

```bash
npm i
node build.mjs      # 产出 client.js（浏览器 bundle，含内联 CSS）
```

`client.js` 与 `icon.png` 是产物，源码在 `src/client`。

## 安装

已发布到 npm，直接装：

```bash
dsh plugin add dsh-model-list-layered
```

> `dsh plugin add` 只解析**发布满 24 小时**的最新版（pnpm 的行为）。刚发的版本要立刻试，
> 写明确版本号：`dsh plugin add dsh-model-list-layered@0.1.0`。

也可以装本地目录（`plugin_manager install_bundle`，target 指向本目录）。装完需要
**重启 DSH**：bundle 只有进了 `dsh.profile.bundles` 才会被组合，而新的组合在宿主启动时生效。

`cordis.patch.yml` 里有两件事缺一不可：

1. `- id: model-list-layered / name: dsh-model-list-layered` —— 把本插件挂载起来。
   只列进 `dsh.profile.bundles` 是不够的，那只会贡献一个 patch 层，不会加载插件本身
   （漏了这一行，官方选择器被停用、本插件又没起来，模型入口会整个消失）。
2. `- id: ui-model-selection / disabled: true` —— 让官方选择器让位。

装好重启后，输入框左上角「模型」菜单里会多出「启用模型列表优化」开关。

## 兼容性

同一个包同时支持 **DSH 0.2.x、0.3.x 与 0.4.x**（已核对到 **0.4.0-rc.1**），靠特性检测而非按版本分发两份产物：

- **0.2.2-rc.5**：开发基线，槽位 `conversation.input.model`、`src/client/` 里的官方选择器源码、
  `dsh.client.inject` 的包名都取自该版本；已在隔离实例里验证挂载、无 boot 警告。
- **0.3.0-rc.1 ~ rc.3**：已按官方 0.3.0 系列的源码逐项静态核对适配点（rc.1 → rc.3 期间模型选择器相关源码无改动），
  但**尚未在升级到 0.3.0 的实例上实机点过**。
- **0.4.0-rc.1**：已按官方 0.4.0-rc.1 的模型选择器、设置页与 primitives/slots 源码逐项核对适配点，
  但**尚未在升级到 0.4.0 的实例上实机点过**。升级后如发现问题，请按下一节恢复，并反馈具体现象。

0.3.0 / 0.4.0 相对 0.2.2 的适配点（都在 `src/client/`，对 0.2.2 无副作用）：

- **primitives 导入路径**：0.2.x 从包根导出组件；0.3.0 起包根变成空入口，真实组件移到 `./client`。
  新增 `primitives.ts` 先试 `require('@deepseek-ai/dsh-client-ui-primitives/client')`，缺失时回退包根。
- 模型目录 RPC 从 `remote.session.modelCatalog()` 迁到 `remote.models.catalog()`，调用点做特性检测，响应结构不变；
- 0.3.0 新增的 `conversation.input.model.pane` 子槽一并声明，便于第三方详情面板插件共存；
- 子会话选择改走 `remote.subagents.selectModelByUser`，普通会话沿用 `remote.session.selectModel`，老宿主回退到 `sessions.selectModel`；
- 移植 0.3.0 的推理档位处理：DeepSeek 自有渠道隐藏 `off` 档（除非它就是模型默认档）。
- **0.4.0 共享模型目录契约**：`ModelDirectoryResolver` 增加 `pickerGroups()`、`catalogState`、`readCatalog()`、`refreshCatalog()`，
  并监听 `auxiliary-model/changed` 刷新目录，供官方设置页与其它选择器复用同一份目录。
- **0.4.0 新增子槽与 portal**：声明 `conversation.input.model.teamIcon` 子槽避免第三方注册报
  `SlotOwnershipError`；座位组件优先使用宿主传入的 `useDocumentPortal()`，老宿主继续走 `createPortal(..., document.body)`。

`package.json` 的 `engines.dsh` 声明为 `>=0.2.0-rc.1 <0.5.0`，覆盖 0.2.x、0.3.x 与 0.4.x；有它时
peerDependencies 不再参与版本判定。

本插件整包替代官方选择器，对 DSH 客户端内部结构敏感。大版本升级后如果模型菜单消失、或启动日志
多一行 `1 entry did not activate`，先在插件面板禁用本插件确认官方菜单能恢复，再按「出问题时怎么恢复」
一节的步骤排查——这是升级最容易踩到的一处。

> 已知边界：若用户主动开启 0.3.0 的实验性「JS/样式隔离」，菜单的 portal 与跨包 CSS 选择器会失效，
> 本插件不在该模式下提供支持（默认关闭）。

## 为什么必须接管官方选择器（不能「共存兜底」）

曾考虑过更温和的做法：官方保持启用，本插件用更低的 `priority` 影子覆盖同一个座位 —— 正常时用我们的界面，我们加载失败时官方自动顶上。实测（独立 DSH_HOME + 独立 profile + 独立端口的隔离实例，读浏览器 console 原文）这条路走不通，有三道闸：

1. **子槽声明独占**。`SlotCore.register` 会检查每个 `children` 键是否已有存活的声明者，有就抛
   `slot "conversation.input.model.label" is already declared (by …)`。这条检查既不认
   `priority`，也不认 registrant —— 同一个子槽不可能被两个 entry 声明。
2. **single 座位的 `priority` 只能「换人」，不能「兜底」**。`priority` 确实支持，不同 priority
   可以共存（低者渲染），同 priority 才冲突并提示
   `register at a different priority to shadow it (lowest renders)`；但第 1 条与它无关。
3. **locale 命名空间唯一**。官方已占用 `model` 命名空间，重复注册直接
   `locale namespace "model" already has locale "zh"` —— 本插件在注册座位之前就挂了。

而 `conversation.input.model.options` 正是「启用智能体团队协作」「模式切换」「启用模型列表优化」三行的挂载点，不声明它等于放弃这三行。所以只剩一条路：停用官方 entry，由本插件完整重提供（座位 + 两个子槽 + `/model` 命令 + `modelDirectories` 服务）。

代价是显式的：**没有「官方兜底」这层保险**。兜底只能靠卸载（见下）。

## 与其它「基于官方模型列表」插件的兼容性

因为本插件接管了 `conversation.input.model` 座位并停用了官方 entry，第三方插件与它的关系只有三类：

### 1. 完全兼容：只往子槽里加行

最常见的扩展方式是往 `conversation.input.model.options`（或 `.label`）注册**条目**——例如官方的「启用智能体团队协作」、codex 的「模式切换」、本插件的「启用模型列表优化」。这类插件注册的是 entry，不是声明 children，所以照常渲染，不需要任何适配（本次已在真实会话里验证这三行并存）。

### 2. 会激活失败：自己也想占座位或声明子槽

| 写法 | 真实报错 |
|---|---|
| 自己也声明 `conversation.input.model` 的 `children` | `slot "conversation.input.model.label" is already declared (by an entry in "conversation.input.model" (WC))` |
| 以相同 priority（默认 0）注册座位 | `single slot "conversation.input.model" already has a registration at priority 0 … register at a different priority to shadow it (lowest renders)` |
| 复用 locale 命名空间 `model` | `locale namespace "model" already has locale "zh"` |
| 自己注册 `/model` 斜杠命令 | 与本插件重提供的 `/model` 冲突 |

报错会出现在客户端 console，形如 `dsh-xxx: failed: Error: …`，并且 boot 时多一行 `warning: 1 entry did not activate`。

### 3. 会静默失效：依赖官方包的实现细节

- 用 `require('@deepseek-ai/dsh-client-ui-model-selection')` 之类直接 import 官方选择器模块：官方 entry 已被 `disabled`，浏览器模块表里也不提供这个包，运行时会走不到。
- 按官方 CSS Module 的哈希类名、或按官方组件的 DOM 结构写样式覆盖 / 自动化脚本：本插件的类名由自己的构建生成，这类选择器会失效，需要改成本插件根节点的类名。

### 冲突时的处理

1. 先看 console 里是哪一类报错：出现 `(WC)` 或 `already declared` 就是「座位/子槽被占」，出现 `priority` 就是「同优先级抢座」。
2. 二选一，不要试图同时启用两套模型列表：
   - 保留本插件 → 禁用冲突插件；
   - 保留冲突插件 → 在插件面板禁用本插件，并清掉 profile `cordis.patch.yml` 里 `ui-model-selection / disabled: true` 两行（见下一节），否则官方选择器不会回来。
3. 若冲突插件只加一行、却必须与本插件共存，请让它只注册 entry、不要声明 `children`，也不要复用 `model` 这个 locale 命名空间。

## 出问题时怎么恢复（兜底）

本插件**替换**官方选择器，异常时的恢复方式是**禁用或卸载本插件** —— 官方选择器立刻回到原位，模型入口不会消失。本插件不改写任何会话、模型或供应商配置。

1. 在插件面板里禁用或卸载 `dsh-model-list-layered`；
2. 若 profile 的 `cordis.patch.yml` 里还残留下面两行，删掉它们：

   ```yaml
   - id: ui-model-selection
     name: '@deepseek-ai/dsh-client-ui-model-selection'
     disabled: true
   ```

3. 重启 DSH。

注意顺序：**先卸插件、再清这两行**。只卸插件不清这两行，官方选择器仍处于停用状态，模型入口会整个消失 —— 这是本插件唯一能造成「入口消失」的误操作。
