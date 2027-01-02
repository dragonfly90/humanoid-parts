# 人形机器人部件图鉴

面向普通读者的科普网站：48 种人形机器人部件，每种都有照片、通俗比喻、作用和难点。

## 在线访问

- 科普版首页：<https://dragonfly90.github.io/humanoid-parts/>
- 产业链版（厂家、出货量、市值和利润）：<https://dragonfly90.github.io/humanoid-parts/supply.html>
- 机器人算法总结：<https://dragonfly90.github.io/humanoid-parts/algo.html>
- 机器人评测集与数据集：<https://dragonfly90.github.io/humanoid-parts/eval.html>

## 本地查看

纯静态页面，无需安装依赖。直接用浏览器打开 `index.html`，或运行：

```bash
python3 -m http.server 8765
```

然后访问 <http://localhost:8765>。

## 文件

- `index.html`：页面、样式和交互
- `parts.js`：部件文字内容
- `supply.html`、`supply.js`：产业链版页面和厂家数据，每条附来源
- `market.js`：出货量、市值、市盈率和利润，市值为 2026-12-31 数据，需手动更新
- `algo.html`、`algo.js`：主要机器人算法的原理、长处和短处
- `eval.html`、`eval.js`：常用机器人评测集和训练数据集
- `photos.js`：照片的图注、作者和许可
- `img/`：照片，文件名对应 `parts.js` 里的编号

## 照片许可

照片来自维基共享资源（Wikimedia Commons），已缩小。每张照片的版权归原作者所有，按各自许可使用（CC BY、CC BY-SA、CC0 或公有领域），作者、许可和来源链接见 `photos.js`。转载时请保留署名并遵守相应许可。

## 说明

用量、厂商和年份在 2026 年 12 月对照公开资料核对过，主要来源列在页面底部。部分依据来自厂商宣传、行业文章或券商研报，未经独立验证；没有可靠数字的用量已注明或只作概括。仅供科普参考。
