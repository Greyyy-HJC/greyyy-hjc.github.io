# 个人网站维护执行标准

本文件适用于整个 `greyyy-hjc.github.io` 仓库。网站与相邻的 `../CV_source` 仓库共同展示的事实必须一致；内容选择和展示详略可以不同。用户的明确指令优先于本文件。

## 内容位置

| 内容 | 主要位置 |
| --- | --- |
| 首页介绍及 CV 下载入口 | `_pages/main.md` |
| 教育和任职 | `_pages/sub/edu.md` |
| 研究介绍 | `_pages/sub/research.md` |
| 新闻及状态更新 | `_data/news.yml`（首页共五条，按日期倒序；JointTex 设为 `permanent: true`，常驻占一条）、`_pages/sub/news.md` |
| 论文展示入口 | `_pages/sub/pub.md`、`_includes/inspire_publications.html` |
| INSPIRE 论文快照与个人材料链接 | `_data/inspire_publications.json`、`_data/publication_extras.json` |
| 报告 | `_pages/sub/talk.md` |
| 个人信息及站点配置 | `_config.yml` |
| 导航 | `_data/navigation.yml` |
| 公开学术 CV | `notes/Jinchen_CV_updated.pdf` |
| 报告与答辩 Slides PDF | `slides/` |
| 新材料临时接收目录（不发布） | `raw/` |
| 完整报告与 Poster 台账（相邻仓库） | `../CV_source/TALKS.md` |
| 报告分类、来源与待确认事项 | `../CV_source/TALK_MAINTENANCE.md` |

这些位置用于定位，不代表同一事实只出现一次；更新前应搜索相关机构、日期、标题及链接的其他出现位置。

## 与 CV 的一致性

- 姓名、机构、职位、学位、任职时间、论文状态、项目角色、奖项和指标等共同事实，必须与 CV 中相同事实一致。网站可以精简或扩展叙述，但不得改变事实含义。
- 维护履历类信息时，同时读取 `../CV_source/AGENTS.md`，检查 `main.tex`、`main_ch.tex`、`industry.tex` 和 `no_gap.tex` 的适用性。no gap 版直接复用 `main.tex`，只额外展示早期教育和暑假说明。
- 中英文学术 CV 的内容必须对应。工业界版允许不同选材；只要也展示本次变更的事实，就必须同步更新。四份均有关时，四份一起更新。
- 联系方式默认一致，只有用户明确指定用途差异时才保留不同联系方式。
- 最新用户明确提供的事实优先。网站与 CV 已有内容冲突时，不凭版本、文件时间或措辞自行猜测事实；先处理依据明确的部分，缺失事实向用户确认。
- 新闻涉及当前任职或时间状态时，检查“将加入 / 已加入”等时态与教育、任职及 CV 是否相符。历史新闻可以保留事件当时的表述，但应标注事件日期，避免被理解为当前状态。
- 每次 CV 源码或样式更新后，网站公开 PDF 必须同步为本次验证通过的新版本，无需用户额外要求。现有下载入口继续指向 `notes/Jinchen_CV_updated.pdf`。
- 用户新增或修正 Talk、Seminar、Contributed Talk 或 Poster 时，先维护 CV 仓库的 `TALKS.md`，再同步网站对应报告类别及两份学术 CV，检查工业界版是否相关。台账保存全部记录，网站允许精选，但必须明确选材范围，不能默默遗漏新增已确认条目。
- 不将 Contributed Talk 或 Poster 放进 Invited Talks 类别。调整报告分类时保持现有链接和导航锚点可用；缺少类别时新增对应分组。事实有冲突时参照 `TALK_MAINTENANCE.md` 中的来源与待确认说明，不猜测。`TALKS.md` 仅保留便于复制的逐条引用，不添加维护说明。

## 更新与验证流程

1. 检查 Git 状态，读取涉及页面及配置，保留用户已有改动。`raw/` 等被忽略的本地内容不得因维护操作意外公开。
2. 确定本次更新涉及的网站页面、四份 CV 及公开 PDF，逐项说明需要更新或不适用的理由。
3. 修改对应源文件，检查重复事实、内链、外链、导航锚点、Markdown front matter 和 Liquid include。保留现有页面组织和样式，除非任务要求调整。
4. CV 源码或样式发生变化时，在 CV 仓库运行 `make -B`，确认四份编译成功且全部导出到同级 `../Jinchen_CV/` 产物目录；版式检查通过后运行 `make sync-website`，将 `build/main.pdf` 复制为 `notes/Jinchen_CV_updated.pdf`。通过 `cmp` 或 SHA-256 确认两文件完全一致，不直接编辑 PDF，不用旧产物覆盖新内容。以后新增中文或工业界 PDF 的公开入口时，同步对应版本。
5. 网站页面、配置或样式变化时，执行 `bash run_build.sh` 完整构建；该脚本选择兼容的 Ruby 3.3 并通过 Bundler 运行 Jekyll。依赖缺失时按 README 安装到 `vendor/bundle`。涉及可见布局时，预览受影响页面，检查桌面及移动端布局。仅修改维护 Markdown 时，检查文档内容与 Git 差异即可。
6. 检查 CV 下载入口和本地目标文件；公开 PDF 替换后，确认其与本次构建产物一致。依赖或环境阻止验证时，明确说明未验证部分，不把“文件已修改”当作“构建已通过”。
7. 检查最终差异，只提交本次相关文件。报告跨仓库同步结果、验证结果及尚未完成的事项。

