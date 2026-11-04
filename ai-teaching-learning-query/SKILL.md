---
name: ai-teaching-learning-query
display_name: WPSAI教学平台学情助手
description: >-
  查询 WPS AI 教学平台（edu.wps.cn）管理端学情并在对话中直接说明：课程总览、班级与学生进度、任务完成、成绩分布、落后学生预警。
  通过平台真实 API（api-kos.wps.cn）获取数据，禁止编造。不另存报告文件。
  在用户要查学情、班级学习情况、课程分析、完成率、成绩分布、谁没学习、学情报告，或给出 edu.wps.cn 课程链接时使用。
---

# WPS AI 教学平台学情查询

在本技能目录下执行脚本。先确认登录态和查询对象，再按用户意图选命令。不要把下方命令全部跑一遍。

用户只是在问用法、还没有要求查数据时，不要发请求。

执行清单：

- [ ] `user-info` 已成功，已记下组织、身份、权限
- [ ] `packageId` 已确认；多门课已由用户选定
- [ ] 需要班级或学生时，ID 已确认；重名已由用户选定
- [ ] 只跑了与本次意图对应的命令
- [ ] 回复中的数字全部来自本次返回
- [ ] 输出不含凭证和手机号，并写明组织、课程与 T+1

## 硬规则

- 所有数字必须来自本次 API 返回。禁止编造、沿用上轮记忆，或用估算补齐。
- 接口响应统一为 `{code, msg, data}`。`code != 1` 是业务错误：把 `msg` 告诉用户并停止后续查询。不要把空数据解读成「无人学习」。
- 不要向用户索要账号密码。正常运行不要索要 `wps_sid`。
- 回复、报告、图表和转述给用户的日志中，不得出现 `wps_sid`、`X-Edu-Token`、Cookie，以及 `member-list` 里的手机号。不要把 `member-list` 的原始 JSON 贴给用户。日志只可说明凭证来源，不可说明凭证的值。
- 回复开头写明当前组织（`userInfo.orgName`）、课程名、`packageId`。并说明：数据为 T+1，每日 9:00 前同步前一日；未学习字段原为 `-`，脚本已规范为 `null`，呈现时写「未学习」。
- `dataPermissionType` 不是全校范围时，写明实际权限。接口没有返回的内容写成「当前权限下不可见」，不要写成「没有」。

## 凭证

脚本自动复用当前 Comate 登录会话的 `wps_sid`，用户不必复制 Cookie。取值优先级：

1. `--wps-sid <值>`：只作用于本次调用，一般不用
2. 环境变量 `WPS_SID` / `wps_sid` / `COMATE_WPS_SID`；都没有时，再读 `COOKIE` 里的 `wps_sid`
3. `config/credentials.txt`：可选兜底，默认留空。仅当平台账号与 Comate 账号不是同一个时才需要填写。空文件和占位符会被忽略

脚本在每个进程内只调一次 `POST /study/user/account/login`（body `{"identity":"ADMIN"}`）换取 `X-Edu-Token`，然后进程内复用。每次登录都会使旧 token 失效，所以不要自己再调登录接口，token 也不落盘。业务请求同时携带新 token 和 `Cookie: wps_sid`。

业务接口遇到 401/403 或 `code=400002` 时，脚本会自动重新登录并重试一次。这一次仍失败，才视为登录态失效。不要在脚本报失败后再手工连着重试。

只有脚本明确报「未找到可用的 wps_sid」或「登录失败」时，才按下面顺序引导，一次说完：

1. 重新登录 Comate 后重试
2. 浏览器登录 edu.wps.cn，把 `wps_sid` 写入 `config/credentials.txt`（一行 `wps_sid=xxx`，纯 ASCII）
3. 或在本次调用加上 `--wps-sid`

查不到用户提到的课程时，先核对 `user-info` 的 `userInfo.name`、`orgName`、`bindOrgList` 是不是对应账号和组织。先核对组织，再考虑凭证。

## 确定查询对象

`packageId` 是 URL `edu.wps.cn/app/study-platform/admin/packages/{packageId}/...` 里的数字。

课程按下面顺序解析，命中即停：

1. 用户给了课程 URL：直接取其中的 `packageId`，不再查课程列表。
2. 用户只提到课程名或描述（如「查一下计算机应用基础」）：`python scripts/query_api.py courses --title <关键词>`，按课程名模糊匹配。
3. 完全没提课程：`python scripts/query_api.py courses`，把全部课程交给用户选。

课程名可能重复（同一名称有多个版本）。处理规则：

- 只命中 1 门：直接使用，不必再确认。
- 命中多门（含同名或名称相近）：必须让用户选（`ask_user_question` 或列出选项）。每个选项标注课程名、创建者、`packageId`、创建时间。禁止默认取第一门。
- 一门都没有：说明课程名可能有误，并展示全部课程列表供选择。

