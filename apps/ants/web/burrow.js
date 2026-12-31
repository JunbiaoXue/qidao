/*! three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var pt=[{state:{hour:20,day:1,month:7,date:11,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5C01\u95ED\u5165\u53E3",room:1,progress:1,age:.83,size:1,fullness:.98,why:"\u538B\u7D27\u5165\u53E3\u7684\u6E7F\u571F\uFF0C\u51CF\u5C11\u5DE2\u5BA4\u66B4\u9732",energy:98.64},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5C01\u95ED\u5165\u53E3",room:1,progress:1,age:.83,size:1,fullness:.98,why:"\u538B\u7D27\u5165\u53E3\u7684\u6E7F\u571F\uFF0C\u51CF\u5C11\u5DE2\u5BA4\u66B4\u9732",energy:98.64}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:20.920207760513552,humidity:.5411575920646452,brood:0,ants:1}],winter:!1},lens:"room",label:"\u4E00\u95F4\u7A7A\u5C4B",text:"\u8681\u540E\u5C01\u4F4F\u4E86\u521D\u751F\u5BA4\u7684\u5165\u53E3\u3002\u79BB\u7B2C\u4E00\u679A\u5375\u51FA\u73B0\uFF0C\u8FD8\u6709\u4E09\u4E2A\u591A\u663C\u591C\u3002",pick:1},{state:{hour:110,day:5,month:7,date:15,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u4EA7\u4E0B\u4E00\u679A\u5375",room:1,progress:1,age:4.58,size:1,fullness:.95,why:"\u5DE2\u6E29\u9002\u5B9C\uFF0C\u5DF2\u4ECE\u50A8\u5907\u4E2D\u5212\u51FA 0.5 E \u548C 1 P",energy:95.2},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u4EA7\u4E0B\u4E00\u679A\u5375",room:1,progress:1,age:4.58,size:1,fullness:.95,why:"\u5DE2\u6E29\u9002\u5B9C\uFF0C\u5DF2\u4ECE\u50A8\u5907\u4E2D\u5212\u51FA 0.5 E \u548C 1 P",energy:95.2},{id:2,label:"\u5375",alive:!0,born:95,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.053,age:.63,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5375",alive:!0,born:110,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.003,age:0,size:.74,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:25.11448364308304,humidity:.6133214175377962,brood:2,ants:1}],winter:!1},lens:"room",label:"\u7B2C\u4E8C\u679A\u5375",text:"\u5DE2\u91CC\u6709\u4E86\u4E24\u679A\u5375\u3002\u8681\u540E\u5360\u4E86\u7B2C\u4E00\u4E2A\u7F16\u53F7\uFF0C\u521A\u4EA7\u4E0B\u7684\u8FD9\u4E00\u679A\u53EB\u4E09\u53F7\u3002",pick:3},{state:{hour:233,day:10,month:7,date:20,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:9.71,size:1,fullness:.89,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:88.87},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:9.71,size:1,fullness:.89,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:88.87},{id:2,label:"\u5375",alive:!0,born:95,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.46,age:5.75,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5375",alive:!0,born:110,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.477,age:5.13,size:.74,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:4,label:"\u5375",alive:!0,born:117,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.319,age:4.83,size:.82,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:5,label:"\u5375",alive:!0,born:132,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.3,age:4.21,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:6,label:"\u5375",alive:!0,born:143,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.261,age:3.75,size:.75,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:7,label:"\u5375",alive:!0,born:151,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.343,age:3.42,size:.78,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:8,label:"\u5375",alive:!0,born:167,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.274,age:2.75,size:.83,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:9,label:"\u5375",alive:!0,born:183,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.155,age:2.08,size:.8,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:23.065512271959008,humidity:.4416297979798426,brood:8,ants:1}],winter:!1},lens:"touch",label:"\u516B\u679A\u5375",text:"\u4E09\u53F7\u6BD4\u4E8C\u53F7\u665A\u4E86 15 \u5C0F\u65F6\u6765\u5230\u8FD9\u91CC\u3002\u73B0\u5728\uFF0C\u5B83\u7684\u53D1\u80B2\u8FDB\u5EA6\u5DF2\u7ECF\u8D85\u8FC7\u4E8C\u53F7\u3002",pick:3},{state:{hour:369,day:16,month:7,date:25,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u7167\u770B\u5E7C\u4F53",room:1,progress:1,age:15.38,size:1,fullness:.85,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:85.19},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:15.38,size:1,fullness:.85,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:85.19},{id:2,label:"\u5375",alive:!0,born:95,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.91,age:11.42,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5E7C\u866B",alive:!0,born:110,stage:"larva",action:"\u5B75\u5316\u4E3A\u5E7C\u866B",room:1,progress:0,age:10.79,size:.74,fullness:1,why:"\u5F00\u59CB\u4F9D\u9760\u6210\u8681\u5582\u517B",energy:0},{id:4,label:"\u5375",alive:!0,born:117,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.69,age:10.5,size:.82,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:5,label:"\u5375",alive:!0,born:132,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.7,age:9.88,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:6,label:"\u5375",alive:!0,born:143,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.651,age:9.42,size:.75,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:7,label:"\u5375",alive:!0,born:151,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.906,age:9.08,size:.78,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:8,label:"\u5375",alive:!0,born:167,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.832,age:8.42,size:.83,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:9,label:"\u5375",alive:!0,born:183,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.57,age:7.75,size:.8,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:23.198421816744688,humidity:.43513151481734225,brood:8,ants:1}],winter:!1},lens:"brood",label:"\u7B2C\u4E00\u4E2A\u7834\u58F3",text:"\u4E09\u53F7\u5B75\u5316\u4E86\u3002\u4E8C\u53F7\u8FD8\u8981\u518D\u7B49 27 \u5C0F\u65F6\u3002\u628A\u955C\u5934\u62C9\u8FDC\uFF0C\u5468\u56F4\u4E03\u679A\u4ECD\u7136\u662F\u5375\u3002",pick:3},{state:{hour:745,day:32,month:8,date:10,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5582\u517B\u5E7C\u866B",room:1,progress:1,age:31.04,size:1,fullness:.56,why:"\u8EAB\u65C1\u7684\u5E7C\u866B\u4ECD\u9700\u8865\u5145\u517B\u5206",energy:56.14},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5582\u517B\u5E7C\u866B",room:1,progress:1,age:31.04,size:1,fullness:.56,why:"\u8EAB\u65C1\u7684\u5E7C\u866B\u4ECD\u9700\u8865\u5145\u517B\u5206",energy:56.14},{id:2,label:"\u5E7C\u866B",alive:!0,born:95,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.852,age:27.08,size:.81,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.56},{id:3,label:"\u5E7C\u866B",alive:!0,born:110,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.959,age:26.46,size:.74,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.88},{id:4,label:"\u5E7C\u866B",alive:!0,born:117,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.739,age:26.17,size:.82,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.22},{id:5,label:"\u5E7C\u866B",alive:!0,born:132,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.879,age:25.54,size:.81,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.64},{id:6,label:"\u5E7C\u866B",alive:!0,born:143,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.569,age:25.08,size:.75,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:1.71},{id:7,label:"\u86F9",alive:!0,born:151,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.064,age:24.75,size:.78,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:8,label:"\u5E7C\u866B",alive:!0,born:167,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.767,age:24.08,size:.83,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.3},{id:9,label:"\u5E7C\u866B",alive:!0,born:183,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.518,age:23.42,size:.8,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:1.55}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:22.0707382607699,humidity:.42986133250717035,brood:8,ants:1}],winter:!1},lens:"brood",label:"\u8737\u8D77\u6765\u7684\u5E7C\u866B",text:"\u4E09\u53F7\u7684\u8EAB\u4F53\u957F\u51FA\u4E86\u4E00\u9053\u9053\u7EC6\u8936\u3002\u8F6C\u5230\u5F2F\u66F2\u7684\u4E00\u7AEF\uFF0C\u627E\u4E00\u627E\u5B83\u7684\u53E3\u5668\u3002",pick:3},{state:{hour:761,day:32,month:8,date:11,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5582\u517B\u5E7C\u866B",room:1,progress:1,age:31.71,size:1,fullness:.55,why:"\u8EAB\u65C1\u7684\u5E7C\u866B\u4ECD\u9700\u8865\u5145\u517B\u5206",energy:54.83},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u5582\u517B\u5E7C\u866B",room:1,progress:1,age:31.71,size:1,fullness:.55,why:"\u8EAB\u65C1\u7684\u5E7C\u866B\u4ECD\u9700\u8865\u5145\u517B\u5206",energy:54.83},{id:2,label:"\u5E7C\u866B",alive:!0,born:95,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.892,age:27.75,size:.81,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.68},{id:3,label:"\u86F9",alive:!0,born:110,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:0,age:27.13,size:.74,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:4,label:"\u5E7C\u866B",alive:!0,born:117,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.787,age:26.83,size:.82,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.36},{id:5,label:"\u5E7C\u866B",alive:!0,born:132,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.933,age:26.21,size:.81,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.8},{id:6,label:"\u5E7C\u866B",alive:!0,born:143,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.606,age:25.75,size:.75,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:1.82},{id:7,label:"\u86F9",alive:!0,born:151,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.098,age:25.42,size:.78,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:8,label:"\u5E7C\u866B",alive:!0,born:167,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.805,age:24.75,size:.83,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:2.42},{id:9,label:"\u5E7C\u866B",alive:!0,born:183,stage:"larva",action:"\u5E7C\u866B\u751F\u957F",room:1,progress:.555,age:24.08,size:.8,fullness:1,why:"\u8681\u540E\u52A8\u7528\u50A8\u5907\u5582\u517B",energy:1.67}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:20.484332871330302,humidity:.4239994269278899,brood:8,ants:1}],winter:!1},lens:"brood",label:"\u4E00\u5C42\u8584\u8327",text:"\u76F8\u9694 16 \u5C0F\u65F6\uFF0C\u4E09\u53F7\u5DF2\u7ECF\u7ED3\u8327\u3002\u8FD9\u4E00\u7A9D\u91CC\uFF0C\u5148\u4E00\u6B65\u5316\u86F9\u7684\u662F\u4E03\u53F7\u3002",pick:3},{state:{hour:960,day:41,month:8,date:19,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u68C0\u67E5\u86F9\u8327",room:1,progress:1,age:40,size:1,fullness:.45,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:45.18},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:40,size:1,fullness:.45,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:45.18},{id:2,label:"\u86F9",alive:!0,born:95,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.429,age:36.04,size:.81,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:3,label:"\u86F9",alive:!0,born:110,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.479,age:35.42,size:.74,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:4,label:"\u86F9",alive:!0,born:117,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.394,age:35.13,size:.82,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:5,label:"\u86F9",alive:!0,born:132,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.462,age:34.5,size:.81,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:6,label:"\u86F9",alive:!0,born:143,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.082,age:34.04,size:.75,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:7,label:"\u86F9",alive:!0,born:151,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.519,age:33.71,size:.78,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:8,label:"\u86F9",alive:!0,born:167,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.309,age:33.04,size:.83,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.01,age:32.38,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:22.285939072064497,humidity:.4528661914773918,brood:8,ants:1}],winter:!1},lens:"plan",label:"\u516B\u679A\u8327",text:"\u628A\u89C6\u89D2\u5347\u5230\u5DE2\u9876\u3002\u8FD9\u4E00\u7A9D\u5DF2\u7ECF\u5168\u90E8\u5316\u86F9\uFF0C\u7B2C\u4E00\u53EA\u5DE5\u8681\u8FD8\u6CA1\u6709\u51FA\u73B0\u3002",pick:3},{state:{hour:1174,day:49,month:8,date:28,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u68C0\u67E5\u86F9\u8327",room:1,progress:1,age:48.92,size:1,fullness:.39,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:39.38},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:48.92,size:1,fullness:.39,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:39.38},{id:6,label:"\u86F9",alive:!0,born:143,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.69,age:42.96,size:.75,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:7,label:"\u86F9",alive:!0,born:151,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.978,age:42.63,size:.78,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:8,label:"\u86F9",alive:!0,born:167,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.887,age:41.96,size:.83,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.569,age:41.29,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:3,label:"\u521D\u7FBD\u5316\u5DE5\u8681",alive:!0,born:110,stage:"worker",action:"\u521A\u521A\u7FBD\u5316",room:1,progress:0,age:44.33,size:.74,fullness:.85,why:"\u4F53\u8868\u5C1A\u8F6F\uFF0C\u5148\u5728\u5DE2\u5185\u505C\u7559",energy:.85}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:21.11136039412051,humidity:.374844896701353,brood:4,ants:5}],winter:!1},lens:"nurse",label:"\u6D45\u8272\u7684\u5DE5\u8681",text:"\u4E09\u53F7\u521A\u521A\u7FBD\u5316\u3002\u7B2C\u4E00\u53EA\u7FBD\u5316\u7684\u5DE5\u8681\u662F\u56DB\u53F7\uFF0C\u6BD4\u5B83\u65E9\u4E86\u6574\u6574\u4E00\u5929\u3002",pick:3},{state:{hour:1204,day:51,month:8,date:29,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u68C0\u67E5\u86F9\u8327",room:1,progress:1,age:50.17,size:1,fullness:.39,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:38.77},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:50.17,size:1,fullness:.39,why:"\u8EAB\u65C1\u6CA1\u6709\u8DB3\u591F\u7684\u5DE5\u8681\u5E2E\u5FD9",energy:38.77},{id:6,label:"\u86F9",alive:!0,born:143,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.775,age:44.21,size:.75,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:8,label:"\u86F9",alive:!0,born:167,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.968,age:43.21,size:.83,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.647,age:42.54,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:3,label:"\u521D\u7FBD\u5316\u5DE5\u8681",alive:!0,born:110,stage:"worker",action:"\u4F53\u8868\u786C\u5316",room:1,progress:.472,age:45.58,size:.74,fullness:.93,why:"\u521A\u7FBD\u5316\u7684\u5DE5\u8681\u5148\u7559\u5728\u5DE2\u5185",energy:.93}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:22.080376842934164,humidity:.405359761268251,brood:3,ants:6}],winter:!1},lens:"nurse",label:"\u989C\u8272\u6DF1\u4E86",text:"\u4E09\u5341\u5C0F\u65F6\u8FC7\u53BB\uFF0C\u4E09\u53F7\u7684\u4F53\u8868\u8FD8\u5728\u786C\u5316\u3002\u5207\u56DE\u4E0A\u4E00\u5E55\uFF0C\u6BD4\u8F83\u4E24\u6B21\u7684\u4F53\u8272\u3002",pick:3},{state:{hour:1239,day:52,month:8,date:31,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u63A5\u53D7\u7167\u6599",room:1,progress:1,age:51.63,size:1,fullness:.39,why:"\u5DE5\u8681\u5206\u62C5\u4E86\u7167\u6599\u5DE5\u4F5C",energy:38.7},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u63A5\u53D7\u7167\u6599",room:1,progress:1,age:51.63,size:1,fullness:.39,why:"\u5DE5\u8681\u5206\u62C5\u4E86\u7167\u6599\u5DE5\u4F5C",energy:38.7},{id:6,label:"\u86F9",alive:!0,born:143,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.874,age:45.67,size:.75,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.739,age:44,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:10,label:"\u5375",alive:!0,born:1228,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.033,age:.46,size:.78,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5DE5\u8681",alive:!0,born:110,stage:"worker",action:"\u7167\u6599\u5E7C\u4F53",room:1,progress:1,age:47.04,size:.74,fullness:.83,why:"\u68C0\u67E5\u8EAB\u8FB9\u5C1A\u672A\u72EC\u7ACB\u7684\u5E7C\u4F53",energy:.83}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:20.36220918478787,humidity:.4546906317218604,brood:3,ants:6}],winter:!1},lens:"nurse",label:"\u7B2C\u4E00\u6B21\u7167\u6599",text:"\u4E09\u53F7\u7B2C\u4E00\u6B21\u63A5\u624B\u7167\u6599\u5E7C\u4F53\u7684\u5DE5\u4F5C\u3002\u5207\u5230\u4FEF\u77B0\u955C\u4F4D\uFF0C\u770B\u770B\u5B83\u548C\u8681\u540E\u7684\u5927\u5C0F\u3002",pick:3},{state:{hour:1253,day:53,month:8,date:31,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u7167\u770B\u5E7C\u4F53",room:1,progress:1,age:52.21,size:1,fullness:.42,why:"\u68C0\u67E5\u8EAB\u65C1\u7684\u5E7C\u4F53",energy:42.34},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u6574\u7406\u5375\u5806",room:1,progress:1,age:52.21,size:1,fullness:.42,why:"\u68C0\u67E5\u8EAB\u65C1\u7684\u5E7C\u4F53",energy:42.34},{id:6,label:"\u86F9",alive:!0,born:143,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.914,age:46.25,size:.75,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.775,age:44.58,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:10,label:"\u5375",alive:!0,born:1228,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.071,age:1.04,size:.78,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5DE5\u8681",alive:!0,born:110,stage:"worker",action:"\u5DE2\u5185\u4EA4\u54FA",room:1,progress:1,age:47.63,size:.74,fullness:.78,why:"\u869C\u866B\u871C\u9732\u9001\u8FBE\uFF0C\u643A\u5165 2.09 E \u548C 0.1 P",energy:.78}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:21.999993085255014,humidity:.439967474837753,brood:3,ants:6}],winter:!1,lastTrip:{out:1244,collect:1248,hour:1253,ant:3,energy:2.09,protein:.1,queenE:1.11,queenP:0,storedE:.98,storedP:.1,name:"\u869C\u866B\u871C\u9732",recipient:1,room:1}},lens:"share",label:"\u9001\u56DE\u871C\u9732",text:"\u7B2C\u4E00\u6B21\u51FA\u5DE2\u4E5D\u5C0F\u65F6\u540E\uFF0C\u4E09\u53F7\u5E26\u7740\u869C\u866B\u871C\u9732\u56DE\u6765\u3002\u8681\u540E\u5206\u5230\u4E86\u4E00\u90E8\u5206\uFF0C\u5176\u4F59\u7559\u5728\u5DE2\u91CC\u3002",pick:3},{state:{hour:1310,day:55,month:9,date:3,queen:{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u63A5\u53D7\u7167\u6599",room:1,progress:1,age:54.58,size:1,fullness:.46,why:"\u5DE5\u8681\u5206\u62C5\u4E86\u7167\u6599\u5DE5\u4F5C",energy:45.73},ants:[{id:1,label:"\u8681\u540E",alive:!0,born:0,stage:"queen",action:"\u63A5\u53D7\u7167\u6599",room:1,progress:1,age:54.58,size:1,fullness:.46,why:"\u5DE5\u8681\u5206\u62C5\u4E86\u7167\u6599\u5DE5\u4F5C",energy:45.73},{id:9,label:"\u86F9",alive:!0,born:183,stage:"pupa",action:"\u7ED3\u8327\u5316\u86F9",room:1,progress:.92,age:46.96,size:.8,fullness:1,why:"\u4E0D\u518D\u8FDB\u98DF\uFF0C\u4F9D\u9760\u5E7C\u866B\u671F\u79EF\u7D2F\u5B8C\u6210\u53D8\u6001",energy:3},{id:10,label:"\u5375",alive:!0,born:1228,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.224,age:3.42,size:.78,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:11,label:"\u5375",alive:!0,born:1256,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.153,age:2.25,size:.76,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:12,label:"\u5375",alive:!0,born:1288,stage:"egg",action:"\u80DA\u80CE\u53D1\u80B2",room:1,progress:.058,age:.92,size:.81,fullness:1,why:"\u4F9D\u9760\u5375\u5185\u517B\u5206\u7F13\u6162\u53D1\u80B2",energy:0},{id:3,label:"\u5DE5\u8681",alive:!0,born:110,stage:"worker",action:"\u5DE2\u5185\u4F11\u606F",room:1,progress:1,age:50,size:.74,fullness:1,why:"\u5F53\u524D\u672A\u63A5\u5230\u7D27\u8FEB\u7684\u98DF\u7269\u6216\u80B2\u5E7C\u9700\u6C42",energy:1}],rooms:[{id:1,name:"\u521D\u751F\u5BA4",temp:19.11505266758848,humidity:.4095816267075881,brood:4,ants:4}],winter:!1},lens:"plan",label:"\u4E94\u5341\u5929\u4EE5\u540E",text:"\u8DDD\u79BB\u4E09\u53F7\u88AB\u4EA7\u4E0B\uFF0C\u6B63\u597D\u8FC7\u53BB\u4E86\u4E94\u5341\u5929\u3002\u5B83\u5728\u5DE2\u91CC\u4F11\u606F\uFF0C\u8EAB\u65C1\u53C8\u6709\u4E86\u65B0\u7684\u5375\u3002",pick:3}];var yh=0,Yl=1,vh=2;var Zl=1,$o=2,Xn=3,On=0,sn=1,dn=2,li=0,Oi=1,Jl=2,$l=3,Kl=4,bh=5,vi=100,Mh=101,Sh=102,wh=103,Th=104,Eh=200,Ah=201,Ch=202,Rh=203,Mo=204,So=205,Ih=206,Ph=207,Lh=208,Dh=209,Uh=210,Nh=211,Fh=212,Oh=213,zh=214,Ko=0,jo=1,Qo=2,zi=3,ea=4,ta=5,na=6,ia=7,jl=0,Bh=1,kh=2,ci=0,Vh=1,Hh=2,Gh=3,sa=4,Wh=5,Xh=6,qh=7;var Ql=300,Yi=301,Zi=302,Ps=303,ra=304,Nr=306,Gn=1e3,yi=1001,wo=1002,hn=1003,Yh=1004;var Fr=1005;var tn=1006,oa=1007;var In=1008;var Sn=1009,ec=1010,tc=1011,Ls=1012,aa=1013,qn=1014,wn=1015,Ei=1016,la=1017,ca=1018,Ds=1020,nc=35902,ic=35899,sc=1021,rc=1022,$t=1023,bs=1026,Us=1027,Ns=1028,ha=1029,oc=1030,ua=1031;var da=1033,Or=33776,zr=33777,Br=33778,kr=33779,fa=35840,pa=35841,ma=35842,ga=35843,xa=36196,_a=37492,ya=37496,va=37808,ba=37809,Ma=37810,Sa=37811,wa=37812,Ta=37813,Ea=37814,Aa=37815,Ca=37816,Ra=37817,Ia=37818,Pa=37819,La=37820,Da=37821,Ua=36492,Na=36494,Fa=36495,Oa=36283,za=36284,Ba=36285,ka=36286;var or=2300,To=2301,bo=2302,Ul=2400,Nl=2401,Fl=2402;var Zh=3200,Jh=3201;var ac=0,$h=1,hi="",en="srgb",ii="srgb-linear",ar="linear",_t="srgb";var Ni=7680;var Ol=519,Kh=512,jh=513,Qh=514,lc=515,eu=516,tu=517,nu=518,iu=519,zl=35044;var cc="300 es",Fn=2e3,lr=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var al=Math.PI/180,Eo=180/Math.PI;function Fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function ll(i,e,t){return(1-t)*i+t*e}function $s(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*_,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,p*b);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let x=a*b;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new k,qc=new ri,tt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],b=s[1],y=s[4],x=s[7],w=s[2],S=s[5],A=s[8];return r[0]=o*_+a*b+c*w,r[3]=o*m+a*y+c*S,r[6]=o*p+a*x+c*A,r[1]=l*_+h*b+u*w,r[4]=l*m+h*y+u*S,r[7]=l*p+h*x+u*A,r[2]=f*_+d*b+g*w,r[5]=f*m+d*y+g*S,r[8]=f*p+d*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hl.makeScale(e,t)),this}rotate(e){return this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hl=new tt;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function su(){let i=cr("canvas");return i.style.display="block",i}var Yc={};function Ms(i){i in Yc||(Yc[i]=!0,console.warn(i))}function ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){let i={enabled:!0,workingColorSpace:ii,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ii]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var ht=Hd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=cr("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gd=0,Ss=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Fs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ul(s[o].image)):r.push(ul(s[o]))}else r=ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wd=0,dl=new k,nn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=tn,o=In,a=$t,c=Sn,l=i.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Fs(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ql;nn.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,w=(p+1)/2,S=(h+f)/4,A=(u+_)/4,C=(g+m)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=A/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=C/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new nn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Qr.subVectors(this.max,Ks),ls.subVectors(e.a,Ks),cs.subVectors(e.b,Ks),hs.subVectors(e.c,Ks),di.subVectors(cs,ls),fi.subVectors(hs,cs),Pi.subVectors(ls,hs);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Pi.z,Pi.y,di.z,0,-di.x,fi.z,0,-fi.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-fi.y,fi.x,0,-Pi.y,Pi.x,0];return!fl(t,ls,cs,hs,Qr)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,ls,cs,hs,Qr))?!1:(eo.crossVectors(di,fi),t=[eo.x,eo.y,eo.z],fl(t,ls,cs,hs,Qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new k,new k,new k,new k,new k,new k,new k,new k],Dn=new k,jr=new Wn,ls=new k,cs=new k,hs=new k,di=new k,fi=new k,Pi=new k,Ks=new k,Qr=new k,eo=new k,Li=new k;function fl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Li.fromArray(i,r);let a=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=e.dot(Li),l=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Xd=new Wn,js=new k,pl=new k,bi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(pl)),this.expandByPoint(js.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kn=new k,ml=new k,to=new k,pi=new k,gl=new k,no=new k,xl=new k,ur=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ml.copy(e).add(t).multiplyScalar(.5),to.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(to),a=pi.dot(this.direction),c=-pi.dot(to),l=pi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ml).addScaledVector(to,f),d}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,s,r){gl.subVectors(t,e),no.subVectors(n,e),xl.crossVectors(gl,no);let o=this.direction.dot(xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,e);let c=a*this.direction.dot(no.crossVectors(pi,no));if(c<0)return null;let l=a*this.direction.dot(gl.cross(pi));if(l<0||c+l>o)return null;let h=-a*pi.dot(xl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xt=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),mi.crossVectors(n,gn),mi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),mi.crossVectors(n,gn)),mi.normalize(),io.crossVectors(gn,mi),s[0]=mi.x,s[4]=io.x,s[8]=gn.x,s[1]=mi.y,s[5]=io.y,s[9]=gn.y,s[2]=mi.z,s[6]=io.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],b=n[3],y=n[7],x=n[11],w=n[15],S=s[0],A=s[4],C=s[8],M=s[12],v=s[1],E=s[5],I=s[9],U=s[13],D=s[2],O=s[6],N=s[10],B=s[14],F=s[3],W=s[7],ee=s[11],se=s[15];return r[0]=o*S+a*v+c*D+l*F,r[4]=o*A+a*E+c*O+l*W,r[8]=o*C+a*I+c*N+l*ee,r[12]=o*M+a*U+c*B+l*se,r[1]=h*S+u*v+f*D+d*F,r[5]=h*A+u*E+f*O+d*W,r[9]=h*C+u*I+f*N+d*ee,r[13]=h*M+u*U+f*B+d*se,r[2]=g*S+_*v+m*D+p*F,r[6]=g*A+_*E+m*O+p*W,r[10]=g*C+_*I+m*N+p*ee,r[14]=g*M+_*U+m*B+p*se,r[3]=b*S+y*v+x*D+w*F,r[7]=b*A+y*E+x*O+w*W,r[11]=b*C+y*I+x*N+w*ee,r[15]=b*M+y*U+x*B+w*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,w=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,S=t*b+n*y+s*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=b*A,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=y*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=x*A,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*A,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=w*A,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,b=c*l,y=c*h,x=c*u,w=n.x,S=n.y,A=n.z;return s[0]=(1-(_+p))*w,s[1]=(d+x)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(d-x)*S,s[5]=(1-(f+p))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(m-b)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);let l=1/r,h=1/o,u=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Fn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===lr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Fn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===lr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new k,Un=new xt,qd=new k(0,0,0),Yd=new k(1,1,1),mi=new k,io=new k,gn=new k,$c=new xt,Kc=new ri,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $c.makeRotationFromQuaternion(e),this.setFromRotationMatrix($c,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zd=0,jc=new k,ds=new ri,jn=new xt,so=new k,Qs=new k,Jd=new k,$d=new ri,Qc=new k(1,0,0),eh=new k(0,1,0),th=new k(0,0,1),nh={type:"added"},Kd={type:"removed"},fs={type:"childadded",child:null},_l={type:"childremoved",child:null},Vt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new zn,n=new ri,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new tt}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Qc,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return jc.copy(e).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qc,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Qs,so,this.up):jn.lookAt(so,Qs,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(jn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kd),_l.child=e,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new k(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new k,Qn=new k,yl=new k,ei=new k,ps=new k,ms=new k,ih=new k,vl=new k,bl=new k,Ml=new k,Sl=new bt,wl=new bt,Tl=new bt,_i=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Nn.subVectors(e,t),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Nn.subVectors(s,t),Qn.subVectors(n,t),yl.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(Qn),c=Nn.dot(yl),l=Qn.dot(Qn),h=Qn.dot(yl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(o,ei.y),c.addScaledVector(a,ei.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(e,t),wl.fromBufferAttribute(e,n),Tl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Sl,r.x),o.addScaledVector(wl,r.y),o.addScaledVector(Tl,r.z),o}static isFrontFacing(e,t,n,s){return Nn.subVectors(n,t),Qn.subVectors(e,t),Nn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Nn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),ms.subVectors(r,n),vl.subVectors(e,n);let c=ps.dot(vl),l=ms.dot(vl);if(c<=0&&l<=0)return t.copy(n);bl.subVectors(e,s);let h=ps.dot(bl),u=ms.dot(bl);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ps,o);Ml.subVectors(e,r);let d=ps.dot(Ml),g=ms.dot(Ml);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ms,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return ih.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(ih,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ro={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var it=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=Vd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return ht.workingToColorSpace(Zt.copy(this),e),Math.round(ot(Zt.r*255,0,255))*65536+Math.round(ot(Zt.g*255,0,255))*256+Math.round(ot(Zt.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=en){ht.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(ro);let n=ll(gi.h,ro.h,t),s=ll(gi.s,ro.s,t),r=ll(gi.l,ro.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new it;it.NAMES=ou;var jd=0,Mi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Oi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=So,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dr=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new k,oo=new Te,Qd=0,cn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$s(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$s(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$s(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$s(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),s=ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}};var fr=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var At=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ef=0,Rn=new xt,Al=new Vt,gs=new k,xn=new Wn,er=new Wn,kt=new k,yn=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Al.lookAt(e),Al.updateMatrix(),this.applyMatrix4(Al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(xn.min,er.min),xn.expandByPoint(kt),kt.addVectors(xn.max,er.max),xn.expandByPoint(kt)):(xn.expandByPoint(er.min),xn.expandByPoint(er.max))}xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(e,l),kt.add(gs)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new k,c[C]=new k;let l=new k,h=new k,u=new k,f=new Te,d=new Te,g=new Te,_=new k,m=new k;function p(C,M,v){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[C].add(_),a[M].add(_),a[v].add(_),c[C].add(m),c[M].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){let v=b[C],E=v.start,I=v.count;for(let U=E,D=E+I;U<D;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new k,x=new k,w=new k,S=new k;function A(C){w.fromBufferAttribute(s,C),S.copy(w);let M=a[C];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(S,M);let E=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,E)}for(let C=0,M=b.length;C<M;++C){let v=b[C],E=v.start,I=v.count;for(let U=E,D=E+I;U<D;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new cn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sh=new xt,Di=new ur,ao=new bi,rh=new k,lo=new k,co=new k,ho=new k,Cl=new k,uo=new k,oh=new k,fo=new k,Ht=class extends Vt{constructor(e=new yn,t=new dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Cl.fromBufferAttribute(u,e),o?uo.addScaledVector(Cl,h):uo.addScaledVector(Cl.sub(t),h))}t.add(uo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(ao.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ao,rh)===null||Di.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),Di.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,w=y;x<w;x+=3){let S=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);s=po(this,p,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=po(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=b,w=y;x<w;x+=3){let S=x,A=x+1,C=x+2;s=po(this,p,e,n,l,h,u,S,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let b=m,y=m+1,x=m+2;s=po(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function tf(i,e,t,n,s,r,o,a){let c;if(e.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===On,a),c===null)return null;fo.copy(a),fo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fo);return l<t.near||l>t.far?null:{distance:l,point:fo.clone(),object:i}}function po(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,co),i.getVertexPosition(l,ho);let h=tf(i,e,t,n,lo,co,ho,oh);if(h){let u=new k;_i.getBarycoord(oh,lo,co,ho,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,c,l,u,new Te)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,c,l,u,new Te)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};_i.getNormal(lo,co,ho,f.normal),h.face=f,h.barycoord=u}return h}var Ts=class i extends yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function g(_,m,p,b,y,x,w,S,A,C,M){let v=x/A,E=w/C,I=x/2,U=w/2,D=S/2,O=A+1,N=C+1,B=0,F=0,W=new k;for(let ee=0;ee<N;ee++){let se=ee*E-U;for(let le=0;le<O;le++){let ge=le*v-I;W[_]=ge*b,W[m]=se*y,W[p]=D,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(le/A),u.push(1-ee/C),B+=1}}for(let ee=0;ee<C;ee++)for(let se=0;se<A;se++){let le=f+se+O*ee,ge=f+se+O*(ee+1),Oe=f+(se+1)+O*(ee+1),Le=f+(se+1)+O*ee;c.push(le,ge,Le),c.push(ge,Oe,Le),F+=6}a.addGroup(d,F,M),d+=F,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Ji(i[t]);for(let s in n)e[s]=n[s]}return e}function nf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var au={clone:Ji,merge:Kt},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ji(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new k,ah=new Te,lh=new Te,Jt=class extends mr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,ah,lh),t.subVectors(lh,ah)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xs=-90,_s=1,Io=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(xs,_s,e,t);s.layers=this.layers,this.add(s);let r=new Jt(xs,_s,e,t);r.layers=this.layers,this.add(r);let o=new Jt(xs,_s,e,t);o.layers=this.layers,this.add(o);let a=new Jt(xs,_s,e,t);a.layers=this.layers,this.add(a);let c=new Jt(xs,_s,e,t);c.layers=this.layers,this.add(c);let l=new Jt(xs,_s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gr=class extends nn{constructor(e=[],t=Yi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Po=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ts(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:li});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===In&&(t.minFilter=tn),new Io(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ti=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(of)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _r=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oi=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=hn,h=hn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new xt,ch=new xt,mo=[],hh=new Wn,af=new xt,tr=new Ht,nr=new bi,vr=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,af)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),hh.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),nr.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),ch.multiplyMatrices(n,ys),tr.matrixWorld=ch,tr.raycast(e,mo);for(let o=0,a=mo.length;o<a;o++){let c=mo[o];c.instanceId=r,c.object=this,t.push(c)}mo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,Ns,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new k,lf=new k,cf=new tt,Hn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rl.subVectors(n,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cf.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new bi,hf=new Te(.5,.5),go=new k,As=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,d-h,p-g,w-b).normalize(),s[1].setComponents(l+o,d+h,p+g,w+b).normalize(),s[2].setComponents(l+a,d+u,p+_,w+y).normalize(),s[3].setComponents(l-a,d-u,p-_,w-y).normalize(),n)s[4].setComponents(c,f,m,x).normalize(),s[5].setComponents(l-c,d-f,p-m,w-x).normalize();else if(s[4].setComponents(l-c,d-f,p-m,w-x).normalize(),t===Fn)s[5].setComponents(l+c,d+f,p+m,w+x).normalize();else if(t===lr)s[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=hf.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(go.x=s.normal.x>0?e.max.x:e.min.x,go.y=s.normal.y>0?e.max.y:e.min.y,go.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bi=class extends nn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ki=class extends nn{constructor(e,t,n=qn,s,r,o,a=hn,c=hn,l,h=bs,u=1){if(h!==bs&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},br=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Lo=class i extends yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(r.slice(),3)),this.setAttribute("uv",new At(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new k,x=new k,w=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],x),d(t[S+2],w),c(y,x,w,b)}function c(b,y,x,w){let S=w+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let M=b.clone().lerp(x,C/S),v=y.clone().lerp(x,C/S),E=S-C;for(let I=0;I<=E;I++)I===0&&C===S?A[C][I]=M:A[C][I]=M.clone().lerp(v,I/E)}for(let C=0;C<S;C++)for(let M=0;M<2*(S-C)-1;M++){let v=Math.floor(M/2);M%2===0?(f(A[C][v+1]),f(A[C+1][v]),f(A[C][v])):(f(A[C][v+1]),f(A[C+1][v+1]),f(A[C+1][v]))}}function l(b){let y=new k;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(b),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let b=new k;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let x=m(b)/2/Math.PI+.5,w=p(b)/Math.PI+.5;o.push(x,1-w)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],x=o[b+2],w=o[b+4],S=Math.max(y,x,w),A=Math.min(y,x,w);S>.9&&A<.1&&(y<.2&&(o[b+0]+=1),x<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){let x=b*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let b=new k,y=new k,x=new k,w=new k,S=new Te,A=new Te,C=new Te;for(let M=0,v=0;M<r.length;M+=9,v+=6){b.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),C.set(o[v+4],o[v+5]),w.copy(b).add(y).add(x).divideScalar(3);let E=m(w);_(S,v+0,b,E),_(A,v+2,y,E),_(C,v+4,x,E)}}function _(b,y,x,w){w<0&&b.x===1&&(o[y]=b.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Te:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,c=new xt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Do=class extends Cs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xo=new k,Il=new dc,Pl=new dc,Ll=new dc,Si=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(xo.subVectors(s[0],s[1]).add(s[0]),l=xo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Il.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Pl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Il.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Pl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Il.calc(c),Pl.calc(c),Ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function uf(i,e){let t=1-i;return t*t*e}function df(i,e){return 2*(1-i)*i*e}function ff(i,e){return i*i*e}function sr(i,e,t,n){return uf(i,e)+df(i,t)+ff(i,n)}function pf(i,e){let t=1-i;return t*t*t*e}function mf(i,e){let t=1-i;return 3*t*t*i*e}function gf(i,e){return 3*(1-i)*i*i*e}function xf(i,e){return i*i*i*e}function rr(i,e,t,n,s){return pf(i,e)+mf(i,t)+gf(i,n)+xf(i,s)}var Mr=class extends vn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(e,s.x,r.x,o.x,a.x),rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends vn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(e,s.x,r.x,o.x,a.x),rr(e,s.y,r.y,o.y,a.y),rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends vn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends vn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends vn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,s.x,r.x,o.x),sr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends vn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(sr(e,s.x,r.x,o.x),sr(e,s.y,r.y,o.y),sr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(uh(a,c.x,l.x,h.x,u.x),uh(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:Si,CubicBezierCurve:Mr,CubicBezierCurve3:Uo,EllipseCurve:Cs,LineCurve:Sr,LineCurve3:No,QuadraticBezierCurve:wr,QuadraticBezierCurve3:Fo,SplineCurve:Tr}),Oo=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bl[s.type]().fromJSON(s))}return this}},Er=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Sr(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wr(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Mr(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Cs(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rs=class extends Er{constructor(e){super(e),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Er().fromJSON(s))}return this}};function _f(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lu(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Sf(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ar(r,o,t,a,c,l,0),o}function lu(i,e,t,n,s){let r;if(s===Uf(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=dh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=dh(o/n|0,i[o],i[o+1],r);return r&&Is(r,r.next)&&(Rr(r),r=r.next),r}function Vi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Is(t,t.next)||It(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ar(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Cf(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?vf(i,n,s,r):yf(i)){e.push(c.i,i.i,l.i),Rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=bf(Vi(i),e),Ar(i,e,t,n,s,r,2)):o===2&&Mf(i,e,t,n,s,r):Ar(Vi(i),e,t,n,s,r,1);break}}}function yf(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ir(s,a,r,c,o,l,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vf(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=kl(d,g,e,t,n),b=kl(_,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ir(a,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ir(a,h,c,u,l,f,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ir(a,h,c,u,l,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ir(a,h,c,u,l,f,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function bf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Is(n,s)&&hu(n,t,t.next,s)&&Cr(n,s)&&Cr(s,n)&&(e.push(n.i,t.i,s.i),Rr(t),Rr(t.next),t=i=s),t=t.next}while(t!==i);return Vi(t)}function Mf(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pf(o,a)){let c=uu(o,a);o=Vi(o,o.next),c=Vi(c,c.next),Ar(o,e,t,n,s,r,0),Ar(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sf(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=lu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(If(l))}s.sort(wf);for(let r=0;r<s.length;r++)t=Tf(s[r],t);return t}function wf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tf(i,e){let t=Ef(i,e);if(!t)return e;let n=uu(t,i);return Vi(n,n.next),Vi(t,t.next)}function Ef(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Is(i,t))return t;do{if(Is(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Cr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Af(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Af(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Cf(i,e,t,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rf(s)}function Rf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function If(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cu(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ir(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cu(i,e,t,n,s,r,o,a)}function Pf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lf(i,e)&&(Cr(i,e)&&Cr(e,i)&&Df(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Is(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Is(i,e){return i.x===e.x&&i.y===e.y}function hu(i,e,t,n){let s=yo(It(i,e,t)),r=yo(It(i,e,n)),o=yo(It(t,n,i)),a=yo(It(t,n,e));return!!(s!==r&&o!==a||s===0&&_o(i,t,e)||r===0&&_o(i,n,e)||o===0&&_o(t,i,n)||a===0&&_o(t,e,n))}function _o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yo(i){return i>0?1:i<0?-1:0}function Lf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Df(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uu(i,e){let t=Vl(i.i,i.x,i.y),n=Vl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dh(i,e,t,n){let s=Vl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uf(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hl=class{static triangulate(e,t,n=2){return _f(e,t,n)}},Fi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fh(e),ph(n,e);let o=e.length;t.forEach(fh);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,ph(n,t[c]);let a=Hl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ph(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ir=class i extends yn{constructor(e=new Rs([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Nf,y,x=!1,w,S,A,C;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,w=p.computeFrenetFrames(h,!1),S=new k,A=new k,C=new k),f||(m=0,d=0,g=0,_=0);let M=a.extractPoints(l),v=M.shape,E=M.holes;if(!Fi.isClockWise(v)){v=v.reverse();for(let re=0,j=E.length;re<j;re++){let J=E[re];Fi.isClockWise(J)&&(E[re]=J.reverse())}}function U(re){let J=10000000000000001e-36,Q=re[0];for(let me=1;me<=re.length;me++){let pe=me%re.length,de=re[pe],Je=de.x-Q.x,$e=de.y-Q.y,P=Je*Je+$e*$e,T=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(Q.x),Math.abs(Q.y)),G=J*T*T;if(P<=G){re.splice(pe,1),me--;continue}Q=de}}U(v),E.forEach(U);let D=E.length,O=v;for(let re=0;re<D;re++){let j=E[re];v=v.concat(j)}function N(re,j,J){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(j,J)}let B=v.length;function F(re,j,J){let Q,me,pe,de=re.x-j.x,Je=re.y-j.y,$e=J.x-re.x,P=J.y-re.y,T=de*de+Je*Je,G=de*P-Je*$e;if(Math.abs(G)>Number.EPSILON){let K=Math.sqrt(T),ue=Math.sqrt($e*$e+P*P),te=j.x-Je/K,Ee=j.y+de/K,ve=J.x-P/ue,ke=J.y+$e/ue,Ve=((ve-te)*P-(ke-Ee)*$e)/(de*P-Je*$e);Q=te+de*Ve-re.x,me=Ee+Je*Ve-re.y;let _e=Q*Q+me*me;if(_e<=2)return new Te(Q,me);pe=Math.sqrt(_e/2)}else{let K=!1;de>Number.EPSILON?$e>Number.EPSILON&&(K=!0):de<-Number.EPSILON?$e<-Number.EPSILON&&(K=!0):Math.sign(Je)===Math.sign(P)&&(K=!0),K?(Q=-Je,me=de,pe=Math.sqrt(T)):(Q=de,me=Je,pe=Math.sqrt(T/2))}return new Te(Q/pe,me/pe)}let W=[];for(let re=0,j=O.length,J=j-1,Q=re+1;re<j;re++,J++,Q++)J===j&&(J=0),Q===j&&(Q=0),W[re]=F(O[re],O[J],O[Q]);let ee=[],se,le=W.concat();for(let re=0,j=D;re<j;re++){let J=E[re];se=[];for(let Q=0,me=J.length,pe=me-1,de=Q+1;Q<me;Q++,pe++,de++)pe===me&&(pe=0),de===me&&(de=0),se[Q]=F(J[Q],J[pe],J[de]);ee.push(se),le=le.concat(se)}let ge;if(m===0)ge=Fi.triangulateShape(O,E);else{let re=[],j=[];for(let J=0;J<m;J++){let Q=J/m,me=d*Math.cos(Q*Math.PI/2),pe=g*Math.sin(Q*Math.PI/2)+_;for(let de=0,Je=O.length;de<Je;de++){let $e=N(O[de],W[de],pe);ye($e.x,$e.y,-me),Q===0&&re.push($e)}for(let de=0,Je=D;de<Je;de++){let $e=E[de];se=ee[de];let P=[];for(let T=0,G=$e.length;T<G;T++){let K=N($e[T],se[T],pe);ye(K.x,K.y,-me),Q===0&&P.push(K)}Q===0&&j.push(P)}}ge=Fi.triangulateShape(re,j)}let Oe=ge.length,Le=g+_;for(let re=0;re<B;re++){let j=f?N(v[re],le[re],Le):v[re];x?(A.copy(w.normals[0]).multiplyScalar(j.x),S.copy(w.binormals[0]).multiplyScalar(j.y),C.copy(y[0]).add(A).add(S),ye(C.x,C.y,C.z)):ye(j.x,j.y,0)}for(let re=1;re<=h;re++)for(let j=0;j<B;j++){let J=f?N(v[j],le[j],Le):v[j];x?(A.copy(w.normals[re]).multiplyScalar(J.x),S.copy(w.binormals[re]).multiplyScalar(J.y),C.copy(y[re]).add(A).add(S),ye(C.x,C.y,C.z)):ye(J.x,J.y,u/h*re)}for(let re=m-1;re>=0;re--){let j=re/m,J=d*Math.cos(j*Math.PI/2),Q=g*Math.sin(j*Math.PI/2)+_;for(let me=0,pe=O.length;me<pe;me++){let de=N(O[me],W[me],Q);ye(de.x,de.y,u+J)}for(let me=0,pe=E.length;me<pe;me++){let de=E[me];se=ee[me];for(let Je=0,$e=de.length;Je<$e;Je++){let P=N(de[Je],se[Je],Q);x?ye(P.x,P.y+y[h-1].y,y[h-1].x+J):ye(P.x,P.y,u+J)}}}X(),oe();function X(){let re=s.length/3;if(f){let j=0,J=B*j;for(let Q=0;Q<Oe;Q++){let me=ge[Q];Se(me[2]+J,me[1]+J,me[0]+J)}j=h+m*2,J=B*j;for(let Q=0;Q<Oe;Q++){let me=ge[Q];Se(me[0]+J,me[1]+J,me[2]+J)}}else{for(let j=0;j<Oe;j++){let J=ge[j];Se(J[2],J[1],J[0])}for(let j=0;j<Oe;j++){let J=ge[j];Se(J[0]+B*h,J[1]+B*h,J[2]+B*h)}}n.addGroup(re,s.length/3-re,0)}function oe(){let re=s.length/3,j=0;ae(O,j),j+=O.length;for(let J=0,Q=E.length;J<Q;J++){let me=E[J];ae(me,j),j+=me.length}n.addGroup(re,s.length/3-re,1)}function ae(re,j){let J=re.length;for(;--J>=0;){let Q=J,me=J-1;me<0&&(me=re.length-1);for(let pe=0,de=h+m*2;pe<de;pe++){let Je=B*pe,$e=B*(pe+1),P=j+Q+Je,T=j+me+Je,G=j+me+$e,K=j+Q+$e;we(P,T,G,K)}}}function ye(re,j,J){c.push(re),c.push(j),c.push(J)}function Se(re,j,J){Be(re),Be(j),Be(J);let Q=s.length/3,me=b.generateTopUV(n,s,Q-3,Q-2,Q-1);L(me[0]),L(me[1]),L(me[2])}function we(re,j,J,Q){Be(re),Be(j),Be(Q),Be(j),Be(J),Be(Q);let me=s.length/3,pe=b.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);L(pe[0]),L(pe[1]),L(pe[3]),L(pe[1]),L(pe[2]),L(pe[3])}function Be(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function L(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ff(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,e.options)}},Nf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,c),new Te(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Te(o,1-c),new Te(l,1-u),new Te(f,1-g),new Te(_,1-p)]:[new Te(a,1-c),new Te(h,1-u),new Te(d,1-g),new Te(m,1-p)]}};function Ff(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Pr=class i extends Lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Hi=class i extends yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-b,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let y=b+l*p,x=b+l*(p+1),w=b+1+l*(p+1),S=b+1+l*p;d.push(y,x,S),d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gi=class i extends yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let b=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+x,1-y),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let y=h[p][b+1],x=h[p][b],w=h[p+1][b],S=h[p+1][b+1];(p!==0||o>0)&&d.push(y,x,S),(p!==n-1||c<Math.PI)&&d.push(x,w,S)}this.setIndex(d),this.setAttribute("position",new At(g,3)),this.setAttribute("normal",new At(_,3)),this.setAttribute("uv",new At(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zo=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Nl:r=e,a=2*t-n;break;case Fl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Nl:o=e,c=2*n-t;break;case Fl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,b=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*_+.5*g,x=d*m-d*_;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+b*o[l+w]+y*o[c+w]+x*o[u+w];return r}},Vo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ho=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Of(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=To;var wi=class extends Mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=or;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="color";var Wo=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="number";var Xo=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lr=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=or;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},du=new Yo,Zo=class{constructor(e){this.manager=e!==void 0?e:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ur=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Dl=new xt,mh=new k,gh=new k,Gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xi=class extends mr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends Gl{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qi=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jo=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fc="\\[\\]\\.:\\/",zf=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",Bf="[^"+fc.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",pc),Vf=/(WCOD+)?/.source.replace("WCOD",Bf),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Wf=new RegExp("^"+kf+Vf+Hf+Gf+"$"),Xf=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zf,"")}static parseTrackName(e){let t=Wf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Xl;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);var xh=new xt,ai=class{constructor(e,t,n=0,s=1/0){this.ray=new ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,n=[]){return ql(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,n,t);return n.sort(_h),n}};function _h(i,e){return i.distance-e.distance}function ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ql(r[o],e,t,!0)}}function mc(i,e,t,n){let s=qf(n);switch(t){case sc:return i*e;case Ns:return i*e/s.components*s.byteLength;case ha:return i*e/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case ua:return i*e*2/s.components*s.byteLength;case rc:return i*e*3/s.components*s.byteLength;case $t:return i*e*4/s.components*s.byteLength;case da:return i*e*4/s.components*s.byteLength;case Or:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(e,8)/4;case fa:case ma:return Math.max(i,8)*Math.max(e,8)/2;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Da:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Na:case Fa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oa:case za:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qf(i){switch(i){case Sn:case ec:return{byteLength:1,components:1};case Ls:case tc:case Ei:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case qn:case aa:case wn:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Fu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_p=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,tg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ng=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Eg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ag=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:Jf,alphahash_pars_fragment:$f,alphamap_fragment:Kf,alphamap_pars_fragment:jf,alphatest_fragment:Qf,alphatest_pars_fragment:ep,aomap_fragment:tp,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:op,bsdfs:ap,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:vp,displacementmap_pars_vertex:bp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ep,envmap_fragment:Ap,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Pp,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Bp,lights_pars_begin:kp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:qp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:$p,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:em,map_fragment:tm,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:om,morphinstance_vertex:am,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:dm,normal_fragment_maps:fm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:vm,iridescence_pars_fragment:bm,opaque_fragment:Mm,packing:Sm,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Pm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:zm,specularmap_pars_fragment:Bm,tonemapping_fragment:km,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Jm,backgroundCube_vert:$m,backgroundCube_frag:Km,cube_vert:jm,cube_frag:Qm,depth_vert:eg,depth_frag:tg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:og,linedashed_frag:ag,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:xg,meshphysical_vert:_g,meshphysical_frag:yg,meshtoon_vert:vg,meshtoon_frag:bg,points_vert:Mg,points_frag:Sg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Eg,sprite_frag:Ag},Ce={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Yn={basic:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new it(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Kt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Kt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Kt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new it(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Kt([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Kt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Kt([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Kt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Kt([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Kt([Ce.common,Ce.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Kt([Ce.lights,Ce.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yn.physical={uniforms:Kt([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Va={r:0,b:0,g:0},$i=new zn,Cg=new xt;function Rg(i,e,t,n,s,r,o){let a=new it(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,w=g(y);w===null?p(a,c):w&&w.isColor&&(p(w,1),x=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===Nr)?(h===void 0&&(h=new Ht(new Ts(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Ji(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(x.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler($i)),h.material.toneMapped=ht.getTransfer(w.colorSpace)!==_t,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Ht(new Hi(2,2),new un({name:"BackgroundMaterial",uniforms:Ji(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(w.colorSpace)!==_t,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Va,uc(i)),n.buffers.color.setClear(Va.r,Va.g,Va.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:b}}function Ig(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,E,I,U,D){let O=!1,N=u(U,I,E);r!==N&&(r=N,l(r.object)),O=d(v,U,I,D),O&&g(v,U,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(v,E,I,U),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,E,I){let U=I.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let O=D[E.id];O===void 0&&(O={},D[E.id]=O);let N=O[U];return N===void 0&&(N=f(c()),O[U]=N),N}function f(v){let E=[],I=[],U=[];for(let D=0;D<t;D++)E[D]=0,I[D]=0,U[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:I,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,E,I,U){let D=r.attributes,O=E.attributes,N=0,B=I.getAttributes();for(let F in B)if(B[F].location>=0){let ee=D[F],se=O[F];if(se===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(se=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(se=v.instanceColor)),ee===void 0||ee.attribute!==se||se&&ee.data!==se.data)return!0;N++}return r.attributesNum!==N||r.index!==U}function g(v,E,I,U){let D={},O=E.attributes,N=0,B=I.getAttributes();for(let F in B)if(B[F].location>=0){let ee=O[F];ee===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor));let se={};se.attribute=ee,ee&&ee.data&&(se.data=ee.data),D[F]=se,N++}r.attributes=D,r.attributesNum=N,r.index=U}function _(){let v=r.newAttributes;for(let E=0,I=v.length;E<I;E++)v[E]=0}function m(v){p(v,0)}function p(v,E){let I=r.newAttributes,U=r.enabledAttributes,D=r.attributeDivisors;I[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),D[v]!==E&&(i.vertexAttribDivisor(v,E),D[v]=E)}function b(){let v=r.newAttributes,E=r.enabledAttributes;for(let I=0,U=E.length;I<U;I++)E[I]!==v[I]&&(i.disableVertexAttribArray(I),E[I]=0)}function y(v,E,I,U,D,O,N){N===!0?i.vertexAttribIPointer(v,E,I,D,O):i.vertexAttribPointer(v,E,I,U,D,O)}function x(v,E,I,U){_();let D=U.attributes,O=I.getAttributes(),N=E.defaultAttributeValues;for(let B in O){let F=O[B];if(F.location>=0){let W=D[B];if(W===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){let ee=W.normalized,se=W.itemSize,le=e.get(W);if(le===void 0)continue;let ge=le.buffer,Oe=le.type,Le=le.bytesPerElement,X=Oe===i.INT||Oe===i.UNSIGNED_INT||W.gpuType===aa;if(W.isInterleavedBufferAttribute){let oe=W.data,ae=oe.stride,ye=W.offset;if(oe.isInstancedInterleavedBuffer){for(let Se=0;Se<F.locationSize;Se++)p(F.location+Se,oe.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Se=0;Se<F.locationSize;Se++)m(F.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let Se=0;Se<F.locationSize;Se++)y(F.location+Se,se/F.locationSize,Oe,ee,ae*Le,(ye+se/F.locationSize*Se)*Le,X)}else{if(W.isInstancedBufferAttribute){for(let oe=0;oe<F.locationSize;oe++)p(F.location+oe,W.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let oe=0;oe<F.locationSize;oe++)m(F.location+oe);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let oe=0;oe<F.locationSize;oe++)y(F.location+oe,se/F.locationSize,Oe,ee,se*Le,se/F.locationSize*oe*Le,X)}}else if(N!==void 0){let ee=N[B];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(F.location,ee);break;case 3:i.vertexAttrib3fv(F.location,ee);break;case 4:i.vertexAttrib4fv(F.location,ee);break;default:i.vertexAttrib1fv(F.location,ee)}}}}b()}function w(){C();for(let v in n){let E=n[v];for(let I in E){let U=E[I];for(let D in U)h(U[D].object),delete U[D];delete E[I]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let I in E){let U=E[I];for(let D in U)h(U[D].object),delete U[D];delete E[I]}delete n[v.id]}function A(v){for(let E in n){let I=n[E];if(I[v.id]===void 0)continue;let U=I[v.id];for(let D in U)h(U[D].object),delete U[D];delete I[v.id]}}function C(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Pg(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$t&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function Dg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,y=b*4,x=p.clippingState||null;c.value=x,x=h(g,f,y,d);for(let w=0;w!==y;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ug(i){let e=new WeakMap;function t(o,a){return a===Ps?o.mapping=Yi:a===ra&&(o.mapping=Zi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ps||a===ra)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Po(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zs=4,fu=[.125,.215,.35,.446,.526,.582],Qi=20,gc=new Xi,pu=new it,xc=null,_c=0,yc=0,vc=!1,ji=(1+Math.sqrt(5))/2,Os=1/ji,mu=[new k(-ji,Os,0),new k(ji,Os,0),new k(-Os,0,ji),new k(Os,0,ji),new k(0,ji,-Os),new k(0,ji,Os),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ng=new k,ks=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ng}=r;xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,_c,yc),this._renderer.xr.enabled=vc,e.scissorTest=!1,Ha(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),_c=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),vc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Ei,format:$t,colorSpace:ii,depthBuffer:!1},s=gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fg(r)),this._blurMaterial=Og(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,s,r){let c=new Jt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(pu),u.toneMapping=ci,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new dr({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),m=new Ht(new Ts,_),p=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(pu),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Ha(s,x*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Yi||e.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ha(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mu[(s-r-1)%mu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Qi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Qi;m>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qi}`);let p=[],b=0;for(let A=0;A<Qi;++A){let C=A/_,M=Math.exp(-C*C/2);p.push(M),A===0?b+=M:A<m&&(b+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let x=this._sizeLods[s],w=3*x*(s>y-zs?s-y+zs:0),S=4*(this._cubeSize-x);Ha(t,w,S,3*x,2*x),c.setRenderTarget(t),c.render(u,gc)}};function Fg(i){let e=[],t=[],n=[],s=i,r=i-zs+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-zs?c=fu[o-i+zs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,C=S>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];b.set(M,_*g*S),y.set(f,m*g*S);let v=[S,S,S,S,S,S];x.set(v,p*g*S)}let w=new yn;w.setAttribute("position",new cn(b,_)),w.setAttribute("uv",new cn(y,m)),w.setAttribute("faceIndex",new cn(x,p)),e.push(w),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gu(i,e,t){let n=new _n(i,e,t);return n.texture.mapping=Nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ha(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Og(i,e,t){let n=new Float32Array(Qi),s=new k(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function xu(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function _u(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function zg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ps||c===ra,h=c===Yi||c===Zi;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ks(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ks(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let y=0,x=b.length;y<x;y+=3){let w=b[y+0],S=b[y+1],A=b[y+2];f.push(w,S,S,A,A,w)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let w=y+0,S=y+1,A=y+2;f.push(w,S,S,A,A,w)}}else return;let m=new(hc(f)?pr:fr)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Vg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gg(i,e,t){let n=new WeakMap,s=new bt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),A=new hr(S,x,w,u);A.type=wn,A.needsUpdate=!0;let C=y*4;for(let v=0;v<u;v++){let E=m[v],I=p[v],U=b[v],D=x*w*4*v;for(let O=0;O<E.count;O++){let N=O*C;d===!0&&(s.fromBufferAttribute(E,O),S[D+N+0]=s.x,S[D+N+1]=s.y,S[D+N+2]=s.z,S[D+N+3]=0),g===!0&&(s.fromBufferAttribute(I,O),S[D+N+4]=s.x,S[D+N+5]=s.y,S[D+N+6]=s.z,S[D+N+7]=0),_===!0&&(s.fromBufferAttribute(U,O),S[D+N+8]=s.x,S[D+N+9]=s.y,S[D+N+10]=s.z,S[D+N+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Te(x,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Wg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Ou=new nn,yu=new ki(1,1),zu=new hr,Bu=new Ro,ku=new gr,vu=[],bu=[],Mu=new Float32Array(16),Su=new Float32Array(9),wu=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xa(i,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Xg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),zt(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),zt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),zt(t,n)}}function jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function n0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yu.compareFunction=lc,r=yu):r=Ou,t.setTexture2D(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bu,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ku,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zu,s)}function h0(i){switch(i){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return Kg;case 5124:case 35670:return jg;case 35667:case 35671:return Qg;case 35668:case 35672:return e0;case 35669:case 35673:return t0;case 5125:return n0;case 36294:return i0;case 36295:return s0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return o0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return c0}}function u0(i,e){i.uniform1fv(this.addr,e)}function d0(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function f0(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function p0(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function m0(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g0(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x0(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _0(i,e){i.uniform1iv(this.addr,e)}function y0(i,e){i.uniform2iv(this.addr,e)}function v0(i,e){i.uniform3iv(this.addr,e)}function b0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function w0(i,e){i.uniform3uiv(this.addr,e)}function T0(i,e){i.uniform4uiv(this.addr,e)}function E0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Ou,r[o])}function A0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bu,r[o])}function C0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ku,r[o])}function R0(i,e,t){let n=this.cache,s=e.length,r=Xa(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zu,r[o])}function I0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return y0;case 35668:case 35672:return v0;case 35669:case 35673:return b0;case 5125:return M0;case 36294:return S0;case 36295:return w0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h0(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I0(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Tu(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),o=bc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Tu(t,l===void 0?new Mc(a,i,e):new Sc(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new wc(a),Tu(t,u)),t=u}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);P0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Eu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var L0=37297,D0=0;function U0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Au=new tt;function N0(i){ht._getMatrix(Au,ht.workingColorSpace,i);let e=`mat3( ${Au.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+U0(i.getShaderSource(e),a)}else return r}function F0(i,e){let t=N0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function O0(i,e){let t;switch(e){case Vh:t="Linear";break;case Hh:t="Reinhard";break;case Gh:t="Cineon";break;case sa:t="ACESFilmic";break;case Xh:t="AgX";break;case qh:t="Neutral";break;case Wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ga=new k;function z0(){ht.getLuminanceCoefficients(Ga);let i=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function k0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function V0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vr(i){return i!==""}function Ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(H0,W0)}var G0=new Map;function W0(i,e){let t=st[e];if(t===void 0){let n=G0.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tc(t)}var X0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(X0,q0)}function q0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Y0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$o?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Z0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yi:case Zi:e="ENVMAP_TYPE_CUBE";break;case Nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zi&&(e="ENVMAP_MODE_REFRACTION"),e}function $0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:e="ENVMAP_BLENDING_MULTIPLY";break;case Bh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function K0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Y0(t),l=Z0(t),h=J0(t),u=$0(t),f=K0(t),d=B0(t),g=k0(r),_=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?st.tonemapping_pars_fragment:"",t.toneMapping!==ci?O0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,F0("linearToOutputTexel",t.outputColorSpace),z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),o=Tc(o),o=Ru(o,t),o=Iu(o,t),a=Tc(a),a=Ru(a,t),a=Iu(a,t),o=Pu(o),a=Pu(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+m+o,x=b+p+a,w=Eu(s,s.VERTEX_SHADER,y),S=Eu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(S)||"",O=I.trim(),N=U.trim(),B=D.trim(),F=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,S);else{let ee=Cu(s,w,"vertex"),se=Cu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+ee+`
`+se)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||B==="")&&(W=!1);W&&(E.diagnostics={runnable:F,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(w),s.deleteShader(S),C=new Bs(s,_),M=V0(s,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,L0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=D0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}var Q0=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=Q0++,this.code=e,this.usedTimes=0}};function ex(i,e,t,n,s,r,o){let a=new ws,c=new Ec,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,E,I,U){let D=I.fog,O=U.geometry,N=M.isMeshStandardMaterial?I.environment:null,B=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),F=B&&B.mapping===Nr?B.image.height:null,W=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,se=ee!==void 0?ee.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let ge,Oe,Le,X;if(W){let dt=Yn[W];ge=dt.vertexShader,Oe=dt.fragmentShader}else ge=M.vertexShader,Oe=M.fragmentShader,c.update(M),Le=c.getVertexShaderID(M),X=c.getFragmentShaderID(M);let oe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ye=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,we=!!M.map,Be=!!M.matcap,L=!!B,re=!!M.aoMap,j=!!M.lightMap,J=!!M.bumpMap,Q=!!M.normalMap,me=!!M.displacementMap,pe=!!M.emissiveMap,de=!!M.metalnessMap,Je=!!M.roughnessMap,$e=M.anisotropy>0,P=M.clearcoat>0,T=M.dispersion>0,G=M.iridescence>0,K=M.sheen>0,ue=M.transmission>0,te=$e&&!!M.anisotropyMap,Ee=P&&!!M.clearcoatMap,ve=P&&!!M.clearcoatNormalMap,ke=P&&!!M.clearcoatRoughnessMap,Ve=G&&!!M.iridescenceMap,_e=G&&!!M.iridescenceThicknessMap,Ae=K&&!!M.sheenColorMap,Xe=K&&!!M.sheenRoughnessMap,ne=!!M.specularMap,ie=!!M.specularColorMap,Pe=!!M.specularIntensityMap,z=ue&&!!M.transmissionMap,fe=ue&&!!M.thicknessMap,Me=!!M.gradientMap,Ue=!!M.alphaMap,xe=M.alphaTest>0,ce=!!M.alphaHash,He=!!M.extensions,je=ci;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(je=i.toneMapping);let yt={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:Oe,defines:M.defines,customVertexShaderID:Le,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:ye,instancingColor:ye&&U.instanceColor!==null,instancingMorph:ye&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ii,alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:Be,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:F,aoMap:re,lightMap:j,bumpMap:J,normalMap:Q,displacementMap:f&&me,emissiveMap:pe,normalMapObjectSpace:Q&&M.normalMapType===$h,normalMapTangentSpace:Q&&M.normalMapType===ac,metalnessMap:de,roughnessMap:Je,anisotropy:$e,anisotropyMap:te,clearcoat:P,clearcoatMap:Ee,clearcoatNormalMap:ve,clearcoatRoughnessMap:ke,dispersion:T,iridescence:G,iridescenceMap:Ve,iridescenceThicknessMap:_e,sheen:K,sheenColorMap:Ae,sheenRoughnessMap:Xe,specularMap:ne,specularColorMap:ie,specularIntensityMap:Pe,transmission:ue,transmissionMap:z,thicknessMap:fe,gradientMap:Me,opaque:M.transparent===!1&&M.blending===Oi&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:xe,alphaHash:ce,combine:M.combine,mapUv:we&&_(M.map.channel),aoMapUv:re&&_(M.aoMap.channel),lightMapUv:j&&_(M.lightMap.channel),bumpMapUv:J&&_(M.bumpMap.channel),normalMapUv:Q&&_(M.normalMap.channel),displacementMapUv:me&&_(M.displacementMap.channel),emissiveMapUv:pe&&_(M.emissiveMap.channel),metalnessMapUv:de&&_(M.metalnessMap.channel),roughnessMapUv:Je&&_(M.roughnessMap.channel),anisotropyMapUv:te&&_(M.anisotropyMap.channel),clearcoatMapUv:Ee&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(M.sheenRoughnessMap.channel),specularMapUv:ne&&_(M.specularMap.channel),specularColorMapUv:ie&&_(M.specularColorMap.channel),specularIntensityMapUv:Pe&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:Ue&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||$e),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(we||Ue),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:le,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:pe&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)v.push(E),v.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],E;if(v){let I=Yn[v];E=au.clone(I.uniforms)}else E=M.uniforms;return E}function w(M,v){let E;for(let I=0,U=h.length;I<U;I++){let D=h[I];if(D.cacheKey===v){E=D,++E.usedTimes;break}}return E===void 0&&(E=new j0(i,v,M,r),h.push(E)),E}function S(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function tx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Du(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||nx),n.length>1&&n.sort(f||Du),s.length>1&&s.sort(f||Du)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function ix(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Uu,i.set(n,[o])):s>=r.length?(o=new Uu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new it};break;case"SpotLight":t={position:new k,direction:new k,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function rx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ox=0;function ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lx(i){let e=new sx,t=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new xt,o=new xt;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,y=0,x=0,w=0,S=0,A=0;l.sort(ax);for(let M=0,v=l.length;M<v;M++){let E=l[M],I=E.color,U=E.intensity,D=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=I.r*U,u+=I.g*U,f+=I.b*U;else if(E.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(E.sh.coefficients[N],U);A++}else if(E.isDirectionalLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,F=t.get(E);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=E.shadow.matrix,b++}n.directional[d]=N,d++}else if(E.isSpotLight){let N=e.get(E);N.position.setFromMatrixPosition(E.matrixWorld),N.color.copy(I).multiplyScalar(U),N.distance=D,N.coneCos=Math.cos(E.angle),N.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),N.decay=E.decay,n.spot[_]=N;let B=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,B.updateMatrices(E),E.castShadow&&S++),n.spotLightMatrix[_]=B.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=O,x++}_++}else if(E.isRectAreaLight){let N=e.get(E);N.color.copy(I).multiplyScalar(U),N.halfWidth.set(E.width*.5,0,0),N.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=N,m++}else if(E.isPointLight){let N=e.get(E);if(N.color.copy(E.color).multiplyScalar(E.intensity),N.distance=E.distance,N.decay=E.decay,E.castShadow){let B=E.shadow,F=t.get(E);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=N,g++}else if(E.isHemisphereLight){let N=e.get(E);N.skyColor.copy(E.color).multiplyScalar(U),N.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=A,n.version=ox++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Nu(i){let e=new lx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function cx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nu(i),e.set(s,[a])):r>=o.length?(a=new Nu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dx(i,e,t){let n=new As,s=new Te,r=new Te,o=new bt,a=new zo({depthPacking:Jh}),c=new Bo,l={},h=t.maxTextureSize,u={[On]:sn,[sn]:On,[dn]:dn},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new yn;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zl;let p=this.type;this.render=function(S,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),I=i.state;I.setBlending(li),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=p!==Xn&&this.type===Xn,D=p===Xn&&this.type!==Xn;for(let O=0,N=S.length;O<N;O++){let B=S[O],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();if(s.multiply(W),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y)),F.map===null||U===!0||D===!0){let se=this.type!==Xn?{minFilter:hn,magFilter:hn}:{};F.map!==null&&F.map.dispose(),F.map=new _n(s.x,s.y,se),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ee=F.getViewportCount();for(let se=0;se<ee;se++){let le=F.getViewport(se);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),I.viewport(o),F.updateMatrices(B,se),n=F.getFrustum(),x(A,C,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===Xn&&b(F,C),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,E)};function b(S,A){let C=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _n(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,_,null)}function y(S,A,C,M){let v=null,E=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)v=E;else if(v=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=v.uuid,U=A.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let O=D[U];O===void 0&&(O=v.clone(),D[U]=O,A.addEventListener("dispose",w)),v=O}if(v.visible=A.visible,v.wireframe=A.wireframe,M===Xn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=C}return v}function x(S,A,C,M,v){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Xn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let U=e.update(S),D=S.material;if(Array.isArray(D)){let O=U.groups;for(let N=0,B=O.length;N<B;N++){let F=O[N],W=D[F.materialIndex];if(W&&W.visible){let ee=y(S,W,M,v);S.onBeforeShadow(i,S,A,C,U,ee,F),i.renderBufferDirect(C,null,U,ee,S,F),S.onAfterShadow(i,S,A,C,U,ee,F)}}}else if(D.visible){let O=y(S,D,M,v);S.onBeforeShadow(i,S,A,C,U,O,null),i.renderBufferDirect(C,null,U,O,S,null),S.onAfterShadow(i,S,A,C,U,O,null)}}let I=S.children;for(let U=0,D=I.length;U<D;U++)x(I[U],A,C,M,v)}function w(S){S.target.removeEventListener("dispose",w);for(let C in l){let M=l[C],v=S.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var fx={[Ko]:jo,[Qo]:na,[ea]:ia,[zi]:ta,[jo]:Ko,[na]:Qo,[ia]:ea,[ta]:zi};function px(i,e){function t(){let z=!1,fe=new bt,Me=null,Ue=new bt(0,0,0,0);return{setMask:function(xe){Me!==xe&&!z&&(i.colorMask(xe,xe,xe,xe),Me=xe)},setLocked:function(xe){z=xe},setClear:function(xe,ce,He,je,yt){yt===!0&&(xe*=je,ce*=je,He*=je),fe.set(xe,ce,He,je),Ue.equals(fe)===!1&&(i.clearColor(xe,ce,He,je),Ue.copy(fe))},reset:function(){z=!1,Me=null,Ue.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,Me=null,Ue=null,xe=null;return{setReversed:function(ce){if(fe!==ce){let He=e.get("EXT_clip_control");ce?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),fe=ce;let je=xe;xe=null,this.setClear(je)}},getReversed:function(){return fe},setTest:function(ce){ce?oe(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(ce){Me!==ce&&!z&&(i.depthMask(ce),Me=ce)},setFunc:function(ce){if(fe&&(ce=fx[ce]),Ue!==ce){switch(ce){case Ko:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=ce}},setLocked:function(ce){z=ce},setClear:function(ce){xe!==ce&&(fe&&(ce=1-ce),i.clearDepth(ce),xe=ce)},reset:function(){z=!1,Me=null,Ue=null,xe=null,fe=!1}}}function s(){let z=!1,fe=null,Me=null,Ue=null,xe=null,ce=null,He=null,je=null,yt=null;return{setTest:function(dt){z||(dt?oe(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!z&&(i.stencilMask(dt),fe=dt)},setFunc:function(dt,on,En){(Me!==dt||Ue!==on||xe!==En)&&(i.stencilFunc(dt,on,En),Me=dt,Ue=on,xe=En)},setOp:function(dt,on,En){(ce!==dt||He!==on||je!==En)&&(i.stencilOp(dt,on,En),ce=dt,He=on,je=En)},setLocked:function(dt){z=dt},setClear:function(dt){yt!==dt&&(i.clearStencil(dt),yt=dt)},reset:function(){z=!1,fe=null,Me=null,Ue=null,xe=null,ce=null,He=null,je=null,yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,y=null,x=null,w=null,S=null,A=new it(0,0,0),C=0,M=!1,v=null,E=null,I=null,U=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=B>=2);let W=null,ee={},se=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ge=new bt().fromArray(se),Oe=new bt().fromArray(le);function Le(z,fe,Me,Ue){let xe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(z,ce),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Me;He++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(fe+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ce}let X={};X[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(zi),J(!1),Q(Yl),oe(i.CULL_FACE),re(li);function oe(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ae(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ye(z,fe){return u[z]!==fe?(i.bindFramebuffer(z,fe),u[z]=fe,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function Se(z,fe){let Me=d,Ue=!1;if(z){Me=f.get(fe),Me===void 0&&(Me=[],f.set(fe,Me));let xe=z.textures;if(Me.length!==xe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,He=xe.length;ce<He;ce++)Me[ce]=i.COLOR_ATTACHMENT0+ce;Me.length=xe.length,Ue=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Me)}function we(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let Be={[vi]:i.FUNC_ADD,[Mh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};Be[wh]=i.MIN,Be[Th]=i.MAX;let L={[Eh]:i.ZERO,[Ah]:i.ONE,[Ch]:i.SRC_COLOR,[Mo]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[Dh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function re(z,fe,Me,Ue,xe,ce,He,je,yt,dt){if(z===li){_===!0&&(ae(i.BLEND),_=!1);return}if(_===!1&&(oe(i.BLEND),_=!0),z!==bh){if(z!==m||dt!==M){if((p!==vi||x!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,x=vi),dt)switch(z){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,y=null,w=null,S=null,A.set(0,0,0),C=0,m=z,M=dt}return}xe=xe||fe,ce=ce||Me,He=He||Ue,(fe!==p||xe!==x)&&(i.blendEquationSeparate(Be[fe],Be[xe]),p=fe,x=xe),(Me!==b||Ue!==y||ce!==w||He!==S)&&(i.blendFuncSeparate(L[Me],L[Ue],L[ce],L[He]),b=Me,y=Ue,w=ce,S=He),(je.equals(A)===!1||yt!==C)&&(i.blendColor(je.r,je.g,je.b,yt),A.copy(je),C=yt),m=z,M=!1}function j(z,fe){z.side===dn?ae(i.CULL_FACE):oe(i.CULL_FACE);let Me=z.side===sn;fe&&(Me=!Me),J(Me),z.blending===Oi&&z.transparent===!1?re(li):re(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ue=z.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function Q(z){z!==yh?(oe(i.CULL_FACE),z!==E&&(z===Yl?i.cullFace(i.BACK):z===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),E=z}function me(z){z!==I&&(N&&i.lineWidth(z),I=z)}function pe(z,fe,Me){z?(oe(i.POLYGON_OFFSET_FILL),(U!==fe||D!==Me)&&(i.polygonOffset(fe,Me),U=fe,D=Me)):ae(i.POLYGON_OFFSET_FILL)}function de(z){z?oe(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Je(z){z===void 0&&(z=i.TEXTURE0+O-1),W!==z&&(i.activeTexture(z),W=z)}function $e(z,fe,Me){Me===void 0&&(W===null?Me=i.TEXTURE0+O-1:Me=W);let Ue=ee[Me];Ue===void 0&&(Ue={type:void 0,texture:void 0},ee[Me]=Ue),(Ue.type!==z||Ue.texture!==fe)&&(W!==Me&&(i.activeTexture(Me),W=Me),i.bindTexture(z,fe||X[z]),Ue.type=z,Ue.texture=fe)}function P(){let z=ee[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(z){ge.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ge.copy(z))}function Xe(z){Oe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Oe.copy(z))}function ne(z,fe){let Me=l.get(fe);Me===void 0&&(Me=new WeakMap,l.set(fe,Me));let Ue=Me.get(z);Ue===void 0&&(Ue=i.getUniformBlockIndex(fe,z.name),Me.set(z,Ue))}function ie(z,fe){let Ue=l.get(fe).get(z);c.get(fe)!==Ue&&(i.uniformBlockBinding(fe,Ue,z.__bindingPointIndex),c.set(fe,Ue))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,ee={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,y=null,x=null,w=null,S=null,A=new it(0,0,0),C=0,M=!1,v=null,E=null,I=null,U=null,D=null,ge.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:ae,bindFramebuffer:ye,drawBuffers:Se,useProgram:we,setBlending:re,setMaterial:j,setFlipSided:J,setCullFace:Q,setLineWidth:me,setPolygonOffset:pe,setScissorTest:de,activeTexture:Je,bindTexture:$e,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:Ve,texImage3D:_e,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:ve,texStorage3D:ke,texSubImage2D:K,texSubImage3D:ue,compressedTexSubImage2D:te,compressedTexSubImage3D:Ee,scissor:Ae,viewport:Xe,reset:Pe}}function mx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):cr("canvas")}function _(P,T,G){let K=1,ue=$e(P);if((ue.width>G||ue.height>G)&&(K=G/Math.max(ue.width,ue.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let te=Math.floor(K*ue.width),Ee=Math.floor(K*ue.height);u===void 0&&(u=g(te,Ee));let ve=T?g(te,Ee):u;return ve.width=te,ve.height=Ee,ve.getContext("2d").drawImage(P,0,0,te,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+te+"x"+Ee+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,T,G,K,ue=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let te=T;if(T===i.RED&&(G===i.FLOAT&&(te=i.R32F),G===i.HALF_FLOAT&&(te=i.R16F),G===i.UNSIGNED_BYTE&&(te=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.R8UI),G===i.UNSIGNED_SHORT&&(te=i.R16UI),G===i.UNSIGNED_INT&&(te=i.R32UI),G===i.BYTE&&(te=i.R8I),G===i.SHORT&&(te=i.R16I),G===i.INT&&(te=i.R32I)),T===i.RG&&(G===i.FLOAT&&(te=i.RG32F),G===i.HALF_FLOAT&&(te=i.RG16F),G===i.UNSIGNED_BYTE&&(te=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RG8UI),G===i.UNSIGNED_SHORT&&(te=i.RG16UI),G===i.UNSIGNED_INT&&(te=i.RG32UI),G===i.BYTE&&(te=i.RG8I),G===i.SHORT&&(te=i.RG16I),G===i.INT&&(te=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGB8UI),G===i.UNSIGNED_SHORT&&(te=i.RGB16UI),G===i.UNSIGNED_INT&&(te=i.RGB32UI),G===i.BYTE&&(te=i.RGB8I),G===i.SHORT&&(te=i.RGB16I),G===i.INT&&(te=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),G===i.UNSIGNED_INT&&(te=i.RGBA32UI),G===i.BYTE&&(te=i.RGBA8I),G===i.SHORT&&(te=i.RGBA16I),G===i.INT&&(te=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),T===i.RGBA){let Ee=ue?ar:ht.getTransfer(K);G===i.FLOAT&&(te=i.RGBA32F),G===i.HALF_FLOAT&&(te=i.RGBA16F),G===i.UNSIGNED_BYTE&&(te=Ee===_t?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(P,T){let G;return P?T===null||T===qn||T===Ds?G=i.DEPTH24_STENCIL8:T===wn?G=i.DEPTH32F_STENCIL8:T===Ls&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qn||T===Ds?G=i.DEPTH_COMPONENT24:T===wn?G=i.DEPTH_COMPONENT32F:T===Ls&&(G=i.DEPTH_COMPONENT16),G}function w(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function S(P){let T=P.target;T.removeEventListener("dispose",S),C(T),T.isVideoTexture&&h.delete(T)}function A(P){let T=P.target;T.removeEventListener("dispose",A),v(T)}function C(P){let T=n.get(P);if(T.__webglInit===void 0)return;let G=P.source,K=f.get(G);if(K){let ue=K[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(P),Object.keys(K).length===0&&f.delete(G)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let G=P.source,K=f.get(G);delete K[T.__cacheKey],o.memory.textures--}function v(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ue=0;ue<T.__webglFramebuffer[K].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[K][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)i.deleteFramebuffer(T.__webglFramebuffer[K]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=P.textures;for(let K=0,ue=G.length;K<ue;K++){let te=n.get(G[K]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),o.memory.textures--),n.remove(G[K])}n.remove(P)}let E=0;function I(){E=0}function U(){let P=E;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),E+=1,P}function D(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function O(P,T){let G=n.get(P);if(P.isVideoTexture&&de(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function N(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function B(P,T){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){X(G,P,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function F(P,T){let G=n.get(P);if(P.version>0&&G.__version!==P.version){oe(G,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let W={[Gn]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},ee={[hn]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},se={[Kh]:i.NEVER,[iu]:i.ALWAYS,[jh]:i.LESS,[lc]:i.LEQUAL,[Qh]:i.EQUAL,[nu]:i.GEQUAL,[eu]:i.GREATER,[tu]:i.NOTEQUAL};function le(P,T){if(T.type===wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===oa||T.magFilter===Fr||T.magFilter===In||T.minFilter===tn||T.minFilter===oa||T.minFilter===Fr||T.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ee[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Fr&&T.minFilter!==In||T.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ge(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",S));let K=T.source,ue=f.get(K);ue===void 0&&(ue={},f.set(K,ue));let te=D(T);if(te!==P.__cacheKey){ue[te]===void 0&&(ue[te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ue[te].usedTimes++;let Ee=ue[P.__cacheKey];Ee!==void 0&&(ue[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(T)),P.__cacheKey=te,P.__webglTexture=ue[te].texture}return G}function Oe(P,T,G){return Math.floor(Math.floor(P/G)/T)}function Le(P,T,G,K){let te=P.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,K,T.data);else{te.sort((_e,Ae)=>_e.start-Ae.start);let Ee=0;for(let _e=1;_e<te.length;_e++){let Ae=te[Ee],Xe=te[_e],ne=Ae.start+Ae.count,ie=Oe(Xe.start,T.width,4),Pe=Oe(Ae.start,T.width,4);Xe.start<=ne+1&&ie===Pe&&Oe(Xe.start+Xe.count-1,T.width,4)===ie?Ae.count=Math.max(Ae.count,Xe.start+Xe.count-Ae.start):(++Ee,te[Ee]=Xe)}te.length=Ee+1;let ve=i.getParameter(i.UNPACK_ROW_LENGTH),ke=i.getParameter(i.UNPACK_SKIP_PIXELS),Ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let _e=0,Ae=te.length;_e<Ae;_e++){let Xe=te[_e],ne=Math.floor(Xe.start/4),ie=Math.ceil(Xe.count/4),Pe=ne%T.width,z=Math.floor(ne/T.width),fe=ie,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,Pe,z,fe,Me,G,K,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ve),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function X(P,T,G){let K=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=i.TEXTURE_3D);let ue=ge(P,T),te=T.source;t.bindTexture(K,P.__webglTexture,i.TEXTURE0+G);let Ee=n.get(te);if(te.version!==Ee.__version||ue===!0){t.activeTexture(i.TEXTURE0+G);let ve=ht.getPrimaries(ht.workingColorSpace),ke=T.colorSpace===hi?null:ht.getPrimaries(T.colorSpace),Ve=T.colorSpace===hi||ve===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let _e=_(T.image,!1,s.maxTextureSize);_e=Je(T,_e);let Ae=r.convert(T.format,T.colorSpace),Xe=r.convert(T.type),ne=y(T.internalFormat,Ae,Xe,T.colorSpace,T.isVideoTexture);le(K,T);let ie,Pe=T.mipmaps,z=T.isVideoTexture!==!0,fe=Ee.__version===void 0||ue===!0,Me=te.dataReady,Ue=w(T,_e);if(T.isDepthTexture)ne=x(T.format===Us,T.type),fe&&(z?t.texStorage2D(i.TEXTURE_2D,1,ne,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ne,_e.width,_e.height,0,Ae,Xe,null));else if(T.isDataTexture)if(Pe.length>0){z&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,Pe[0].width,Pe[0].height);for(let xe=0,ce=Pe.length;xe<ce;xe++)ie=Pe[xe],z?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Ae,Xe,ie.data):t.texImage2D(i.TEXTURE_2D,xe,ne,ie.width,ie.height,0,Ae,Xe,ie.data);T.generateMipmaps=!1}else z?(fe&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,_e.width,_e.height),Me&&Le(T,_e,Ae,Xe)):t.texImage2D(i.TEXTURE_2D,0,ne,_e.width,_e.height,0,Ae,Xe,_e.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ne,Pe[0].width,Pe[0].height,_e.depth);for(let xe=0,ce=Pe.length;xe<ce;xe++)if(ie=Pe[xe],T.format!==$t)if(Ae!==null)if(z){if(Me)if(T.layerUpdates.size>0){let He=mc(ie.width,ie.height,T.format,T.type);for(let je of T.layerUpdates){let yt=ie.data.subarray(je*He/ie.data.BYTES_PER_ELEMENT,(je+1)*He/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,je,ie.width,ie.height,1,Ae,yt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,_e.depth,Ae,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ne,ie.width,ie.height,_e.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ie.width,ie.height,_e.depth,Ae,Xe,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ne,ie.width,ie.height,_e.depth,0,Ae,Xe,ie.data)}else{z&&fe&&t.texStorage2D(i.TEXTURE_2D,Ue,ne,Pe[0].width,Pe[0].height);for(let xe=0,ce=Pe.length;xe<ce;xe++)ie=Pe[xe],T.format!==$t?Ae!==null?z?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Ae,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ne,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ie.width,ie.height,Ae,Xe,ie.data):t.texImage2D(i.TEXTURE_2D,xe,ne,ie.width,ie.height,0,Ae,Xe,ie.data)}else if(T.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ne,_e.width,_e.height,_e.depth),Me)if(T.layerUpdates.size>0){let xe=mc(_e.width,_e.height,T.format,T.type);for(let ce of T.layerUpdates){let He=_e.data.subarray(ce*xe/_e.data.BYTES_PER_ELEMENT,(ce+1)*xe/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,_e.width,_e.height,1,Ae,Xe,He)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(T.isData3DTexture)z?(fe&&t.texStorage3D(i.TEXTURE_3D,Ue,ne,_e.width,_e.height,_e.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Ae,Xe,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ne,_e.width,_e.height,_e.depth,0,Ae,Xe,_e.data);else if(T.isFramebufferTexture){if(fe)if(z)t.texStorage2D(i.TEXTURE_2D,Ue,ne,_e.width,_e.height);else{let xe=_e.width,ce=_e.height;for(let He=0;He<Ue;He++)t.texImage2D(i.TEXTURE_2D,He,ne,xe,ce,0,Ae,Xe,null),xe>>=1,ce>>=1}}else if(Pe.length>0){if(z&&fe){let xe=$e(Pe[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ne,xe.width,xe.height)}for(let xe=0,ce=Pe.length;xe<ce;xe++)ie=Pe[xe],z?Me&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ae,Xe,ie):t.texImage2D(i.TEXTURE_2D,xe,ne,Ae,Xe,ie);T.generateMipmaps=!1}else if(z){if(fe){let xe=$e(_e);t.texStorage2D(i.TEXTURE_2D,Ue,ne,xe.width,xe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Xe,_e)}else t.texImage2D(i.TEXTURE_2D,0,ne,Ae,Xe,_e);m(T)&&p(K),Ee.__version=te.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function oe(P,T,G){if(T.image.length!==6)return;let K=ge(P,T),ue=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let te=n.get(ue);if(ue.version!==te.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let Ee=ht.getPrimaries(ht.workingColorSpace),ve=T.colorSpace===hi?null:ht.getPrimaries(T.colorSpace),ke=T.colorSpace===hi||Ee===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Ve=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,Ae=[];for(let ce=0;ce<6;ce++)!Ve&&!_e?Ae[ce]=_(T.image[ce],!0,s.maxCubemapSize):Ae[ce]=_e?T.image[ce].image:T.image[ce],Ae[ce]=Je(T,Ae[ce]);let Xe=Ae[0],ne=r.convert(T.format,T.colorSpace),ie=r.convert(T.type),Pe=y(T.internalFormat,ne,ie,T.colorSpace),z=T.isVideoTexture!==!0,fe=te.__version===void 0||K===!0,Me=ue.dataReady,Ue=w(T,Xe);le(i.TEXTURE_CUBE_MAP,T);let xe;if(Ve){z&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Pe,Xe.width,Xe.height);for(let ce=0;ce<6;ce++){xe=Ae[ce].mipmaps;for(let He=0;He<xe.length;He++){let je=xe[He];T.format!==$t?ne!==null?z?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,je.width,je.height,ne,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,Pe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,0,0,je.width,je.height,ne,ie,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He,Pe,je.width,je.height,0,ne,ie,je.data)}}}else{if(xe=T.mipmaps,z&&fe){xe.length>0&&Ue++;let ce=$e(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Pe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(_e){z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ae[ce].width,Ae[ce].height,ne,ie,Ae[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,Ae[ce].width,Ae[ce].height,0,ne,ie,Ae[ce].data);for(let He=0;He<xe.length;He++){let yt=xe[He].image[ce].image;z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,yt.width,yt.height,ne,ie,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,Pe,yt.width,yt.height,0,ne,ie,yt.data)}}else{z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ne,ie,Ae[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Pe,ne,ie,Ae[ce]);for(let He=0;He<xe.length;He++){let je=xe[He];z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,0,0,ne,ie,je.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,He+1,Pe,ne,ie,je.image[ce])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),te.__version=ue.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ae(P,T,G,K,ue,te){let Ee=r.convert(G.format,G.colorSpace),ve=r.convert(G.type),ke=y(G.internalFormat,Ee,ve,G.colorSpace),Ve=n.get(T),_e=n.get(G);if(_e.__renderTarget=T,!Ve.__hasExternalTextures){let Ae=Math.max(1,T.width>>te),Xe=Math.max(1,T.height>>te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,te,ke,Ae,Xe,T.depth,0,Ee,ve,null):t.texImage2D(ue,te,ke,Ae,Xe,0,Ee,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ue,_e.__webglTexture,0,me(T)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ue,_e.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,ue=K&&K.isDepthTexture?K.type:null,te=x(T.stencilBuffer,ue),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=me(T);pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,te,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,te,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,te,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{let K=T.textures;for(let ue=0;ue<K.length;ue++){let te=K[ue],Ee=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),ke=y(te.internalFormat,Ee,ve,te.colorSpace),Ve=me(T);G&&pe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,ke,T.width,T.height):pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,ke,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ke,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let ue=K.__webglTexture,te=me(T);if(T.depthTexture.format===bs)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(T.depthTexture.format===Us)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function we(P){let T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ue)};K.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?Se(T.__webglFramebuffer[0],P):Se(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[K],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,te)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(P,T,G){let K=n.get(P);T!==void 0&&ae(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&we(P)}function L(P){let T=P.texture,G=n.get(P),K=n.get(T);P.addEventListener("dispose",A);let ue=P.textures,te=P.isWebGLCubeRenderTarget===!0,Ee=ue.length>1;if(Ee||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=T.version,o.memory.textures++),te){G.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[ve]=[];for(let ke=0;ke<T.mipmaps.length;ke++)G.__webglFramebuffer[ve][ke]=i.createFramebuffer()}else G.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)G.__webglFramebuffer[ve]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let ve=0,ke=ue.length;ve<ke;ve++){let Ve=n.get(ue[ve]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let ke=ue[ve];G.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ve]);let Ve=r.convert(ke.format,ke.colorSpace),_e=r.convert(ke.type),Ae=y(ke.internalFormat,Ve,_e,ke.colorSpace,P.isXRRenderTarget===!0),Xe=me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,G.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)ae(G.__webglFramebuffer[ve][ke],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ke);else ae(G.__webglFramebuffer[ve],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ve=0,ke=ue.length;ve<ke;ve++){let Ve=ue[ve],_e=n.get(Ve),Ae=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,_e.__webglTexture),le(Ae,Ve),ae(G.__webglFramebuffer,P,Ve,i.COLOR_ATTACHMENT0+ve,Ae,0),m(Ve)&&p(Ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,K.__webglTexture),le(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let ke=0;ke<T.mipmaps.length;ke++)ae(G.__webglFramebuffer[ke],P,T,i.COLOR_ATTACHMENT0,ve,ke);else ae(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ve,0);m(T)&&p(ve),t.unbindTexture()}P.depthBuffer&&we(P)}function re(P){let T=P.textures;for(let G=0,K=T.length;G<K;G++){let ue=T[G];if(m(ue)){let te=b(P),Ee=n.get(ue).__webglTexture;t.bindTexture(te,Ee),p(te),t.unbindTexture()}}}let j=[],J=[];function Q(P){if(P.samples>0){if(pe(P)===!1){let T=P.textures,G=P.width,K=P.height,ue=i.COLOR_BUFFER_BIT,te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),ve=T.length>1;if(ve)for(let Ve=0;Ve<T.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let ke=P.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ve=0;Ve<T.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ve]);let _e=n.get(T[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,ue,i.NEAREST),c===!0&&(j.length=0,J.length=0,j.push(i.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(j.push(te),J.push(te),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ve=0;Ve<T.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ve]);let _e=n.get(T[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(P){return Math.min(s.maxSamples,P.samples)}function pe(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Je(P,T){let G=P.colorSpace,K=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==ii&&G!==hi&&(ht.getTransfer(G)===_t?(K!==$t||ue!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function $e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=Be,this.setupRenderTarget=L,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=pe}function gx(i,e){function t(n,s=hi){let r,o=ht.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===tc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===aa)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===rc)return i.RGB;if(n===$t)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===Ns)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===oc)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===Or||n===zr||n===Br||n===kr)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===ya)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===_a)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===va||n===ba||n===Ma||n===Sa||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ma)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ea)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ia)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Da)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ua||n===Na||n===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ua)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oa||n===za||n===Ba||n===ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Cc,p={},b=t.getContextAttributes(),y=null,x=null,w=[],S=[],A=new Te,C=null,M=new Jt;M.viewport=new bt;let v=new Jt;v.viewport=new bt;let E=[M,v],I=new Jo,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=w[X];return oe===void 0&&(oe=new Es,w[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=w[X];return oe===void 0&&(oe=new Es,w[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=w[X];return oe===void 0&&(oe=new Es,w[X]=oe),oe.getHandSpace()};function O(X){let oe=S.indexOf(X.inputSource);if(oe===-1)return;let ae=w[oe];ae!==void 0&&(ae.update(X.inputSource,X.frame,l||o),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let X=0;X<w.length;X++){let oe=S[X];oe!==null&&(S[X]=null,w[X].disconnect(oe))}U=null,D=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(y),d=null,f=null,u=null,s=null,x=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ye=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=b.stencil?Us:bs,ye=b.stencil?Ds:qn);let we={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new _n(f.textureWidth,f.textureHeight,{format:$t,type:Sn,depthTexture:new ki(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new _n(d.framebufferWidth,d.framebufferHeight,{format:$t,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(X){for(let oe=0;oe<X.removed.length;oe++){let ae=X.removed[oe],ye=S.indexOf(ae);ye>=0&&(S[ye]=null,w[ye].disconnect(ae))}for(let oe=0;oe<X.added.length;oe++){let ae=X.added[oe],ye=S.indexOf(ae);if(ye===-1){for(let we=0;we<w.length;we++)if(we>=S.length){S.push(ae),ye=we;break}else if(S[we]===null){S[we]=ae,ye=we;break}if(ye===-1)break}let Se=w[ye];Se&&Se.connect(ae)}}let F=new k,W=new k;function ee(X,oe,ae){F.setFromMatrixPosition(oe.matrixWorld),W.setFromMatrixPosition(ae.matrixWorld);let ye=F.distanceTo(W),Se=oe.projectionMatrix.elements,we=ae.projectionMatrix.elements,Be=Se[14]/(Se[10]-1),L=Se[14]/(Se[10]+1),re=(Se[9]+1)/Se[5],j=(Se[9]-1)/Se[5],J=(Se[8]-1)/Se[0],Q=(we[8]+1)/we[0],me=Be*J,pe=Be*Q,de=ye/(-J+Q),Je=de*-J;if(oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Je),X.translateZ(de),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let $e=Be+de,P=L+de,T=me-Je,G=pe+(ye-Je),K=re*L/P*$e,ue=j*L/P*$e;X.projectionMatrix.makePerspective(T,G,K,ue,$e,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,ae=X.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),I.near=v.near=M.near=oe,I.far=v.far=M.far=ae,(U!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,D=I.far),I.layers.mask=X.layers.mask|6,M.layers.mask=I.layers.mask&3,v.layers.mask=I.layers.mask&5;let ye=X.parent,Se=I.cameras;se(I,ye);for(let we=0;we<Se.length;we++)se(Se[we],ye);Se.length===2?ee(I,M,v):I.projectionMatrix.copy(M.projectionMatrix),le(X,I,ye)};function le(X,oe,ae){ae===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Eo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let ge=null;function Oe(X,oe){if(h=oe.getViewerPose(l||o),g=oe,h!==null){let ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ye=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,ye=!0);for(let L=0;L<ae.length;L++){let re=ae[L],j=null;if(d!==null)j=d.getViewport(re);else{let Q=u.getViewSubImage(f,re);j=Q.viewport,L===0&&(e.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(x))}let J=E[L];J===void 0&&(J=new Jt,J.layers.enable(L),J.viewport=new bt,E[L]=J),J.matrix.fromArray(re.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(re.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),L===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ye===!0&&I.cameras.push(J)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ae.length;L++){let re=ae[L].camera;if(re){let j=p[re];j||(j=new br,p[re]=j);let J=u.getCameraImage(re);j.sourceTexture=J}}}}for(let ae=0;ae<w.length;ae++){let ye=S[ae],Se=w[ae];ye!==null&&Se!==void 0&&Se.update(ye,oe,l||o)}ge&&ge(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Le=new Fu;Le.setAnimationLoop(Oe),this.setAnimationLoop=function(X){ge=X},this.dispose=function(){}}},Ki=new zn,yx=new xt;function vx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,Ki.copy(x),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),m.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(Ki)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(b,w);let S=e.render.frame;r[b.id]!==S&&(f(b),r[b.id]=S)}function h(b){let y=u();b.__bindingPointIndex=y;let x=i.createBuffer(),w=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],x=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,A=x.length;S<A;S++){let C=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,v=C.length;M<v;M++){let E=C[M];if(d(E,S,M,w)===!0){let I=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],D=0;for(let O=0;O<U.length;O++){let N=U[O],B=_(N);typeof N=="number"||typeof N=="boolean"?(E.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+D,E.__data)):N.isMatrix3?(E.__data[0]=N.elements[0],E.__data[1]=N.elements[1],E.__data[2]=N.elements[2],E.__data[3]=0,E.__data[4]=N.elements[3],E.__data[5]=N.elements[4],E.__data[6]=N.elements[5],E.__data[7]=0,E.__data[8]=N.elements[6],E.__data[9]=N.elements[7],E.__data[10]=N.elements[8],E.__data[11]=0):(N.toArray(E.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,x,w){let S=b.value,A=y+"_"+x;if(w[A]===void 0)return typeof S=="number"||typeof S=="boolean"?w[A]=S:w[A]=S.clone(),!0;{let C=w[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(b){let y=b.uniforms,x=0,w=16;for(let A=0,C=y.length;A<C;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,E=M.length;v<E;v++){let I=M[v],U=Array.isArray(I.value)?I.value:[I.value];for(let D=0,O=U.length;D<O;D++){let N=U[D],B=_(N),F=x%w,W=F%B.boundary,ee=F+W;x+=W,ee!==0&&w-ee<B.storage&&(x+=w-ee),I.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=B.storage}}}let S=x%w;return S>0&&(x+=w-S),b.__size=x,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Wa=class{constructor(e={}){let{canvas:t=su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=en;let S=0,A=0,C=null,M=-1,v=null,E=new bt,I=new bt,U=null,D=new it(0),O=0,N=t.width,B=t.height,F=1,W=null,ee=null,se=new bt(0,0,N,B),le=new bt(0,0,N,B),ge=!1,Oe=new As,Le=!1,X=!1,oe=new xt,ae=new k,ye=new bt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Be(){return C===null?F:1}let L=n;function re(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",xe,!1),L===null){let V="webgl2";if(L=re(V,R),L===null)throw re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let j,J,Q,me,pe,de,Je,$e,P,T,G,K,ue,te,Ee,ve,ke,Ve,_e,Ae,Xe,ne,ie,Pe;function z(){j=new Bg(L),j.init(),ne=new gx(L,j),J=new Lg(L,j,e,ne),Q=new px(L,j),J.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),me=new Hg(L),pe=new tx,de=new mx(L,j,Q,pe,J,ne,me),Je=new Ug(x),$e=new zg(x),P=new Zf(L),ie=new Ig(L,P),T=new kg(L,P,me,ie),G=new Wg(L,T,P,me),_e=new Gg(L,J,de),ve=new Dg(pe),K=new ex(x,Je,$e,j,J,ie,ve),ue=new vx(x,pe),te=new ix,Ee=new cx(j),Ve=new Rg(x,Je,$e,Q,G,d,c),ke=new dx(x,G,J),Pe=new bx(L,me,J,Q),Ae=new Pg(L,j,me),Xe=new Vg(L,j,me),me.programs=K.programs,x.capabilities=J,x.extensions=j,x.properties=pe,x.renderLists=te,x.shadowMap=ke,x.state=Q,x.info=me}z();let fe=new Rc(x,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=j.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=j.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(N,B,!1))},this.getSize=function(R){return R.set(N,B)},this.setSize=function(R,V,Z=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,B=V,t.width=Math.floor(R*F),t.height=Math.floor(V*F),Z===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(N*F,B*F).floor()},this.setDrawingBufferSize=function(R,V,Z){N=R,B=V,F=Z,t.width=Math.floor(R*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(E)},this.getViewport=function(R){return R.copy(se)},this.setViewport=function(R,V,Z,$){R.isVector4?se.set(R.x,R.y,R.z,R.w):se.set(R,V,Z,$),Q.viewport(E.copy(se).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,V,Z,$){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,V,Z,$),Q.scissor(I.copy(le).multiplyScalar(F).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(R){Q.setScissorTest(ge=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){ee=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,Z=!0){let $=0;if(R){let H=!1;if(C!==null){let be=C.texture.format;H=be===da||be===ua||be===ha}if(H){let be=C.texture.type,Ie=be===Sn||be===qn||be===Ls||be===Ds||be===la||be===ca,Ge=Ve.getClearColor(),Fe=Ve.getClearAlpha(),Ze=Ge.r,Ke=Ge.g,We=Ge.b;Ie?(g[0]=Ze,g[1]=Ke,g[2]=We,g[3]=Fe,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ze,_[1]=Ke,_[2]=We,_[3]=Fe,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}V&&($|=L.DEPTH_BUFFER_BIT),Z&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ve.dispose(),te.dispose(),Ee.dispose(),pe.dispose(),Je.dispose(),$e.dispose(),G.dispose(),ie.dispose(),Pe.dispose(),K.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",En),fe.removeEventListener("sessionend",Zr),Jn.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=me.autoReset,V=ke.enabled,Z=ke.autoUpdate,$=ke.needsUpdate,H=ke.type;z(),me.autoReset=R,ke.enabled=V,ke.autoUpdate=Z,ke.needsUpdate=$,ke.type=H}function xe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ce(R){let V=R.target;V.removeEventListener("dispose",ce),He(V)}function He(R){je(R),pe.remove(R)}function je(R){let V=pe.get(R).programs;V!==void 0&&(V.forEach(function(Z){K.releaseProgram(Z)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,Z,$,H,be){V===null&&(V=Se);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Ge=Ud(R,V,Z,$,H);Q.setMaterial($,Ie);let Fe=Z.index,Ze=1;if($.wireframe===!0){if(Fe=T.getWireframeAttribute(Z),Fe===void 0)return;Ze=2}let Ke=Z.drawRange,We=Z.attributes.position,lt=Ke.start*Ze,vt=(Ke.start+Ke.count)*Ze;be!==null&&(lt=Math.max(lt,be.start*Ze),vt=Math.min(vt,(be.start+be.count)*Ze)),Fe!==null?(lt=Math.max(lt,0),vt=Math.min(vt,Fe.count)):We!=null&&(lt=Math.max(lt,0),vt=Math.min(vt,We.count));let Pt=vt-lt;if(Pt<0||Pt===1/0)return;ie.setup(H,$,Ge,Z,Fe);let Tt,wt=Ae;if(Fe!==null&&(Tt=P.get(Fe),wt=Xe,wt.setIndex(Tt)),H.isMesh)$.wireframe===!0?(Q.setLineWidth($.wireframeLinewidth*Be()),wt.setMode(L.LINES)):wt.setMode(L.TRIANGLES);else if(H.isLine){let qe=$.linewidth;qe===void 0&&(qe=1),Q.setLineWidth(qe*Be()),H.isLineSegments?wt.setMode(L.LINES):H.isLineLoop?wt.setMode(L.LINE_LOOP):wt.setMode(L.LINE_STRIP)}else H.isPoints?wt.setMode(L.POINTS):H.isSprite&&wt.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))wt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let qe=H._multiDrawStarts,Ct=H._multiDrawCounts,ft=H._multiDrawCount,pn=Fe?P.get(Fe).bytesPerElement:1,os=pe.get($).currentProgram.getUniforms();for(let mn=0;mn<ft;mn++)os.setValue(L,"_gl_DrawID",mn),wt.render(qe[mn]/pn,Ct[mn])}else if(H.isInstancedMesh)wt.renderInstances(lt,Pt,H.count);else if(Z.isInstancedBufferGeometry){let qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ct=Math.min(Z.instanceCount,qe);wt.renderInstances(lt,Pt,Ct)}else wt.render(lt,Pt)};function yt(R,V,Z){R.transparent===!0&&R.side===dn&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Kr(R,V,Z),R.side=On,R.needsUpdate=!0,Kr(R,V,Z),R.side=dn):Kr(R,V,Z)}this.compile=function(R,V,Z=null){Z===null&&(Z=R),p=Ee.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==Z&&R.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let $=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let be=H.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){let Ge=be[Ie];yt(Ge,Z,H),$.add(Ge)}else yt(be,Z,H),$.add(be)}),p=y.pop(),$},this.compileAsync=function(R,V,Z=null){let $=this.compile(R,V,Z);return new Promise(H=>{function be(){if($.forEach(function(Ie){pe.get(Ie).currentProgram.isReady()&&$.delete(Ie)}),$.size===0){H(R);return}setTimeout(be,10)}j.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let dt=null;function on(R){dt&&dt(R)}function En(){Jn.stop()}function Zr(){Jn.start()}let Jn=new Fu;Jn.setAnimationLoop(on),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){dt=R,fe.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},fe.addEventListener("sessionstart",En),fe.addEventListener("sessionend",Zr),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(V),V=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,V,C),p=Ee.get(R,y.length),p.init(V),y.push(p),oe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Oe.setFromProjectionMatrix(oe,Fn,V.reversedDepth),X=this.localClippingEnabled,Le=ve.init(this.clippingPlanes,X),m=te.get(R,b.length),m.init(),b.push(m),fe.enabled===!0&&fe.isPresenting===!0){let be=x.xr.getDepthSensingMesh();be!==null&&Zs(be,V,-1/0,x.sortObjects)}Zs(R,V,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(W,ee),we=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,we&&Ve.addToRenderList(m,R),this.info.render.frame++,Le===!0&&ve.beginShadows();let Z=p.state.shadowsArray;ke.render(Z,R,V),Le===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let be=V.cameras;if(H.length>0)for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){let Fe=be[Ie];$r($,H,R,Fe)}we&&Ve.render(R);for(let Ie=0,Ge=be.length;Ie<Ge;Ie++){let Fe=be[Ie];Jr(m,R,Fe,Fe.viewport)}}else H.length>0&&$r($,H,R,V),we&&Ve.render(R),Jr(m,R,V);C!==null&&A===0&&(de.updateMultisampleRenderTarget(C),de.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,V),ie.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],Le===!0&&ve.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Zs(R,V,Z,$){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Oe.intersectsSprite(R)){$&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(oe);let Ie=G.update(R),Ge=R.material;Ge.visible&&m.push(R,Ie,Ge,Z,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Oe.intersectsObject(R))){let Ie=G.update(R),Ge=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ye.copy(Ie.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(oe)),Array.isArray(Ge)){let Fe=Ie.groups;for(let Ze=0,Ke=Fe.length;Ze<Ke;Ze++){let We=Fe[Ze],lt=Ge[We.materialIndex];lt&&lt.visible&&m.push(R,Ie,lt,Z,ye.z,We)}}else Ge.visible&&m.push(R,Ie,Ge,Z,ye.z,null)}}let be=R.children;for(let Ie=0,Ge=be.length;Ie<Ge;Ie++)Zs(be[Ie],V,Z,$)}function Jr(R,V,Z,$){let H=R.opaque,be=R.transmissive,Ie=R.transparent;p.setupLightsView(Z),Le===!0&&ve.setGlobalState(x.clippingPlanes,Z),$&&Q.viewport(E.copy($)),H.length>0&&rs(H,V,Z),be.length>0&&rs(be,V,Z),Ie.length>0&&rs(Ie,V,Z),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function $r(R,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Ei:Sn,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let be=p.state.transmissionRenderTarget[$.id],Ie=$.viewport||E;be.setSize(Ie.z*x.transmissionResolutionScale,Ie.w*x.transmissionResolutionScale);let Ge=x.getRenderTarget(),Fe=x.getActiveCubeFace(),Ze=x.getActiveMipmapLevel();x.setRenderTarget(be),x.getClearColor(D),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),we&&Ve.render(Z);let Ke=x.toneMapping;x.toneMapping=ci;let We=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Le===!0&&ve.setGlobalState(x.clippingPlanes,$),rs(R,Z,$),de.updateMultisampleRenderTarget(be),de.updateRenderTargetMipmap(be),j.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let vt=0,Pt=V.length;vt<Pt;vt++){let Tt=V[vt],wt=Tt.object,qe=Tt.geometry,Ct=Tt.material,ft=Tt.group;if(Ct.side===dn&&wt.layers.test($.layers)){let pn=Ct.side;Ct.side=sn,Ct.needsUpdate=!0,Vn(wt,Z,$,qe,Ct,ft),Ct.side=pn,Ct.needsUpdate=!0,lt=!0}}lt===!0&&(de.updateMultisampleRenderTarget(be),de.updateRenderTargetMipmap(be))}x.setRenderTarget(Ge,Fe,Ze),x.setClearColor(D,O),We!==void 0&&($.viewport=We),x.toneMapping=Ke}function rs(R,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let H=0,be=R.length;H<be;H++){let Ie=R[H],Ge=Ie.object,Fe=Ie.geometry,Ze=Ie.group,Ke=Ie.material;Ke.allowOverride===!0&&$!==null&&(Ke=$),Ge.layers.test(Z.layers)&&Vn(Ge,V,Z,Fe,Ke,Ze)}}function Vn(R,V,Z,$,H,be){R.onBeforeRender(x,V,Z,$,H,be),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(x,V,Z,$,R,be),H.transparent===!0&&H.side===dn&&H.forceSinglePass===!1?(H.side=sn,H.needsUpdate=!0,x.renderBufferDirect(Z,V,$,H,R,be),H.side=On,H.needsUpdate=!0,x.renderBufferDirect(Z,V,$,H,R,be),H.side=dn):x.renderBufferDirect(Z,V,$,H,R,be),R.onAfterRender(x,V,Z,$,H,be)}function Kr(R,V,Z){V.isScene!==!0&&(V=Se);let $=pe.get(R),H=p.state.lights,be=p.state.shadowsArray,Ie=H.state.version,Ge=K.getParameters(R,H.state,be,V,Z),Fe=K.getProgramCacheKey(Ge),Ze=$.programs;$.environment=R.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(R.isMeshStandardMaterial?$e:Je).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",ce),Ze=new Map,$.programs=Ze);let Ke=Ze.get(Fe);if(Ke!==void 0){if($.currentProgram===Ke&&$.lightsStateVersion===Ie)return Xc(R,Ge),Ke}else Ge.uniforms=K.getUniforms(R),R.onBeforeCompile(Ge,x),Ke=K.acquireProgram(Ge,Fe),Ze.set(Fe,Ke),$.uniforms=Ge.uniforms;let We=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=ve.uniform),Xc(R,Ge),$.needsLights=Fd(R),$.lightsStateVersion=Ie,$.needsLights&&(We.ambientLightColor.value=H.state.ambient,We.lightProbe.value=H.state.probe,We.directionalLights.value=H.state.directional,We.directionalLightShadows.value=H.state.directionalShadow,We.spotLights.value=H.state.spot,We.spotLightShadows.value=H.state.spotShadow,We.rectAreaLights.value=H.state.rectArea,We.ltc_1.value=H.state.rectAreaLTC1,We.ltc_2.value=H.state.rectAreaLTC2,We.pointLights.value=H.state.point,We.pointLightShadows.value=H.state.pointShadow,We.hemisphereLights.value=H.state.hemi,We.directionalShadowMap.value=H.state.directionalShadowMap,We.directionalShadowMatrix.value=H.state.directionalShadowMatrix,We.spotShadowMap.value=H.state.spotShadowMap,We.spotLightMatrix.value=H.state.spotLightMatrix,We.spotLightMap.value=H.state.spotLightMap,We.pointShadowMap.value=H.state.pointShadowMap,We.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Ke,$.uniformsList=null,Ke}function Wc(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Bs.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Xc(R,V){let Z=pe.get(R);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Ud(R,V,Z,$,H){V.isScene!==!0&&(V=Se),de.resetTextureUnits();let be=V.fog,Ie=$.isMeshStandardMaterial?V.environment:null,Ge=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ii,Fe=($.isMeshStandardMaterial?$e:Je).get($.envMap||Ie),Ze=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ke=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),We=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,Pt=ci;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pt=x.toneMapping);let Tt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=Tt!==void 0?Tt.length:0,qe=pe.get($),Ct=p.state.lights;if(Le===!0&&(X===!0||R!==v)){let Qt=R===v&&$.id===M;ve.setState($,R,Qt)}let ft=!1;$.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ct.state.version||qe.outputColorSpace!==Ge||H.isBatchedMesh&&qe.batching===!1||!H.isBatchedMesh&&qe.batching===!0||H.isBatchedMesh&&qe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&qe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&qe.instancing===!1||!H.isInstancedMesh&&qe.instancing===!0||H.isSkinnedMesh&&qe.skinning===!1||!H.isSkinnedMesh&&qe.skinning===!0||H.isInstancedMesh&&qe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&qe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&qe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&qe.instancingMorph===!1&&H.morphTexture!==null||qe.envMap!==Fe||$.fog===!0&&qe.fog!==be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ve.numPlanes||qe.numIntersection!==ve.numIntersection)||qe.vertexAlphas!==Ze||qe.vertexTangents!==Ke||qe.morphTargets!==We||qe.morphNormals!==lt||qe.morphColors!==vt||qe.toneMapping!==Pt||qe.morphTargetsCount!==wt)&&(ft=!0):(ft=!0,qe.__version=$.version);let pn=qe.currentProgram;ft===!0&&(pn=Kr($,V,H));let os=!1,mn=!1,Js=!1,Rt=pn.getUniforms(),An=qe.uniforms;if(Q.useProgram(pn.program)&&(os=!0,mn=!0,Js=!0),$.id!==M&&(M=$.id,mn=!0),os||v!==R){Q.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",R.projectionMatrix),Rt.setValue(L,"viewMatrix",R.matrixWorldInverse);let an=Rt.map.cameraPosition;an!==void 0&&an.setValue(L,ae.setFromMatrixPosition(R.matrixWorld)),J.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,mn=!0,Js=!0)}if(H.isSkinnedMesh){Rt.setOptional(L,H,"bindMatrix"),Rt.setOptional(L,H,"bindMatrixInverse");let Qt=H.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Rt.setValue(L,"boneTexture",Qt.boneTexture,de))}H.isBatchedMesh&&(Rt.setOptional(L,H,"batchingTexture"),Rt.setValue(L,"batchingTexture",H._matricesTexture,de),Rt.setOptional(L,H,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",H._indirectTexture,de),Rt.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",H._colorsTexture,de));let Cn=Z.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&_e.update(H,Z,pn),(mn||qe.receiveShadow!==H.receiveShadow)&&(qe.receiveShadow=H.receiveShadow,Rt.setValue(L,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=Fe,An.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(An.envMapIntensity.value=V.environmentIntensity),mn&&(Rt.setValue(L,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&Nd(An,Js),be&&$.fog===!0&&ue.refreshFogUniforms(An,be),ue.refreshMaterialUniforms(An,$,F,B,p.state.transmissionRenderTarget[R.id]),Bs.upload(L,Wc(qe),An,de)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Bs.upload(L,Wc(qe),An,de),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Rt.setValue(L,"center",H.center),Rt.setValue(L,"modelViewMatrix",H.modelViewMatrix),Rt.setValue(L,"normalMatrix",H.normalMatrix),Rt.setValue(L,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Qt=$.uniformsGroups;for(let an=0,ol=Qt.length;an<ol;an++){let Ii=Qt[an];Pe.update(Ii,pn),Pe.bind(Ii,pn)}}return pn}function Nd(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Fd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,V,Z){let $=pe.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),pe.get(R.texture).__webglTexture=V,pe.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let Z=pe.get(R);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Od=L.createFramebuffer();this.setRenderTarget=function(R,V=0,Z=0){C=R,S=V,A=Z;let $=!0,H=null,be=!1,Ie=!1;if(R){let Fe=pe.get(R);if(Fe.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),$=!1;else if(Fe.__webglFramebuffer===void 0)de.setupRenderTarget(R);else if(Fe.__hasExternalTextures)de.rebindTextures(R,pe.get(R.texture).__webglTexture,pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Fe.__boundDepthTexture!==We){if(We!==null&&pe.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(R)}}let Ze=R.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ie=!0);let Ke=pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[V])?H=Ke[V][Z]:H=Ke[V],be=!0):R.samples>0&&de.useMultisampledRTT(R)===!1?H=pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?H=Ke[Z]:H=Ke,E.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else E.copy(se).multiplyScalar(F).floor(),I.copy(le).multiplyScalar(F).floor(),U=ge;if(Z!==0&&(H=Od),Q.bindFramebuffer(L.FRAMEBUFFER,H)&&$&&Q.drawBuffers(R,H),Q.viewport(E),Q.scissor(I),Q.setScissorTest(U),be){let Fe=pe.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,Z)}else if(Ie){let Fe=V;for(let Ze=0;Ze<R.textures.length;Ze++){let Ke=pe.get(R.textures[Ze]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,Z,Fe)}}else if(R!==null&&Z!==0){let Fe=pe.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(R,V,Z,$,H,be,Ie,Ge=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){Q.bindFramebuffer(L.FRAMEBUFFER,Fe);try{let Ze=R.textures[Ge],Ke=Ze.format,We=Ze.type;if(!J.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-$&&Z>=0&&Z<=R.height-H&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge),L.readPixels(V,Z,$,H,ne.convert(Ke),ne.convert(We),be))}finally{let Ze=C!==null?pe.get(C).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,V,Z,$,H,be,Ie,Ge=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe)if(V>=0&&V<=R.width-$&&Z>=0&&Z<=R.height-H){Q.bindFramebuffer(L.FRAMEBUFFER,Fe);let Ze=R.textures[Ge],Ke=Ze.format,We=Ze.type;if(!J.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge),L.readPixels(V,Z,$,H,ne.convert(Ke),ne.convert(We),0);let vt=C!==null?pe.get(C).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,vt);let Pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ru(L,Pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(lt),L.deleteSync(Pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,Z=0){let $=Math.pow(2,-Z),H=Math.floor(R.image.width*$),be=Math.floor(R.image.height*$),Ie=V!==null?V.x:0,Ge=V!==null?V.y:0;de.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Ie,Ge,H,be),Q.unbindTexture()};let zd=L.createFramebuffer(),Bd=L.createFramebuffer();this.copyTextureToTexture=function(R,V,Z=null,$=null,H=0,be=null){be===null&&(H!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=H,H=0):be=0);let Ie,Ge,Fe,Ze,Ke,We,lt,vt,Pt,Tt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(Z!==null)Ie=Z.max.x-Z.min.x,Ge=Z.max.y-Z.min.y,Fe=Z.isBox3?Z.max.z-Z.min.z:1,Ze=Z.min.x,Ke=Z.min.y,We=Z.isBox3?Z.min.z:0;else{let Cn=Math.pow(2,-H);Ie=Math.floor(Tt.width*Cn),Ge=Math.floor(Tt.height*Cn),R.isDataArrayTexture?Fe=Tt.depth:R.isData3DTexture?Fe=Math.floor(Tt.depth*Cn):Fe=1,Ze=0,Ke=0,We=0}$!==null?(lt=$.x,vt=$.y,Pt=$.z):(lt=0,vt=0,Pt=0);let wt=ne.convert(V.format),qe=ne.convert(V.type),Ct;V.isData3DTexture?(de.setTexture3D(V,0),Ct=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(de.setTexture2DArray(V,0),Ct=L.TEXTURE_2D_ARRAY):(de.setTexture2D(V,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),pn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),os=L.getParameter(L.UNPACK_SKIP_PIXELS),mn=L.getParameter(L.UNPACK_SKIP_ROWS),Js=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Tt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Rt=R.isDataArrayTexture||R.isData3DTexture,An=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Cn=pe.get(R),Qt=pe.get(V),an=pe.get(Cn.__renderTarget),ol=pe.get(Qt.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,ol.__webglFramebuffer);for(let Ii=0;Ii<Fe;Ii++)Rt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(R).__webglTexture,H,We+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pe.get(V).__webglTexture,be,Pt+Ii)),L.blitFramebuffer(Ze,Ke,Ie,Ge,lt,vt,Ie,Ge,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||pe.has(R)){let Cn=pe.get(R),Qt=pe.get(V);Q.bindFramebuffer(L.READ_FRAMEBUFFER,zd),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bd);for(let an=0;an<Fe;an++)Rt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,H,We+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,H),An?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qt.__webglTexture,be,Pt+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qt.__webglTexture,be),H!==0?L.blitFramebuffer(Ze,Ke,Ie,Ge,lt,vt,Ie,Ge,L.COLOR_BUFFER_BIT,L.NEAREST):An?L.copyTexSubImage3D(Ct,be,lt,vt,Pt+an,Ze,Ke,Ie,Ge):L.copyTexSubImage2D(Ct,be,lt,vt,Ze,Ke,Ie,Ge);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else An?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Ct,be,lt,vt,Pt,Ie,Ge,Fe,wt,qe,Tt.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,be,lt,vt,Pt,Ie,Ge,Fe,wt,Tt.data):L.texSubImage3D(Ct,be,lt,vt,Pt,Ie,Ge,Fe,wt,qe,Tt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,be,lt,vt,Ie,Ge,wt,qe,Tt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,be,lt,vt,Tt.width,Tt.height,wt,Tt.data):L.texSubImage2D(L.TEXTURE_2D,be,lt,vt,Ie,Ge,wt,qe,Tt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,os),L.pixelStorei(L.UNPACK_SKIP_ROWS,mn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Js),be===0&&V.generateMipmaps&&L.generateMipmap(Ct),Q.unbindTexture()},this.initRenderTarget=function(R){pe.get(R).__webglFramebuffer===void 0&&de.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?de.setTextureCube(R,0):R.isData3DTexture?de.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?de.setTexture2DArray(R,0):de.setTexture2D(R,0),Q.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,Q.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var{sin:q,cos:he,asin:Rv,atan2:Vu,sqrt:Gt,hypot:Pn,pow:es,PI:Qe,abs:et,max:Ne,min:mt,floor:Dt,exp:Pc}=Math,Ye=2*Qe,Y=(i=0,e=0,t=0)=>new k(i,e,t),Hr=Y(1),Bn=Y(0,1),Lc=Y(0,0,1),Lt=i=>mt(1,Ne(0,i)),ct=(i,e,t)=>mt(t,Ne(e,i)),Mt=(i,e,t)=>i+(e-i)*t;function Mx(i){return i=Lt(i),i*i*(3-2*i)}function Re(i,e,t){return Mx((t-i)/(e-i))}function ts(i,e,t,n,s){return Re(i,e,s)*(1-Re(t,n,s))}var Gr=(i,e)=>i<0?-es(-i,e):es(i,e);function St(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,t|61)^t,((t^t>>>14)>>>0)/4294967296}}var nt=(i,e,t=1)=>i.clone().addScaledVector(e,t),Nt=(i,e)=>i.clone().sub(e),jt=(i,e,t)=>i.clone().lerp(e,t),Tn=(i,e)=>Y().crossVectors(i,e),De=i=>new it(i);function at(i,e=0,t=0,n=0){let s=new ti;return s.position.set(e,t,n),i&&i.add(s),s}function Ft(i,e,t,n=!0,s=!0){let r=new Ht(e,t);return r.castShadow=n,r.receiveShadow=s,i&&i.add(r),r}function rt(i,e,t,n,s,r,o,a,c=0,l=24){let h=Ft(i,new Gi(1,l,Ne(6,Math.ceil(l*.676))),e);return h.scale.set(r,o,a),h.position.set(t,n,s),h.rotation.z=c,h}function Sx(i,e){let t=Lt(e)*(i.length-1),n=Dt(t),s=t-n,r=i[Ne(0,n-1)],o=i[n],a=i[mt(n+1,i.length-1)],c=i[mt(n+2,i.length-1)],l=[];for(let h=0;h<o.length;h++){let u=o[h]-r[h],f=a[h]-o[h],d=c[h]-a[h],g=u*f<=0?0:2*u*f/(u+f),_=d*f<=0?0:2*d*f/(d+f);l.push(o[h]+s*(g+s*(3*f-2*g-_+s*(g+_-2*f))))}return l}function Hs(i,e,t,n,s){let r=new yn,o=(a,c,l)=>r.setAttribute(a,new At(c,l));return o("position",i,3),e&&r.setIndex(e),t&&o("uv",t,2),n&&o("color",n,3),s?o("normal",s,3):r.computeVertexNormals(),r}function fn(i,e,t,{flip:n=!1,close:s=!1,tint:r,tex:o}={}){let a=[],c=[],l=[],h=r?[]:null;for(let f=0;f<=i;f++){let d=f/i;for(let g=0;g<=e;g++){let _=g/e,m=t(d,_);if(a.push(m.x,m.y,m.z),o?c.push(...o(d,_,m)):c.push(d,_),h){let y=r(d,_,m);h.push(y.r,y.g,y.b)}if(f===i||g===e)continue;let p=f*(e+1)+g,b=p+e+1;n?l.push(p,b,p+1,b,b+1,p+1):l.push(p,p+1,b,b,p+1,b+1)}}let u=Hs(a,l,c,h);if(s){let f=u.attributes.normal;for(let d=0;d<=i;d++){let g=d*(e+1),_=g+e,m=Y().fromBufferAttribute(f,g).add(Y().fromBufferAttribute(f,_)).normalize();f.setXYZ(g,m.x,m.y,m.z),f.setXYZ(_,m.x,m.y,m.z)}}return u}function Xt(i,e,t,n={}){let s=-1,r,o=(l,h)=>{l!==s&&(r=Sx(t,l),s=l);let u=(h+(n.phase||0))*Ye,f=he(u),d=q(u),[g,_,m,p,b=0]=r,y=Y(g,_+m*Gr(f,n.radial||1),b+p*Gr(d,n.radial||1));return n.finish?n.finish(y,l,u,f,d):y},a=fn(n.n||Ne(14,4*t.length),n.m||48,o,{close:!0,tint:n.tint,tex:n.tex}),c=Ft(i,a,e,n.shadow!==!1);return c.surface=o,c}function Gs(i,e,t){let n=Nt(i(Lt(e+5e-4),t),i(Lt(e-5e-4),t)).normalize(),s=Nt(i(e,t+5e-4),i(e,t-5e-4)).normalize();return{n:Tn(s,n).normalize(),du:n,dv:s}}function qt(i,e,t,n,s=0,r=9,o={}){s||(s=t.length*3);let c=new Si(t.map(f=>f.isVector3?f:Y(...f)),!1,"centripetal").getPoints(s),l=[],h;for(let f=0;f<c.length;f++){let d=Nt(c[mt(s,f+1)],c[Ne(0,f-1)]).normalize(),g=h||(et(d.z)<.89?Lc:Bn),_=Tn(g,d).normalize(),m=Tn(d,_).normalize();h=m,l.push([c[f],_,m,typeof n=="number"?n:n(f/s)])}let u=fn(s,r,(f,d)=>{let[g,_,m,p]=l[Math.round(f*s)],b=d*Ye;return g.clone().addScaledVector(_,p*he(b)).addScaledVector(m,p*q(b))},{close:!0,tint:o.tint,tex:o.tex});return Ft(i,u,e,o.shadow!==!1,o.receive!==!1)}function qa(i,e,t,n,s,r,o=1,a=12){let c=Nt(n,t),l=c.length(),h=Xt(i,e,[[0,0,s*.71,s*.71],[l*.078,0,s,s],[l*.43,0,Mt(s,r,.43)*o,Mt(s,r,.43)*o],[l*.916,0,r,r],[l,0,r*.687,r*.687]],{n:7,m:a});return h.quaternion.setFromUnitVectors(Hr,c.normalize()),h.position.copy(t),h}function ui(i,e,t,n){let s=Nt(t,e).normalize();if(n){let r=Tn(s,n);r.lengthSq()>1e-9?(r.normalize(),i.quaternion.setFromRotationMatrix(new xt().makeBasis(s,Tn(r,s),r))):i.quaternion.setFromUnitVectors(Hr,s)}else i.quaternion.setFromUnitVectors(Hr,s);return i.position.copy(e),i}function Bt(i){let e=new Map,t=0;for(let n of i.children){if(!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))continue;let s=[n.material.id,+n.castShadow,+n.receiveShadow,n.renderOrder].join(".");e.has(s)||e.set(s,[]),e.get(s).push(n)}for(let n of e.values()){if(n.length<2)continue;let s=[],r=[],o=[],a=[],c=[],l=0,h=n.some(m=>m.geometry.attributes.color),u=Y(),f=Y(),d=new tt;for(let m of n){m.updateMatrix(),d.getNormalMatrix(m.matrix);let p=m.geometry,b=p.attributes,y=b.position.count;for(let x=0;x<y;x++)u.fromBufferAttribute(b.position,x).applyMatrix4(m.matrix),r.push(u.x,u.y,u.z),f.fromBufferAttribute(b.normal,x).applyNormalMatrix(d),c.push(f.x,f.y,f.z),b.uv?o.push(b.uv.getX(x),b.uv.getY(x)):o.push(0,0),h&&(b.color?a.push(b.color.getX(x),b.color.getY(x),b.color.getZ(x)):a.push(1,1,1));if(p.index)for(let x of p.index.array)s.push(x+l);else for(let x=0;x<y;x++)s.push(x+l);l+=y}let g=n[0],_=Ft(i,Hs(r,s,o,h?a:null,c),g.material,g.castShadow,g.receiveShadow);_.renderOrder=g.renderOrder,i.remove(...n),t+=n.length-1}return t}var wx=St(2881),Ya=Float32Array.from({length:65536},()=>wx()*2-1);function gt(i,e,t=256){let n=Dt(i),s=Dt(e),r=Re(0,1,i-n),o=Re(0,1,e-s),a=t-1,c=n&a,l=n+1&a,h=(s&a)*256,u=(s+1&a)*256;return Mt(Mt(Ya[c+h],Ya[l+h],r),Mt(Ya[c+u],Ya[l+u],r),o)}function Wr(i,e){return gt(i,e)*.629+gt(e*2.7,i*2.7)*.267+gt(i*6.3,e*6.3)*.123+gt(e*17.7,i*17.7)*.068}function Tx(i){let e=i?256:512,t=new Uint8Array(e*e*4),n=St(7835);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=o/e,c=r/e,l=4*(o+r*e),h=gt(16*a,16*c,16),u=gt(a*32+h*.816,c*32,32),f=gt(a*64,c*64+.551*u,64),d=gt(128*a+h,128*c+.44*u,128),g=gt(256*a,256*c,256),_=n(),m=Lt(.46+.197*h+.184*u+.199*f+.208*d+.169*g+_*.118),p=1-Math.pow(1-m,1.44),b=_**10*49+(n()-.5)*11,y=ct(49+182*p+b,4,255);t[l]=mt(255,y+5*h),t[l+1]=mt(255,y+9*f),t[l+2]=mt(255,y+10*u),t[l+3]=255}let s=new oi(t,e,e,$t);return s.wrapS=s.wrapT=Gn,s.generateMipmaps=!0,s.magFilter=tn,s.minFilter=In,s.anisotropy=4,s.needsUpdate=!0,s}var Ex=`
varying vec3 vCrust;
uniform vec3 colony;
uniform vec4 keeper;
uniform sampler2D pocket;
uniform vec4 attendant;
`,Ax=`
  vec4 dew=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  dew=instanceMatrix*dew;
  #endif
  vCrust=(modelMatrix*dew).xyz;
  // Rake the near edge of the cutaway back as a low camera approaches.
  // This happens outside the pocket containing the queen and her clutch.
  float farEye=length(cameraPosition.xz);
  float lensDrop=dot(cameraPosition.xz/max(.001,farEye),vCrust.xz*vec2(.103,.131));
  lensDrop=3.32*smoothstep(.535,.915,lensDrop)*smoothstep(4.3,9.,farEye)
          *(1.-smoothstep(.18,.567,cameraPosition.y/max(.001,farEye)));
  // Raise the camera through an opening in the near bank even on a macro
  // pass. Move each loose crumb as a whole, including its leading facets.
  vec3 anchor=vCrust;
  #ifdef USE_INSTANCING
    anchor=(modelMatrix*instanceMatrix[3]).xyz;
  #endif
  float reach=min(3.4,workingDistance);
  float passage=1.-smoothstep(.29*reach,.855*reach,distance(cameraPosition,anchor));
  lensDrop+=passage*1.83;
  mvPosition.xyz-=mat3(viewMatrix)*vec3(0.,lensDrop,0.);
  gl_Position=projectionMatrix*mvPosition;
`,Cx=`
  vec3 k=vCrust-colony;
  vec3 rel=vCrust-keeper.xyz;
  vec2 q=k.xz*vec2(.103,.13);
  float drop=smoothstep(.308,1.03,length(q)+.019*max(0.,k.y-2.));
  float high=1.0-smoothstep(3.55,6.81,k.y);
  float pool=1.0-0.31*drop;
  float back=.13+.87*(1.-drop*.92)*high;
  // Broad, diffuse contact shadow beneath the body, independent of the
  // directional occlusion of each leg. Final near contacts use true depth.
  vec2 p=rel.xz/keeper.w;
  float torso=clamp(p.x,-3.35,1.86);
  float d=length(vec2(p.x-torso,p.y));
  float contact=exp(-1.17*d*d)*(.61+.153*smoothstep(1.2,3.44,-p.x));
  contact*=1.-smoothstep(.25,1.26,rel.y);
  outgoingLight*=pool*back*(1.-contact);
  vec2 off=vCrust.xz-attendant.xy;
  vec2 dir=vec2(cos(attendant.z),sin(attendant.z));
  float workerSpace=length(off-clamp(dot(off,dir),-1.58,.94)*dir)/.522;
  outgoingLight*=1.-.615*exp(-workerSpace*workerSpace)*attendant.w;
  vec2 clutchUV=(vCrust.xz-vec2(2.6,-5.))/vec2(6.,10.);
  if (clutchUV.x>0.&&clutchUV.x<1.&&clutchUV.y>0.&&clutchUV.y<1.) {
    float seat=texture2D(pocket,clutchUV).r;
    outgoingLight*=vec3(sqrt(seat)*.23+seat*.77,seat,seat);
  }
`;function Rx(i,e){let t=new bn({...i});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=`uniform float workingDistance; varying vec3 vCrust;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
`+Ax),n.fragmentShader=Ex+n.fragmentShader.replace("#include <opaque_fragment>",Cx+`
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"burrow-earth-01",t}function Hu(i,e,t=!1){let n=e?.rooms?.find(M=>M.id===e.queen?.room),s=n?.id||1,r=ct(n?.humidity??.42,.036,.98),o=13391+s*473,a=e?.ants?.some(M=>M.alive&&M.room===n?.id&&M.stage==="worker"),c=(M,v)=>t?1-Re(1.812,2.624,Pn(M-ct(M,1.87,6.592),v)):a?1-Re(1.596,2.741,Pn(M-ct(M,-4.537,1.316),v+4.569)):0,l=St(o),h=.766+l()*.456,u=15+l()*88,f=new oi(new Uint8Array([255]),1,1,Ns);f.needsUpdate=!0;let d={workingDistance:{value:1},colony:{value:Y()},keeper:{value:new bt(0,0,0,1)},attendant:{value:new bt(0,0,0,0)},pocket:{value:f}},g=(M,v)=>{let E=Re(.389,.92,Pn(M/10.41,v/8.35))*(1-.875*c(M,v));return-.024+.022*Wr(1.61*M,2.23*v+u)+.035*gt(M*.478,v*.67+u)+.019*gt(v*4.68,M*4.68)+.012*q(M*1.96+v)*q(v*2.4)+E*(.412+.416*Wr(M*.8,v*.813)+.232*gt(M*4,v*4))+.706*E*E},_=Tx(i),m=De(9461831),p=De(12093530),b=De(6636597),y=De(4533792);function x(M){let{x:v,y:E,z:I}=M,U=Wr(v*1.278+I*.746,E*2.13+u+I*1.768),D=Wr(v*3.1+E*1.97,I*2.046+19+E*4.032),O=gt(.661*v+.173*I,u+1.9*E+U),N=gt(E*.7+I*.5,v*.516+u),B=m.clone().lerp(p,Lt(.211+.526*O)).lerp(b,Lt(.135+.71*N));return B.lerp(y,Re(.56,.961,D)*.58),B.multiplyScalar(.87+.372*U+.404*D+.115*N-.158*r)}let w=(M,v)=>{let E=he(M),I=q(M),U=.136*gt(2.634*E+2.13*v,u+I*2.947+v*.6)+.042*Wr(E*8+4*v,I*7-4*v+u),D=.814+.151*q(Qe*v**.548)+.036*q(5*M+1.8*v)+U*.519,O=E*10.51*D,N=I*8.422*D,B=-.133+7.732*v**1.159+.201*q(M*4+v)*Re(0,.27,v)+.36*gt(7*E+8*v,u+7*I+5*v);return Y(O,B,N)},S=i?108:195,A=i?96:147;return{height:g,surface:(M,v)=>{let E=(M+12)*S/24,I=(v+10)*A/20,U=Dt(E),D=Dt(I),O=E-U,N=I-D,B=(ee,se)=>g(ee*24/S-12,se*20/A-10),F=B(U+1,D),W=B(U,D+1);return O+N<1?(1-O-N)*B(U,D)+O*F+N*W:(O+N-1)*B(U+1,D+1)+(1-N)*F+(1-O)*W},tint:x,aisle:c,scallop:w,material:M=>Rx(M,d),tex:_,common:d,damp:r,seed:o,lean:i,room:n}}function Gu(i,e){let{height:t,tint:n,scallop:s,tex:r,lean:o}=e,a=at(i),c=e.material({map:r,bumpMap:r,bumpScale:.053,roughness:.937,vertexColors:!0});Ft(a,fn(o?108:195,o?96:147,(f,d)=>{let g=f*24-12,_=d*20-10;return Y(g,t(g,_),_)},{tint:(f,d,g)=>n(g),tex:(f,d)=>[f*7.3,d*6.534]}),c,!1);let u=e.material({map:r,bumpMap:r,bumpScale:.094,roughness:.897,vertexColors:!0});return Ft(a,fn(o?123:273,o?35:68,(f,d)=>s(Ye*f,d),{flip:!0,tint:(f,d,g)=>n(g).multiplyScalar(.926-.216*d),tex:(f,d)=>[f*16.56,d*2.71]}),u,!1),a}function ns(i,e){let t=new Pr(1,i),n=t.attributes.position,s=Y(),r=[],o=St(44+e),a=o()*50,c=o()*50,l=o()*20;for(let h=0;h<n.count;h++){s.fromBufferAttribute(n,h);let{x:u,y:f,z:d}=s,g=gt(a+u*1.777+d*.75,c+f*1.16-u*.7),_=gt(a+1.44*d+2.61*f,l+u*2.59-d*.838),m=gt(u+3.5*d,l+f*5.63),p=1+.226*g+.17*_+.067*m,b=.802+.34*g+.25*_+.1*m;r.push(b,b*(1-.09*m),b*(1-.17*m)),s.multiplyScalar(p),s.x+=.096*f,s.y-=.047*d,n.setXYZ(h,s.x,s.y,s.z)}return t.setAttribute("color",new At(r,3)),t.computeVertexNormals(),t}var Ai=class{constructor(e,t,n){this.root=e,this.material=t,this.geos=n,this.holder=new Vt,this.bins=n.map(()=>[])}add(e,t,n,s,r,o,a,c,l,h=!1){let u=this.holder;u.position.copy(t),u.scale.set(s,r,o),u.rotation.set(a,c,l,"YXZ"),u.updateMatrix(),this.bins[e].push({mat:u.matrix.clone(),c:n,shadow:h})}finish(){for(let e=0;e<this.geos.length;e++){let t=this.bins[e];if(!t.length)continue;let n=new vr(this.geos[e],this.material,t.length);for(let s=0;s<t.length;s++)n.setMatrixAt(s,t[s].mat),n.setColorAt(s,t[s].c);n.castShadow=t.some(s=>s.shadow),n.receiveShadow=!0,this.root.add(n)}}};function Wu(i,e){let{seed:t,lean:n,damp:s,scallop:r,tex:o,tint:a,height:c}=e,l=St(t-441),h=()=>l()-.5,u=e.material({vertexColors:!0,roughness:.809,flatShading:!0}),f=e.material({vertexColors:!0,bumpMap:o,bumpScale:.018,map:o,roughness:.881}),d=[ns(0,1),ns(0,26),ns(0,87)],g=[ns(1,64),ns(2,2),ns(2,11),ns(3,27)],_=De(15848342),m=De(10962201),p=De(6567710),b=De(3941915),y=De(10785922),x=(D,O,N=1)=>{let B=l();return O.clone().lerp(B<.016?_:B<.067?m:B<.113?y:B<.374?b:B<.737?p:a(D),.18+.63*l()**.66).multiplyScalar((.49+.91*l())*N)},w=at(i),S=new Ai(w,f,g),A=new Ai(w,u,d),C=n?.487:1,M=(D,O,N)=>{let B=Y(D,c(D,O),O),F=x(B,a(B),N);return{p:B,c:F}};function v(D,O,N,B){let{p:F,c:W}=M(D,O,B),ee=N*(.717+l()),se=N*(.314+.672*l()),le=N*(.49+.71*l());F.y+=se*(.217+.46*l());let ge=N<.093,Oe=ge?Dt(l()*3):N<.239?0:N<.441?1:2,Le=Ye*l();if((ge?A:S).add(Oe,F,W,ee,se,le,h()*.541,Le,h()*.586,!ge),N>.15)for(let X=0;X<(n?4:9);X++){let oe=l()*Ye,ae=D+he(oe)*N*(.41+l()),ye=O+q(oe)*N*(.41+l()),Se=Y(ae,c(ae,ye),ye),we=N*(.112+.343*l());Se.y+=we*.193,A.add(Dt(l()*3),Se,x(Se,W),we,we*(.48+.881*l()),we*.872,h(),l()*Ye,h())}}function E(D,O){let N=Pn((D+.49)/5.23,O/3.42);return(1-e.aisle(D,O))*Re(.853,1.42,N)*Re(.721,1.32,Pn((D-4.319)*.48,O*.427))}for(let D=0;D<7639*C;D++){let O=h()*18.614,N=h()*14.28,B=E(O,N),F=(.008+.058*l()**3)*(.61+B*1.64);v(O,N,F,.927)}for(let D=0;D<428*C;D++){let O=h()*18.417,N=h()*14.39,B=E(O,N);B<.07||v(O,N,B*(.061+.386*l()**2),.98)}for(let D=0;D<275*C;D++){let O=l()*Ye,N=q(O)*(5.81+l()*2.08),B=he(O)*(7.393+l()*2.659);v(B,N,(.11+l()**2*.61)*(1-.947*e.aisle(B,N)),1.02)}S.finish(),A.finish();let I=[],U=19;for(let D=0;D<U;D++){let O=at(i),N=(D+.5)*Ye/U,B=new Ai(O,f,g),F=new Ai(O,u,d);I.push({n:O,x:he(N),z:q(N)});for(let W=0;W<Math.ceil(C*66);W++){let ee=N+h()*Ye/U,se=l()*.741,le=r(ee,se),ge=.153+.664*l()**1.34;le.x+=he(ee)*ge*.209,le.z+=q(ee)*ge*.24;let Oe=x(le,a(le),.952);B.add(ge<.25?0:ge<.49?1:ge<.72?2:3,le,Oe,ge*1.24,ge*(.607+.594*l()),ge,h()*1.31,l()*Ye,h());for(let Le=0;Le<(n?1:4);Le++){let X=le.clone().add(Y(h()*ge*1.23,h()*ge*1.272,h()*ge*1.23)),oe=ge*(.073+.448*l());X.x-=he(ee)*ge*.693,X.z-=q(ee)*ge*.693,F.add(Dt(l()*3),X,x(X,Oe),oe,oe*.764,oe*1.14,h(),l()*Ye,h())}}B.finish(),F.finish()}return(D,O)=>{let N=D.x-O.x,B=D.z-O.z,F=Ne(.002,Pn(N,B));for(let W of I)W.n.visible=W.x*N+W.z*B<F*.57}}function Ix(i,e,t,n,s,r){let o=St(t),a=o()<.5?1:-1,c=Y(he(r),0,q(r)),l=Y(-q(r),0,he(r)),h=x=>x*(o()-.5),u=at(i),f=De(6567971),d=De(14986608),g=De(16507047),_=De(7684897),m=De(11501655),p=new Ai(u,s,[new Gi(1,13,10)]),b=Re(.568,.878,e.damp);function y(x,w,S,A){let C=new Si(x,!1,"centripetal"),M=C.getLength(),v=.826+o()*.296,E=B=>w*(.027+.973*(1-B)**(S?.657:.41))*(1+.108*q(27*B)+.073*he(36*B)+.091*he(91*B)),I=A?m:f,U=A?g:d;if(qt(u,n,x,E,S===0?23:11,S===0?11:6,{tint:(B,F,W)=>{let ee=.158*S+.227*B+.094*he((3*F+B)*Ye),se=gt(B*17+F,5.619+he(Ye*F)*4.1)*.376;return I.clone().lerp(U,ct(ee+se+.49*Re(.612,.997,B),0,1)).lerp(_,.23*(1-B)).multiplyScalar(v*(.634+.228*q((4*F+.36*B)*Ye)+.19*B+.231*S))},tex:(B,F)=>[B*2.316,F*.67],shadow:!1}),b>0&&o()<.148+.663*b){let B=.6+.373*o(),F=C.getPoint(B),W=(.045+.116*o()**1.34)/(1+S*.569);F.y-=.631*W+.369*E(B),F.addScaledVector(c,-E(B)*.657),p.add(0,F,De(11243362),W,W*(.949+o()*.297),W,0,0,h(.49))}if(S>=2||M<.476)return;let N=S?e.lean?1:2:e.lean?5:9;for(let B=0;B<N;B++){let F=.216+.717*(B+o())/N,W=B%2?-1:1,ee=C.getPoint(F),se=C.getTangent(F),le=se.clone().multiplyScalar(.267+o()*.31).addScaledVector(l,W*(.4+o()*.821));le.y-=o()*.74,le.addScaledVector(c,h(.847)).normalize();let ge=(.1+.351*o())*M,Oe=[ee];for(let Le=1;Le<=4;Le++){let X=nt(ee,le,ge*Le/4);X.y-=(Le/4)**2*ge*.311,X.addScaledVector(se,.126*ge*q(4*Le+.711)),X.addScaledVector(l,ge*.09*h(2)),X.addScaledVector(c,ge*.166*h(1)),Oe.push(X)}y(Oe,E(F)*(.342+.304*o()),S+1,A||o()<.687)}}for(let x=0;x<2;x++){let w=r+h(.206),S=.672+.192*o(),A=.16+.291*o(),C=.57+o()*.81,M=[];for(let v=0;v<=9;v++){let E=v/9,I=S*(1-.953*E),U=e.scallop(w+a*E*A+h(.067),I),D=q(E*Qe*.997);U.addScaledVector(c,.331*(1-E)-D*C-.407*E),U.addScaledVector(l,.36*he(12*E+.817*x)),M.push(U)}y(M,(x?.074:.128)*(.92+.51*o()),0,o()<.33)}return Bt(u),p.finish(),{base:u,radial:c}}function Px(i,e,t,n,s,r,o,a,c,l){let h=at(i),u=t()>.5?1:-1,f=t()*8,d=De(l),g=De(6039570),_=De(4073753),m=t()*Ye,p=.201+.247*t(),b=Y(he(a),0,q(a)),y=Y(-q(a),0,he(a)),x=(A,C)=>{let M=(A-.5)*c,v=(C-.5)*2,E=q(Qe*A)**.719,I=(.92+.196*gt(16*A+f,v))*(1-.32*Re(.554,.89,gt(18*A+f,v+7))),U=nt(Y(r,0,o),b,M).addScaledVector(y,c*(.066*q(4.711*A+m)+v*I*p*.676*E)),D=e.height(U.x,U.z),O=.129*Re(.63,.975,A)+.037*he(11*A+f),N=.083*v*v+.121*et(v)**3*(.49+.511*q(6.7*A+u));return U.y=D+c*(.017+.057*q(4.12*A-u)+O+N+.031*gt(9*A,v*5)),U},w=fn(36,10,x,{tint:(A,C,M)=>d.clone().lerp(g,.35+.381*gt(A*14,M.z*6+C*4)).lerp(_,.534*Re(.56,1,et(C-.5)*2)).multiplyScalar(.741+.324*q(6*A)+.19*q(33*C)),tex:(A,C)=>[.553*A,.297*C]});Ft(h,w,s,!1);let S=(A,C,M,v,E)=>{let I=Array.from({length:9},(U,D)=>{let O=D/8,N=x(A+v*O,C+(M-C)*O);return N.y+=E*.143,N});qt(h,n,I,U=>E*(1-.838*U),13,6,{shadow:!1,tint:(U,D)=>d.clone().multiplyScalar(.727+.5*q(6.283*D))})};S(0,.5,.5,.992,c*.0191);for(let A=0;A<7;A++)S(.134+A*.094,.5,A%2?.87:.096,.207+t()*.096,c*.00651);Bt(h)}function Xu(i,e){let t=St(e.seed+791),n=e.material({vertexColors:!0,bumpMap:e.tex,bumpScale:.026,roughness:.739}),s=e.material({metalness:.238,roughness:.073,envMapIntensity:1.511}),r=e.material({vertexColors:!0,bumpMap:e.tex,bumpScale:.011,roughness:.822,side:dn}),o=[],a=[-.975,-.48,.079,.64,1.192,1.837,2.7,3.173,3.85,4.52];for(let l=0;l<a.length;l++){if(e.lean&&l%3===0)continue;let h=a[l]+(t()-.5)*.258;o.push(Ix(i,e,e.seed+411*l,n,s,h))}let c=at(i);for(let[l,h,u,f,d]of[[-5.752,-1.951,1.727,2.286,13992233],[-3.321,4.256,.485,2.069,14316066],[2.145,4.141,-.428,1.536,13928496],[-6.69,1.26,.791,1.817,12021274],[5.611,4.224,-.771,1.817,12476947],[6.593,-2.901,-.815,1.97,14391082],[3.356,-4.316,-.78,1.137,14060573],[-2.91,-3.285,.23,1.337,12280857]])e.aisle(l,h)>.26||l>3.5&&e.room?.brood>10||Px(c,e,t,n,r,l,h,u,f,d);return(l,h)=>{let u=Nt(l,h);u.y=0,u.normalize();for(let{base:f,radial:d}of o)f.visible=u.dot(d)<.286}}var qu=`
  varying vec2 v;
  void main(){
    v=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }
`,Lx=`
  uniform sampler2D image,depth;
  uniform vec2 pixel,pr;
  uniform vec4 scan;
  uniform float closeUp,farAway,plane,stopWidth,aperture,ao,scale;
  varying vec2 v;
  const float rad=2.39996323;
  float noise(vec2 p){return fract(52.982*.9999*fract(dot(p,vec2(.06711056,.00583715))));}
  float distanceAt(vec2 p){
    float d=texture2D(depth,p).x;
    return closeUp*farAway/(farAway-d*(farAway-closeUp));
  }
  vec3 at(vec2 p){
    float d=distanceAt(p);
    return vec3((2.*(scan.xy+scan.zw*p)-1.)*pr,-1.)*d;
  }
  float coverage(vec3 p){
    if(p.z < -farAway*.979)return 1.;
    vec3 l=p-at(v-vec2(pixel.x,0.));
    vec3 r=at(v+vec2(pixel.x,0.))-p;
    vec3 b=p-at(v-vec2(0.,pixel.y));
    vec3 t=at(v+vec2(0.,pixel.y))-p;
    vec3 tangent=abs(l.z)<abs(r.z)?l:r;
    vec3 bitangent=abs(b.z)<abs(t.z)?b:t;
    vec3 normal=normalize(cross(tangent,bitangent));
    if(normal.z<0.)normal*=-1.;
    float seed=noise(gl_FragCoord.xy+floor(.5+scan.xy/scan.zw/pixel));
    float phase=seed*6.283185;
    vec2 u=vec2(cos(phase),sin(phase));
    float farR=clamp(.043*(-p.z),.135,.566)*scale;
    float radius=min(min(.077/scan.w,pixel.y*104.),farR/max(.12,-2.*p.z*pr.y)/scan.w);
    float sum=0.;
    for(int i=0;i<STEPS;i++){
      float h=(float(i)+.574+.391*seed)/float(STEPS);
      float band=radius*mix(.054,1.,h*h);
      vec2 coord=v+band*u*vec2(pixel.x/pixel.y,1.);
      vec3 dp=at(coord)-p;
      float d=length(dp);
      float facing=max(0.,(dot(normal,dp)-farR*.006)/(d+.00001)-.069);
      sum+=facing*(1.-smoothstep(farR*.092,farR,d));
      u=mat2(-.737369,.675491,-.675491,-.737369)*u;
    }
    return 1.-clamp(sum*(ao/float(STEPS)),0.,.833);
  }
  void main(){
    vec3 p=at(v);
    vec3 c=texture2D(image,v).rgb;
    float s=coverage(p);
    c*=vec3(pow(s,.827),s,s*s*.39+s*.61);
    float delta=-p.z-plane;
    float drift=max(0.,abs(delta)-stopWidth);
    float d=clamp(drift/max(.168,.53*plane-.47*p.z)*aperture,0.,1.);
    gl_FragColor=vec4(c,.5+.4999*sign(delta)*d);
  }
`,Dx=`
  uniform sampler2D print;
  uniform vec4 scan;
  uniform vec2 pixel;
  uniform float radius,grain;
  varying vec2 v;
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  float meterLight(vec3 c){return dot(c,vec3(.257,.657,.086));}
  vec3 gather(vec4 local){
    float offset=local.a*2.-1.,width=abs(offset)*radius;
    if(width<.48)return local.rgb;
    vec3 sum=local.rgb;
    float total=1.;
    float angle=6.283*hash(floor(gl_FragCoord.xy)+floor(.5+scan.xy/scan.zw/pixel));
    vec2 axis=vec2(cos(angle),sin(angle));
    for(int i=0;i<TAPS;i++){
      float a=(float(i)+.637)/float(TAPS);
      float q=sqrt(a);
      vec2 xy=v+axis*q*width*pixel;
      vec4 sampleColor=texture2D(print,xy);
      float shift=sampleColor.a*2.-1.;
      float l=meterLight(sampleColor.rgb);
      float drop=offset<0.?1.:smoothstep(.002,max(.018,.65*offset),shift);
      float k=drop*(1.+min(3.,l*2.87))*(.91+.12*q);
      sum+=sampleColor.rgb*k;
      total+=k;
      axis=mat2(-.737369,.675491,-.675491,-.737369)*axis;
    }
    return mix(local.rgb,sum/total,smoothstep(.466,1.649,width));
  }
  void main(){
    vec4 s=texture2D(print,v);
    vec3 c=gather(s);
    // Retain a little blue reflection in the thickest black shell.
    c*=vec3(1.024,1.005,.992);
    float l=meterLight(c);
    c=mix(vec3(l),c,.917);
    c+=vec3(.00059,.0011,.00184)*(1.-smoothstep(0.,.23,l));
    vec2 xy=v*scan.zw+scan.xy-.5;
    float vignette=clamp(1.-.667*dot(xy,xy),.48,1.);
    c*=vignette;
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    float noise=hash(gl_FragCoord.yx+floor(.5+scan.yx/scan.wz/pixel.yx))-.5;
    gl_FragColor.rgb+=grain*vec3(noise);
  }
`;function Yu(i,e){let t=i.getContext(),n=Math.min(e?0:4,t.getParameter(t.MAX_SAMPLES)),s=t.getExtension("EXT_color_buffer_float")?Ei:Sn,r=new ki(8,8,qn),o=new _n(8,8,{type:s,samples:n,depthBuffer:!0,depthTexture:r,resolveDepthBuffer:!0}),a=new _n(8,8,{type:s,depthBuffer:!1}),c={value:new Te(1/8,1/8)},l={value:new Te(1,1)},h={value:new bt(0,0,1,1)},u=new Hi(2,2),f=new Ht(u);f.frustumCulled=!1,f.material.dispose();let d=new Xi(-1,1,1,-1,0,1),g=new un({defines:{STEPS:e?8:18},vertexShader:qu,fragmentShader:Lx,toneMapped:!1,uniforms:{image:{value:o.texture},depth:{value:r},pixel:c,pr:l,scan:h,closeUp:{value:.04},farAway:{value:83},plane:{value:10},stopWidth:{value:1.36},scale:{value:1},aperture:{value:2.627},ao:{value:4.64}}}),_=new un({defines:{TAPS:e?17:40},vertexShader:qu,fragmentShader:Dx,uniforms:{print:{value:a.texture},pixel:c,scan:h,radius:{value:18},grain:{value:.0151}}});function m(y,x){o.setSize(y,x),a.setSize(y,x),c.value.set(1/y,1/x)}function p(y,x,w,S=1.5,A=2.069,C=4.279){let M=x.projectionMatrix.elements,v=x.view;v?.enabled?h.value.set(v.offsetX/v.fullWidth,1-(v.offsetY+v.height)/v.fullHeight,v.width/v.fullWidth,v.height/v.fullHeight):h.value.set(0,0,1,1),l.value.set(1/(M[0]*h.value.z),1/(M[5]*h.value.w)),_.uniforms.radius.value=mt(e?26:53,1/(c.value.y*h.value.w)*(e?.022:.0325));let E=g.uniforms;E.closeUp.value=x.near,E.farAway.value=x.far,E.plane.value=w,E.stopWidth.value=S,E.aperture.value=A,E.ao.value=C,i.info.reset(),i.info.autoReset=!1,i.setRenderTarget(o),i.render(y,x),i.setRenderTarget(a),f.material=g,i.render(f,d),i.setRenderTarget(null),f.material=_,i.render(f,d)}function b(){g.dispose(),_.dispose(),o.dispose(),a.dispose(),u.dispose()}return{resize:m,render:p,dispose:b}}var Xr={honey:{name:"\u7425\u73C0",key:16770249,k:2.314,rim:16765847,r:2.686,top:12836095,base:13469265,f:.633,env:.723,spot:10271993,s:1.22,x:4.13,y:6.161,z:4.105,ev:1.018},pearl:{name:"\u6708\u767D",key:15528959,k:2.671,rim:9295868,r:3.791,top:13229823,base:12691604,f:.837,env:.72,spot:16761748,s:1.48,x:2.399,y:7.151,z:2.63,ev:.97},side:{name:"\u63A0\u5149",key:16765086,k:3.511,rim:16764051,r:1.142,top:9026047,base:13142105,f:.504,env:.427,spot:9154047,s:1.153,x:5.595,y:3.559,z:-1.484,ev:1.11},ember:{name:"\u6697\u7EA2",key:16734236,k:2.699,rim:16465686,r:6.991,top:16752220,base:14303510,f:.551,env:.151,spot:16139289,s:3.496,x:-2.934,y:5.71,z:3.437,ev:1.205}};function Zu(i,e,t){let n=[[Y(-.39,.86,.21),.704,.103,5.92,16773086],[Y(.294,.421,-.918),.551,.15,5.5,16767664],[Y(-.753,.359,-.586),.116,.319,3.6,15723775],[Y(.58,.28,.792),.206,.431,1.927,14871551],[Y(.025,.172,1),.137,.224,3.49,12245759],[Y(.675,.086,-.691),.078,.216,4.11,16645093],[Y(-.629,-.184,.811),.131,.171,1.47,14913095]].map(([y,x,w,S,A])=>{y.normalize();let C=Y().crossVectors(y,Y(0,1,0)).normalize();return{n:y,side:C,top:Y().crossVectors(C,y),w:x,h:w,color:De(A).multiplyScalar(S)}}),s=t?256:512,r=s/2,o=new Float32Array(s*r*4),a=Y(),c=De(0),l=De(10795468),h=De(11694669);for(let y=0;y<r;y++){let x=Qe*((y+.5)/r-.5);for(let w=0;w<s;w++){let S=Ye*((w+.5)/s-.5);a.set(he(S)*he(x),q(x),q(S)*he(x)),c.copy(h).lerp(l,Re(-.3,.617,a.y)).multiplyScalar(.154+.146*a.y+.035*q(4*S));for(let{n:C,side:M,top:v,w:E,h:I,color:U}of n){if(a.dot(C)<.55)continue;let D=1-Re(.838,1.1,Ne(et(a.dot(M))/E,et(a.dot(v))/I));c.r+=U.r*D,c.g+=U.g*D,c.b+=U.b*D}let A=4*(y*s+w);o[A]=c.r,o[A+1]=c.g,o[A+2]=c.b,o[A+3]=1}}let u=new oi(o,s,r,$t,wn);u.mapping=Ps,u.needsUpdate=!0,u.colorSpace=ii;let f=new ks(e),d=f.fromEquirectangular(u);f.dispose(),u.dispose(),i.environment=d.texture,i.environmentIntensity=.719;let g=new qi(16771793,1.824);g.position.set(3.591,8.434,4.132),g.castShadow=!0,g.shadow.mapSize.setScalar(t?1024:2048),g.shadow.normalBias=.009,g.shadow.bias=-173e-6,g.shadow.radius=3,Object.assign(g.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.31,far:24}),g.shadow.camera.updateProjectionMatrix(),i.add(g);let _=new qi(16767916,2.977);_.position.set(-3,4,-7);let m=new Ur(14215164,12420177,.796);i.add(m,_);let p=new qi(10271993,1.002);p.position.set(-4.97,1.563,3.513),i.add(p);function b(y="honey",x=0,w=1){let S=Object.hasOwn(Xr,y)?Xr[y]:Xr.honey,A=S.x*he(x)+S.z*q(x),C=S.z*he(x)-S.x*q(x);g.color.set(S.key),g.intensity=S.k,g.position.set(A,S.y,C).setLength(10),_.color.set(S.rim),_.intensity=S.r,_.position.set(-2.617+.979*q(x),4.11,-5.764+.841*he(x)),p.color.set(S.spot),p.intensity=S.s,m.color.set(S.top),m.groundColor.set(S.base),m.intensity=S.f,i.environmentIntensity=S.env,i.environmentRotation.y=x*.426,e.toneMappingExposure=S.ev*w}return b(),{key:g,rim:_,fill:m,spot:p,light:b,dispose(){d.dispose(),g.shadow.dispose()}}}var Wt=class{constructor(e=72,t=!1){this.r=St(e),this.lean=t,this.p=[],this.c=[],this.n=[],this.idx=[]}strand(e,t,n,s,r,o,a=.31,c=!1){let l=this.p,h=this.c,u=this.n,f=this.idx,d=Tn(t,n);if(d.lengthSq()<1e-10)return;d.normalize();let g=(E,I,U)=>{let D=l.length/3;return l.push(E.x,E.y,E.z),h.push(o.r*I,o.g*I,o.b*I),u.push(U.x,U.y,U.z),D},_=nt(n,t,-.31).normalize(),m=nt(e,n,-r*.094),p=g(nt(m,d,-r),.23,_),b=g(nt(m,d,r),.23,_),y=nt(nt(m,t,s),n,-s*a*.46),x=g(y,1.19,n);if(c||this.lean){f.push(p,x,b);return}let w=nt(nt(m,t,s*.47),n,s*a*.063),S=g(nt(w,d,-r*.646),.95,_),A=g(nt(w,d,r*.646),.95,_);f.push(p,S,b,b,S,A,S,x,A);let C=Tn(d,t).normalize(),M=g(nt(m,C,-r*.82),.42,n),v=g(nt(m,C,r*.82),.42,n);f.push(M,v,x)}coat(e,t,n,s={}){if(!e?.surface)return;let r=this.r,{reverse:o=!1,scatter:a=.34,across:c=0,lift:l=.27,bend:h=.27,guard:u=.049,light:f=12230263,dark:d=7362884,vary:g=.52,accept:_=()=>!0,u0:m=.08,u1:p=.92}=s,b=Math.ceil(t*(this.lean?.39:1)),y=De(d),x=De(f);for(let w=0;w<b;w++){let S=Mt(m,p,r()),A=r(),C=e.surface(S,A);if(!_(C,S,A))continue;let{n:M,du:v,dv:E}=Gs(e.surface,S,A),I=r()<u,U=n*(1+g*(r()-.5))*(I?2.528:1.11),D=l+.19*r()+(I?.66:0),O=v.multiplyScalar(o?1:-1).addScaledVector(E,(r()-.5)*a+c).addScaledVector(M,D).normalize(),N=y.clone().lerp(x,r()**2*(I?.861:.651)).multiplyScalar(I?.918:.656);this.strand(C,O,M,U,(I?.00394:.00222)*(.811+.456*r())*(s.size||1),N,h,!I)}return e}mount(e,t){if(this.idx.length)return Ft(e,Hs(this.p,this.idx,null,this.c,this.n),t,!1,!0)}};function Ux(i,e){let t=e?256:512,n=document.createElement("canvas");n.width=n.height=t;let s=n.getContext("2d"),r=s.createImageData(t,t),o=r.data,a=St(i);for(let l=0;l<o.length;l+=4){let h=(a()-.5)*31+(a()-.5)*11;o[l]=o[l+1]=o[l+2]=167+h,o[l+3]=255}s.putImageData(r,0,0),s.scale(t/512,t/512);for(let l=0;l<1605;l++){let h=a()*512,u=a()*512,f=.55+a()**2*2.68,d=.36+a()*.48;s.fillStyle="rgba(99,99,99,"+d+")",s.beginPath(),s.ellipse(h,u,f*1.32,f,a()*.4-.2,0,Ye),s.fill(),l%3===0&&(s.lineWidth=.69,s.strokeStyle="rgba(220,220,220,.32)",s.beginPath(),s.arc(h,u,f+.68,.6,2.8),s.stroke())}for(let l=0;l<520;l++){let h=a()*512,u=a()*512,f=2+a()**2*15;s.lineWidth=.38+a()*.95,s.strokeStyle=a()>.3?"#0f0f0f38":"#ebebeb4f",s.beginPath(),s.moveTo(h,u),s.quadraticCurveTo(h+f*.414,u+1,h+f,u+a()**2*5-2),s.stroke()}let c=new Bi(n);return c.wrapS=c.wrapT=Gn,c.anisotropy=4,c}function Ju(i=!1){let e=Ux(358,i),t=new bn({vertexColors:!0,side:dn,roughness:.62,metalness:0,shadowSide:On});t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=mix(.651,1.21,pow(1.-abs(dot(normal,normalize(vViewPosition))),2.915));
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"burrow-hairs-01";let n=(a,c=.5,l=0,h={})=>new bn({color:a,roughness:c,metalness:l,...h}),s=(a,c,l=.014,h=!1)=>n(a,c,.03,{bumpMap:e,bumpScale:l,vertexColors:h,...i?{}:{roughnessMap:e,roughness:c*1.47}}),r=(a,c)=>n(a,c,.023),o=s(4992025,.433,.005);return{lean:i,pores:e,bristle:t,black:s(1710102,.319,.027),integument:s(16777215,.396,.018,!0),chest:s(2301469,.39,.028),cheek:s(16777215,.372,.024,!0),gaster:s(16777215,.324,.021,!0),edge:s(3613207,.415,.007),membrane:s(8413512,.62,.013),link:r(2955277,.48),deep:r(919815,.59),seam:r(1117193,.49),amber:o,radicle:r(8207645,.323),lip:r(3481622,.314),tarsus:r(6305305,.422),hoof:r(2693130,.294),blade:s(4728342,.36,.008),limb:s(16777215,.419,.011,!0),eye:r(985865,.137),ocellus:r(1313542,.168),lens:n(16777215,.173,.051,{vertexColors:!0}),honey:n(9983012,.36,.053),pearl:n(16777215,.356,.015,{vertexColors:!0}),silk:s(13805418,.7,.011),eggshell:n(16773069,.249,.01,{bumpMap:e,bumpScale:.0012}),chaff:s(9593386,.684,.004),matte:n(7030835,.87)}}function Ku(i,e,t=!1){let n=at(i,t?-1.29:-1.53,-.238);n.userData.part="abdomen";let s=t?.92:1,r=t?.81:1,o=De(2169881),a=De(6505774),c=De(3810843),l=De(1511178),h=new Wt(821,e.lean);function u(_,m,p=0){let b=_*Qe,y=Ye*m,x=he(y),w=q(y),S=q(b),A=1+.102*-he(b),C=1.15*S*A+p,M=.103+.218*S+.068*_,v=-1.946-1.861*he(b)-.108*S*x+.191*S*(1-_)-.083*S*x*x,E=M+C*Gr(x,.922)*(x<0?.966:1.065),I=C*Gr(w,.945)*1.019;return Y(v*s,E*r,I*r)}let f=t?[.013,.221,.348,.473,.636,.996]:[.008,.203,.344,.481,.635,.993],d=e.lean?42:78;Ft(n,fn(56,d,(_,m)=>u(_,m,-.024),{close:!0}),e.membrane);for(let _=0;_<f.length-1;_++){let m=f[_],p=f[_+1],b=_===f.length-2,y=_===0?0:.0015,x=(C,M)=>{let v=Mt(m+y,p-(b?0:.0013),C),E=he(M*Ye),I=Math.exp(-(((E+.42)/.027)**2)),D=.027-(1-Re(0,.035,C)+Re(.876,1,C)*.727)*.037-.019*I+q(C*Qe)*.011;return u(v,M,D)},w=fn(b?35:19,d,x,{close:!0,tex:(C,M)=>[C*(b?1.68:1),M*3.25],tint:(C,M)=>{let v=he(M*Ye),E=Re(-.53,-.387,v);return c.clone().lerp(o,E).lerp(a,.59*(1-Re(.025,.097,C))).lerp(l,Re(.856,1,C)*.81).multiplyScalar(.823+.323*Re(-.61,1,v)+.071*he(M*43.9823))}}),S=Ft(n,w,e.gaster);S.surface=x,h.coat(S,b?3973:2168,.052,{lift:.276,scatter:.585,guard:.023,light:11309159,dark:4733227,u0:.029,u1:.982,accept:(C,M,v)=>he(Ye*v)>-.83||M<.27});let A=18+_*9;for(let C=0;C<A;C++){let M=.065+h.r()*.05,v=(C+h.r()*.6)/A,{n:E,du:I}=Gs(x,M,v);h.strand(x(M,v),I.negate().addScaledVector(E,.76).normalize(),E,.091+h.r()*.104,.0047,De(9861716),.382)}}for(let _ of[-1,1]){let m=[];for(let p=0;p<=28;p++)m.push(u(.128+.758*p/28,_*.319,.013));qt(n,e.seam,m,.012,35,6)}let g=Y(-3.744*s,.053,-.009);rt(n,e.lip,g.x,g.y,0,.098,.186,.179,-.47,13);for(let _=0;_<27;_++){let m=Ye*_/27,p=Y(-.61,.83*q(m),.87*he(m)).normalize(),b=nt(g,p,.155);h.strand(b,Y(-1,.13*q(m)-.125,.23*he(m)).normalize(),p,.098+h.r()*.088,.0052,De(11637607))}return h.mount(n,e.bristle),Bt(n),n}function Nx(i,e,t){let n=t?-1.67:-1.92,s=t?-.58:-.89,r=at(i,n,-.259),o=s-n;r.userData.part="waist",Xt(r,e.link,[[0,0,.116,.117],[.144,0,.174,.192],[o*.4,.012,.159,.196],[o*.8,0,.145,.171],[o,0,.187,.179]],{m:20});let a=Xt(r,e.chest,[[.144,0,.055,.106],[.219,.094,.232,.231],[.302,.181,.352,.29],[.391,.212,.417,.32],[.488,.183,.377,.298],[.526,.109,.293,.256],[.537,-.04,.112,.217]],{radial:.766,finish:(l,h,u,f)=>(l.x+=.105*f,l)}),c=new Wt(107,e.lean);c.coat(a,156,.064),c.mount(r,e.bristle),Bt(r)}function $u(i,e,t,n){let s=n?.82:1,r=at(i);if(r.scale.z=t*s,r.scale.y=s,n)rt(r,e.chest,-.734,-.183,.388,.394,.476,.264,.156),rt(r,e.chest,.027,-.147,.454,.528,.439,.238,.037),rt(r,e.edge,.534,-.286,.48,.313,.212,.175,.37);else{rt(r,e.black,-.599,-.174,.436,.437,.492,.316,.091),rt(r,e.chest,-.021,-.086,.556,.626,.591,.367,-.12),rt(r,e.chest,.56,-.197,.492,.434,.482,.304,.26);let o=at(r);o.userData.part="scar";let a=rt(o,e.lip,-.178,.374,.767,.282,.109,.107,.201,29);a.rotation.y=.078,rt(o,e.deep,-.211,.349,.853,.212,.073,.034,.186,28),rt(o,e.amber,-.176,.36,.873,.145,.034,.028,.174,26),qt(o,e.chest,[[-.515,.348,.675],[-.317,.45,.8],[-.114,.486,.827],[.055,.466,.813]],l=>.032+.013*q(Qe*l),13);let c=(l,h,u=e.seam)=>qt(r,u,l,h,14,7);c([[-.418,-.289,.78],[-.305,-.19,.864],[-.029,-.086,.925],[.212,-.069,.895],[.423,-.061,.808]],.012),c([[-.573,-.053,.704],[-.523,.118,.744],[-.465,.26,.742]],.015,e.edge),c([[-.543,-.374,.696],[-.273,-.486,.782],[.126,-.532,.771],[.44,-.471,.687]],.019,e.edge),rt(r,e.deep,-.833,-.148,.714,.079,.047,.022,.03,14),rt(r,e.edge,-.657,.311,.589,.115,.066,.071,.19,14)}Bt(r)}function ju(i,e,t=!1){let n=at(i);n.userData.part="thorax";let s=new Wt(118,e.lean),r=(o,a,c=e.chest,l={})=>{let h=Xt(n,c,o,l);return s.coat(h,a,.058,{lift:.241,guard:.022,scatter:.62,dark:4929581,light:10847579}),h};return t?(r([[-1.04,-.143,.126,.236],[-.93,.026,.33,.4],[-.716,.085,.441,.518],[-.53,.04,.443,.529],[-.406,-.069,.381,.495],[-.28,-.128,.273,.386]],508),r([[-.54,-.143,.278,.357],[-.25,-.062,.432,.481],[.129,.032,.565,.573],[.461,.048,.563,.581],[.569,.042,.418,.469]],629),r([[.181,.049,.454,.548],[.336,.055,.595,.649],[.664,.019,.656,.692],[.928,.065,.574,.582],[1.058,.052,.31,.365],[1.129,.036,.203,.197]],783)):(r([[-1.203,-.13,.122,.184],[-1.129,-.053,.338,.382],[-.895,.022,.558,.553],[-.584,.018,.691,.711],[-.349,.05,.719,.666],[.13,-.012,.451,.502]],924),r([[-.65,.311,.434,.577],[-.547,.406,.513,.694],[-.257,.42,.604,.797],[.244,.338,.681,.863],[.613,.295,.584,.772],[.84,.206,.452,.654],[.986,.064,.272,.439],[1.017,.026,.129,.154]],1869,e.black,{radial:.846,tex:(o,a)=>[o*1.5,a*2.5]}),r([[-1.008,.231,.06,.209],[-.897,.395,.131,.296],[-.734,.587,.221,.49],[-.602,.648,.21,.613],[-.507,.682,.11,.558]],476,e.chest),r([[.306,-.133,.487,.528],[.627,-.076,.588,.772],[.789,.002,.536,.724],[.992,-.021,.377,.623],[1.118,-.036,.266,.398],[1.177,-.041,.142,.177]],627),rt(n,e.chest,-.054,-.302,0,.889,.431,.806,-.04,29)),rt(n,e.link,1.138,-.077,0,.309,.296,.344,-.21,21),s.mount(n,e.bristle),Bt(n),$u(n,e,-1,t),$u(n,e,1,t),Nx(n,e,t),n}function Fx(i,e,t,n){let s=at(i,.79,.062,.804*t);s.userData.part="eye",s.rotation.order="YXZ",s.rotation.y=.156*t,s.rotation.x=-.153*t,s.rotation.z=-.191,t<0&&(s.scale.z=-1),n&&s.scale.multiplyScalar(.868),rt(s,e.lip,0,0,-.016,.235,.264,.114,0,27),rt(s,e.eye,0,0,0,.224,.249,.108,0,28);let r=[],o=[],a=[],c=[],l=St(71),h=.22,u=.245,f=e.lean?.0271:.0209,d=f/Gt(3),g=(p,b,y,x,w,S,A,C)=>{let M=p+y*d,v=b+x*d,E=Gt(Ne(.008,1-(M/h)**2-(v/u)**2));o.push(M,v,.1152*E+w*d);let I=Y(.1152*M/(h*h*E)+y*S,.1152*v/(u*u*E)+x*S,1).normalize();return c.push(I.x,I.y,I.z),a.push(A.r*C,A.g*C,A.b*C),o.length/3-1},_=Math.ceil(h/f)+1,m=Math.ceil(u/(1.5*d))+1;for(let p=-_;p<=_;p++)for(let b=-m;b<=m;b++){let y=(p+Math.abs(b%2)*.5)*f,x=b*1.5*d;if((y/h)**2+(x/u)**2>.936)continue;let w=De(1051918).lerp(De(5781288),l()**4*.297),S=.098+l()*.046,A=g(y,x,0,0,S+.061,0,w,1.18);for(let C=0;C<6;C++){let M=C*Qe/3+Qe/6,v=he(M),E=q(M);e.lean||g(y,x,.764*v,.764*E,.061+.469*S,1.41*S,w,1),g(y,x,.97*v,.97*E,.061,2.371*S,w,.347)}for(let C=0;C<6;C++){let M=e.lean?1:2,v=A+1+C*M,E=A+1+(C+1)%6*M;r.push(A,v,E),e.lean||r.push(v,v+1,E,E,v+1,E+1)}}return Ft(s,Hs(o,r,null,a,c),e.lens),s}function Ox(i){let{position:e,normal:t}=i.attributes,n=new Map,s=Y(),r=[];for(let o=0;o<e.count;o++){s.fromBufferAttribute(e,o);let a=[s.x,s.y,s.z].map(c=>Math.round(c*1e5)).join(".");n.has(a)||n.set(a,[]),n.get(a).push(o),r.push(Y().fromBufferAttribute(t,o))}for(let o of n.values())for(let a of o){let c=r[a],l=c.clone();for(let h of o)a!==h&&c.dot(r[h])>.627&&l.add(r[h]);l.normalize(),t.setXYZ(a,l.x,l.y,l.z)}}function zx(i,e,t){let n=at(i,1.312,-.325+(t<0?.024:-.022),t*.39);n.userData.part="jaw";let s=at(n);s.scale.z=t;let r=new Rs;r.moveTo(-.109,.031),r.bezierCurveTo(.078,.176,.308,.203,.438,.079),r.bezierCurveTo(.527,-.031,.611,-.222,.671,-.482),r.quadraticCurveTo(.652,-.526,.568,-.392);for(let[h,u]of[[.541,-.4],[.509,-.293],[.463,-.315],[.44,-.211],[.394,-.234],[.357,-.146],[.326,-.17],[.281,-.112],[.256,-.128],[.215,-.084],[.193,-.104],[.106,-.039]])r.lineTo(h,u);r.quadraticCurveTo(.03,-.003,-.109,.031);let o=new Ir(r,{steps:1,depth:.056,bevelEnabled:!0,bevelSegments:4,bevelThickness:.04,bevelSize:.017,curveSegments:14});o.rotateX(Qe/2),o.translate(0,.022,0);let a=o.attributes.position;for(let h=0;h<a.count;h++){let u=a.getX(h),f=a.getZ(h),d=Lt(u/.62),g=1-.61*Re(.18,.68,u);a.setY(h,a.getY(h)*g-d*.203+.035*he(Qe*f/.46)*q(Qe*d))}o.computeVertexNormals(),Ox(o),Ft(s,o,e.blade),rt(s,e.edge,.016,-.022,.009,.211,.147,.14,-.17,22),qt(s,e.lip,[[.071,.029,.127],[.22,.015,.151],[.412,-.046,.078],[.539,-.139,-.166],[.643,-.184,-.417]],h=>.003+.017*(1-h),19,7);let c=St(227),l=new Wt(691,e.lean);for(let h=0;h<27;h++){let u=.053+c()*.373,f=Y(u,.023-.236*u,.153-.79*(u-.172)**2),d=Y(.29,.352,.84).normalize();l.strand(f,Y(.74,c()-.49,.223+c()*.338).normalize(),d,.061+c()*.084,.0038,De(11305296))}return l.mount(s,e.bristle),Bt(s),n}function Qu(i,e,t,n){let s=at(i,1.274,-.463,t*(n?.091:.176));s.userData.part="palp";let r=n?.59:1,o=[Y(0),Y(.107,-.055,t*.02),Y(.197,-.091,t*.027),Y(.276,-.114,t*.048),Y(.4,-.134,t*.083),Y(.455,-.143,t*.069),Y(.505,-.162,t*.031)];for(let a=1;a<o.length;a++){let c=.028-.00263*a;qa(s,e.amber,o[a-1],o[a],c*.81,c*.745,1.3,8),rt(s,e.radicle,o[a].x,o[a].y,o[a].z,c*.77,c*.77,c*.77,0,8)}return Bt(s),s.scale.setScalar(r),s}function Dc(i){return Y(1.487,.179,i*.288)}function ed(i,e,t=!1){let n=at(i,t?1.086:1.178,-.04);n.userData.part="face";let s=new Wt(418,e.lean),r=De(2169625),o=De(4400667),a=De(1643795),c=Xt(n,e.cheek,[[-.088,-.093,.151,.196],[.011,-.037,.451,.522],[.187,.026,.644,.692],[.534,.038,.748,.818],[.779,.025,.754,.827],[1.013,-.016,.688,.793],[1.24,-.056,.571,.682],[1.396,-.087,.414,.533],[1.464,-.144,.229,.364],[1.495,-.133,.114,.128]],{radial:.863,n:54,m:62,finish:(d,g,_,m,p)=>(d.x+=.067*m*m*(1-2*Re(.278,.83,g))*q(Qe*g)*m,d.x+=.057*Re(.34,.9,g)*p*p,d.y+=.023*he(3*_)*q(g*Ye),d),tint:(d,g)=>r.clone().lerp(o,Re(.567,.888,d)*.622).lerp(a,Re(.24,.91,he(Ye*g))*.613),tex:(d,g)=>[d*1.22,g*3.44]});s.coat(c,3682,.047,{scatter:.757,guard:.034,lift:.332,dark:4798509,light:10190938,accept:(d,g,_)=>!((d.x-.79)**2/.078+(d.y-.066)**2/.094<1&&et(d.z)>.68)});let l=Xt(n,e.chest,[[1.355,-.008,.156,.351],[1.489,-.061,.167,.416],[1.559,-.136,.137,.416],[1.593,-.182,.083,.317],[1.637,-.236,.018,.242]],{radial:.79,m:37,finish:(d,g,_)=>(d.x-=.083*q(_)**2+.021*q(Qe*g),d.y+=.023*he(4*_+g)*g,d)});s.coat(l,192,.06,{reverse:!0,guard:.108,lift:.33,dark:7033136});let h=[],u=[];for(let d of[-1,1]){let g=Dc(d);rt(n,e.deep,g.x-.063,g.y-.019,g.z,.086,.133,.144,-.14,21),rt(n,e.lip,g.x-.043,g.y-.045,g.z,.063,.119,.119,.123,21),rt(n,e.amber,g.x,g.y,g.z,.079,.076,.078,.13,18),qt(n,e.chest,[[1.091,.584,d*.177],[1.244,.461,d*.129],[1.37,.352,d*.12],[1.486,.251,d*.167],[1.493,.162,d*.159]],_=>.027+.046*q(Qe*_),19),qt(n,e.edge,[[1.529,-.243,d*.378],[1.58,-.271,d*.31],[1.617,-.288,d*.125],[1.614,-.29,0]],_=>.015-.005*_,12),Fx(n,e,d,t),h.push(zx(n,e,d)),u.push([Qu(n,e,d,!1),Qu(n,e,d,!0)])}if(!t){let d=at(n);d.userData.part="ocelli";for(let[g,_,m]of[[.688,.785,.155],[.688,.785,-.155],[.929,.733,0]])rt(d,e.edge,g,_-.02,m,.084,.032,.076,-.138,15),rt(d,e.ocellus,g,_-.003,m,.061,.032,.052,-.138,17);Bt(d)}s.mount(n,e.bristle),Bt(n);function f(d,g,_){for(let m=0;m<2;m++){let p=m?1:-1;h[m].rotation.y=-p*(.015+.359*g+.013*q(d*6+p)),h[m].rotation.z=-.043+.046*g+.012*q(d*3.9+p*.45);for(let[b,y]of u[m].entries())y.rotation.y=-p*(.06+.206*_*q(d*9.21+b+p*.572)),y.rotation.z=.093+.18*_*he(d*8.74+b+p*.753)}}return{root:n,speak:f}}function Nc(i,e,t,n,s){let r=Nt(e,i),o=r.length();r.divideScalar(Ne(1e-6,o));let a=ct(o,et(n-s)+1e-5,n+s-1e-5),c=(a*a+n*n-s*s)/(a*2),l=Gt(Ne(0,n*n-c*c)),h=nt(t,r,-r.dot(t));return h.lengthSq()<1e-5&&h.copy(Tn(r,et(r.z)<.7?Lc:Hr)),nt(nt(i,r,c),h.normalize(),l)}function Uc(i,e,t,n,s,r){let o=at(i),a=De(t==="tibia"?4334612:2758672),c=De(7681817);o.userData.part=["fore","middle","hind"][n%3];let h=(t==="femur"?[[0,0,.57],[.042,0,.71],[.143,.064,.916],[.358,.094,1],[.61,.112,.899],[.857,.052,.677],[.938,0,.605],[.984,0,.744],[1,0,.669]]:t==="tibia"?[[0,0,.769],[.04,0,.823],[.127,0,.631],[.48,-.014,.717],[.854,-.015,.928],[.966,0,1],[1,0,.719]]:[[0,0,.555],[.274,0,.926],[.616,.051,1],[.908,0,.857],[1,0,.594]]).map(([d,g,_])=>[s*d,g*r,r*_,r*_*.86]),u=Xt(o,e.limb,h,{n:t==="coxa"?9:18,m:e.lean?8:14,tint:(d,g)=>a.clone().lerp(c,.064+.47*(1-Re(0,.23,d))+.36*Re(.774,.988,d)).multiplyScalar(.908+he(Ye*g)*.14)});rt(o,e.link,0,0,0,r*.717,r*.704,r*.682,0,10);let f=new Wt(391+n,e.lean);if(f.coat(u,t==="coxa"?11:76,.061,{lift:.75,reverse:!0,scatter:.847,bend:.147,guard:.067,light:12816979,dark:7557162,size:.761}),t==="tibia"){let d=n%3===0?1:.49;qt(o,e.tarsus,[[s-.125,0,0],[s-.027,-.1,0],[s+.042,-.13*d-.04,0],[s+.142*d,-.16*d-.03,0]],g=>.037*(1-g)**.9+.001,13,8);for(let g=0;g<8;g++){let _=g*.798;f.strand(Y(s-.086,.061*he(_),.061*q(_)),Y(.915,.292*he(_),.292*q(_)),Y(.06,he(_),q(_)),.13+f.r()*.073,.0065,De(9851690))}}return f.mount(o,e.bristle),Bt(o),o}function Bx(i,e,t,n){let s=at(i),r=t%3===2?.436:.333,o=Gt(n*n-r*r);s.userData.part="toe";let a=[.051,.041,.039,.034,.029],c=[0,.397,.576,.716,.816,.93].map((u,f)=>Y(n*u,-.069*q(u*Math.PI)-.001*f,0)),l=new Wt(16+t,e.lean);for(let u=0;u<5;u++){let f=c[u],d=c[u+1];qa(s,e.tarsus,f,d,a[u]*.714,a[u]*1.017,1,8),rt(s,e.link,f.x,f.y,f.z,a[u]*.831,a[u]*.841,a[u]*.871,0,8);for(let g=0;g<5;g++){let _=l.r(),m=g%2?-1:1,p=f.clone().lerp(d,_);p.z+=m*a[u]*.629,l.strand(p,Y(.872,-.161,.517*m),Y(0,-.191,m),.081,.0029,De(11697219))}}let h=c.at(-1);rt(s,e.radicle,h.x,h.y,0,.041,.035,.044,0,10);for(let u of[-1,1]){let f=[h,Y(n*.969,.018,u*.037),Y(n*.992,.017,u*.053),Y(n,-.021,u*.054)];qt(s,e.hoof,f,d=>.0175*(1-d*.82),7,6)}return l.mount(s,e.bristle),Bt(s),{n:s,h:r,q:o}}var kx=[{start:[.777,-.292,.353],hip:[1.142,-.796,.618],reach:[2.38,2.116],toe:[.785,.619],F:1.148,T:1.047,P:.853,lift:.313},{start:[-.013,-.431,.412],hip:[-.165,-.793,.858],reach:[-.232,3.36],toe:[-.052,.999],F:1.309,T:1.244,P:.991,lift:.372},{start:[-.624,-.372,.341],hip:[-.937,-.734,.82],reach:[-3.836,2.785],toe:[-.894,.448],F:1.684,T:1.581,P:1.159,lift:.406}];function td(i,e,t){return Array.from({length:6},(n,s)=>{let r=s<3?1:-1,o=s%3,a=kx[o],c=Y(...a.start),l=Y(...a.hip);t&&(c.multiplyScalar(.848),l.y*=.861,l.z*=.883,l.x*=.91),c.z*=r,l.z*=r;let h=Uc(i,e,"coxa",s,c.distanceTo(l),.172),u=Uc(i,e,"femur",s,a.F,.11+o*.008),f=Uc(i,e,"tibia",s,a.T,.077+o*.005),d=Bx(i,e,s,a.P),g=Y([-.392,.179,-.426][o],1,r*[.453,.191,.537][o]),_=Y(a.toe[0],0,a.toe[1]*r).normalize(),m=Y(a.reach[0],0,a.reach[1]*r);r<0&&(m.x+=[.427,.382,.672][o],m.z+=[.179,.137,-.061][o]);let p=m.clone(),b=Y(),y=Y();function x(w,S,A=0){let C=c.clone().applyMatrix4(w),M=l.clone().applyMatrix4(w),v=d.h+.166*A,E=Gt(a.P*a.P-v*v);return p.copy(S),b.copy(p).addScaledVector(_,-E),b.y+=v,y.copy(Nc(M,b,g,a.F,a.T)),ui(h,C,M,Bn),ui(u,M,y,Bn),ui(f,y,b,_),ui(d.n,b,S,Bn),{id:s,s:r,j:o,toe:p,ankle:b,knee:y,base:M,top:C,l1:a.F,l2:a.T}}return{s:r,j:o,i:s,d:a,origin:m,forward:_,flex:x}})}function Za(i,e,t,n){let s=[0,1,0,1,0,1][i]*.5,r=e*t+s,o=Math.floor(r),a=r-o,c=Re(.635,1,a),l=a<.635?0:q(Math.PI*(a-.635)/.365)**1.32;return{x:(o-s+.3175+c)*n,lift:l,ground:a<=.635,cycle:o,f:a}}var nd=[.052,.046,.04,.042,.043,.045,.046,.049,.05,.051,.055],Ci=[.214,.173,.141,.129,.118,.126,.128,.136,.148,.162,.236],qr=1.344,pM=Ci.reduce((i,e)=>i+e,qr);function id(i,e,t,n,s,r){let o=at(i),a=s===Ci.length-1;o.userData.part=s<0?"scape":"flagellum";let l=(s===-1?[[0,.826],[.083,.617],[.75,.758],[.917,.931],[.983,1.04],[1,.816]]:[[0,.586],[.091,.716],[.331,.886],[.749,1],[.883,a?.774:.964],[1,a?.085:.59]]).map(([g,_])=>[t*g,0,n*_,n*_]),h=De(a?11561272:9524010),u=De(s<0?4335130:4859924),f=Xt(o,e.limb,l,{n:s<0?16:9,m:e.lean?8:13,tint:(g,_)=>u.clone().lerp(h,.147+.43*g+.095*he(6.283*_))}),d=new Wt(921+s*41+r,e.lean);if(d.coat(f,s<0?119:a?44:15,s<0?.063:a?.033:.034,{reverse:!0,scatter:.475,lift:s<0?1.04:.51,guard:.069,light:14724472,dark:7951154,size:s<0?.658:.557}),a)for(let g=0;g<8;g++){let _=g*Ye*.125;d.strand(Y(.216,.021*he(_),.021*q(_)),Y(.907,.43*he(_),.43*q(_)),Y(0,he(_),q(_)),.037,.0028,De(15053937))}return d.mount(o,e.bristle),o}function Fc(i,e,t,n,s=0){let r=0,o=0,a=Ci.map((b,y)=>{let x=y/10,w=(x-.43)*(-.735-.188*n-.407*s)+.138*q(x*3.7+n*2);return r+=b*he(w),o+=b*q(w),w}),c=Pn(r,o),l=Vu(o,r),h=Nt(e,i),u=h.length(),f=ct(u,et(c-qr)+.084,c+qr-.054);u||h.set(1,0,0),h.normalize().multiplyScalar(f).add(i);let d=Nc(i,h,Y(-.519,.536+.276*n,1.071*t),qr,c),g=Nt(h,d).normalize(),_=Y(.235+.176*s,.853,.613*t),m=nt(_,g,-_.dot(g)).normalize(),p=[i,d];for(let b=0;b<Ci.length;b++){let y=a[b]-l,x=nt(p.at(-1),g,he(y)*Ci[b]);p.push(x.addScaledVector(m,q(y)*Ci[b]))}return p}function sd(i,e){return[1,-1].map(t=>{let n=Dc(t),s=id(i,e,qr,.062,-1,t),r=Ci.map((h,u)=>id(i,e,h,nd[u],u,t)),o=[s,...r],a=rt(i,e.amber,0,0,0,.077,.073,.072,0,13);a.userData.part="scape";let c=[];for(let h=1;h<Ci.length;h++){let u=nd[h]*.686,f=rt(i,e.link,0,0,0,u,u,u,0,8);f.userData.part="flagellum",c.push(f)}function l(h,u,f,d){let g=Fc(n.clone().applyMatrix4(h),u,t,d,f);for(let _=0;_<o.length;_++)ui(o[_],g[_],g[_+1],Bn);return c.forEach((_,m)=>_.position.copy(g[m+2])),a.position.copy(g[1]),g}return{flex:l,s:t,start:n}})}function Ja(i,e,t=!1){let n=at(i),s=at(n),r=ju(s,e,t),o=Ku(s,e,t),a=ed(s,e,t),c=td(n,e,t),l=sd(n,e),h=a.root,u=new xt,f=()=>0;function d(g,_={}){let{contact:m=0,target:p=Y(4,.48,-.32),side:b=1,at:y=0,walk:x=0,pace:w=1.24,stride:S=1.471,rest:A=0,weight:C=.88,pitch:M=0,air:v=0,toeHold:E=null,aim:I=null,watch:U=g,still:D=!1,step:O=null,gait:N=0,floor:B=f,amplitude:F=1,reach:W=0}=_,ee=q(g*1.39+.146),se=he(g*1.021),le=F*(he(.83*g)*.112+q(.527*g)*.067),ge=q(g*1.76+.09)*.5+.5,Oe=O?N:x*q(Ye*g*w),Le=t?1.372:1.493,X=.018*q(.734*g)-.048*m+.026*x*q(3.2*g);s.position.set(y+.124*m+.036*ee,Le+.017*ge+.029*Oe*Oe-.061*A+v,.034*se+.031*Oe),s.rotation.set(.016*ee+b*m*.042+.025*Oe,-.025*ee-.01*se,-.01+X,"YXZ"),h.rotation.set(.026*se+.026*q(1.84*g),-le*.7+m*ct(-p.z*.305,-.362,.362),(t?-.129:-.231)-.056*ee-.073*m+.057*le+M,"YXZ"),o.rotation.set(.028*q(1.07*g)+.014*Oe,.053*he(.411*g)-.029*ee,.051+.026*q(.946*g)-.037*m-.059*A);let oe=ct(.717+.32*C,.746,1.064);o.scale.set(.97+.035*oe,oe+.0091*ge,oe+.0062*ge);let ae=_.mouth;if(ae){let we=.018*q(g*1.514),Be=.0086*he(1.14*g);s.rotation.set(0,Be,we,"YXZ");let{x:L,y:re}=h.position,j=s.position.y+L*q(we)+re*he(we),J=ae.lip,me=Math.asin(ct((ae.place.y-j)/Pn(J.x,J.y),-.87,.87))-Math.atan2(J.y,J.x)-we;h.rotation.set(0,0,me,"YXZ");let pe=J.clone().applyEuler(h.rotation).add(h.position).applyEuler(s.rotation);s.position.x=ae.place.x-pe.x,s.position.z=ae.place.z-pe.z}a.speak(g,ae?ae.gape:.186+.154*q(2.016*g)+.468*m,.454+.47*m),s.updateMatrix(),h.updateMatrix(),u.multiplyMatrices(s.matrix,h.matrix);let ye=c.map(({i:we,j:Be,origin:L,d:re,flex:j})=>{let J=O?O(we,L):Za(we,g,w,S),Q=J.lift*(O?1:x),me=O?J.point:E?E(we,L.clone()):L.clone();return O||(me.x+=Mt(y,J.x,x)),me.y+=B(me.x,me.z)+.037+Q*re.lift,j(s.matrix,me,Q)}),Se=l.map(({s:we,flex:Be})=>{let L=q(1.41*U+(we<0?.51:2.98)),re=q(2.103*U+.73*we),j=m*(we===b?1:0),J=.971+.536*L+.323*re+.113*q(g*4.18+we),Q=Y(4.41+.484*re+.157*L+W,J,we*(1.292+.509*he(g*1.163+1.147*we)+.18*q(3.07*g)));return Q.y=Ne(.167,Q.y),D&&Q.lerp(Y(3.78,.39,1.307*we),.852),I?I(we,Q,j):Q.lerp(p,j),Q.x+=y,Be(u,Q,j,L)});return{limbs:ye,sensors:Se,skull:u,trunk:s.matrix,eye:Y(.799,.089,.89).applyMatrix4(u),jaw:Y(1.868,-.441,.093).applyMatrix4(u),thorax:Y(.072,.045,.41).applyMatrix4(s.matrix)}}return{root:n,trunk:s,tail:o,skull:h,pose:d}}var Vx=1.306,Hx=-4.413,Gx=-4.438,Zn=12,Ws=13,Oc=(Zn+Ws)*2,zc=.563;function Bc(i){let e=((i-zc)%Oc+Oc)%Oc,t=e>=Zn+Ws,n=t?e-Zn-Ws:e,s=(t?Qe:0)+Qe*Lt((n-Zn)/Ws),r=t?1-Lt(n/Zn):Lt(n/Zn),o=Gx+.099*q(Qe*r);return{x:Mt(Hx,Vx,r),z:o,heading:s,u:he(s),v:q(s)}}function $a(i,e,t){let n=Lt(i/t),s=.18,r=n<s?n*n/(2*s):n>1-s?1-s-(1-n)*(1-n)/(2*s):n-s*.5;return e*r/(1-s)}function rd(i,e){if(e)return zc+Zn;let t=i%32.744;return zc+Zn+$a(t-4.07,Ws,5.157)+$a(t-9.227,Zn,4.273)+$a(t-16.07,Ws,5.157)+$a(t-22.103,Zn,4.872)}function Yr(i,e,t){return Y(e.x+t*(i.x*e.u-i.z*e.v),t*i.y,e.z+t*(i.x*e.v+i.z*e.u))}function kc(i,e,t){let n=i.x-e.x,s=i.z-e.z;return Y((n*e.u+s*e.v)/t,i.y/t,(s*e.u-n*e.v)/t)}function Wx(i,e,t,n,s){let r=Za(i,t,1,1),o=Re(.635,1,r.f),a=r.x-o,c=Yr(e,Bc(a),s);if(!r.ground){let l=Yr(e,Bc(a+1),s);c.lerp(l,o)}return{point:kc(c,n,s),lift:r.lift,ground:r.ground,mid:r.f}}function Xx(i,e){let t={...i,lean:!0},n=1-Lt(e);if(n<=0)return t;for(let[s,r]of Object.entries({chest:10052415,edge:11892549,link:9917733,amber:12944454,lip:12484418,black:8739640,membrane:14531204,blade:14256693,radicle:14848587,tarsus:11692329,seam:6302993,hoof:8732183})){let o=t[s].clone();o.color.lerp(De(r),n**1.496),t[s]=o}for(let s of["cheek","gaster","limb"]){let r=t[s].clone();r.emissive=De(s==="limb"?8866329:8735524).multiplyScalar(n**2.154),t[s]=r}return t}function od(i,e,t,n,s,r){if(!t.adults.length)return null;let o=t.adults,a=o.find(_=>_.id===r)||o.find(_=>/照料|育幼|巡视|整理/.test(_.action)&&_.progress>=1)||o[0],c=Ja(i,Xx(e,a.progress),!0),l=c.root,h=ct(.458*a.size/.841,.358,.488);l.scale.setScalar(h),l.name=a.label+" \xB7 "+a.id;let u=!!n.winter,f=!!(u||a.progress<1||/静息|休息|硬化|患病/.test(a.action)),d=(.964+.117*q(a.id*3.42))*(u?.061:f?.386:1);function g(_){let m=_*d,p=rd(m,f),b=Bc(p),y=s.surface(b.x,b.z);l.position.set(b.x,y,b.z),l.rotation.y=-b.heading;let x=I=>Yr(I,b,h),w=(I,U)=>{let D=x(Y(I,0,U));return(s.surface(D.x,D.z)-y)/h};s.common.attendant.value.set(b.x,b.z,b.heading,1);let S=(I,U)=>Wx(I,U,p,b,h),A=Lt((rd(m+.004,f)-p)/.006),C=(I,U)=>{let D=x(U),O=Ne(w(U.x,U.z),(t.above(D.x,D.z)-y)/h);return U.y=Ne(U.y,O+.316),U},M=c.pose(m*1.546+a.id,{floor:w,step:S,aim:C,gait:q(Ye*p)*A,pitch:.04,still:f,rest:f?.917:.144,weight:a.fullness});l.updateMatrixWorld(!0);let v=I=>I.clone().applyMatrix4(l.matrixWorld),E=v(Y(-.671,1.19,.01));return{item:a,actor:c,frame:b,step:S,pace:A,waist:E,world:v,eye:v(M.eye),local:M,size:h}}return{base:l,actor:c,item:a,pose:g,passive:f,size:h}}function ld(i,e){let t=i?.lastTrip,n=i?.queen;return!t||t.hour!==i.hour||t.room!==n?.room||!n.alive||t.recipient!==n.id||!(t.queenE>0||t.queenP>0)||e&&e!==t.ant&&e!==n.id?null:i.ants?.find(s=>s.id===t.ant&&s.alive&&s.stage==="worker"&&s.room===t.room&&s.action==="\u5DE2\u5185\u4EA4\u54FA")||null}var Vc=Y(1.769,-.452,0);function ad(i,e){let t=at(i);t.userData.part="palp",Xt(t,e.lip,[[1.285,-.422,.117,.153],[1.487,-.421,.091,.112],[1.67,-.483,.074,.089],[1.745,-.461,.069,.077],[1.798,-.448,.017,.044]],{n:19,m:24});for(let n of[-1,1])rt(t,e.amber,1.743,-.45,.036*n,.079,.037,.036,.242,14)}function qx(i){let e=new bn({color:12875297,metalness:.083,roughness:.071,envMapIntensity:1.154});e.onBeforeCompile=n=>{n.vertexShader=`varying vec3 beadUV;
`+n.vertexShader.replace("#include <project_vertex>",`
      beadUV=vec3(2.*position.x-1.,position.y+.118,position.z);
      #include <project_vertex>`),n.fragmentShader=`varying vec3 beadUV;
`+n.fragmentShader,n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      // normalized from the front surface to a second point on its sphere.
      vec3 V=normalize(vViewPosition);
      float theta=clamp(dot(normal,V),0.,1.);
      vec3 forwardRay=refract(-V,normal,.725);
      vec3 exitNormal=normalize(normal-2.*dot(normal,forwardRay)*forwardRay);
      vec3 path=refract(forwardRay,-exitNormal,1./.725);
      vec3 chamber=inverseTransformDirection(path,viewMatrix);
      float fresnel=.025+.975*pow(1.-theta,4.3);
      float level=chamber.y+.087*sin(chamber.x*3.61)+.028*sin(chamber.x*12.7+chamber.z);
      float flux=1.-smoothstep(.011,.294,level+.052);
      float bank=.329+1.12*smoothstep(.06,.736,abs(chamber.y)+.14*chamber.z);
      vec3 amber=mix(vec3(.042,.014,.004),vec3(.567,.181,.039),flux)*bank;
      float beam=max(0.,dot(chamber,normalize(vec3(-.294,.839,-.35))));
      float corona=smoothstep(.585,.98,beam);
      float sun=smoothstep(.948,.986,beam)*(1.-smoothstep(.986,1.,beam));
      float folds=sin(31.*chamber.y + 4.*sin(chamber.x*4.-chamber.z));
      float bevel=dot(chamber,normalize(vec3(.573,-.464,-.505)));
      float rim=pow(abs(bevel),9.);
      float ends=1.-smoothstep(.49,.971,abs(beadUV.x));
      float ring=pow(1.-abs(theta-.253),24.);
      vec3 transmitted=amber*(.838+.087*folds+.246*rim)
        +vec3(1.,.493,.091)*(corona*(.897+.58*sun)+rim*.345+ring*.386)
        +vec3(.068,.025,.013)*smoothstep(.73,1.,-chamber.y);
      float well=length(vec2(chamber.x*.98+.29,-.88*chamber.y+.389));
      float glow=1.-smoothstep(.061,.432,well);
      float arc=1.-smoothstep(.002,.16,abs(well-.18));
      float glint=pow(clamp(dot(normal,normalize(vec3(-.44,.55,.719))),0.,1.),350.);
      float ringlet=1.-smoothstep(.001,.054,abs(theta-.34-.046*sin(chamber.x*9.)));
      float shade=smoothstep(.57,.918,abs(chamber.x)+.15*chamber.z);
      transmitted*=.238+.762*ends;
      transmitted+=vec3(1.,.532,.107)*(glow*1.243+arc*.433+ringlet*.097);
      transmitted*=1.-shade*.821;
      vec3 tint=vec3(1.,.704,.224);
      vec3 outer=outgoingLight;
      outgoingLight=transmitted*(1.-fresnel)+outer*(.091+.564*fresnel)
        +reflectedLight.directSpecular*.42+reflectedLight.indirectSpecular*.224+vec3(1.,.883,.636)*2.08*glint
        +tint*(.47*pow(1.-theta,11.)+.227*pow(1.-theta,3.));
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burrow-drop-02";let t=Xt(i,e,[[0,0,.467,.419],[.064,-.037,.521,.514],[.27,-.12,.862,.834],[.528,-.156,1,.943],[.723,-.127,.922,.866],[.912,-.075,.652,.61],[1,0,.328,.31]],{n:32,m:40});return t.userData.part="share",t}function cd(i,e,t,n,s,r){let{size:o,actor:a,base:c,item:l}=n;ad(t.skull,e),ad(a.skull,e);let h=qx(i),u={x:2.727+.239+2.849*o,z:0,u:-1,v:0,heading:Qe},f=r.surface(u.x,u.z);c.position.set(u.x,f,u.z),c.rotation.y=-Qe;let d=b=>Yr(b,u,o).addScaledVector(Bn,f),g=b=>kc(nt(b,Bn,-f),u,o),_=(b,y)=>{let x=d(Y(b,0,y));return(r.surface(x.x,x.z)-f)/o};r.common.attendant.value.set(u.x,u.z,Qe,1);let m=.698+.54*(o-.401);function p(b){let y=b*.582,x=.5+.5*q(b*1.71),w=.57*q(y)+.43*q(y*2.603),S=m+.042*w+.009*he(5.79*b),A=.024*q(b*1.891),C=Y(2.721+.017*q(2.478*b)+.028*he(1.971*b),S,A),M=Y(C.x+.212+.033*x+.018*w,S+.034*he(y*1.66),A-.021*q(y*2.74)),v=(O,N)=>{N.x=4.17+.327*he(b*2.61+.74*O),N.y=1.18+.26*q(2.31*b+.94*O),N.z=O*(1.02+.256*he(b*2.193+O*2.11))},E=(O,N)=>{N.x=2.675+.209*q(b*3.463+O),N.y=3.312+.223*q(b*1.891-O),N.z=O*(1.117+.244*q(b*4.132+O*1.567))},I=t.pose(b*.889,{mouth:{lip:Vc,place:C,gape:1.47+.087*w},weight:s.queen.fullness,aim:v,rest:.133,floor:r.surface}),U=a.pose(b*1.243+1.45,{mouth:{lip:Vc,place:g(M),gape:.568+.166*w},weight:l.fullness,aim:E,floor:_});c.updateMatrixWorld(!0);let D=(.112+.015*q(b*2.378))*.954/Math.sqrt(M.distanceTo(C)/.216);return ui(h,C,M,Bn),h.scale.set(C.distanceTo(M),D,D),h.updateMatrixWorld(!0),I.exchange={a:C,b:M,centre:jt(C,M,.563),radius:D,lip:Vc},I.nurse={item:l,actor:a,frame:u,waist:d(Y(-.671,1.19,.01)),eye:d(U.eye),local:U,size:o,world:d},I}return{pose:p,drop:h,record:s.lastTrip}}function Yx(i){let{pods:e,probe:t,above:n,peak:s}=i,r=[];for(let o of e){if(o.x-o.a>4.91||et(o.z)>o.a+1.734)continue;let a=1/0,c;for(let[l,h]of[[0,0],[.45,0],[-.45,0],[.17,.22],[-.23,-.2],[.61,.12],[-.61,.21],[0,.32],[0,-.32]]){let u=o.a*l*o.u-o.b*h*o.v,f=o.a*l*o.v+o.b*h*o.u,d=t(o,u,f);if(!d)continue;let g=n(d.x,d.z)-d.y;if(g>.054||d.x>4.848||et(d.z)>1.931||d.x<3.483||d.y>2.43||d.y<s-.897&&s>1.517)continue;let _=d.z<0?-1:1,m=(d.x-4.16)*.226+g*.962-d.y*.471+et(d.z)*.141+et(h)*.166;if(m>=a)continue;let p=!0;for(let b of[-1,0,1]){let y=Fc(Y(2.693,1.124+.345*Re(.63,2.25,d.y),_*.447),d,_,b,1);for(let x=1;x<y.length-1;x++){let w=y[x],S=n(w.x,w.z);if(w.y<S+.085){p=!1;break}}if(!p)break}p&&(a=m,c=d)}c&&(c.y+=(o.item.stage==="larva"?.021:.006)+.017*Re(1.62,2.18,c.y),r.push({target:c,pod:o,side:c.z<0?-1:1}))}return r}function Zx(i,e){let t=Yx(i),n=St(377),s=[];t.sort((l,h)=>+(h.pod.item.id===e)-+(l.pod.item.id===e)||Math.abs(l.pod.x-3.82)-Math.abs(h.pod.x-3.82));let r=t[0],o=0,a;if(r)for(let l=0;l<49;l++){let h=t.filter(y=>y!==a&&y.side!==a?.side),u=h.length?h:t,f=l&&l%7?u[Dt(n()*u.length)]:r,d=l===0?.784:.694+.583*n(),g=n()<.273,_=d+(g?.51:1.23)+1.227+.878*n(),m=l===0?0:.916+3.86*n()**1.33,p=o+m,b=p+_;s.push({...f,skip:g,length:_,touch:d,start:p,end:b}),o=b,a=f}o+=3.468;function c(l){let h=l%o,u=s.find(E=>E.start<=h&&E.end>=h);if(!u)return{contact:0,tap:0,arc:0,event:null};let{start:f,touch:d,skip:g,length:_,side:m,target:p}=u,b=h-f,y=b-d,x=ts(0,d-.038,_-1.14,_-.056,b),w=ts(.061,d,_-1.313,_-.363,b),S=ts(-.23,0,.211,.527,y),A=g?0:ts(.377,.713,.869,1.269,y),C=Ne(S,A),M=Ne(C,w),v=w*(1-C)*(.16+.027*he(l*8))+.423*q(Math.PI*M);return{event:u,contact:x,tap:C,arc:v,side:m,target:p,extend:M}}return{now:c,points:t}}function Jx(i,e){let t=i*(e?.14:1);return(n,s)=>{let r=[9.42,18.21,24.05,10.71,20.31,27.138][n],a=(t+r*[.116,.743,.479,.37,.552,.612][n])%r,c=n%3===0?1:.541,l=.36+.078*c,h=r*.317,u=ts(0,l,h,h+l,a),f=q(Math.PI*u);return s.x+=u*c*(n===3?-.259:.314),s.z+=(n<3?1:-1)*c*(u*.13+f*.077),s.y+=f*c*.26,s}}function hd(i,e,t,n,s){let r=Zx(e,s),o=t?.queen,a=!!t?.winter||/越冬静息/.test(o?.action||""),c=/休息|静息|闭巢|恢复/.test(o?.action||""),l=a?.121:c?.436:1,h=!!t?.ended;function u(f){let d=f*l,g=d+.389*q(.648*d+.327)+.089*he(1.231*d+.047),_=g+.303*q(2.209*g+.873)+.024*q(6.349*g),m=!a&&!h?r.now(d):{contact:0,tap:0},p=a?1:c?.817:ts(12,13.78,15.71,17.91,g%24.782)*.77,b=m.target?.y??0,y=m.contact*Re(.46,2.28,b)*.412,x=Jx(g,a),w=e.peak,S=(C,M,v)=>{let E=.147*q(4.389*_+1.3*C)+.096*he(3.377*_+7.694*C);M.x+=.118*q(_*3.11-C*1.14)-.116*p,M.z+=E;let I=Ne(e.above(M.x,M.z)+.242,Re(.241,.923,w)*w+.205);if(M.y=Ne(M.y,I)+.091*(1+q(5.718*_+C*2.733)),v&&(M.lerp(m.target,m.extend),M.y+=m.arc,m.extend<.981)){let U=.197*(1-m.extend);M.y=Ne(M.y,e.above(M.x,M.z)+U)}return M},A=i.pose(g,{...m,pitch:y,rest:p,toeHold:x,aim:S,weight:o?.fullness??.88,floor:n.surface,watch:_,still:a,amplitude:a?.136:1});return A.event=m.event||null,A.tap=m.tap,A.press=m.contact,A}return{routine:r,pose:u,sleep:a,vigour:l}}function $x(i,e){let t=e.some(y=>y.b>.33)?38:78,n=t*6,s=t*10,r=2.6,o=n*s,a=new Float32Array(o),c=new Float32Array(o),l=new Float32Array(o),h=99;a.fill(h),c.fill(-h),l.fill(-h);let u=Y();function f(y){let{root:x,mesh:w}=y,S=w.geometry,A=S.attributes.position,C=S.index.array,M=new Float32Array(3*A.count);for(let E=0;E<A.count;E++)u.fromBufferAttribute(A,E).applyMatrix4(x.matrixWorld),M[3*E]=(u.x-r)*t,M[3*E+1]=(u.z+5)*t,M[3*E+2]=u.y;let v=[];for(let E=0;E<C.length;E+=3){let I=C[E]*3,U=C[E+1]*3,D=C[E+2]*3,O=M[I],N=M[I+1],B=M[I+2],F=M[U],W=M[U+1],ee=M[D],se=M[D+1],le=Ne(0,Math.ceil(mt(O,F,ee))),ge=mt(n-1,Dt(Ne(O,F,ee))),Oe=Ne(0,Math.ceil(mt(N,W,se))),Le=mt(s-1,Dt(Ne(N,W,se)));if(ge<le||Le<Oe)continue;let X=F-O,oe=W-N,ae=ee-O,ye=se-N,Se=X*ye-ae*oe;if(et(Se)<1e-10)continue;let we=1/Se;for(let Be=Oe;Be<=Le;Be++)for(let L=le;L<=ge;L++){let re=((L-O)*ye-(Be-N)*ae)*we;if(re<-1e-6||re>1.000001)continue;let j=(X*(Be-N)-oe*(L-O))*we;if(j<-1e-6||re+j>1.000001)continue;let J=Be*n+L;a[J]===h&&v.push(J);let Q=B+(M[U+2]-B)*re+(M[D+2]-B)*j;if(a[J]=mt(a[J],Q),c[J]=Ne(c[J],Q),l[J]===-h){let me=i.surface(r+L/t,Be/t-5);l[J]=me}}}return v}function d(y,x,w,S,A){y.root.rotation.set(S,x,w,"YXZ"),y.root.position.y=0,y.root.updateMatrixWorld(!0);let C=f(y),M=-h;for(let v of C)M=Ne(M,l[v]-a[v]);if(!C.length)return h;M-=.0041+y.b*.021;for(let v of C)A&&(l[v]=c[v]+M),a[v]=h,c[v]=-h;return M}for(let y of e){let x=St(y.item.id*177),w=-y.angle,S=h,A=0,C=0,M=i.lean?5:9,v=y.item.stage==="larva"?.397:.319;for(let I=0;I<M;I++){let U=I===0?0:((I-1)/(M-2)-.5)*v*2,D=y.item.stage==="larva"?-.21+x()*.48:.13*x(),N=d(y,w,U,D,!1)+.087*y.b*et(U);N<S&&(S=N,A=U,C=D)}let E=d(y,w,A,C,!0);E<h?(y.y=E,y.root.position.y=E):(y.root.rotation.set(0,w,0,"YXZ"),y.root.position.y=y.y),y.root.updateMatrixWorld(!0)}let g=0,_=new Float32Array(l),m=1.517/t;function p(y,x){_[y]=Ne(_[y],_[x]-m)}for(let y=0;y<s;y++){let x=y*n;for(let w=x+1;w<x+n;w++)p(w,w-1);for(let w=x+n-2;w>=x;w--)p(w,w+1)}for(let y=n;y<o;y++)p(y,y-n),g=Ne(g,_[y]);for(let y=o-1-n;y>=0;y--)p(y,y+n);function b(y,x,w=!1){let S=(y-r)*t,A=(x+5)*t;if(S<0||A<0||S>=n-1||A>=s-1)return 0;if(w)return Ne(0,l[Math.round(A)*n+Math.round(S)]);let C=Dt(S),M=Dt(A),v=M*n+C;return Ne(0,Mt(Mt(_[v],_[v+1],S-C),Mt(_[v+n],_[v+n+1],S-C),A-M))}return{above:b,peak:g}}function Kx(i,e){let t=i.lean?174:318,n=5*t/3,s=6/t,r=new Uint8Array(t*n);r.fill(255);for(let a of e){let c=a.b*1.384,l=a.a+c*2.34,h=Ne(0,Dt((a.x-2.6-l)/s)),u=mt(t-1,Dt((a.x-2.6+l)/s)),f=Ne(0,Dt((a.z+5-l)/s)),d=mt(n-1,Dt((a.z+5+l)/s)),g=Ne(0,(a.y-a.ground-a.b)/c),_=.834/(1+g*g*.916);for(let m=h;m<=u;m++){let p=2.6+(m+.5)*s-a.x;for(let b=f;b<=d;b++){let y=-5+(b+.5)*s-a.z,x=ct(p*a.u+y*a.v,-a.s*.827,a.s*.827),w=(p-x*a.u)/c,S=(y-x*a.v)/c,A=_*Pc(-1.137*(w*w+S*S)),C=m+b*t;r[C]=Ne(19,Math.round(r[C]*(1-A)))}}}let o=i.common.pocket.value;o.image={data:r,width:t,height:n},o.magFilter=tn,o.minFilter=In,o.generateMipmaps=!0,o.needsUpdate=!0}function jx(i){let e=Y();for(let t of i){let{color:n,position:s}=t.mesh.geometry.attributes;for(let r=0;r<s.count;r++){e.fromBufferAttribute(s,r).applyMatrix4(t.root.matrixWorld);let o=(e.y-t.ground)/t.b,a=Mt(.29,1,Re(-.074,.813,o));for(let l of i){if(l===t)continue;let h=e.x-l.x,u=e.y-l.y,f=e.z-l.z,d=ct(h*l.u+f*l.v,-l.s,l.s),g=(h-l.u*d)/l.b,_=(f-l.v*d)/l.b,m=u/l.b,p=Ne(0,Gt(g*g+_*_+m*m)-.927);a*=1-.821*Pc(-p*2.475)}let c=Ne(.094,a);n.setXYZ(r,n.getX(r)*c**.848,n.getY(r)*c,n.getZ(r)*c**1.087)}}}function ud(i,e){if(!e.length)return{above:()=>0,peak:0};let t=$x(i,e);return Kx(i,e),jx(e),t}var Qx=`
  float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),1.723);
  vec3 pearl=vec3(1.,.849,.615);
  vec3 core=diffuseColor.rgb;
  outgoingLight=mix(outgoingLight,outgoingLight*.86+pearl*(.046+.186*core.x),edge);
  outgoingLight+=core*vec3(.097,.059,.027);
`;function e1(i){let e=new bn({roughness:.203,bumpMap:i.pores,bumpScale:.00284,vertexColors:!0});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",Qx+`
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burrow-wax-01",e}function t1(i){let e=i?256:512,t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d"),s=St(1613);n.scale(e/512,e/512),n.fillStyle="#c8c8c8",n.fillRect(0,0,512,512);for(let o=0;o<8271;o++){let a=s()*512,c=s()*512,l=s()*Ye,h=29+s()*79,u=s()*11-5,f=he(l)*h,d=q(l)*h,g=s()>.284?247:44;n.lineWidth=.47+s()*.997,n.strokeStyle="rgba("+[g,g,g,.071+s()*.19].join(",")+")",n.beginPath();for(let _ of[a,a<256?a+512:a-512])for(let m of[c,c<256?c+512:c-512])_<-126||_>638||m<-126||m>638||(n.moveTo(_,m),n.quadraticCurveTo(_+f*.478-u*q(l),m+d*.478+u*he(l),_+f,m+d));n.stroke()}let r=new Bi(t);return r.wrapS=r.wrapT=Gn,r.anisotropy=4,new bn({color:16775147,bumpMap:r,vertexColors:!0,map:r,bumpScale:.00836,roughness:.724})}function fd(i){let e={...i};return Object.defineProperties(e,{wax:{get(){return this._wax??=e1(i)}},fibres:{get(){return this._fibres??=t1(i.lean)}}}),e}function n1(i,e,t){let n=ct(t.progress,0,1),r=St(916*t.id+115)()*5,o=De(15125407),a=De(16575175),c=De(11557662),l=De(14992020);function h(g,_){let m=Qe*g,p=-he(m),b=Ye*_,y=q(m)*(.981+.094*p-.024*he(3*b+.3)*q(m));return Y(p,.091*p*p+y*he(b),.09*p*p+y*q(b))}let u=e.lean?19:37,f=e.lean?22:42,d=fn(u,f,h,{close:!0,tint:(g,_,m)=>{let p=m.x+.3,b=.087+.697*n,y=.42-.69*p*p-.27*p+.104*q(p*4+n*3),x=Re(.76,.12,et(m.y-y))*Re(-1,-.779,m.x)*Re(.897,.49,m.x),w=gt(m.y*5+r,m.x*9+m.z*.8),S=o.clone().lerp(a,Re(-.8,.873,m.y));return S.lerp(l,Re(-.96,-.51,-m.x)*.411),S.lerp(c,b*x*(1+.18*he(g*Ye*8.7-.56*m.y)+.051*w)),S.multiplyScalar(.693+.023*m.y+.108*w)}});return Ft(i,d,e.wax),null}function i1(i,e,t){let n=t.progress,s=St(t.id*1697+74),r=De(6436894),o=De(10778704),a=De(14596220),c=De(16045733),l=.716+s()*.245,h=4*s(),u=Ye*s(),f=Xt(i,e.fibres,[[-1,0,.002,.002],[-.988,.013,.165,.163],[-.902,.023,.555,.56],[-.715,.006,.921,.889],[-.467,0,.978,.979],[-.228,.056,.928,.946],[.096,.018,.93,.933],[.287,.016,1,.98],[.524,.045,.966,.956],[.738,.061,.88,.859],[.921,.116,.536,.565],[.985,.166,.211,.268],[1,.177,.001,.001]],{n:e.lean?28:69,m:e.lean?22:52,finish:(g,_,m,p,b)=>{let y=dd(g,_,h)*.043;return g.y+=y*p,g.z+=y*b+.145*_*(_-.5),g},tint:(g,_,m)=>{let p=Re(.826,.971,-m.x+.036*he(5*_*Ye+u)+m.y*.082),b=a.clone().lerp(c,.4+.232*m.y),y=Re(-.9,-.558,m.x)*Re(.91,.511,m.x),x=.556+.396*Re(.33,.91,n);return b.lerp(o,y*x*(.31+.221*he(m.x*7+m.y*.76))),b.lerp(r,p*l),b.multiplyScalar(.739+.11*m.y+.136*dd(m,g,h))},tex:(g,_)=>[1.73*g+.01*u,2*_]}),d=new Wt(4414+t.id,e.lean);d.coat(f,565,.079,{size:.92,guard:.011,scatter:4,lift:.37,light:16574664,dark:10250548});for(let g=0;g<(e.lean?12:49);g++){let _=.142+.71*s(),m=s(),p=(s()-.5)*.171,b=(s()-.5)*.183,y=[];for(let x=0;x<7;x++){let w=x/6,S=f.surface(_+p*w,m+b*w),A=Gs(f.surface,_+p*w,m+b*w).n;y.push(nt(S,A,-.011+.047*q(w*Qe)))}qt(i,e.silk,y,.0027+s()*.0038,7,4,{shadow:!1})}return d.mount(i,e.bristle),Bt(i),null}function dd(i,e,t){return gt(3*i.x+i.z*4,5*i.y+t)+.47*gt(i.x*12+t,i.z*9-i.y*11)}function s1(i,e,t){let n=St(191*t.id+121),s=n()*15.72,r=Lt(t.progress),o=.184+.816*Gt(r),a=De(15716503),c=De(16772563),l=De(11554855),h=De(7488297),u=11.67*Ye,f=e.lean?68:119,d=e.lean?16:32;function g(N,B){let F=N*1.042-.021,W=.44+2.918*F,ee=-.925+1.815*F,se=Mt(ee,-.781*he(W)-.046,o),le=Mt(-.103+.195*he(4.439*F+.623),1.083-1.331*q(.751+2.214*F),o),ge=.174*Re(.49,1,F);return Y(se-.102*B*ge*7,le+B*(ge-.045*q(Qe*F)),.154*q(3.228*F+.197)+.046*B*F)}function _(N){return Re(-.034,-.976,he(N*u-1.64+.407*q(16.27*N)+.483*he(4.13*N)))}function m(N){let B=-1,F,W,ee,se;return(le,ge)=>{if(B!==le){B=le,F=g(le,N);let Le=Nt(g(le+.001,N),g(le-.001,N)).normalize(),X=.492+.109*o;Le.x/=X,Le.normalize();let oe=Y(0,0,1);W=Tn(oe,Le).normalize(),ee=Tn(Le,W).normalize(),W.x*=X,ee.x*=X;let ae=mt(1,le/.139,(1-le)/.09),ye=_(le),Se=.91+.158*q(Qe*le)-.4*Re(.514,.954,le);se=q(Qe*.5*ae**.656)*Se*(1-.041*ye+.015*he(le*u-1.055)+.043*q(5.85*Qe*le))*(1+N*.017)}let Oe=ge*Ye;return nt(nt(F,W,he(Oe)*se*.708),ee,q(Oe)*se*.906)}}let p=m(0),b=m(1);function y(N,B,F){let W=_(N),ee=he(Ye*B),se=Re(.794,.122,et(ee+.136*q(Qe*N*1.326)))*Re(.064,.183,N)*Re(.974,.795,N),le=gt(F.x*18+F.z*4+s,F.y*7),ge=a.clone().lerp(c,.252+.302*ee);return ge.lerp(l,(.049+.622*se*(.707+.293*r))*(1+.13*le)),ge.lerp(h,W*.213),ge.multiplyScalar(.666+.124*le+.087*ee-.037*W)}let x=fn(f,d,p,{close:!0,tint:y}),w=fn(f,d,b,{close:!0});x.morphAttributes.position=[w.attributes.position],x.morphAttributes.normal=[w.attributes.normal];let S=Ft(i,x,e.wax),A=new Wt(888+t.id,e.lean),C=new Wt(888+t.id,e.lean),M={guard:.169,light:16773586,dark:11301172,scatter:1.497,bend:.183,lift:.941,size:1.792};A.coat({surface:p},121,.11,M),C.coat({surface:b},121,.11,M);let v=A.mount(i,e.bristle);v&&(v.geometry.morphAttributes.position=[new At(C.p,3)],v.updateMorphTargets());let E=at(i);rt(E,e.silk,.014,.056,0,.157,.313,.399,0,17),rt(E,e.matte,-.069,.23,0,.084,.177,.214,.117,14);for(let N of[-1,1])qt(E,e.radicle,[[-.045,.34,.217*N],[-.117,.388,.195*N],[-.158,.375,.133*N],[-.187,.304,.053*N]],B=>.067*(1-B)**.737+.002,7,7),rt(E,e.silk,-.071,.353,.189*N,.065,.104,.082,.183,9);Bt(E);let I=p(.977,.013),U=b(.977,.013),D=.723+n()*.819;function O(N,B=1){let F=N*D+s,W=es(.5+.5*q(F),4)*(.4+.6*es(.5+.5*q(F*.683),2))*B;S.morphTargetInfluences[0]=W,v&&(v.morphTargetInfluences[0]=W),E.position.copy(I).lerp(U,W),E.position.y+=.068,E.rotation.set(.081*he(F),.069*q(F*1.427),.65*o-.723+.093*W)}return O(0),O}function pd(i,e,t){return(t.stage==="pupa"?i1:t.stage==="larva"?s1:n1)(i,e,t)}var is=i=>["egg","larva","pupa"].includes(i.stage);function r1(i){let e=i?.queen?.room,t=(i?.ants||[]).filter(r=>r.alive&&e===r.room&&r.stage!=="queen"),n=t.filter(r=>r.stage==="worker"),s=t.filter(is);return{adults:n,kids:s,queen:i?.queen}}function md(i){let t=.461+.539*(ct(i.size??.83,.55,1.21)/.833),n=Lt(i.progress),s=St(34126+i.id*607),r,o;return i.stage==="egg"?(r=.263+.029*s()+.009*n,o=.129+.016*s()+.011*n):i.stage==="larva"?(r=.374+.647*es(n,.822),o=r*(.507+.093*Gt(n))):(r=1.268+.061*s(),o=.528+.035*s()),{a:r*t,b:o*t,item:i}}function Ka(i,e,t){let n=ct((i-t.x)*t.u+(e-t.z)*t.v,-t.s,t.s);return(i-t.x-n*t.u)**2+(e-t.z-n*t.v)**2}function o1(i,e){let t=e.x-i.x,n=e.z-i.z,s=i.s+i.b+e.s+e.b;if(t*t+n*n>s*s)return 1/0;let r=i.u*e.v-e.u*i.v;if(et(r)>1e-6){let o=(t*e.v-n*e.u)/r,a=(t*i.v-n*i.u)/r;if(et(o)<i.s&&et(a)<e.s)return 0}return mt(Ka(i.x+i.u*i.s,i.z+i.v*i.s,e),Ka(i.x-i.u*i.s,i.z-i.v*i.s,e),Ka(e.x+e.u*e.s,e.z+e.v*e.s,i),Ka(e.x-e.u*e.s,e.z-e.v*e.s,i))}function a1(i,e,t){let n=[],s=i.slice().sort((f,d)=>f.born-d.born||f.id-d.id),r=[],o=0;for(let f of s){let d=md(f),g=d.a*d.b;r.length>=17||o+g>6.48||(r.push(d),o+=g)}if(t&&!r.some(f=>f.item.id===t)){let f=s.find(d=>d.id===t);if(f){let d=md(f),g=d.a*d.b;for(;r.length&&(r.length>=17||o+g>6.48);){let _=r.pop();o-=_.a*_.b}r.unshift(d),o+=g}}let a=Re(.37,4.69,o),c=4.096+.953*a,l=.017,h=.488+1.573*a+.45*Gt(o),u=.55+2.066*a+.427*Gt(o);for(let f of r){let{a:d,b:g,item:_}=f,m=St(_.id*2013+61),p=Ne(.002,d-(_.stage==="egg"?1.03:.854)*g),b=1/0,y=null,x=!n.length,w=3.549+(d>.71?.039:0);for(let S=0;S<(x?24:487);S++){let A=(m()-.5)*Qe*(x?.75:1)+(m()<.5?0:Qe),C=m()*Ye,M=Gt(m()),v=he(A),E=q(A),I=et(p*v)+g,U=x?w+I+.081+.081*m():Ne(w+I,c+he(C)*M*h),D=x?(.23+.137*m())*(m()<.5?1:-1):l+q(C)*M*u;if(U+I>7.76||et(D)+et(p*E)+g>4.391)continue;let O={...f,x:U,z:D,u:v,v:E,s:p,angle:A},N=Ne(e(U,D),e(U+v*p,D+E*p),e(U-v*p,D-E*p)),B=N+g*.968,F=0;for(let ge of n){let Oe=g+ge.b,Le=o1(O,ge),X=Oe*Oe-Le;if(X<=0)continue;let oe=ge.y+Gt(X);F+=Re(Oe*.764,Oe*1.026,Gt(Le)),oe>B&&(B=oe)}let W=Ne(0,B-N-g);if(B+g>2.469)continue;let ee=(U-c)*1.138,se=D-l,le=ee*ee+.638*se*se+(W*W+.966*W)*(_.stage==="egg"?.937:1.414);if(x)le=-.227*et(D)+.756*(U-w-g)+.313*et(D)+.193*et(v-.64)+m()*.35;else{let ge=n.length;ge<mt(5,r.length*.647)&&W>.015&&(le+=5),W>g*.201&&F<1.468&&(le+=4),ge===1&&(le+=D*n[0].z*.661),le+=.016*m()}le<b&&(y={...O,y:B,ground:N},b=le)}y&&n.push(y)}return n}function gd(i,e,t,n,s){let r=fd(e),{kids:o,adults:a}=r1(t),c=a1(o,n.height,s),l=at(i),h=c.map(y=>{let{item:x,x:w,y:S,z:A,a:C,b:M,angle:v}=y,E=at(l,w,S,A);E.scale.set(C,M,M),E.rotation.set(0,-v,0,"YXZ"),E.name=x.label+" \xB7 "+x.id;let I=pd(E,r,x);return{...y,root:E,sway:I,pos:E.position,mesh:E.children[0]}});l.updateMatrixWorld(!0);let{above:u,peak:f}=ud(n,h),d=new ai,g=h.map(y=>y.mesh);function _(y,x=0,w=0){let S=Y(y.x+x,f+1,y.z+w);d.set(S,Y(0,-1,0));let A=d.intersectObjects(g,!1)[0];return A&&A.object===y.mesh?A.point:null}for(let y of h){let x=_(y);y.top=x||Y(y.x,y.y+y.b*.89,y.z),y.exposed=!!x}function m(y,x){for(let w of h)w.sway?.(y,x)}let p=h.find(y=>y.exposed)||h[0],b=h.length?h.reduce((y,x)=>y.add(x.pos),Y()).divideScalar(h.length):Y(3.9,.22,0);return{parent:l,pods:h,main:p,adults:a,kids:o,centre:b,probe:_,animate:m,above:u,peak:f}}var l1=Math.PI/180,c1=i=>Math.atan2(q(i),he(i));function xd(i,e,t,n=!0){if(t<=0)return i;if(t>=1)return e;let s=Re(0,1,t),r=n?q(Qe*s):0,o=c1(e.yaw-i.yaw),a=(.017+.136*et(o))*r,c=Nt(e.to,i.to).length();return{yaw:i.yaw+o*s,alt:mt(1.5534,Mt(i.alt,e.alt,s)+a),to:jt(i.to,e.to,s),depth:jt(i.depth,e.depth,s),dist:Mt(i.dist,e.dist,s)+r*(a*3.91+.431*c),field:Mt(i.field,e.field,s)+r*(a*2.74+.16*c),spread:Mt(i.spread,e.spread,s)}}function ja(i){let{yaw:e,alt:t,dist:n,field:s,to:r,depth:o}=i,a=he(t),c=Y(q(e)*a,q(t),he(e)*a),l=nt(r,c,n),h=Nt(l,o).dot(c);return{dir:c,eye:l,focus:Ne(.16,h),to:r,fov:ct(2*Math.atan(s*.5/n)/l1,3.629,86.2)}}function _d(i,e,t,n,s,r){let o=i.yaw+e,a=ct(i.alt+t,.058,1.556),c=Y(he(o),0,-q(o)).multiplyScalar(s).addScaledVector(Y(-q(o)*q(a),he(a),-he(o)*q(a)),r),l=nt(i.to,c);return l.x=ct(l.x,-5.8,6.76),l.z=ct(l.z,-5.811,4.17),l.y=ct(l.y,.12,3.116),{...i,to:l,depth:nt(i.depth,Nt(l,i.to)),alt:a,yaw:o,field:i.field/n,spread:i.spread/Ne(1,n*.93)}}function Qa(i,e){let{brood:t,nurse:n,gesture:s}=i,{kids:r,pods:o,centre:a,peak:c,main:l}=t,h=n?.item,u=!!l&&r.length,f=u&&r.every(I=>I.stage==="egg"),d=u&&r.every(I=>I.stage==="larva"),g=u&&r.every(I=>I.stage==="pupa"),_=f?"\u5375\u5806":d?"\u5E7C\u866B":g?"\u86F9\u8327":"\u5E7C\u4F53",m=s.routine.points[0],p=Re(.552,1.883,c),b=-1/0,y=0,x=4.91;for(let I of o)b=Ne(b,I.a+I.x),y=Ne(y,Math.abs(I.z)+I.a),x=Ne(x,I.x+I.a);let w=e.queen,S=[],A=new Map;function C(I,U,D,O,N=I,B=w){let F={id:I,name:U,description:D,position:O,part:N,who:B};S.push(F),A.set(I,F)}C("room","\u5DE2\u5BA4","\u8681\u540E\u8EAB\u8FB9",({tall:I,fit:U,cast:D})=>{let O=.415*(x-5.15);return I?U(1.297,1.113,15.774,17.618+p*2,9.59+p*.73,Y(.364+O,.854,n?-1.17:-.023),Y(.137,1.239,0),3.774):U(.367,.238+.128*p,12.984+1.923*p,6.968+.773*p,13.64+p*2.429,Y(-.064+O,1.225,0),Y(.885,1.29,.46),1.81+p*.461)},"queen"),C("side","\u8D34\u5730","\u8D34\u7740\u571F\u9762\u770B\u516D\u8DB3",({fit:I,tall:U})=>U?I(.966-.589*p,.218+.135*p,9.386,9.875,5.136,Y(1.591-.347*p,1.108,0),Y(1.931,1.116,.35),1.491):I(-.064,.087,14.47,6.77+.52*p,12.88+1.337*p,Y(-.142+.541*p,1.221,0),Y(.367,1.317,.05),2.213),"middle"),i.exchange&&C("share","\u4EA4\u54FA","\u5DE5\u8681\u548C\u8681\u540E",({fit:I,tall:U,cast:D})=>{let O=D.exchange.centre;return I(.068,.138,4.674,U?3.731:2.653,U?2.367:4.528,nt(O,Y(.048,.281,0)),O,.675)},"share",h),u&&(C("touch","\u89E6\u89D2","\u8D34\u8FD1"+_,({fit:I,tall:U})=>{let D=m?.target||l.top;if(p<.61){let O=D.z<-.1?-1:1,N=U?.76:.267,B=O<0?Qe-N:N,F=jt(Y(2.672,1.059,0),D,U?.714:.522);return I(B,.182+.141*p,4.527+.699*p,2.679+.951*p,3.877,F,D,.679+.22*p)}return I(.095,.599,8.286,4.317,5.367,jt(Y(2.046,1.15,0),D,.598),D,1.028)},"flagellum"),C("brood",_,_+"\u91CC\u7684\u4E2A\u4F53",({fit:I,tall:U})=>{let D=Ne(1.998,y*1.576+1.023*p,b-3.276),O=jt(a,l.top,.257);O.y=a.y;let N=jt(l.top,O,.643);return I(U?-.094:.553,.538+.237*p,D*1.818,D*1.207,D*1.426,O,N,.256*D)},"brood",l.item)),C("eye","\u590D\u773C","\u9ED1\u4EAE\u7684\u516D\u89D2\u5C0F\u9762",({fit:I,cast:U,tall:D})=>{let O=nt(U.eye,Y(.117,-.049,-.061));return I(.536,.226,2.632,D?2.451:1.468,1.207,O,U.eye,.173)},"eye"),C("jaw","\u5927\u989A","\u989A\u7F18\u7684\u7EC6\u9F7F",({fit:I,cast:U,tall:D})=>{let O=U.skull,N=Y(1.662+.113*p,-.139-.169*p,.06).applyMatrix4(O),B=Y(1.604,-.302,.17).applyMatrix4(O);return I(Mt(1.207,.155,Re(.817,1.34,c)),.365-.144*p,2.931,1.897,2.018,N,B,.476)}),C("scar","\u7FC5\u75D5","\u7559\u4E0B\u7684\u7FC5\u75D5",({fit:I,cast:U})=>{let D=Y(-.193,.372,.866).applyMatrix4(U.trunk);return I(-.19,.344,3.184,1.747,2.16,D,D,.281)}),C("toe","\u8DD7\u8282","\u89E6\u5730\u7684\u8DB3\u5C16",({fit:I,cast:U})=>{let D=U.limbs[0],O=jt(D.toe,D.ankle,.328);return I(.193,.196,2.423,1.217,1.421,nt(O,Y(0,.129,0)),O,.429)}),h&&C("nurse","\u5DE5\u8681","\u540C\u5BA4\u7684\u5DE5\u8681",({fit:I,cast:U,tall:D})=>{let O=U.nurse,N=nt(O.waist,Y(.097,0,.007));return i.exchange?I(.376,.441,5.761,3.387,5.637,N,N,.91):I(D?-2.047:-3.237,1.038,6.44,4.34,5.206,N,N,1.472)},"worker",h),C("plan","\u4FEF\u77B0","\u4ECE\u6B63\u4E0A\u65B9\u770B\u5DE2\u5BA4",({fit:I,cast:U,tall:D})=>{let O=Y(.372*p+.073,.63,h&&!i.exchange?-.913:0);return I(D?1.483:0,1.521,14.414,D?19.84:h?11.841:10.213,D?h?11.194:9.73:13.294+p*1.519,O,O,2.163)},"thorax"),C("tail","\u8179\u90E8","\u91CD\u53E0\u7684\u4F53\u8282",({fit:I,cast:U,tall:D})=>{let O=Y(-3.088,.169,.4).applyMatrix4(U.trunk);return I(-.761,.323,8.121,4.371,6.37,O,nt(O,Y(-.407,0,.468)),1.181)},"abdomen");function M(I,U,D){let O=U<.938,N=(F,W,ee,se,le,ge,Oe,Le)=>{let X=Ne(se,le/U);return{yaw:F,alt:W,dist:Ne(ee,X*.638),field:X,to:ge,depth:Oe,spread:Le}};return(A.get(I)||S[0]).position({fit:N,tall:O,cast:D})}let v=["room","side","share","touch","brood","eye","jaw","scar","toe","nurse","plan","tail"];return{lens:M,list:S,map:A,group:_,tour:["room","eye","jaw","share","touch","brood","nurse","toe","scar","tail","plan","side"].filter(I=>A.has(I)),order:v.filter(I=>A.has(I))}}function h1(i,e,t){let{pos:n,u:s,v:r,a:o,b:a}=e,c=i.pos.x-n.x,l=i.pos.y-n.y,h=i.pos.z-n.z,u=i.b*.514,f=o+u,d=a+u,g=(c*s+h*r)/f,_=l/d,m=(h*s-c*r)/d,p=(t.x*s+t.z*r)/f,b=t.y/d,y=(t.z*s-t.x*r)/d,x=-(g*p+_*b+m*y)/(p*p+b*b+y*y);if(x<.024)return 0;let w=Math.sqrt((g+x*p)**2+(_+x*b)**2+(m+x*y)**2);return Ne(0,1.353-w)**2}function el(i,e){let{pods:t}=i.brood,n=t.filter(y=>y!==e),{pos:s,a:r,b:o,u:a,v:c}=e,l=Ne(2.932,4.936*r),h=[];for(let y of[.468,.681,.88,1.099,1.316,1.498]){let x=he(y);for(let w=0;w<19;w++){let S=2*Qe*(w-9)/19,A=Y(x*q(S),q(y),x*he(S)),C=et(A.x*a+A.z*c),M=Ne(0,-A.x-.303)*Ne(0,1.114-A.y),v=C*.271+et(y-.769)*.743+M*4.147+et(S-.331)*.0061,E=nt(s,A,l);E.x<3.17&&E.y<2.62&&et(E.z)<2.68&&(v+=3.154),E.y<2.84&&Math.hypot(E.x/9.01,E.z/6.52)>1&&(v+=1.338);for(let I of n)v+=h1(e,I,A)*6.04;h.push({dir:A,eye:E,yaw:S,alt:y,penalty:v})}}h.sort((y,x)=>y.penalty-x.penalty);let u=new ai,f=t.map(y=>y.mesh),d=h[0],g=s,_=!1;for(let y of[0,.26,-.31,.535,-.518]){let x=nt(s,Y(a,0,c),r*y);for(let w of h.slice(0,8)){u.set(w.eye,Nt(x,w.eye).normalize());let S=u.intersectObjects(f,!1)[0];if(S&&S.object===e.mesh){d=w,_=!0,g=jt(S.point,x,.141);break}}if(_)break}let{yaw:m,alt:p}=d;function b(y){let x=Ne(5.084*o,3.367*r,3.852*r/y);return{dist:Ne(l,x*.604),to:jt(s,g,.22),depth:g,yaw:m,alt:p,field:x,spread:.846*o}}return{frame:b,visible:_,spot:g}}function yd(i,e,t={}){let n=Qa(i,e),{list:s,map:r}=n,o=!!t.reduced,a=r.has(t.lens)?t.lens:"room",c=null,l=null,h=0,u=0,f=0,d=0,g=0,_=0,m=null,p=null,b=null,y=1,x=1,w=0,S=null,A=.629,C=1,M=0,v={lamp:"honey",gain:1,angle:0,iris:"natural",offset:0,speed:1,manual:!1},E=!1,I=0,U=o,D=0,O=()=>r.get(a),N=()=>m;function B(){m&&c&&(S=c.depth),w=u,m=null,v.offset=0,v.manual=!1}function F(ae,ye=!1){r.has(ae)&&(l=c,h=ye||o||!c?0:ae===a?.476:E?1.893:1.116,a=ae,M=u,B(),S=null,f=d=g=_=0,y=x=1,p=b=null,h||(l=null))}function W(ae){let ye=s.findIndex(Se=>Se.id===a);F(s[(ye+s.length+ae)%s.length].id)}function ee(ae){if(!ae){if(E){let ye=u-I;f+=.167*q(ye*.327),d+=.029*q(ye*.588)}E=!1;return}U=!1,E=!0,I=u}function se(ae){let ye=mt(ae,.087);if(u+=ye,U||(A+=ye*v.speed),E&&!U&&u-I>=8.66){let de=n.tour;I=u,F(de[(de.indexOf(a)+1)%de.length])}x+=(y-x)*(o?1:1-Math.exp(-16*ye)),(et(y-x)<86e-5||ae===0)&&(x=y);let Se=i.sample(A),we=b?b.frame(C):n.lens(a,C,Se);p&&(we.to=p(),we.depth=we.to);let Be=E&&!U?u-I:0,L=_d(we,f+.167*q(Be*.327),d+.029*q(Be*.588),x,g,_);if(m){let de=m.track();L.depth=S?jt(S,de,Re(0,.367,u-w)):de,L.spread=b&&m.item?.id===b.id?mt(b.depth,L.spread):mt(.217,L.field*.057)}else S&&u-w<.381&&(L.depth=jt(S,L.depth,Re(0,.366,u-w)));if(l&&h){let de=(u-M)/h;de<1?c=xd(l,L,de,!p):(c=L,l=null)}else c=L;let re=ja(c),j=re.focus;v.manual&&(j=Ne(.037,c.dist*(1+v.offset)));let J=v.iris==="fine"?mt(c.spread*.225,c.field*.043):c.spread,Q=v.iris==="fine"?3.385:v.iris==="flat"?0:2.231;i.view(re.eye,re.to,re.fov,{...v,focus:j,spread:J,iris:Q});let me=null;if(m){let de=m.track().project(i.camera);me={x:(1+de.x)*.5,y:(1-de.y)*.5,z:de.z,age:u-D}}let pe=!U||!!l||et(x-y)>1e-4||u-w<.59||m&&u-D<2.397;return{cast:Se,animating:pe,dot:me,shot:A,focus:j,dist:c.dist,zoom:x}}function le(ae,ye=.5,Se=.5){let we=y;if(y=ct(we*ae,.714,5.371),c){let Be=c.field*x*(1/we-1/y);g+=Be*C*(ye-.5),_+=Be*(.5-Se)}}function ge(ae,ye){f-=ae*4.051,d=ct(d+2.989*ye,-1.6,1.618)}function Oe(ae,ye){c&&(g-=ae*C*c.field,_+=ye*c.field)}function Le(ae,ye,Se=!1){let we=i.locate(ae,ye);return B(),we?(m=we,D=u,S=c?.depth,Se&&we.item&&(l=o?null:c,h=o?0:.637,M=u,p=m.track,g=_=0,x=y=ct(y*1.774,1,5.371)),we):!1}function X(ae){F("brood"),b={...el(i,ae),depth:ae.b*.873,id:ae.item.id};let ye=b.spot;return m={part:ae.item.stage,item:ae.item,track:()=>ye.clone()},D=u,b.visible}function oe(){E&&ee(!1),U=!U}return{menu:n,compose:se,go:F,step:W,release:B,touring:ee,active:O,selected:N,settings:v,turnBy:ge,shiftBy:Oe,dolly:le,inspect:Le,pick:X,freeze:oe,reset:()=>F(a),resize:ae=>{C=ae},time:()=>A,zoom:()=>y,paused:()=>U,tour:()=>E}}function vd(i,e,t){let{turn:n,shift:s,zoom:r,tap:o,poke:a}=e,c=new Map,l=(b,y,x={})=>i.addEventListener(b,y,{...x,signal:t}),h=b=>{let y=i.getBoundingClientRect();return{x:(b.clientX-y.left)/y.width,y:(b.clientY-y.top)/y.height,u:b.clientX,v:b.clientY}},u=()=>{let[b,y]=c.values();return{x:(b.x+y.x)/2,y:(b.y+y.y)/2,len:Math.max(3,Math.hypot(b.u-y.u,b.v-y.v))}},f=null,d=null,g=!1,_=!1,m=null;l("pointerdown",b=>{if(b.button!==0&&b.button!==2||a())return;let y=h(b);c.set(b.pointerId,y),i.setPointerCapture?.(b.pointerId),c.size===1?(d=y,g=!1,_=b.button===2||b.shiftKey,i.classList.add("holding")):c.size===2&&(f=u(),g=!0)}),l("pointermove",b=>{if(!c.has(b.pointerId))return;let y=c.get(b.pointerId),x=h(b);if(!(!g&&Math.hypot(x.u-d.u,x.v-d.v)<4))if(c.set(b.pointerId,x),g=!0,c.size===2&&f){let w=u();r(w.len/f.len,w.x,w.y),s(w.x-f.x,w.y-f.y),f=w}else c.size===1&&(_?s:n)(x.x-y.x,x.y-y.y)});function p(b){if(c.delete(b.pointerId)&&(c.size===2&&(f=u()),c.size===0&&(i.classList.remove("holding"),f=null,!g&&b.type==="pointerup"&&!_))){let y=performance.now(),x=h(b),w=m&&y-m.time<372&&Math.hypot(x.u-m.u,x.v-m.v)<21;m=w?null:{time:y,u:x.u,v:x.v},o(x.x,x.y,!!w)}}l("pointerup",p),l("pointercancel",p),l("lostpointercapture",p),l("wheel",b=>{b.preventDefault();let y=h(b),x=b.deltaY*(b.deltaMode===1?15:b.deltaMode===2?290:1);r(Math.exp(-Math.max(-288,Math.min(288,x))*(b.ctrlKey?.011:.00172)),y.x,y.y)},{passive:!1}),l("contextmenu",b=>b.preventDefault()),l("selectstart",b=>b.preventDefault())}var bd={back:"M14 5l-7 7 7 7M7 12h14",day:"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",dusk:"M2 16h20M6 16a6 6 0 1 1 12 0M5 20h14M12 2v2m-8 3 2 2m14-2-2 2",night:"M19.5 15a8 8 0 0 1-10-11 9 9 0 1 0 10 11ZM18 2l.9 3L22 6l-3.1.8L18 10l-1-3.2L14 6l3-.9Z",rain:"M4.5 15a4 4 0 0 1 1-7.9A6.4 6.4 0 0 1 18 8a3.9 3.9 0 0 1 1.5 7.1M10 14l-2.2 5m7.7-5-2.6 6.7",sound:"M3 10h4l5-5v14l-5-5H3ZM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14",mute:"M3 10h4l5-5v14l-5-5H3ZM16.5 9.5l5 5m-5 0 5-5",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",shrink:"M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6",pause:"M7 5v14M17 5v14",play:"M6 4l13 8-13 8Z",photo:"M2 9q0-2 2-2h3l1.8-3h6.4L17 7h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0",eye:"M2 12q10-14 20 0Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",restore:"M4 4h16v16H4ZM9 20v-7H4m9-4h4m-4 4h4",way:"M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M9.87 10 17 7l-3.1 7L7 17Z",plus:"M4 12h16M12 4v16",minus:"M4 12h16",flat:"M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0",bay:"M2 15q2.5 2 5 0t5 0 5 0 5 0M2 20q2.5 2 5 0t5 0 5 0 5 0M6 11L13 3v8Zm10-6 3 6h-3Z",pier:"M4 9l2 7q6 5 12 0l2-7-8-3Zm8-3V3m0 3v10M3 20q2 2 4 0m10 0q2 2 4 0",house:"M3 10l9-7 9 7M5 9v11h14V9m-9 11v-7h4v7M16 6V3h2v5",lamp:"M4 21h16M7 21l1.6-10h6.8L17 21M6 11h12M9 10V6h6v4M8 6l4-3 4 3M12 3V1m0 14v2M2 5l3.5 1M2 10l3.5-1M22 5l-3.5 1M22 10l-3.5-1",pine:"M12 2 6.5 9h3l-5 5h3L3 19h18l-4.5-5h3l-5-5h3ZM12 19v3",flight:"M2 7q6-.7 10 4 3-6 10-7-6 4-9 12l2 3-3-1-3 2 1-4Q6 9 2 7Z",post:"M3 5h18v14H3zm0 0 9 8 9-8",arrow:"M4 12h16m-6-6 6 6-6 6",close:"M5 5l14 14M5 19 19 5",more:"M12.8 5a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0M12.8 12a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0M12.8 19a.8.8 0 1 1-1.6 0 .8.8 0 1 1 1.6 0"};var u1={...bd,book:"M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14M6 9h2m8 0h2m-12 4h2",optics:"M3 7h4m4 0h10m-18 10h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0",left:"M15 5.8 8.7 12l6.3 6.2",right:"M9 5.8 15.3 12 9 18.2",up:"M5.7 15 12 8.7l6.3 6.3",down:"M5.7 9 12 15.3l6.3-6.3",reveal:"M15 20h6v-6M9 4H3v6M21 10V4h-6M3 14v6h6M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",expand:"M10 14 19 5m-7 0h7v7M17 14v5q0 1-1 1H5q-1 0-1-1V8q0-1 1-1h5",tour:"M5 18a8 8 0 1 1 14.2-.5M5 13v5h-4M10 9l5 3-5 3z",films:"M2.5 5h19v14h-19ZM6 5v14m12-14v14M3 10h3m12 0h3M3 14h3m12 0h3m-11-4.5 4 2.5-4 2.5z",copy:"M9 9h12v12H9zM15 5V3H3v12h2",guide:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9q0-3 3-3 3.4 0 3 3-.2 1-2 2.4-1 .7-1 2.6m0 3h.01",stack:"M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5",homeView:"M5.7 11.2a6.5 6.5 0 1 0 1.7-4.4L3 11m0-6v6h6"},d1={share:"M12 2C11 5 5 11 5 15c0 9 14 9 14 0 0-4-6-10-7-13ZM9 13q-1 4 2 5",room:"M2 14c0-4 3-9 9-9s11 2 11 9c0 4-3 5-8 5H8q-6 0-6-5ZM6 13q1-4 5-4M17 14h1",side:"M2 19q6-2 10-1t10 0M3 12h18M11 2q4 0 4 4t-4 4-5-4 5-4ZM17 7l3 2m-15 6h4",touch:"M4 20l-2-8 8-8q7-4 10 2m-3 1 1.5 3 1-2.5M5 20l5-8 10 2",brood:"M7 7c6-7 11-5 9 0-2 6-15 7-9 0Zm7 9c0-5 7-10 8-5s-7 13-8 5Zm-10-2c3-1 10 4 8 7-3 4-14-5-8-7Z",eye:"M20 12a8 9 0 1 1-16 0 8 9 0 1 1 16 0M8 10l4-2 4 2v4l-4 2-4-2zM8 10 5 8m11 2 3-2m-3 6 3 2M8 14l-3 2m7-8V4m0 12v4",jaw:"M5 4Q1 16 10 21l-2-5 2-1-2-3 2-2-1-5zM19 4q4 12-5 17l2-5-2-1 2-3-2-2 1-5z",scar:"M3 17q-1-12 7-13t11 5l-3 2 3 2-1 6-8 1ZM8 13q2-3 8-2-3 4-8 2Zm3 3 5 1",toe:"M2 6q2-3 5-3l6 8 1 4 4 2 2 2-3 2m3-2h2M13 12l-3 2-3-6-5-2M9 12l3 5 5 2",nurse:"M9 13Q3 17 5 20q3 3 7-4M10 12l2-4 5 3-3 4-4-3ZM13 7q2-6 6-4t0 6l-3-1M9 10 4 7m9 8 4 5m0-7 5 2M7 13H1",plan:"M4 3v17h16V3ZM4 10h6l4 4h6M12 5v6m-2 3v6M17 8h.1",tail:"M3 12C3 4 18 0 21 9s-7 14-14 10q-4-2-4-7ZM7 7q-2 4 2 12M12 5q-4 7 2 15M16 5q-3 8 2 13"};function ss(i,e=!1){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(e?d1[i]:u1[i])+'"/></svg>'}function Xs(i,e=0){if(!location.pathname.startsWith("/apps/ants/"))return null;let t=ze("a","reel","\u770B\u8FD9\u4E00\u5E55\u7684\u77ED\u7247 \u2197",i);return t.href="/#screen/third/"+(e+1),t.rel="noopener",t.target="_blank",t}function ze(i,e="",t,n){let s=document.createElement(i);return e&&(s.className="dn-"+e),t!=null&&(s.textContent=t),n?.append(s),s}function Md(i,e,t){return i.innerHTML=ss(e),t&&(i.title=t,i.setAttribute("aria-label",t)),i}function ut(i,e,t,n,s,r){let o=ze("button",e,null,i);return o.type="button",n&&(o.setAttribute("aria-label",n),o.title=n),r&&(o.innerHTML=ss(r)),t&&ze("span","",t,o),o.onclick=s,o}function kn(i,e){i.setAttribute("aria-pressed",String(!!e))}var Ln=i=>String(i).padStart(2,"0"),tl=i=>"\u7B2C "+(1+Math.floor(i/24))+" \u5929 "+Ln((i+14)%24)+":00",Ri=i=>Number((+i).toFixed(1)),nl=i=>Ri(100*i)+"%";var f1={queen:["\u8681\u540E","\u628A\u89C6\u7EBF\u653E\u5728\u8FD1\u4FA7\u7684\u51E0\u53EA\u811A\u4E0A\u3002\u5373\u4F7F\u5934\u90E8\u5411\u524D\u63A2\uFF0C\u8E29\u7A33\u7684\u8DB3\u5C16\u8FD8\u7559\u5728\u539F\u6765\u7684\u6C99\u7C92\u65C1\u3002"],worker:["\u5DE5\u8681","\u628A\u5DE5\u8681\u548C\u8681\u540E\u653E\u5230\u540C\u4E00\u5E45\u753B\u91CC\uFF0C\u6BD4\u8F83\u5934\u90E8\u540E\u9762\u7684\u8F6E\u5ED3\u3002\u518D\u770B\u770B\u8F6C\u8EAB\u65F6\uFF0C\u54EA\u4E9B\u8DB3\u5C16\u5148\u62AC\u8D77\u3002"],scape:["\u67C4\u8282","\u4ECE\u5934\u90E8\u4E00\u8DEF\u770B\u5230\u89E6\u89D2\u7684\u7B2C\u4E00\u4E2A\u5F2F\u6298\u3002\u957F\u957F\u7684\u4E00\u6BB5\u8F6C\u8FC7\u4E00\u4E2A\u5C0F\u89D2\u5EA6\uFF0C\u8FDC\u7AEF\u5C31\u80FD\u626B\u8FC7\u5F88\u5BBD\u7684\u8303\u56F4\u3002"],flagellum:["\u97AD\u8282","\u628A\u901F\u5EA6\u8C03\u5230 \xBC\xD7\uFF0C\u7559\u610F\u89E6\u89D2\u5C16\u7684\u505C\u987F\u3002\u672B\u7AEF\u7684\u7EC6\u8282\u968F\u5F2F\u66F2\u8F6C\u52A8\uFF0C\u5355\u4E2A\u5C0F\u8282\u7684\u957F\u5EA6\u4E0D\u53D8\u3002"],face:["\u5934\u90E8","\u4ECE\u6B63\u9762\u8F6C\u5230\u4FA7\u9762\uFF0C\u627E\u5230\u89E6\u89D2\u6839\u90E8\u3001\u989D\u810A\u548C\u773C\u6240\u5728\u7684\u4F4D\u7F6E\u3002"],ocelli:["\u5355\u773C","\u5934\u9876\u6DF1\u8272\u7684\u5C0F\u5706\u70B9\u6392\u5217\u6210\u4E09\u89D2\u5F62\u3002\u8F6C\u52A8\u5149\u6E90\uFF0C\u770B\u770B\u5B83\u4EEC\u548C\u4FA7\u9762\u7684\u590D\u773C\u600E\u6837\u53CD\u5149\u3002"],eye:["\u590D\u773C","\u8F6C\u52A8\u89C6\u89D2\uFF0C\u8BA9\u4E00\u7EBF\u9AD8\u5149\u626B\u8FC7\u590D\u773C\u3002\u653E\u5927\u770B\uFF0C\u5F27\u9762\u4E0A\u7684\u5C0F\u9762\u4F1A\u4F9D\u6B21\u4EAE\u8D77\u6765\u3002"],jaw:["\u5927\u989A","\u6CBF\u5185\u4FA7\u627E\u4E00\u6392\u7EC6\u9F7F\u3002\u628A\u64AD\u653E\u901F\u5EA6\u653E\u6162\uFF0C\u4E24\u7247\u5927\u989A\u8FD1\u4E4E\u5408\u62E2\u65F6\uFF0C\u5C16\u7AEF\u4F1A\u9519\u5F00\u4E00\u70B9\u3002"],palp:["\u53E3\u987B","\u85CF\u5728\u5927\u989A\u540E\u65B9\u7684\u51E0\u6839\u77ED\u987B\u5E38\u88AB\u5FFD\u7565\u3002\u8D34\u8FD1\u571F\u9762\u770B\uFF0C\u5B83\u4EEC\u6709\u81EA\u5DF1\u7684\u4E00\u5957\u8282\u594F\u3002"],thorax:["\u80F8\u90E8","\u987A\u7740\u5916\u58F3\u4E0A\u7684\u7F1D\uFF0C\u627E\u51FA\u4E09\u5BF9\u8DB3\u5404\u81EA\u8FDE\u63A5\u7684\u4F4D\u7F6E\u3002\u8F6C\u5230\u4E0A\u65B9\u80FD\u770B\u6E05\u8FD9\u516D\u6761\u817F\u600E\u6837\u5C55\u5F00\u3002"],scar:["\u7FC5\u75D5","\u5728\u8681\u540E\u7684\u80F8\u4FA7\u627E\u4E00\u5BF9\u7425\u73C0\u8272\u7A84\u75D5\u3002\u6A21\u578B\u63CF\u7ED8\u7684\u662F\u5DF2\u8131\u7FC5\u7684\u8681\u540E\u3002"],waist:["\u8179\u67C4","\u8FDE\u63A5\u8EAB\u4F53\u524D\u540E\u4E24\u90E8\u5206\u7684\u72ED\u7A84\u5904\uFF0C\u85CF\u7740\u5411\u4E0A\u7A81\u8D77\u7684\u4E00\u7247\u5C0F\u9CDE\u3002"],abdomen:["\u8179\u90E8","\u8BA9\u63A0\u5149\u6CBF\u4F53\u8282\u626B\u8FC7\u53BB\u3002\u770B\u770B\u6DF1\u8272\u80CC\u677F\u76F8\u63A5\u5904\uFF0C\u900F\u51FA\u591A\u5C11\u7425\u73C0\u8272\u3002"],fore:["\u524D\u8DB3","\u9760\u8FD1\u5934\u90E8\u7684\u8FD9\u5BF9\u8DB3\u6709\u4E00\u5904\u7EC6\u5C0F\u7684\u5F2F\u523A\uFF0C\u4ECE\u4FA7\u9762\u6700\u5BB9\u6613\u627E\u5230\u3002"],middle:["\u4E2D\u8DB3","\u8BD5\u8BD5\u4ECE\u4FA7\u9762\u62D6\u5230\u6B63\u4E0A\u65B9\uFF0C\u770B\u770B\u8FD9\u4E00\u5BF9\u8DB3\u6BD4\u524D\u540E\u8DB3\u5411\u4E24\u4FA7\u4F38\u51FA\u4E86\u591A\u8FDC\u3002"],hind:["\u540E\u8DB3","\u957F\u957F\u7684\u540E\u8DB3\u4ECE\u8179\u67C4\u524D\u65B9\u4F38\u51FA\uFF0C\u5411\u540E\u5F20\u5F00\u65F6\uFF0C\u819D\u90E8\u4ECD\u4FDD\u7559\u7740\u5F2F\u5EA6\u3002"],toe:["\u8DD7\u8282","\u6CBF\u80EB\u8282\u5411\u4E0B\uFF0C\u80FD\u6570\u5230\u51E0\u6BB5\u77ED\u8282\u3002\u6700\u672B\u7AEF\u7684\u7EC6\u722A\u6709\u65F6\u521A\u597D\u7ACB\u5728\u6C99\u7C92\u4E4B\u95F4\u3002"],share:["\u4EA4\u54FA","\u987A\u7740\u5DE5\u8681\u7684\u53E3\u5668\u627E\u4E00\u6EF4\u4EAE\u8272\u3002\u628A\u955C\u5934\u7A0D\u5FAE\u62AC\u9AD8\uFF0C\u5C31\u80FD\u770B\u6E05\u4E24\u53EA\u8682\u8681\u5F20\u5F00\u7684\u5927\u989A\u548C\u4E2D\u95F4\u7684\u6DB2\u6EF4\u3002"],egg:["\u5375","\u6BCF\u679A\u5375\u7684\u65B9\u5411\u548C\u8F6E\u5ED3\u90FD\u7565\u6709\u4E0D\u540C\u3002\u58F3\u5185\u7684\u6D45\u8272\u7EB9\u8DEF\u662F\u53D1\u80B2\u9636\u6BB5\u7684\u793A\u610F\u3002"],larva:["\u5E7C\u866B","\u6CBF\u5F2F\u66F2\u7684\u8EAB\u4F53\u627E\u5230\u7EC6\u8936\uFF0C\u770B\u770B\u54EA\u4E00\u7AEF\u6709\u7425\u73C0\u8272\u7684\u53E3\u5668\u3002"],pupa:["\u86F9\u8327","\u8BD5\u7740\u7528\u63A0\u5149\u770B\u8327\u58F3\u3002\u7EC6\u5BC6\u7684\u4E1D\u7EBF\u8D34\u5728\u8868\u9762\uFF0C\u51E0\u6839\u677E\u6563\u7684\u7EA4\u7EF4\u7FD8\u5728\u5916\u9762\u3002"],brood:["\u80B2\u5E7C\u533A","\u8F7B\u70B9\u4E00\u679A\u5375\u3001\u4E00\u6761\u5E7C\u866B\u6216\u4E00\u679A\u8327\uFF0C\u6838\u5BF9\u4E2A\u4F53\u7F16\u53F7\u4E0E\u8FD9\u4E00\u9636\u6BB5\u7684\u8FDB\u5EA6\u3002"],earth:["\u5DE2\u5BA4\u5730\u9762","\u7528\u4F4E\u89D2\u5EA6\u7684\u5149\u770B\u811A\u4E0B\u7684\u6C99\u783E\u3002\u5751\u6D3C\u3001\u788E\u53F6\u548C\u6839\u987B\u662F\u4E3A\u8FD9\u6B21\u89C2\u5BDF\u5E03\u7F6E\u7684\u5256\u9762\u3002"]};function Hc(i){return i?i.label+" #"+i.id:"\u5DE2\u5BA4"}function il(i,e){let t=i.selected(),n=i.active(),s=t?t.item:n.who,r=t?t.part:n.part,[o,a]=f1[r]||[n.name,n.description],c=s&&r!==s.stage&&r!=="brood"?Hc(s)+" \xB7 "+o:s?Hc(s):o,l=t?o+" \xB7 \u8DDF\u7126":n.description;if(s&&is(s)&&(l="\u53D1\u80B2 "+nl(s.progress)),s?.stage==="worker"&&(l=s.action),r==="share"&&e.exchange&&(l=e.exchange.record.name+" \xB7 \u9001\u8FBE "+e.exchange.record.energy+" E"),!t&&r==="queen"&&(l=e.gesture.sleep?"\u8D8A\u51AC\u9759\u606F":s.action),!t&&r==="brood"){let h=e.brood.pods.length,u={\u5375\u5806:" \u679A\u5375",\u5E7C\u866B:" \u6761\u5E7C\u866B",\u86F9\u8327:" \u679A\u86F9\u8327"}[i.menu.group]||" \u4E2A\u5E7C\u4F53";return{item:s,part:r,name:o,sign:"\u80B2\u5E7C\u533A \xB7 "+h+u,detail:a,status:"\u70B9\u9009\u4E2A\u4F53\u770B\u8FDB\u5EA6"}}return{item:s,part:r,name:o,sign:c,detail:a,status:l}}function Sd(i,e,t,n,s){let r=n.state,{item:o,part:a,detail:c,sign:l,name:h}=il(e,t),u=t.floor.room||{},{pods:f,adults:d}=t.brood,g=f.length+(t.nurse?1:0)+1,_=(u.ants||1)+(u.brood||0),m=x=>ze("h3","sub",x,i),p=(x,w="text")=>ze("p",w,x,i),b=(x,w)=>{let S=ze("div","row",null,i);ze("span","",x,S),ze("b","",w,S)};if(n.chapter&&(m(n.chapter.label),p(n.chapter.text),n.offline||Xs(i,n.chapter.n)),m(l),p(c),o&&a!=="brood"&&(b("\u8BB0\u5F55\u4E2D\u7684\u72B6\u6001",o.action),o.stage==="queen"?b("\u4F53\u5185\u50A8\u5907",Ri(o.energy)+" E"):(is(o)||o.progress<1)&&b("\u672C\u9636\u6BB5\u8FDB\u5EA6",nl(o.progress)),b(o.stage==="queen"?"\u5EFA\u7FA4\u65F6\u95F4":"\u81EA\u5375\u671F\u8D77",Ri(o.age)+" \u5929"),o.why&&p(o.why,"hint"),n.follow||n.brood)){let x=ze("div","actions",null,i);n.follow&&ut(x,"pill","\u4E2A\u4F53\u6863\u6848",null,()=>n.follow(o.id),"book"),n.brood&&r.firstBrood?.some(w=>w.id===o.id)&&ut(x,"pill","\u53BB\u80B2\u5E7C\u955C",null,()=>n.brood(o.id),"expand")}if(t.exchange){let x=t.exchange.record,w=(S,A)=>S+" E \xB7 "+A+" P";m(x.name+"\u7684\u5F52\u9014"),b("\u5E26\u56DE\u98DF\u7269","\u5DE5\u8681 #"+x.ant),Number.isFinite(x.out)&&b("\u79BB\u5DE2\u5230\u9001\u8FBE",x.hour-x.out+" \u5C0F\u65F6"),b("\u9001\u8FBE",w(x.energy,x.protein)),b("\u8681\u540E\u6240\u5F97",w(x.queenE,x.queenP)),b("\u7559\u5728\u5DE2\u91CC",w(x.storedE,x.storedP)),p("E \u4EE3\u8868\u80FD\u91CF\uFF0CP \u4EE3\u8868\u751F\u957F\u6750\u6599\u3002\u6570\u5B57\u6309\u6A21\u62DF\u8BB0\u5F55\u56DB\u820D\u4E94\u5165\uFF0C\u6DB2\u6EF4\u5927\u5C0F\u4E0E\u6570\u91CF\u53EA\u4F5C\u793A\u610F\u3002","hint")}m((u.name||"\u5DE2\u5BA4")+" \xB7 "+(n.chapter?.date||tl(r.hour))),Number.isFinite(u.temp)&&b("\u6E29\u5EA6",Ri(u.temp)+" \xB0C"),Number.isFinite(u.humidity)&&b("\u6E7F\u5EA6\u6307\u6570",nl(u.humidity)),u.ants!=null&&b("\u540C\u5BA4\u8BB0\u5F55",u.ants+" \u53EA\u6210\u4F53 \xB7 "+(u.brood||0)+" \u4E2A\u5E7C\u4F53");let y=_>g?t.exchange?"\u8FD9\u6B21\u53D6\u666F\u53EA\u770B\u9001\u98DF\u5DE5\u8681\u548C\u8681\u540E\u3002":"\u955C\u5934\u9009\u53D6\u5176\u4E2D "+g+" \u4E2A\u3002":"";if(p(y+"\u7F16\u53F7\u548C\u53D1\u80B2\u8FDB\u5EA6\u53D6\u81EA\u6253\u5F00\u65F6\u7684"+n.source+"\u3002\u4F4D\u7F6E\u3001\u59FF\u52BF\u548C\u89E6\u78B0\u7531\u955C\u5934\u6A21\u62DF\uFF0C\u5927\u5C0F\u7ECF\u8FC7\u8C03\u6574\u3002","hint"),n.study&&(m("\u53E6\u4E00\u4E2A\u5DE2\u5BA4"),p("\u4E00\u679A\u5375\u4F1A\u600E\u6837\u957F\u6210\u5DE5\u8681\uFF1F\u8DDF\u4E09\u53F7\u8D70\u8FC7\u4E94\u5341\u5929\u3002\u8FD9\u5341\u4E8C\u5E55\u6765\u81EA\u72EC\u7ACB\u63A8\u6F14\uFF0C\u968F\u65F6\u53EF\u4EE5\u56DE\u5230\u8FD9\u91CC\u3002","hint"),ut(ze("div","actions",null,i),"pill","\u4E09\u53F7\u7684\u4E94\u5341\u5929",null,n.study,"films")),f.length||d.length){m("\u6362\u4E00\u4E2A\u4E2A\u4F53");let x=ze("div","people",null,i),w=[r.queen,...f.map(S=>S.item)];t.nurse&&w.push(t.nurse.item);for(let S of w){let A=S.id===o?.id&&a!=="brood",C=ut(x,"pill",Hc(S),null,()=>s(S));kn(C,A)}}m("\u53D6\u666F\u65B9\u6CD5"),p("\u8F7B\u70B9\u8DDF\u7126\uFF0C\u8FDE\u70B9\u4E24\u6B21\u9760\u8FD1\u3002\u62D6\u52A8\u73AF\u89C6\uFF0C\u53CC\u6307\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u6309\u4F4F Shift \u62D6\u52A8\u53EF\u5E73\u79FB\u3002","hint"),p("\u7A7A\u683C\u6682\u505C\u6216\u7EE7\u7EED\uFF0C\u65B9\u5411\u952E\u5207\u6362\u955C\u4F4D\u548C\u7F29\u653E\u3002\u6309 H \u9690\u53BB\u5DE5\u5177\uFF0CP \u62CD\u7167\uFF0C0 \u590D\u4F4D\u3002","hint"),n.chapter?p("\u70B9\u7AE0\u8282\u6807\u9898\u6253\u5F00\u76EE\u5F55\uFF0C\u6309 Page Up \u6216 Page Down \u7FFB\u9875\u3002","hint"):p("\u955C\u5934\u91CC\u7684\u53D8\u901F\u3001\u6682\u505C\u3001\u8C03\u5149\u90FD\u53EA\u5F71\u54CD\u753B\u9762\u3002\u4E3B\u5DE2\u6309\u539F\u6709\u8BBE\u7F6E\u8FD0\u884C\u3002","hint")}function wd(i,e,t,n){let s=e.settings,r=l=>ze("h3","sub",l,i);function o(l,h,u){let f=ze("div","choices",null,i);for(let[d,g]of l){let _=ut(f,"option",g,null,()=>{for(let m of f.children)kn(m,m===_);u(d),t()});kn(_,h===d),_.dataset.value=d}return f}function a(l,h,u,f,d,g,_){let m=ze("label","range",null,i);ze("span","",l,m);let p=ze("b","",d(f),m),b=ze("input","",null,m);return b.type="range",Object.assign(b,{min:h,max:u,step:g,value:f}),b.setAttribute("aria-label",l),b.setAttribute("aria-valuetext",d(f)),b.oninput=()=>{let y=Number(b.value);_(y),p.textContent=d(y),b.setAttribute("aria-valuetext",p.textContent),t()},{slider:b,out:p}}r("\u5149\u6E90"),o(Object.entries(Xr).map(([l,h])=>[l,h.name]),s.lamp,l=>s.lamp=l),a("\u5149\u7EBF\u65B9\u5411",-180,180,Ri(s.angle*180/Math.PI),l=>l+"\xB0",1,l=>s.angle=Math.PI*l/180),a("\u4EAE\u5EA6",55,175,Math.round(s.gain*100),l=>l+"%",1,l=>s.gain=l/100),r("\u955C\u5934"),o([["fine","\u6D45\u666F\u6DF1"],["natural","\u81EA\u7136"],["flat","\u5168\u6E05\u6670"]],s.iris,l=>s.iris=l),a("\u7126\u5E73\u9762",-64,75,s.offset*100,l=>s.manual?l===0?"\u5C45\u4E2D":l>0?"\u5F80\u8FDC "+Ri(l)+"%":"\u5F80\u8FD1 "+Ri(-l)+"%":"\u81EA\u52A8",.25,l=>{s.offset=l/100,s.manual=!0});let c=ze("div","actions",null,i);ut(c,"pill","\u81EA\u52A8\u5BF9\u7126",null,()=>{e.release(),n(),t()},"flat"),ut(c,"pill","\u91CD\u7F6E\u5149\u7EBF",null,()=>{Object.assign(s,{lamp:"honey",gain:1,angle:0}),n(),t()},"homeView"),ze("p","hint","\u5149\u6E90\u53EA\u4E3A\u53D6\u666F\u3002\u5168\u6E05\u6670\u4F1A\u5173\u95ED\u6563\u7126\uFF0C\u5207\u6362\u955C\u4F4D\u4F1A\u6062\u590D\u81EA\u52A8\u5BF9\u7126\u3002",i)}function Td(i,e,t){i.dataset.columns=[0,0,0,0,0,0,0,0,4,3,5,4][e.menu.list.length]||4;for(let n of e.menu.list){let s=ut(i,"lens",null,n.name,()=>t(n.id));s.innerHTML=ss(n.id,!0),ze("span","",n.name,s),kn(s,n.id===e.active().id)}}function Ed(i,e,t){let{n,label:s,total:r,flip:o,text:a}=e,c=ze("div","story",null,i),l=ze("div","steps",null,c),h=ut(l,"round",null,"\u4E0A\u4E00\u5E55",()=>o(n-1),"left");h.disabled=n===0;let u=ut(l,"jump",null,"\u6253\u5F00\u76EE\u5F55\uFF0C\u5F53\u524D"+s,d=>t("examples",d.currentTarget),"stack");ze("b","",s,u),ze("small","",Ln(n+1)+" / "+Ln(r),u),ut(l,"round",null,n===r-1?"\u4ECE\u5934\u518D\u770B":"\u4E0B\u4E00\u5E55",()=>o(n+1),n===r-1?"homeView":"right"),ze("p","caption",a,c).setAttribute("role","status")}function Ad(i,e,t,n,s,r){let o=i.width,a=i.height,c=Math.min(r/Math.max(o,a),Math.sqrt(956e4/(o*a))),l=Math.round(o*c),h=Math.round(a*c),u=document.createElement("canvas");u.width=l,u.height=h;let f=u.getContext("2d",{alpha:!1});if(!f)throw Error("Canvas failed");let d=164,g=Math.ceil(l/1280),_=Math.ceil(h/1152),m=Math.ceil(l/g),p=Math.ceil(h/_),b=m+d*2,y=p+d*2;try{t(b,y);for(let x=0;x<_;x++)for(let w=0;w<g;w++){let S=m*w,A=p*x;e.setViewOffset(l,h,S-d,A-d,b,y),n(s),f.drawImage(i,d,d,m,p,S,A,m,p)}return u}finally{e.clearViewOffset(),t(o,a),n(s)}}function Cd(i,e){return new Promise((t,n)=>{i.toBlob(s=>{if(!s)return n(Error("Blob failed"));let r=document.createElement("a"),o=URL.createObjectURL(s);try{r.href=o,r.download=e+".png",r.click(),t(s)}catch(a){n(a)}finally{setTimeout(()=>URL.revokeObjectURL(o),45e3)}},"image/png")})}var Rd=`.dn-body{
  --ink:#fff6e7;--wheat:#ffe4b0;--muted:#d2c5b5;--line:#fff0d323;
  --glass:rgba(32,24,19,.883);--edge:clamp(16px,2.2vw,42px);
  --l:max(var(--edge),env(safe-area-inset-left));--r:max(var(--edge),env(safe-area-inset-right));
  --t:max(var(--edge),env(safe-area-inset-top));--b:max(var(--edge),env(safe-area-inset-bottom));
  --serif:"Songti SC",STSong,"Noto Serif CJK SC",serif;
  position:absolute;inset:0;overflow:hidden;box-sizing:border-box;color:var(--ink);background:#1b110d;
  font:14px/1.55 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
  color-scheme:dark;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;
}
.dn-body *{box-sizing:border-box}
.dn-body [hidden]{display:none!important}
.dn-body :is(h1,h2,h3,p,figure){margin:0}
.dn-body button{
  appearance:none;cursor:pointer;background:none;color:inherit;text-decoration:none;font:inherit;
  display:inline-flex;flex-shrink:0;align-items:center;justify-content:center;gap:6px;white-space:nowrap;
  border:0;margin:0;padding:0;border-radius:50px;text-align:center;min-height:40px;touch-action:manipulation
}
.dn-body button:disabled{opacity:.48;cursor:wait}
.dn-body :is(button,input):focus-visible{outline:2px solid var(--wheat);outline-offset:2px}
.dn-body svg{display:block;fill:none;stroke:currentColor;stroke-width:1.57;stroke-linejoin:round;stroke-linecap:round;width:19px;height:19px;flex:none}
.dn-scene,.dn-frame,.dn-shade,.dn-loading{position:absolute;display:block;inset:0;width:100%;height:100%}
.dn-scene{touch-action:none;cursor:grab;outline:none}
.dn-scene.holding{cursor:grabbing}
.dn-frame,.dn-shade{pointer-events:none}
.dn-shade{background:linear-gradient(180deg,#130d0aa6,transparent min(24%,160px) calc(100% - min(27%,190px)),#180e09b0)}
.dn-frame button,.dn-frame :is(.dn-tools,.dn-deck,.dn-zoom){pointer-events:auto}
.dn-frame :is(.dn-tools,.dn-deck,.dn-zoom,.dn-back),.dn-notice,.dn-panel{
  background:var(--glass);border:1px solid var(--line);box-shadow:0 7px 30px #10070420,inset 0 1px 0 #fff9e609;
  backdrop-filter:blur(17px);-webkit-backdrop-filter:blur(17px);border-radius:38px
}
.dn-corner,.dn-tools,.dn-deck,.dn-zoom,.dn-anchor{position:absolute;display:flex;align-items:center}
.dn-corner{left:var(--l);top:var(--t);gap:15px;min-height:49px;text-shadow:0 1px 9px #130a04aa}
.dn-body .dn-back{height:43px;width:43px}
.dn-body .dn-back svg{width:21px;height:21px}
.dn-title{display:flex;align-items:center;gap:12px}
.dn-title b{font:600 24px/1.22 var(--serif);letter-spacing:.13em}
.dn-title span{font-size:12px;color:var(--wheat);letter-spacing:.14em}
.dn-meta{margin-top:4px;font-size:12px;color:#f5e8d7;letter-spacing:.06em;font-variant-numeric:tabular-nums}
.dn-tools{padding:4px;gap:4px;top:var(--t);right:var(--r)}
.dn-body :is(.dn-round,.dn-pause){width:40px;height:40px}
.dn-body .dn-pause{color:#2f2115;background:#ffdda3}
.dn-body .dn-pause svg{stroke-width:2.46}
.dn-deck{bottom:var(--b);left:50%;transform:translateX(-50%);padding:6px;gap:3px}
.dn-body .dn-rate{width:44px;font-size:15px;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.dn-body .dn-tour{padding:0 14px 0 11px;font-size:14px}
.dn-body .dn-rail{height:19px;width:1px;display:block;background:var(--line);margin-inline:3px}
.dn-body .dn-center{display:grid;grid-template-columns:1fr auto;grid-template-rows:1fr 1fr;gap:0;min-width:86px;padding:3px 9px 2px 11px}
.dn-center b{font-size:15px;font-weight:570;letter-spacing:.12em;line-height:1.3}
.dn-center small{color:var(--muted);font:10px/1.15 ui-monospace,SFMono-Regular,monospace;letter-spacing:.013em}
.dn-body .dn-center svg{grid-row:1/3;grid-column:2;width:14px;height:14px;margin-left:6px;color:var(--wheat)}
.dn-body .dn-center[aria-expanded=true] svg{transform:rotate(180deg)}
.dn-body button[aria-pressed=true]{background:#ffdfad;color:#312519}
.dn-anchor{left:var(--l);bottom:calc(var(--b) + 3px)}
.dn-body .dn-who{
  flex-direction:column;align-items:flex-start;text-shadow:0 1px 6px #130600;gap:3px;
  text-align:left;border-radius:6px;padding:3px 4px 3px 0;max-width:min(257px,26vw)
}
.dn-body .dn-who:before{content:"";position:absolute;left:0;width:2px;height:0;background:var(--wheat);transition:height .3s}
.dn-subject{font-size:17px;display:flex;align-items:center;gap:10px;letter-spacing:.034em}
.dn-subject strong{font-weight:530}
.dn-body .dn-subject svg{height:14px;width:14px;opacity:.887}
.dn-who.pin .dn-subject{color:var(--wheat)}
.dn-doing{font-size:13px;letter-spacing:.054em;color:#f5e1cc}
.dn-doing,.dn-subject strong{display:block;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.dn-zoom{right:var(--r);bottom:calc(var(--b) + 2px);gap:1px;padding:4px}
.dn-notice{position:absolute;bottom:calc(var(--b) + 78px);left:50%;transform:translateX(-50%);font-size:13px;
  max-width:92%;width:max-content;color:#ffedd8;padding:8px 18px;line-height:1.5;text-align:center;letter-spacing:.025em}
.dn-target{position:absolute;width:49px;height:49px;transform:translate(-50%,-50%);border-radius:50%;
  border:1px solid #ffebc9;box-shadow:0 0 2px #66330f,inset 0 0 0 1px #4e2c0c66}
.dn-target:before,.dn-target:after{content:"";position:absolute;top:50%;left:-4px;width:8px;border-top:1px solid #ffe3ac}
.dn-target:after{left:auto;right:-4px}
.dn-panel{
  position:absolute;right:var(--r);top:calc(var(--t) + 60px);border-radius:21px;display:flex;flex-direction:column;
  width:min(326px,calc(100% - var(--l) - var(--r)));max-height:calc(100% - var(--b) - var(--t) - 61px);
  background:#211b17ef;box-shadow:0 8px 35px #08030052
}
.dn-panelTop{padding:9px 9px 8px 19px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);flex:none}
.dn-body .dn-heading{font:600 20px/1.46 var(--serif);letter-spacing:.08em}
.dn-panelBody{overflow:auto;overscroll-behavior:contain;scrollbar-color:#fae2bd63 transparent;scrollbar-width:thin;padding:12px 19px 22px}
.dn-panel[data-type="menu"]{left:50%;top:auto;bottom:calc(var(--b) + 69px);transform:translateX(-50%);
  max-height:calc(100% - var(--b) - var(--t) - 69px);width:min(358px,calc(100% - var(--l) - var(--r)))}
.dn-panel[data-type="menu"] .dn-panelBody{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:12px}
.dn-body button.dn-lens{min-height:67px;border-radius:13px;display:flex;flex-direction:column;gap:4px}
.dn-body .dn-lens svg{width:24px;height:24px;stroke-width:1.36}
.dn-body .dn-sub{font-size:15px;font-weight:540;letter-spacing:.018em;color:var(--wheat);margin:17px 0 8px}
.dn-body .dn-sub:first-child{margin-top:2px}
.dn-body .dn-text{margin-block:5px 11px;line-height:1.73;font-size:14px}
.dn-body .dn-hint{line-height:1.67;color:var(--muted);font-size:13px;margin-top:11px}
.dn-row{display:flex;align-items:flex-start;justify-content:space-between;gap:9px;padding:8px 0;border-block-end:1px solid var(--line);font-size:13px}
.dn-row span,.dn-range span{color:var(--muted)}
.dn-row b,.dn-range b{font-weight:490;text-align:right;font-variant-numeric:tabular-nums}
.dn-actions,.dn-people{display:flex;gap:7px;flex-wrap:wrap;margin-top:11px}
.dn-body .dn-pill{border:1px solid #ffe7c736;font-size:13px;padding:0 12px;min-height:36px}
.dn-body .dn-pill svg{width:15px;height:15px}
.dn-choices{display:flex;background:#10090473;border-radius:13px;padding:4px;gap:3px}
.dn-body .dn-option{font-size:13px;min-height:36px;flex:1;border-radius:10px}
.dn-range{display:grid;grid-template-columns:1fr auto;gap:4px;padding-top:12px;font-size:13px}
.dn-range input{grid-column:1/-1;width:100%;margin:0;padding:0;accent-color:#ffdb9c;cursor:pointer;height:29px}
.dn-loading{background:#1e1511;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;text-align:center;color:var(--wheat);letter-spacing:.08em}
.dn-loading b{font:500 25px/1.33 var(--serif)}
.dn-loading p{max-width:min(335px,85%)}
@media(hover:hover){
  .dn-body button:hover{background-color:#ffdfaf21}
  .dn-body .dn-who:hover{color:var(--wheat);background:transparent}
  .dn-body button[aria-pressed=true]:hover,.dn-body .dn-pause:hover{background:#ffebcc}
}


@media(max-width:908px){
  .dn-body{--edge:14px}
  .dn-zoom{flex-direction:column-reverse}
  .dn-deck{gap:1px}
  .dn-body .dn-who{max-width:21vw}
}
@media(max-width:740px) and (min-height:480px){
  .dn-anchor{bottom:calc(var(--b) + 81px);pointer-events:auto}
  .dn-zoom{bottom:calc(var(--b) + 81px);flex-direction:row;padding:2px}
  .dn-body .dn-who{max-width:calc(100vw - 180px)}
  .dn-notice{top:calc(var(--t) + 69px);bottom:auto}
  .dn-shade{background:linear-gradient(180deg,#0d0504ac,transparent 20% 64%,#140904c9)}
  .dn-tools{padding:2px;gap:0}
  .dn-panel:not([data-type="menu"]){bottom:var(--b);top:auto}
  .dn-corner{gap:9px}
  .dn-title b{font-size:20px}
  .dn-title span{font-size:11px;letter-spacing:.04em}
  .dn-meta{font-size:11px;letter-spacing:0}
  .dn-body .dn-subject{font-size:15px;gap:5px}
  .dn-body .dn-doing{font-size:12px}
}
@media(max-width:420px){
  .dn-body{--edge:11px}
  .dn-body .dn-center{min-width:68px;padding-inline:6px}
  .dn-body .dn-tour{padding-inline:8px}
  .dn-body .dn-rate{width:37px}
  .dn-body .dn-rail{margin-inline:1px}
  .dn-title{gap:6px}
  .dn-tools .dn-round{width:37px}
  .dn-frame .dn-back{width:37px;height:37px;min-height:37px}
  .dn-panel[data-type="menu"] .dn-panelBody{gap:3px}
  .dn-body button.dn-lens{min-height:60px}
}
@media(max-width:364px){
  .dn-body{--edge:8px}
  .dn-body .dn-center{min-width:56px;padding-inline:4px;grid-template-columns:1fr}
  .dn-body .dn-center svg,.dn-body .dn-tour svg,.dn-title span{display:none}
  .dn-body .dn-tour{padding-inline:8px}
  .dn-tools .dn-round{width:32px;height:36px;min-height:36px}
  .dn-body .dn-rate{width:32px;font-size:14px}
  .dn-meta{font-size:10px}
  .dn-body .dn-who{max-width:calc(100vw - 161px)}
  .dn-body button.dn-lens{min-height:56px}
}
@media(max-height:479px) and (orientation:landscape){
  .dn-body{--edge:9px}
  .dn-body :is(.dn-round,.dn-pause,.dn-back,.dn-tour,.dn-rate){width:35px;height:35px;min-height:35px}
  .dn-body :is(.dn-tools,.dn-zoom,.dn-deck){padding:3px;gap:0}
  .dn-body .dn-corner{gap:8px;min-height:38px}
  .dn-body .dn-title b{font-size:17px}
  .dn-body :is(.dn-meta,.dn-title span){font-size:10px}
  .dn-body .dn-meta{margin-top:1px}
  .dn-body .dn-doing{font-size:11px}
  .dn-body .dn-subject{font-size:13px;gap:4px}
  .dn-body .dn-who{max-width:calc(50vw - 162px)}
  .dn-anchor{bottom:var(--b)}
  .dn-body .dn-zoom{flex-direction:row;bottom:var(--b)}
  .dn-body .dn-center{min-width:69px;min-height:34px;grid-template-rows:1fr;padding:0 4px}
  .dn-body .dn-center b{font-size:13px}
  .dn-body .dn-center small,.dn-body .dn-tour span{display:none}
  .dn-body .dn-notice{bottom:calc(var(--b) + 46px);font-size:11px;padding:4px 11px}
  .dn-panel[data-type]{top:var(--t);bottom:var(--b);max-height:none;height:auto}
  .dn-panel[data-type="menu"]{width:459px}
  .dn-panel[data-type="menu"] .dn-panelBody{grid-template-columns:repeat(4,1fr);gap:2px;padding:6px}
  .dn-body button.dn-lens{min-height:49px;flex-direction:row;gap:9px}
  .dn-body .dn-lens svg{width:20px}
  .dn-body .dn-sub{margin-top:8px}
  .dn-shade{background:linear-gradient(#08030084,transparent 20% 79%,#08030089)}
}
@media(max-height:479px) and (max-width:570px){
  .dn-body .dn-zoom{flex-direction:column-reverse}
  .dn-body .dn-anchor{display:none}
}
@media(prefers-reduced-motion:reduce){.dn-body *{transition:none!important}}


/* A chapter strip occupies the clear part of the sky over the queen. */
.dn-inStudy .dn-title b{font-size:20px;letter-spacing:.06em}
.dn-story{
 position:absolute;left:50%;top:var(--t);transform:translateX(-50%);width:min(410px,calc(100% - 480px));
 display:flex;align-items:center;flex-direction:column;gap:11px;text-align:center
}
.dn-steps{display:flex;align-items:center;gap:3px;background:var(--glass);border-radius:40px;border:1px solid var(--line);padding:4px;pointer-events:auto}
.dn-steps .dn-round:disabled{opacity:.27;cursor:default}
.dn-body .dn-jump{gap:9px;padding:0 11px}
.dn-jump b{font:560 16px var(--serif);letter-spacing:.085em;color:var(--wheat)}
.dn-jump svg{height:16px;width:16px}
.dn-jump small{font:11px ui-monospace,monospace;color:var(--muted)}
.dn-caption{color:#fff5e7;font-size:14px;text-shadow:0 1px 4px #0b0401,0 1px 14px #0a0303,0 0 18px #130600;text-wrap:balance;line-height:1.75;max-width:98%}
.dn-inStudy .dn-shade{background:linear-gradient(180deg,#130d0abc,transparent min(33%,195px) calc(100% - min(27%,190px)),#180e09b0)}
.dn-intro{font-size:13px;line-height:1.7;color:var(--muted)}
.dn-leaves{display:grid;margin-top:12px;gap:4px}
.dn-body .dn-leaf{border-radius:12px;justify-content:flex-start;gap:15px;padding:10px 14px}
.dn-count{font:13px ui-monospace,monospace;opacity:.72}
.dn-chapterName{display:flex;flex:1;justify-content:space-between;gap:6px;align-items:center}
.dn-chapterName b{font:550 16px var(--serif)}
.dn-chapterName small{font-size:11px;opacity:.83}
.dn-body .dn-panel[data-type="menu"]{width:min(428px,calc(100% - var(--l) - var(--r)))}
.dn-panel[data-type="menu"] [data-columns="5"]{grid-template-columns:repeat(5,1fr)}
.dn-panel[data-type="menu"] [data-columns="4"]{grid-template-columns:repeat(4,1fr)}
@media(min-height:480px) and (max-width:850px){
 .dn-story{top:calc(var(--t) + 63px);width:min(370px,calc(100% - var(--l) - var(--r)));gap:7px}
 .dn-steps{padding:2px}
 .dn-caption{font-size:13px;padding:0 9px}
 .dn-inStudy .dn-title b{font-size:18px}
 .dn-inStudy .dn-shade{background:linear-gradient(#100a07c4,transparent min(36%,234px) 72%,#110b05a6)}
 .dn-inStudy .dn-notice{top:auto;bottom:calc(var(--b) + 153px)}
}
@media(max-width:460px){
 .dn-inStudy .dn-title b{font-size:16px;letter-spacing:0}
 .dn-panel[data-type="menu"] .dn-panelBody{padding:10px}
 .dn-inStudy .dn-caption{font-size:12px;line-height:1.58}
 .dn-steps .dn-round{height:35px;min-height:35px}
 .dn-steps .dn-jump{min-height:35px}
 .dn-chapterName b{font-size:15px}
 .dn-body .dn-leaf{padding:9px 8px;gap:9px}
 .dn-jump b{font-size:14px}
}
@media(max-height:479px) and (orientation:landscape){
 .dn-panel[data-type="menu"] [data-columns="5"]{grid-template-columns:repeat(5,1fr)}
 .dn-steps{gap:0;padding:2px}
 .dn-story{width:calc(100% - 361px);top:var(--t);gap:7px}
 .dn-caption{font-size:11px;line-height:1.53}
 .dn-body .dn-jump{gap:5px;min-height:34px;padding-inline:5px}
 .dn-jump b{font-size:13px}
 .dn-jump small{font-size:10px}
 .dn-inStudy .dn-title b{font-size:16px}
 .dn-inStudy .dn-shade{background:linear-gradient(#130800b8,transparent 35% 79%,#08030089)}
}
@media(max-height:479px) and (max-width:608px){
 .dn-body .dn-jump small,.dn-body .dn-jump svg,.dn-caption{display:none}
 .dn-story{width:auto}
 .dn-inStudy .dn-title b{font-size:14px}
 .dn-inStudy .dn-meta{letter-spacing:0}
}
@media(max-width:360px){
 .dn-inStudy .dn-title b{font-size:15px}
 .dn-body .dn-jump small{display:none}
 .dn-panel[data-type="menu"] [data-columns="5"]{gap:1px;padding:5px}
}

.dn-body a.dn-reel{
  display:inline-flex;align-items:center;gap:7px;min-height:39px;margin-top:9px;padding:5px 14px;
  border-radius:24px;text-decoration:none;color:var(--wheat);background:#ffddaa12;
  border:1px solid #ffe6b939;font-size:13px;letter-spacing:.03em
}
.dn-body a.dn-reel:hover{background:#ffdeae27}
.dn-body a.dn-reel:focus-visible{outline:2px solid var(--wheat);outline-offset:3px}
`;var sl=["1\xD7","\xBD\xD7","\xBC\xD7"],m1=()=>matchMedia("(pointer:coarse)").matches||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4,qs=i=>i?.isConnected&&i.focus({preventScroll:!0}),Ys=(i,e,t,n)=>i.addEventListener(e,t,{signal:n});function Gc(i,e,t){let{state:n,lens:s,pick:r,close:o,offline:a,chapter:c,preferences:l}=e,h=matchMedia("(prefers-reduced-motion:reduce)").matches,u=new AbortController,f=u.signal,d=ze("canvas","scene");d.tabIndex=0,d.setAttribute("aria-label","\u4E09\u7EF4\u5DE2\u5BA4\uFF0C\u62D6\u52A8\u73AF\u89C6\uFF0C\u70B9\u9009\u8DDF\u7126\u3002\u5DE6\u53F3\u952E\u5207\u6362\u955C\u4F4D\uFF0C\u4E0A\u4E0B\u952E\u7F29\u653E\u3002");let g=ze("style",null,Rd),_=ze("div","frame");ze("div","shade",null,_),i.replaceChildren(g,d,_),i.className=c?"dn-body dn-inStudy":"dn-body";let m=ze("div","panel",null,i);m.hidden=!0;let p=ze("div","target",null,_);p.hidden=!0;let b=ze("div","corner",null,_),y=ze("div","notice",null,_);y.setAttribute("role","status"),y.hidden=!0;let x=ze("div","tools",null,_),w=ze("div","deck",null,_),S=ze("div","anchor",null,_),A=ze("div","zoom",null,_),C=ze("div","loading","\u6B63\u5728\u8C03\u7126\u2026",i),M,v,E,I=!1,U=1,D=!1,O=0,N=0,B="",F,W=0,ee=0,se=0,le=0,ge=0,Oe=0,Le=0,X=0,oe="",ae=0,ye=!0,Se=null,we=e.lean??m1(),Be=()=>{!O&&!I&&!D&&!document.hidden&&(O=requestAnimationFrame(_e))};function L(ne,ie=3130){clearTimeout(Oe),y.hidden=!ne,y.textContent=ne,ne&&(Oe=setTimeout(()=>y.hidden=!0,ie))}function re(){v.touring(!1),L(""),Ee(),Be()}function j(){return B?(B="",m.hidden=!0,m.replaceChildren(),_.classList.remove("extra"),Ee(),qs(F),F=null,!0):!1}function J(ne,ie){j(),v.touring(!1),v.go(ne,ie),L(""),Ee(),Be()}function Q(){j(),v.touring(!v.tour()),Ee(),Be(),v.tour()&&L("\u81EA\u52A8\u5DE1\u955C \xB7 \u62D6\u52A8\u53EF\u505C\u7559\u5728\u8FD9\u4E00\u5904")}function me(){v.freeze(),Ee(),Be(),L(v.paused()?"\u5DF2\u5B9A\u683C \xB7 \u4ECD\u53EF\u73AF\u89C6\u548C\u8C03\u7126":"\u7EE7\u7EED\u89C2\u5BDF",1710)}function pe(){ae=(ae+1)%sl.length,v.settings.speed=[1,.5,.25][ae],Ee(),L("\u52A8\u4F5C\u56DE\u653E "+sl[ae]+(v.paused()?" \xB7 \u5DF2\u5B9A\u683C":""),1730)}function de(){if(!E||D||I)return;let ne=i.getBoundingClientRect();W=Math.max(1,Math.round(ne.width)),ee=Math.max(1,Math.round(ne.height));let ie=Math.min(Math.max(1,devicePixelRatio||1),we?1.76:2.225,(we?1632:2616)/Math.max(W,ee),Math.sqrt((we?1296e3:338e4)/(W*ee)))*U,Pe=Math.max(2,Math.round(W*ie)),z=Math.max(2,Math.round(ee*ie));(Pe!==se||z!==le)&&(se=Pe,le=z,E.size(Pe,z),v.resize(W/ee)),Be()}function Je(ne){j(),ye=!ne,_.hidden=ne,ne?(qs(d),d.setAttribute("aria-label","\u7EAF\u51C0\u53D6\u666F\u3002\u8F7B\u70B9\u753B\u9762\u6216\u6309 H \u663E\u793A\u5DE5\u5177\u3002")):(d.setAttribute("aria-label","\u4E09\u7EF4\u5DE2\u5BA4\uFF0C\u62D6\u52A8\u73AF\u89C6\uFF0C\u70B9\u9009\u8DDF\u7126"),qs(M.clean)),L("")}function $e(){if(!j()){if(!ye){Je(!1);return}o?o():v.tour()&&(v.touring(!1),Ee(),Be())}}function P(ne,ie=.5,Pe=.5){v.touring(!1),v.dolly(ne,ie,Pe),Ee(),L("\u53D6\u666F\u653E\u5927 "+Number(v.zoom().toFixed(2))+"\xD7",710),Be()}function T(ne){v.touring(!1),v.step(ne),L(""),Ee(),Be()}function G(){v.touring(!1),v.reset(),Ee(),L("\u5DF2\u56DE\u5230\u300C"+v.active().name+"\u300D\u955C\u4F4D",1350),Be()}function K(ne,ie,Pe){if(!ye){Je(!1);return}if(re(),v.inspect(ne,ie,Pe)){let fe=il(v,E);L(fe.sign+(fe.item&&is(fe.item)?" \xB7 "+fe.status:" \xB7 \u5DF2\u8DDF\u7126"),2200)}Ee(),Be()}function ue(ne){if(is(ne)){re(),j();let ie=E.brood.pods.find(z=>z.item.id===ne.id),Pe=ie&&v.pick(ie);Ee(),L(ne.label+" #"+ne.id+(Pe?"":" \xB7 \u5728\u4E0B\u5C42\uFF0C\u62D6\u52A8\u6362\u4E2A\u89D2\u5EA6")),Be()}else J(ne.stage==="worker"?"nurse":"room")}async function te(){if(!v||I||D||M.camera.disabled)return;let ne=++ge;M.camera.disabled=!0;try{let ie=E.photo(we?2560:3840);if(I)return;let Pe=["\u8681\u5883",c?c.title:"\u5165\u5DE2",c?Ln(c.n+1)+c.label:e.source,"\u7B2C"+n.day+"\u5929",v.active().name,Ln(ne)].join("-");await Cd(ie,Pe),I||L("\u5DF2\u5BFC\u51FA\u7167\u7247 \xB7 "+ie.width+" \xD7 "+ie.height)}catch{I||L("\u6682\u65F6\u65E0\u6CD5\u751F\u6210\u9AD8\u6E05\u7167\u7247\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")}finally{I||(M.camera.disabled=!1),N=0,Be()}}function Ee(){if(!v||!M)return;let ne=v.active(),ie=il(v,E),Pe=[ne.id,ie.sign,ie.status,ae,B,v.tour(),v.paused(),v.selected()?.item?.id].join("|");Pe!==oe&&(oe=Pe,M.who.textContent=ie.sign,M.doing.textContent=ie.status,M.cap.textContent=ne.name,M.index.textContent=Ln(v.menu.list.indexOf(ne)+1)+" / "+Ln(v.menu.list.length),M.rate.textContent=sl[ae],M.rate.setAttribute("aria-label","\u52A8\u4F5C\u901F\u5EA6 "+sl[ae]+"\uFF0C\u70B9\u6309\u5207\u6362"),M.next.title="\u4E0B\u4E00\u955C",M.prev.title="\u4E0A\u4E00\u955C",Md(M.pause,v.paused()?"play":"pause",v.paused()?"\u7EE7\u7EED\u89C2\u5BDF":"\u5B9A\u683C"),kn(M.tour,v.tour()),kn(M.card,B==="card"),kn(M.optic,B==="optic"),M.choose.setAttribute("aria-expanded",String(B==="menu")),M.choose.setAttribute("aria-label","\u9009\u62E9\u955C\u4F4D\uFF0C\u5F53\u524D"+ne.name),M.signature.setAttribute("aria-label",ie.sign+"\uFF0C\u67E5\u770B\u89C2\u5BDF\u5361"),M.signature.classList.toggle("pin",!!v.selected()),M.tour.title=v.tour()?"\u505C\u6B62\u5DE1\u955C":"\u81EA\u52A8\u5DE1\u955C",M.tour.setAttribute("aria-label",M.tour.title))}function ve(ne,ie,Pe=!1){if(B===ne&&!Pe){j();return}Pe||(F=ie,re()),B=ne,m.replaceChildren(),m.hidden=!1,_.classList.add("extra"),m.dataset.type=B;let z=ze("div","panelTop",null,m);ze("h2","heading",{menu:"\u9009\u62E9\u955C\u4F4D",optic:"\u5149\u4E0E\u955C\u5934",card:"\u89C2\u5BDF\u5361",examples:c?.title}[B],z);let fe=ut(z,"round",null,"\u6536\u8D77",j,"close"),Me=ze("div","panelBody",null,m);B==="optic"&&wd(Me,v,()=>{Ee(),Be()},()=>ve(ne,ie,!0)),B==="card"&&Sd(Me,v,E,e,ue),B==="menu"&&Td(Me,v,J),B==="examples"&&e.scenes(Me),Ee(),Pe||qs(fe)}function ke(){_.removeAttribute("aria-hidden"),o&&ut(b,"back",null,e.previous||"\u8FD4\u56DE\u5DE2\u7A74\u5256\u9762",()=>o(),"back"),c&&Ed(_,c,ve);let ne=ze("div","location",null,b),ie=ze("div","title",null,ne);ze("b","",c?c.title:"\u5165\u5DE2",ie),c||ze("span","",E.floor.room?.name||"\u8681\u540E\u6240\u5728\u5BA4",ie),ze("div","meta",e.source+" \xB7 "+(c?.date||tl(n.hour)),ne);let Pe=ut(x,"round",null,"\u89C2\u5BDF\u5361",Vn=>ve("card",Vn.currentTarget),"book"),z=ut(x,"round",null,"\u5149\u4E0E\u955C\u5934",Vn=>ve("optic",Vn.currentTarget),"optics"),fe=ut(x,"round",null,"\u4FDD\u5B58\u9AD8\u6E05\u7167\u7247",te,"photo"),Me=ut(x,"round",null,"\u7EAF\u51C0\u53D6\u666F",()=>Je(!0),"full"),Ue=ut(S,"who",null,null,Vn=>ve("card",Vn.currentTarget)),xe=ze("div","subject",null,Ue),ce=ze("strong","",null,xe);xe.insertAdjacentHTML("beforeend",ss("expand"));let He=ze("div","doing",null,Ue),je=ut(w,"pause",null,"\u5B9A\u683C",me,"pause"),yt=ut(w,"rate",null,"\u5207\u6362\u52A8\u4F5C\u901F\u5EA6",pe);ze("i","rail",null,w);let dt=ut(w,"round",null,"\u4E0A\u4E00\u955C",()=>T(-1),"left"),on=ut(w,"center",null,"\u9009\u62E9\u955C\u4F4D",Vn=>ve("menu",Vn.currentTarget)),En=ze("b","",null,on),Zr=ze("small","",null,on);on.insertAdjacentHTML("beforeend",ss("up"));let Jn=ut(w,"round",null,"\u4E0B\u4E00\u955C",()=>T(1),"right");ze("i","rail",null,w);let Zs=ut(w,"tour","\u5DE1\u955C","\u81EA\u52A8\u5DE1\u955C",Q,"tour"),Jr=ut(A,"round",null,"\u7F29\u5C0F",()=>P(1/1.29),"minus"),$r=ut(A,"round",null,"\u91CD\u7F6E\u5F53\u524D\u955C\u4F4D",G,"flat"),rs=ut(A,"round",null,"\u653E\u5927",()=>P(1.29),"plus");M={card:Pe,optic:z,camera:fe,clean:Me,signature:Ue,who:ce,doing:He,pause:je,rate:yt,prev:dt,choose:on,cap:En,index:Zr,next:Jn,tour:Zs,minus:Jr,home:$r,plus:rs},Ee()}function Ve(ne){if(I||ne.metaKey||ne.altKey||ne.ctrlKey)return;let ie=ne.key.toLowerCase();if(ie==="escape"){if(ne.preventDefault(),ne.stopPropagation(),D){o?.();return}$e();return}if(!v||D||B||ne.target?.matches("input,textarea,select")||ie===" "&&ne.target?.matches("button")&&ne.target.matches(":focus-visible"))return;if(c&&(ie==="pageup"||ie==="pagedown")){ne.preventDefault(),c.flip(Math.max(0,c.n+(ie==="pageup"?-1:1)));return}let Pe={arrowleft:()=>T(-1),arrowright:()=>T(1),arrowup:()=>P(1.178),arrowdown:()=>P(.849),"=":()=>P(1.218),"+":()=>P(1.218),"-":()=>P(1/1.218),0:G,h:()=>Je(ye),p:te,t:Q," ":me,w:()=>v.turnBy(0,.021),a:()=>v.turnBy(-.021,0),s:()=>v.turnBy(0,-.021),d:()=>v.turnBy(.021,0)}[ie];typeof Pe=="function"&&(ne.preventDefault(),ne.stopPropagation(),/^[wasd]$/.test(ie)&&re(),Pe(),Be())}function _e(ne){if(O=0,I||D||document.hidden||!E)return;let ie=N?Math.max(0,(ne-N)/1e3):0;N=ne;try{let{animating:Pe,dot:z}=v.compose(ie),fe=ye&&z&&z.age<2.126&&Math.abs(z.z)<1&&z.x>0&&z.x<1&&z.y>0&&z.y<1;p.hidden=!fe,fe&&(p.style.left=z.x*100+"%",p.style.top=z.y*100+"%",p.style.opacity=String(Math.min(1,(2.126-z.age)*2.156))),C.hidden||(C.hidden=!0,qs(d)),Ee(),ie&&Pe&&ie<.233&&(ie>.042&&U>.589?(Le++,X=0,Le>28&&(U=Math.max(.58,U*.801),Le=0,de())):ie<.028&&(Le=Math.max(0,Le-1),X++,X>645&&U<1&&(U=Math.min(1,U+.073),X=0,de()))),Pe?Be():N=0}catch{Ae()}}function Ae(){if(!(D||I)){if(D=!0,cancelAnimationFrame(O),C.replaceChildren(),C.hidden=!1,ze("b","","\u8FD9\u91CC\u9700\u8981 WebGL 2",C),ze("p","hint",a?"\u7528\u652F\u6301\u786C\u4EF6\u52A0\u901F\u7684\u6D4F\u89C8\u5668\u91CD\u5F00\u5DE2\u5BA4\u3002":"\u5DE2\u7A74\u5256\u9762\u548C\u539F\u6709\u7684\u5FAE\u8DDD\u89C2\u5BDF\u4ECD\u53EF\u4F7F\u7528\u3002",C),!a){let ne=Xs(C,c?.n);ne&&!c&&(ne.textContent="\u770B\u77ED\u7247\u300A\u4E09\u53F7\u7684\u4E94\u5341\u5929\u300B \u2197")}o?ut(C,"pill","\u56DE\u5230\u5DE2\u7A74",null,o,"back"):ut(C,"pill","\u91CD\u65B0\u6253\u5F00",null,()=>location.reload(),"homeView"),qs(C.querySelector("button"))}}function Xe(){if(!I){if(I=!0,cancelAnimationFrame(O),clearTimeout(Oe),u.abort(),Se?.disconnect(),l&&v){let{lamp:ne,angle:ie,gain:Pe,iris:z}=v.settings;Object.assign(l,{lamp:ne,angle:ie,gain:Pe,iris:z})}try{E?.dispose(),E?.renderer?.forceContextLoss()}catch{}E=v=M=null,i.replaceChildren()}}Ys(document,"keydown",Ve,f),Ys(d,"webglcontextlost",ne=>{ne.preventDefault(),Ae()},f),Ys(document,"visibilitychange",()=>{N=0,document.hidden||Be()},f),Ys(window,"pagehide",ne=>{ne.persisted||Xe()},f),Ys(window,"pageshow",()=>{N=0,Be()},f),Ys(window,"resize",de,f);try{if(E=t(d,{state:n,lean:we,pick:r,share:s==="share"}),v=yd(E,n,{lens:s,reduced:h}),l&&Object.assign(v.settings,l),(!v.menu.map.has(s)||s==="brood"||s==="nurse")&&s!=="tour"&&r>1){let ne=E.brood.pods.find(ie=>ie.item.id===r);ne&&s!=="nurse"?(v.resize(i.clientWidth/Math.max(1,i.clientHeight)),v.pick(ne)):E.nurse?.item.id===r&&s!=="brood"&&v.go("nurse",!0)}s==="tour"&&!h&&v.touring(!0),ke(),de(),vd(d,{poke:j,turn(ne,ie){re(),v.turnBy(ne,ie)},shift(ne,ie){re(),v.shiftBy(ne,ie)},zoom:P,tap:K},f),typeof ResizeObserver<"u"&&(Se=new ResizeObserver(de),Se.observe(i)),!c&&(!r||r===1)&&L(matchMedia("(pointer:coarse)").matches?"\u62D6\u52A8\u73AF\u89C6 \xB7 \u53CC\u6307\u7F29\u653E \xB7 \u70B9\u9009\u8DDF\u7126":"\u62D6\u52A8\u73AF\u89C6 \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u9009\u8DDF\u7126",4586),s==="share"&&!E.exchange&&L("\u8FD9\u4E2A\u65F6\u523B\u6CA1\u6709\u540C\u5BA4\u4EA4\u54FA\u8BB0\u5F55\uFF0C\u5DF2\u56DE\u5230\u5DE2\u5BA4\u3002"),h&&!c&&L("\u6309\u4F60\u7684\u52A8\u6001\u6548\u679C\u8BBE\u7F6E\uFF0C\u955C\u5934\u4ECE\u9759\u6B62\u5F00\u59CB\u3002",3761),Be()}catch{Ae()}return Xe}var rl=pt,Id=i=>i.month+" \u6708 "+i.date+" \u65E5 "+Ln((i.hour+14)%24)+":00",g1="\u4E09\u53F7\u7684\u4E94\u5341\u5929";function x1(i){return Number.isInteger(i)&&i>=0&&i<rl.length?i:0}function Pd(i,e,t){let n,s=!1,r=!1,o={},a=e.close,c=e.offline,l=!!e.study||c;function h(){n?.(),n=Gc(i,{...e,study:()=>u(0)},t)}function u(f){if(r||s)return;r=!0;let d=x1(f);n?.();let{state:g,lens:_,pick:m,label:p,text:b}=rl[d],y={n:d,label:p,text:b,date:Id(g),total:rl.length,flip:u,title:g1};n=Gc(i,{offline:c,source:"\u72EC\u7ACB\u63A8\u6F14",state:g,lens:_,pick:m,chapter:y,preferences:o,scenes:w=>{ze("p","intro","\u4ECE\u5C01\u5DE2\u5230\u9001\u56DE\u871C\u9732\uFF0C\u5341\u4E8C\u5E55\u6765\u81EA\u540C\u4E00\u4EFD\u72EC\u7ACB\u63A8\u6F14\u3002\u53EF\u4EE5\u9010\u5E55\u89C2\u5BDF\uFF0C\u4E5F\u53EF\u4EE5\u968F\u65F6\u8DF3\u5230\u53E6\u4E00\u5E55\u3002",w),c||Xs(w,d);let S=ze("div","leaves",null,w);for(let[A,C]of rl.entries()){let M=ut(S,"leaf",null,null,()=>u(A));ze("b","count",Ln(A+1),M);let v=ze("span","chapterName",null,M);ze("b","",C.label,v),ze("small","",Id(C.state),v),kn(M,A===d),A===d&&M.setAttribute("aria-current","step")}!s&&d>0&&S.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"})},lean:e.lean,close:l?a:h,previous:l?"\u8FD4\u56DE\u5DE2\u7A74\u5256\u9762":"\u56DE\u5230"+e.source},t),r=!1}return l?u(e.plate):h(),()=>{s||(s=!0,n?.(),n=null)}}function Ld({lean:i=!1,worker:e=!1,state:t=null,pick:n,share:s=!1}={}){let r=new _r,o=Ju(i),a=Ja(r,o,e),c=s&&!e?ld(t,n):null,l=c?{...t,ants:[t.queen,c]}:t,h=Hu(i,l,!!c),u=gd(r,o,e?null:l,h,n),f=od(r,o,u,t,h,n),d=c?cd(r,o,a,f,t,h):null,g=hd(a,u,t,h,n);function _(m,p={}){if(u.animate(m*g.vigour,g.sleep?.093:1),d){let y=d.pose(m);return a.root.updateMatrixWorld(!0),y}let b=!p.manual&&!e?g.pose(m):a.pose(m,{...p,floor:h.height,target:p.target?Y(...p.target):void 0});return b.nurse=f?.pose(m),a.root.updateMatrixWorld(!0),b}return{scene:r,m:o,queen:a,floor:h,brood:u,nurse:f,exchange:d,gesture:g,sample:_}}function Dd(i,e={}){let{lean:t=!1,state:n}=e,s=i.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!s)throw Error("WebGL 2 unavailable");let r=new Wa({canvas:i,context:s,alpha:!1,antialias:!0}),o=!1,a=!1;r.debug.onShaderError=(F,W,ee,se)=>{let le=F.getShaderSource(se);le.includes("float coverage(")||le.includes("vec3 gather(")?o=!0:a=!0,console.warn("\u8681\u5883\u5DE2\u5BA4 \xB7 \u7740\u8272\u5668\u5207\u6362",F.getShaderInfoLog(se),F.getShaderInfoLog(ee))};let{scene:c,m:l,queen:h,floor:u,brood:f,nurse:d,exchange:g,gesture:_,sample:m}=Ld(e),p=new Jt(32,1,.04,83);r.outputColorSpace=en,r.toneMapping=sa,r.toneMappingExposure=1.039,r.shadowMap.enabled=!0,r.shadowMap.type=$o;let b=Zu(c,r,t),y=Gu(c,u),x=Wu(c,u),w=Xu(c,u);c.background=new it(1576715),c.fog=new xr(3284503,.0136);let S=Yu(r,t);function A(F,W){S.resize(F,W),r.setSize(F,W,!1),p.aspect=F/W,p.updateProjectionMatrix()}let C;function M(F){if(!F.clean&&!o&&S.render(c,p,F.focus,F.spread,F.iris,F.ao),(F.clean||o)&&r.render(c,p),a||s.isContextLost())throw Error("\u5DE2\u5BA4\u6750\u8D28\u4E0D\u53D7\u6B64\u6D4F\u89C8\u5668\u652F\u6301")}function v(F,W,ee,se={}){b.light(se.lamp,se.angle,se.gain),p.position.copy(F),p.lookAt(W),p.fov=ee,p.updateProjectionMatrix(),p.updateMatrixWorld(),x(F,W),w(F,W);let le=W.distanceTo(F);u.common.workingDistance.value=le,C={...se,focus:se.focus??le,spread:se.spread??le*.138},M(C)}function E(F=3840){return Ad(i,p,A,M,C,F)}function I(F,W=[3.2,3.638,11.59],ee=[-.189,1.21,0],se=31,le={}){let ge=m(F,le);return v(Y(...W),Y(...ee),se,le),ge}let U=new ai,D=new Map;D.set(h.root,n?.queen),d&&D.set(d.base,d.item),g&&D.set(g.drop,d.item);for(let F of f.pods)D.set(F.root,F.item);function O(F,W){U.setFromCamera(new Te(F*2-1,1-2*W),p);let se=U.intersectObjects([...D.keys()],!0).find(X=>X.object.material!==l.bristle)||U.intersectObject(y,!0)[0];if(!se)return null;let le,ge;for(let X=se.object;X;X=X.parent)if(le??=X.userData.part,D.has(X)){ge=D.get(X);break}let Oe=se.object.worldToLocal(se.point.clone()),Le=se.object;return{part:le||ge?.stage||"earth",item:ge,track:()=>Oe.clone().applyMatrix4(Le.matrixWorld)}}let N=!1;function B(){if(N)return;N=!0;let F=new Set;c.traverse(W=>{let ee=W.material;if(W.isInstancedMesh&&F.add(W),W.geometry&&F.add(W.geometry),ee)for(let se of Array.isArray(ee)?ee:[ee]){F.add(se);for(let le in se)se[le]?.isTexture&&F.add(se[le])}});for(let W of F)W.dispose();u.common.pocket.value.dispose(),S.dispose(),b.dispose(),r.dispose()}return{show:I,size:A,dispose:B,scene:c,camera:p,renderer:r,lighting:b,queen:h,brood:f,gesture:_,nurse:d,exchange:g,sample:m,view:v,photo:E,locate:O,floor:u}}var _1=(i,e)=>Pd(i,e,Dd);window.QiBurrow={create:Dd,cameras:Qa,orbit:ja,open:_1,assemble:Ld,portrait:el};})();
