# 灯塔岬

栖岛的海岬采用 WebGL 2 实时绘制。首页、沿岸地图和放映室都可以进入。海声默认关闭。减少动态效果开启时，第一帧会保持静止，点播放继续。

- `#cape` 从海湾出发。拖动环顾，滚轮、双指或加减键调焦，按 0 复位。
- `#cape/sail/dusk/35.75` 在船外回望栈桥。点白帆上船。邮船一圈 150 秒。
- `#cape/flight/day/9.55` 近看海鸥。每圈 75 秒，拖动时间条可往返观察离桩、振翅、滑翔与落脚。
- `#cape/rail/night` 在塔顶看海。H 清屏，P 拍照，M 听海，空格暂停，Esc 退出。按键聚焦时保留空格的默认动作。

暂停状态的链接只记录去处、天色、场景时刻和取景参数。切回播放会清除时刻和镜头参数。独立版没有指向其他应用的入口，也不需要账号。站内版通过当前账号可见的应用清单决定是否显示跨世界入口。

## 构建

运行时直接使用已提交的 `portal/headland.js` 和 `portal/cape.mp3`，不依赖网络内容分发服务。重建使用游光已锁定的 Three.js 与 esbuild 版本。以下命令从项目根目录执行。

```sh
npm ci --prefix apps/tide
node tools/headland/build.mjs
node tools/headland/build.mjs --check
```

1. `stone.js` 将本地坐标中的石块、桁架、栏杆和叶簇合批。场景尺度为米，Y 轴朝上，正 Z 轴朝向栈桥。
2. `light.js` 和 `water.js` 负责天空、阴影、透镜光束、波面与镜像渲染。`weather.js` 管理局部雨雾、炊烟和光点。
3. `gulls.js` 与 `sail.js` 按绝对时间计算轨迹。`look.js` 负责横竖屏镜位和点击目标。`index.js` 在候选点落入光标范围后检测遮挡。
4. `tour.js` 负责输入、可访问性、视角切换、高清重绘和离开时释放图形资源。`sound.js` 在听众登高时降低浪声和高频。

开发分支可运行 `npm run offline:cape` 生成内嵌声景的 `dist/cape.html`。独立版支持用 `#flight/dusk/35.75` 这样的片段直接选择机位。
