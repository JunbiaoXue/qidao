# 微光之间

全片 108 秒，九个镜头。由门户和应用里的绘图程序离线重绘，画面取自单独生成的模拟情境。制作工具不连接站点，也不读取运行目录。运行栖岛时只需已交付的静态短片。

## 环境

完整制作使用 macOS、中文宋体、Node.js 24 以上、FFmpeg（含 libx264 与 AAC）及 Apple 命令行开发工具。游光镜头从项目的 Three.js 模型导出网格与着色器，交给 `lens.c` 的 CGL 离屏帧缓冲。其他镜头可以单独在有中文字体的 Linux 工作站上试映。网页播放只需能解码 H.264 和 AAC 的浏览器。

在仓库根目录安装两组仅供制片使用的依赖。先试映少数画格。

```sh
npm ci --prefix apps/tide
npm install --prefix tools/offline-film
mkdir -p dist/studio
cd dist/studio
tool=../../tools/offline-film
node "$tool/cut.cjs" proof tree '0.3,3.5,5.04,8.72' 720
node "$tool/cut.cjs" proof tide '1.65,4,6.25,9.62' 720
```

## 出片

在空的制片目录中执行。脚本不会覆盖已完成的文件。默认生成无声版。若有已授权的 108 秒立体声配乐，可把其本地路径作为 `master` 的第三个参数，先按素材调整 `print.cjs` 中的增益。仓库仅包含带配乐的网页成片，未附独立音轨。

```sh
for shot in beacon ants fungi tree fly cell tide marsh return
do
  node "$tool/cut.cjs" render "$shot" 2560 || exit 1
done
node "$tool/posters.cjs"
node "$tool/print.cjs" master finished.mp4
node "$tool/print.cjs" web coast.mp4 finished.mp4
```

每秒 30 帧，镜头间隔 12 秒，前后各预留 21 帧。九段首尾叠化后裁掉片头片尾的余量，保留 3240 帧。每个章节起点都保留关键帧。安装时把三个 WebP 文件和 `coast.mp4` 一起放进 `portal/`，并同步检查 `screen.js` 中的章节说明。不要上传制作目录或未混音的素材。
