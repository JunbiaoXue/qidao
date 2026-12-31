# 振翅 · FlyBrain

这是一只在小主机上持续活动的数字果蝇 F-01。栖岛中所有人看见同一个体。管理员可操作，注册用户可观察。界面为中文，电脑和手机浏览器均可访问。模型数据全部随包提供，运行无需调用外部模型或上传模拟状态。

## 使用

1. 登录栖岛后打开「振翅」。初始状态是运行，关闭页面后仍运行。暂停会冻结全局时间。手机上可用「跟随放大」观察六足、复眼、翅膀和短程起飞。
2. 选香蕉、莓果或水滴后点选空地，选轻触后点身体，或按「轻触它」。吹风需在虫体附近沿风向拖动。光斑与驱避气味都有时间限制。清除投放仅移除人工投放及局部刺激。
3. 自动光照每 20 分钟一个周期，也可固定光照。温度可调范围 16–32 °C。资源会消耗并自然补给，个体没有死亡或繁殖机制。
4. 对照当前饥饿程度、周围资源和环境再观察行为。进食和不利刺激通过最近的气味痕迹影响两项偏好。自然食物奖励较弱。重复触碰使惊跳持续时间暂时缩短。记忆随模拟时间衰减。
5. 神经图支持水平拖动和旋转，底图为神经元位置抽样，亮点从当步放电集合抽取最多 300 个。数字统计全部放电。曲线取最近 90 步。

## 运行与存档

通过栖岛启动。独立启动时，先为本实例指定独立的 `WORLD_DATA` 目录，再执行 `node server.js`。门户通过该目录下的 `app.sock` 提供访问。默认在同一目录保存当前状态和回放，也可单独指定 `WORLD_STATE`。每个目录仅运行一个实例。此项目不包含运行存档。

## 数据署名与许可

[FlyWire Consortium / FlyWire Codex](https://codex.flywire.ai/) 的 FAFB v783 数据按 [FlyWire 官方说明](https://home.flywire.ai/guidelines) 适用 [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。分享及改编数据请保留署名、许可链接和变更说明，限非商业用途。随附数据文件包括 `model/connectome.bin.gz`、`model/neuron_meta.json` 和 `web/atlas.bin`，分别包含上游聚合连接、分组信息和重排量化后的坐标。上游代码的 MIT 许可仅覆盖对应代码。

## 模型来源与适用边界

- 基于 [snedea/flybrain](https://github.com/snedea/flybrain/tree/9191824d17871b7851645782d53d23f213ddb938)，沿用 MIT 许可，见 [LICENSE-FlyBrain.md](LICENSE-FlyBrain.md)。核心来自 js/sim-worker.js，移植至 Node.js，保留 CSR、分组门控和泄漏积分发放机制。使用输入归一化、异质受体、显式不应期与新的行为读出。未运行上游外部服务。
- 连接文件为上游 data/connectome.bin.gz，包含 139,255 个神经元，2,698,236 条聚合有向连接。神经元数量不同于每步参与放电的数量。数据源为 [FlyWire Codex](https://codex.flywire.ai/) FAFB v783。位置从上游 coordinates.csv.gz 提取并按神经元组重排，web/atlas.bin 使用量化坐标。分组为上游启发式映射。
- 引用 Dorkenwald et al., Neuronal wiring diagram of an adult brain, Nature 634, 124–138 (2024), [DOI](https://doi.org/10.1038/s41586-024-07558-y)。Schlegel et al., Whole-brain annotation and multi-connectome cell typing of Drosophila, Nature (2024)。
- 每秒 10 个模型步。感觉输入来自距离、双侧气味、接触、光温和内部驱动等。放电经读出影响运动速度、趋食、进食和应激。运动方向、避障、短程起飞、疲劳、资源代谢、奖励、习惯化和动作选择也依赖人工规则。学习调整读出权重和状态，解剖连接表保持固定。适合互动观察，不能作为神经生理或意识证据。
- 场景是俯视的简化环境，含高度、落地和岩石碰撞。未引入 Eon 的全身控制或 MuJoCo 关节物理。
