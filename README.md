<p align="center"><img width="72" height="72" src="portal/favicon.svg" alt="灯塔"></p>
<h1 align="center">栖岛 · 自然观察站</h1>
<p align="center">在一块朽木里追踪菌丝，跟着蚁后等第一窝工蚁，或者去浅湾看看今天的小鱼。</p>

| [蚁境](apps/ants/) | [一木](apps/tree/) | [游光](apps/tide/) |
| :---: | :---: | :---: |
| ![地下蚁巢](portal/island-ants.webp) | ![乌桕](portal/island-tree.webp) | ![浅湾](portal/island-tide.webp) |
| 从蚁后独自建巢到群落分工 | 从一粒种子到四季树影 | 在珊瑚礁观察觅食和育幼 |
| **[纤游](apps/ciliate/)** | **[振翅](apps/flybrain/)** | **[菌落](apps/fungi/)** |
| ![草履虫](portal/island-ciliate.webp) | ![果蝇](portal/island-flybrain.webp) | ![菌丝](portal/island-fungi.webp) |
| 水滴中的草履虫 | 果园里的行为与神经活动 | 从一颗孢子到整张菌丝网 |

<p align="center"><a href="apps/firefly/"><img src="portal/island-firefly.webp" alt="萤汀的月光、睡莲、灯塔和两岸的萤火虫" width="720"></a></p>

**[萤汀](apps/firefly/)** 从芦苇湾的 96 只萤火虫开始。点一只近看，或者站在水边给它回一道光。在两岸实验里让两组萤火虫从相同的节奏起飞，改变透光率，比较它们能否合拍。

栖岛是一个可以自己运行的中文自然模拟站。服务器维持共同的时间和存档，每个人可以选择自己的视角。关掉网页后，运行中的世界仍会变化。模型对自然过程做了简化，适合观察、探索和对照。

**灯塔来信** 每天挑出值得回看的时刻。切到 **沿岸漫游**，可以从地图上的不同地点进入应用。点「观景」收起路标，切换晴昼、晚霞、月夜和夜雨，或保存 2960 × 1260 的无字全景。观景不会改变世界的时间和天气。见闻录、我的关注和时光档案馆串起各个世界的记录。管理员可以调整名称、排序和首页可见性。隐藏入口不会删除世界，也不等于限制访问。

**岛信** 把近一天或七天的留影装订在一起。从每年的 12 月 31 日到次年 1 月 7 日，还可以拆开一封跨年信。翻到蚁境，能看见同一枚卵在这段时间里的变化。切换相片时，旁边的数字会跟着走。支持左右方向键、触屏滑动、自动翻页与整封长图导出。

**蚁境的育幼镜** 从蚁后产下第一枚卵开始。点「同窝对照」把两只个体放到同一小时，拖动时间轴回看谁先走到下一阶段。可调节透光、放大局部，并保存成长图版。时间和进度由本地副本从存档复算，校验失败时仅展示档案。内部结构与大小为示意，观察不改变共享时钟。

**时光放映室** 每十分钟收一张主世界留影。每张都标明观察时间和当时的模拟进度。可以按日期回放，拖动分界线比较两个时刻，或者把其中一张保存成明信片。只有采集开始后的观测可用，空缺不补画。近期留影更密，长期记录逐步抽样保存。

## 从空目录启动

需要 macOS 或 Linux、Node.js 24 以上版本和 OpenSSL。运行使用 Node 内置模块及仓库内的前端产物，根目录无需安装 npm 依赖。

```sh
git clone https://github.com/JunbiaoXue/qidao.git
cd qidao
npm test
```

测试创建临时证书和空白世界，通过本机 HTTPS 检查邀请注册、权限、图标、九个应用的入口、应用管理和重启恢复。退出后清理临时目录，不使用你的真实存档。

### 配置本机 HTTPS

