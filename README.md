# NExMat Lab 双语课题组网站

## 在 Mac 上预览

在 Finder 中双击「预览网站.command」。保留打开的终端窗口，浏览器会打开 http://127.0.0.1:1313/ 。中文入口为 http://127.0.0.1:1313/zh/ 。如果预览已经在运行，直接打开地址即可。在启动服务器的终端按 Control-C 可关闭预览。

本机的 Hugo 0.172.0 位于 .local/hugo。换电脑或从 GitHub 克隆时，请从 [Hugo 官方发行页](https://github.com/gohugoio/hugo/releases/tag/v0.172.0) 安装对应系统版本，再在项目目录运行 hugo server。

栏目正文使用页面底色，通过标题、留白、对齐与细线区分层次。新栏目沿用这一排版。

## 修改内容

- 个人介绍、成员、研究方向、技术和新闻在 content/。文件名中的 zh 和 en 表示中文和英文。修改相应的两份 Markdown 文件后保存，预览会自动更新。
- 添加成员时，将照片放在 static/images/members/，在 data/members.json 对应分组的 members 列表中填写照片文件名 photo、中英文显示姓名 zh 和 en，以及中英文身份 role.zh 和 role.en。各栏按入组时间从早到晚排列，访问成员放在该栏末尾；页面从左到右按列表顺序显示，博士称谓直接写在显示姓名中。
- 论文在 data/publications.json。复制一条记录并修改 title、authors、reference、year。期刊论文用 journal，会议论文用 conference。已核实 DOI 的记录可填写 doi 字段。两个语言版本共用数据。年份采用卷期年份，提前在线发表的日期可保留在 reference 中。
- 首页欢迎词、简介及两项研究方向的文字位于 content/_index.zh.md 和 content/_index.en.md。首页照片位于 assets/home/kan-ma.jpg，首页使用轻度锐化后的 static/images/kan-ma-home.webp。智能设计动图位于 static/images/alloy-network.svg。先进表征动图位于 static/images/tem-apt.svg，左右分别展示 TEM 电子衍射和 APT 针尖原子场蒸发。
- 首页代表研究配图来自 [Tahkola 等（2026），图 1](https://doi.org/10.1038/s41524-026-02113-x) 和 [Ma 等（2025），图 2D、2F](https://doi.org/10.1126/sciadv.adq4070)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。
- 全站页头使用 static/images/nexmat.svg，即蓝色晶胞配 Baskerville 字标、橙色 x 的 NExMat Lab 标志。

## 构建静态网页

在本机运行 `.local/hugo --minify` 可生成正式站点文件到 `public/`。发布仓库为 `NExMatLab/nexmatlab.github.io`。在仓库的 Settings → Pages 将 Source 设为 GitHub Actions。推送到 `main` 后，GitHub 会按照 `.github/workflows/pages.yaml` 自动构建和发布。英文首页为 `https://nexmatlab.github.io/`，中文首页为 `https://nexmatlab.github.io/zh/`。

个人页简介分别在 content/kan-ma.zh.md 和 content/kan-ma.en.md。教育与工作时间线共用 data/career.yaml；每段经历只填写一次起止年月，分别维护中英文职务、机构和说明。两类经历按开始年月合并降序排列，同月开始的经历在轴线两侧共用一行。持续至今的经历省略 end。logo 字段为 static/images/institutions/ 中的文件名。