## 发布与维护边界

- 网站使用现有 Jekyll / GitHub Pages 方式维护，保留 `CNAME` 和现有域名配置，除非用户要求变更。
- 按本次用户授权决定是否提交、推送及发布。修改执行标准本身不等于要求立即发布网站。
- 跨仓库发布时，先完成 CV 构建及必要同步，再发布包含对应公开 PDF 的网站版本。两个仓库无法原子推送，出现部分成功时必须报告实际状态。
- 不提交 `_site/`、本地缓存、凭据或私人原始资料；不擅自更新依赖版本或改动自动化工作流。
- 网站不要求公开 CV 中所有内容，也不默认公开工业界简历。新增公开内容的范围遵循用户请求。

## Slides 归档与超链接

- `slides/` 存放报告和答辩的演示 PDF。课程笔记、论文和公开 CV 继续放在 `notes/`；Poster 不当作 Slides 分类。已归档文件使用稳定文件名，避免无必要重命名。
- 用户把新 PDF 放进 `raw/` 后，检查 PDF 的标题页和内容，结合用户提供的报告信息，将其匹配到 `../CV_source/TALKS.md` 的记录。不能仅凭文件名猜测日期、活动或类别；不能确定归属时暂留 `raw/` 并提出具体问题。
- 归属明确后移入 `slides/`，检查 PDF 可打开及 SHA-256 与原文件一致。目标文件已存在时先比较内容；相同文件不重复归档，不同内容不得静默覆盖。
- 为总清单和网站对应报告同时添加 Slides 链接：台账使用 `https://jinchen.space/slides/FILENAME.pdf`，网站使用 `/slides/FILENAME.pdf`。检查其他论文、教育或研究页面对同一材料的引用，并一并更新。
- 若相关 CV 已展示材料链接，同步两份学术 CV 及适用的工业界版；新增报告事实按报告同步规则执行。仅补网站和台账的材料链接且 CV 源码未变时，无需重新编译 CV。
- `raw/` 是接收目录，不进入公开链接，内容默认由 Git 忽略，并由 Jekyll `exclude` 排除。归档确认完成后移走对应临时文件，不批量删除未处理文件。
- 发布前确认全部新增或变更材料链接有对应文件。文件从 `notes/` 迁移时同步更新两仓库的引用；外部已分享的旧 URL 不会因本地引用修正而自动保持可用，如需兼容需保留旧文件或安排已验证的跳转。

## INSPIRE 论文维护

- 完整论文列表与引用数从 INSPIRE 官方 API 获取，作者记录为 `1935435`，唯一 BAI 为 `Jinchen.He.1`。执行与定时更新方式见 `docs/INSPIRE.md`。
- 运行 `python3 inspire_crawler/main.py` 更新本地快照，禁止手改生成的 `_data/inspire_publications.json` 或恢复手写重复的论文列表。个人 Poster、Slides、软件及代码链接保存在 `_data/publication_extras.json`，按 INSPIRE literature ID 匹配。
- 定时 workflow 只维护 `inspire-stats` 数据分支；网站浏览器读取实时数据，失败时保留构建时快照。抓取失败、不完整、作者不匹配时不覆盖上次数据。
- 维护 CV 时以同一 INSPIRE 数据核对共同展示的论文事实；贡献分组、中文翻译、未发表工作及 INSPIRE 未收录的内容仍按用户信息维护，不由爬虫自动猜测或删除。

## Slides 文件命名

- 使用 `YYYY-MM-DD-event-jinchen-he.pdf`，活动简称使用小写 ASCII 和连字符。仅确认年份或月份时使用 `YYYY` 或 `YYYY-MM`，不补造日期。
- 同题目在不同活动的 PDF 分开保存；只对 SHA-256 相同的文件去重。文件改名后同步网站、台账及其他引用，并记录旧名到新名的映射。