不得静默使用 `config` 的 `default_package_id`。只有用户明确说「用默认课程」时才使用，并在回复里写明课程名和 `packageId`。

当前组织的课程列表里没有这门课：列出 `bindOrgList`，说明课程可能在其他绑定组织下，请用户切换组织后再查。不要猜测其他组织的数据。

涉及班级或学生但没给 ID：

- 班级：`python scripts/query_api.py classes --package-id <ID>`，按班级名匹配。
- 学生：`class-students` 或 `member-list`，按姓名或学号匹配。
- 班级名或学生重名：必须让用户选，选项带名称和 ID。禁止默认第一个。
- 学生 0 命中：请用户补充学号或全名。不要主动铺开全班名单。

用户没指定班级，但问题属于某一个班（班内学情、任务完成、成绩分布、班内预警、某个学生）：先给出班级列表让用户选。用户明确要「全课程」或「所有班」时，再逐班查询。班级超过 5 个时，先确认范围，不要直接拉完全部班级的明细分页。

## 查询

通用参数：`--package-id <课程ID>`、`--out <file>`。`class-students`、`class-tasks`、`student-tasks`、`member-list` 一律 `--out` 落盘后再分析，不要把整份 JSON 写进回复。这四类接口由脚本自动翻页。

ID 已经确定、且彼此无关的只读命令可以并行。班级或学生 ID 还没确认时，不要查对应的学情明细。

| 用户要什么 | 执行 |
|---|---|
| 有哪些课 | `courses` |
| 这门课学得怎么样 | `overview`，再用 `analyze.py summary` |
| 各班对比 | `classes` |
| 某个班的学情 | `class-summary` + `class-students --out`，再用 `analyze.py course` |
| 谁没学习 / 落后预警 | 确定班级后 `class-students --out`，再用 `analyze.py alert` |
| 任务完成情况 | `class-tasks --out` |
| 成绩分布 | `score-distribution` |
| 某个学生 | 先确定 `studentId`，再 `student-summary` + `student-tasks --out` |
| 学号名单 | `member-list --out`，呈现前去掉手机号 |
| 课程基本信息 | `course-basic` |
| 完整学情（含用户说的「报告」） | `overview`、`classes`、目标班的 `class-students --out`、`class-tasks --out`、`score-distribution`，再 `analyze.py course` 和 `alert`。结果直接写在对话里 |

```bash
python scripts/query_api.py user-info
python scripts/query_api.py courses [--title 关键词]
python scripts/query_api.py overview
python scripts/query_api.py classes
python scripts/query_api.py class-summary --class-id <ID>
python scripts/query_api.py class-students --class-id <ID> --out students.json
python scripts/query_api.py class-tasks --class-id <ID> --out tasks.json
python scripts/query_api.py score-distribution --class-id <ID>
python scripts/query_api.py student-summary --student-id <ID>
python scripts/query_api.py student-tasks --student-id <ID> --out student-tasks.json
python scripts/query_api.py member-list --class-id <ID> --out members.json
python scripts/query_api.py course-basic
```

```bash
python scripts/analyze.py summary --input overview.json
python scripts/analyze.py course --input students.json [--classes classes.json]
python scripts/analyze.py alert --input students.json
```

`analyze.py` 只负责解读。解读和原始 JSON 不一致时，以 JSON 为准。

预警默认规则在 `config/api_config.json` 的 `alert_rules`：完成率 < 60%、测验均分率 < 60%、超过 7 天未学习、从未开始学习。用户临时改变口径时，按用户给的阈值解读，并写明这次用的阈值。

## 呈现

学情直接写在对话里，不要另存 Markdown、Word 或其他报告文件。用户说「出报告」时，也是在对话里把学情讲完整。

先用一两句说明整体情况，再按需要补表格和预警。范围小的结果用表格，列：学生、完成率、学习时长、最近学习。

预警写明命中了哪条规则，以及人数。没有人命中就直接说明没有，不要凑名单。

用户要完整学情时，对话里按这个顺序说：

1. 组织、课程名、`packageId`、权限、数据为 T+1
2. 总览：人数、整体完成率、进度分布
3. 班级对比：各班完成率与落后人数
4. 落后预警：按规则列出学生；没有则写明没有
5. 任务与成绩：完成明显偏低的任务、成绩分布里需要关注的区间

用户明确要图时，用 matplotlib 画进度分布和成绩分布，图随对话给出；环境里没有 matplotlib 就改为表格。不要为了画图编造分布。

## 接口

路径、方法和字段以 `config/api_config.json` 为准。前端更新导致路径或字段失效时，用 `scripts/probe_api.py` 探测，或按 `references/api-integration-guide.md` 重新抓取前端 JS。不要猜测新路径。