在 `.qidao/tls/` 准备站点证书 `portal.crt` 和私钥 `portal.key`，证书应覆盖 `127.0.0.1`。如果你已经配置了受信任的本地 [mkcert](https://github.com/FiloSottile/mkcert) 证书颁发机构，可以运行以下命令。请勿分享颁发机构的私钥。

```sh
umask 077
mkdir -p .qidao/tls
mkcert -key-file .qidao/tls/portal.key -cert-file .qidao/tls/portal.crt 127.0.0.1 localhost
npm run bootstrap
npm start
```

1. 打开 [本机栖岛](https://127.0.0.1:8443/)。确认地址和证书有效。
2. 点击「使用邀请码注册」，默认管理员用户名为 `admin`。输入自己设定的密码和终端刚刚显示的 24 位邀请码。首次邀请码有效期 30 分钟，过期后重新执行 `npm run bootstrap`。
3. 以后直接登录。使用账户菜单生成访客邀请码。按 Ctrl+C 停止服务，下次只需 `npm start`。

### 配置与存档

| 环境变量 | 默认值 | 用途 |
| --- | --- | --- |
| `QIDAO_HOME` | `.qidao` | 管理员、会话、应用目录、模拟状态和套接字的独立根目录。Unix 套接字路径较短，深层目录可改用较短的绝对路径 |
| `PEM` | `$QIDAO_HOME/tls` | 存放站点证书和私钥 |
| `QIDAO_ADMIN` | `admin` | 首次注册的管理员用户名。生成邀请码和启动时使用同一设置 |
| `BIND` / `PORT` | `127.0.0.1` / `8443` | HTTPS 监听地址与端口。请求的主机名和端口需与其匹配 |
| `QIDAO_CLIENTS` | 无 | 除本机外额外允许的客户端 IP，多个地址以逗号隔开 |

- 门户通过 Unix 套接字访问各应用。请勿直接向外提供应用进程的接口。若开放给局域网，使用具体的监听地址、对应的受信任证书和客户端白名单。
- 备份前停止服务，妥善保存运行目录。不要提交证书、邀请码、数据库、浏览记录、模拟快照或其他实例的配置。两个实例需分别使用独立目录和端口。
- 游光读取 [Open-Meteo](https://open-meteo.com/) 的浦东代表点天气，断网时仍可运行。蚁境和一木可读取游光的环境信息。

## 收录范围

本仓库保存门户、九个应用入口、模拟代码及必要的静态资源。公开版将部署机的地址、账号名与数据路径改为本机默认值或环境变量，首次运行新建世界。两款早期应用默认在首页隐藏。

- [潮生](apps/evo7/) 使用初代模型生成新世界，初始状态为暂停。可选的背景音轨未随仓库分发。
- [太初](apps/genesis/) 收录网页和 Node 服务端适配器。原生引擎和原始基线不在此仓库里，默认页面会显示尚未接入。具备匹配版本的用户可通过 `GENESIS_ENGINE` 和 `GENESIS_LIVE` 指定引擎程序与独立工作目录。目录需要通过校验的 `initial/result.json`、对应地图和引擎起始文件。

[main](https://github.com/JunbiaoXue/qidao/tree/main) 保存可运行版本。[develop](https://github.com/JunbiaoXue/qidao/tree/develop) 另含模拟回归测试和离线版构建工具。游光的 TypeScript 与打包流程参见[游光开发说明](apps/tide/README.md)。

## 第三方资料

- [振翅的模型、数据来源和署名](apps/flybrain/README.md) 列出了 FlyBrain 与 FlyWire 的不同许可。根据 [FlyWire 指南](https://home.flywire.ai/guidelines)，随附的神经连接及坐标衍生数据适用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)，限署名非商业使用。
- 游光保留 [Three.js 许可](apps/tide/LICENSE-three.txt) 及[天气数据署名](apps/tide/README.md)。
- 第三方代码、数据和资源分别遵循其原有条款。仓库未指定覆盖全部内容的统一许可。

## 开发分支

在项目根目录执行 `npm run check`，依次运行门户集成测试和各个世界的模拟测试，并构建菌落与萤汀的独立离线版。也可单独运行以下命令。

| 命令 | 检查内容 |
| --- | --- |
| `npm test` | 独立实例、HTTPS、图标、账号、首页可见性、重启恢复、留影权限和两岸实验 |
| `npm run test:worlds` | 蚁群发展、动作与视图切换，菌丝网络、回放、雨水与新孢子的对照，一木倍速与存档 |
| `npm run offline:fungi` | 将当前菌落的样式、图标、模拟和绘制代码写入 `dist/fungi.html`，可直接用浏览器打开 |
| `npm run offline:firefly` | 生成内含声景的 `dist/firefly.html`，可以离线拍照和做对照实验 |

菌落离线版每次打开从第一块朽木的第 9 天 11 时开始，不读取或写回栖岛的数据。游光的独立测试需先在 `apps/tide/` 运行 `npm ci`，再运行 `npm test`。
