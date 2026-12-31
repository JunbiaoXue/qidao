# 蚁境 · 入巢

在巢穴剖面左上角点「入巢」。蚁后要先在一间已完工的巢室里安顿下来。建巢期间也可以从观察手册打开《三号的五十天》。

![黑园蚁交哺的三维示意](../../docs/burrow.webp)

## 靠近一点

- 轻点玻璃般的复眼、触角、胸侧的翅痕或一枚卵。左下角显示所选部位与编号，点开能看观察卡。连点两次靠近。
- 拖动环视，双指或滚轮缩放，按住 Shift 拖动可平移。点下方镜位名称换一个角度。「巡镜」会依次经过当前房间可见的镜位。
- 箭头左右换镜，上下缩放。W、A、S、D 环视，0 复位。空格定格，H 收起界面，P 拍照，Esc 分层返回。按钮获得键盘焦点时，空格仍可操作按钮。启用系统的减少动态效果后会停在第一帧。
- 「光与镜头」支持四种照明、转动光源、亮度、景深和焦平面。拍照时分块重绘，长边最高 3840 像素，精简模式最高 2560 像素，像素总数另有上限。
- 在《三号的五十天》里点顶部标题查看目录，或用 Page Up、Page Down 翻页。独立版的 `#11` 会直接打开送回蜜露的一幕。

## 主巢、回看和独立推演

| 用途 | 地址 |
|---|---|
| 看此刻的巢室 | `/apps/ants/?den=room` |
| 自动巡镜 | `/apps/ants/?den=tour` |
| 取景部位 | 用 `eye`、`jaw`、`scar`、`toe`、`tail`、`side` 或 `plan` 替换 `room` |
| 按编号查看同室个体 | `/apps/ants/?den=brood&ant=3`，工蚁用 `nurse` |
| 回看已有一刻 | 附加 `&moment=小时数`，必须能从主巢档案恢复 |
| 独立故事 | `/apps/ants/?den=study&plate=11`，幕次为 1 到 12 |

入巢时固定一帧，采用该时刻的同室成员、体型和阶段。场景选取蚁后、最多一只工蚁和有限数量的幼体。观察卡会标明取样。交哺近景只保留当次双方，要求同一小时、同一房间、液体食物、送达工蚁、蚁后编号及非零接收记录相符。取景、慢放与照明只影响画面。巢室布景、大小、接触、触角、液滴与动作都是示意，不能用来证明某次具体触碰发生过。

独立故事使用种子 4，在构建时读取引擎的十二个时刻。第 110 小时出现三号，第 1310 小时结束观察，另有一幕封巢的序章。仿真日从下午两点开始，故事目录按模拟月日和时刻排序。数据不来自线上账户。

## 从分镜到电影

短片和三维查看器共用同一份 `album.cjs`。在站内打开 `#screen/third/11`，可从第十一幕进入送回蜜露的巢室。短片的「找三号」用三维位置投影跟拍。手册里选择章节后，也能从观察卡回到同一幕的起点。独立文件不连接站点，不带影片，保留全部三维镜位。开发分支另有[离线摄影台和逐帧合成工具](https://github.com/JunbiaoXue/qidao/tree/develop/tools/offline-burrow-film)。

## 构建与检查

站点按需加载 `apps/ants/web/burrow.js`，其中包含样式、着色器、图标、模型代码与独立故事。复用游光锁定的 Three.js 和 esbuild 版本。以下命令从根目录执行。

```sh
npm ci --prefix apps/tide
node tools/burrow/build.mjs
node tools/burrow/build.mjs --check
```

在开发分支运行 `node --test tests/burrow.test.cjs`，检查模拟记录、触角长度、关节、遮挡和液滴的接点。测试加载已提交的程序，几何部分可以在没有显卡的环境下运行。用 `npm run offline:burrow` 生成 `dist/burrow.html`。

## 实现与观察依据

- `insect.js`、`face.js`、`plates.js`、`velvet.js` 组合身体与材质。沿身体长轴指向头部为正 X，竖直为正 Y。参考 [BWARS 的黑园蚁条目](https://bwars.com/index.php/ant/formicidae/formicinae/lasius-niger) 和 [Seifert 对毛蚁属的分类研究](https://bwars.com/sites/default/files/diary_downloads/2561_Seifert%20Lasius%201992.pdf#page=28) 调整触角柄节、胫节及细毛。
- `legs.js`、`feelers.js`、`nurse.js` 计算支撑、换足和转身。蚁后与工蚁使用不同的胸部轮廓，形态参考 [Keller 等关于蚁类胸部结构的研究](https://elifesciences.org/articles/1539)。
- `brood.js`、`clutch.js`、`contact.js`、`behaviour.js` 在土面放置卵、幼虫和茧，计算上表面与触角接点。`sharing.js` 按两侧口器的位置塑造液滴。行为参考[黑园蚁巢内食物传递研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC6821819/)。
- `lenses.js`、`portrait.js` 和 `rig.js` 分别负责取景、检查同窝遮挡和跟焦。`light.js`、`focus.js`、`film.js` 处理反光、景深与分块照片。程序在退出时释放场景、材质、纹理和渲染上下文。
