# 逐帧看蚁境

这是《三号的五十天》的摄影台。十六个镜头取材于[同一窝黑园蚁的十二个时刻](../burrow/album.cjs)，从土室封口拍到一只工蚁长大。网页版只播放已经剪好的影片。摄影台不会读取账号或连接运行中的栖岛。

## 选一格看看

在仓库根目录运行下面的命令。单独取景只需 Node.js 24 以上和支持 WebGL 2 的桌面浏览器。

```sh
node tools/offline-burrow-film/studio.cjs
```

本地打开 `dist/viewfinder.html`。开场停在复眼合焦后的第 113 帧。选择镜头，拖动滑块或用左右键逐格看。试试第九镜头的第 1328 帧，在八枚茧里找出三号。第十五镜头的第 2249 帧，可以看到三号与蚁后口器之间的蜜露。点「保存这帧」会重绘一张没有字幕的 3840 × 2160 JPEG。

这是入镜前的单张底片。预演每次只看一个镜头，滑块范围包括相邻镜头重叠的画格。合成时才会加入字幕、日历和溶接。

## 出片

使用支持目录选择的桌面版 Edge 或 Chrome。点「导出全部镜头」并选择本机空目录。工具会在里面新建一个以 `burrow-` 开头的目录。总计写入 2,658 张 JPEG，约 10 GB，另请为影片和临时文件留出余量。可以中途停止，已经完成的底片保留。下次会创建新目录。

以下操作在项目根目录开始。完整流程另用到 FFmpeg 的 libx264、AAC 和电脑上的中文字体。原片用 macOS 的宋体、Hiragino Sans GB 和 Avenir Next 排版。不同字体和显卡可能带来细微差异。

```sh
npm install --prefix tools/offline-burrow-film
npm ci --prefix apps/tide
node tools/offline-burrow-film/trace.cjs
node --test tests/screen.test.cjs
mkdir -p dist/film
cd dist/film
tool=../../tools/offline-burrow-film
frames="/path/to/burrow-..."
node --expose-gc "$tool/master.cjs" "$frames" master.mp4
node "$tool/finish.cjs" gallery "$frames"
node "$tool/finish.cjs" web master.mp4 burrow.mp4
```

将 `frames` 改为刚生成的底片目录。请在空目录中出片以避免重名。默认输出无声。要使用自己的音轨，可在 `master.mp4` 后面增加一个参数，指定本地已获授权且混音完毕的 100 秒立体声音频。仓库只提供带配乐的网页成片。

## 换镜头或改剧本

- `shots.js` 记录摄影机轨迹、光照、焦平面和快慢。每个镜头使用自己的播放时间。片中每秒 25 帧，镜头交叠共 158 帧。剪辑完成后保持 2,500 帧。
- `text.cjs` 取模拟月日标注画面，从三号被产下算起整整五十天。`timeline.cjs` 生成十二个章节和关键帧。
- `trace.cjs` 跟着编号 3。幼体阶段，在同窝卵壳和茧之间逐帧做视线相交测试，选择持续可见的位置。羽化后跟随头部。默认复算并核对线上轨迹，带 `--print` 可以打印新轨迹。
- 画面调整后，请检查 `portal/screen.js` 中的章节、标记和画面描述，包括触角遮挡的第 524 帧。如需更新网页，替换 `portal` 下的短片和三张同名系列的 WebP 图即可。不要提交底片或音轨。
