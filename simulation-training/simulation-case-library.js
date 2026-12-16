(function () {
  'use strict';

  const caseId = '360-review';
  const storageKey = 'wps.simulation-demo.simulation.360-review.draft-v1';
  const params = new URLSearchParams(location.search);
  const libraryUrl = 'my-courses-restore.html?view=simulation';
  const caseUrl = libraryUrl + '&case=' + caseId;
  const practiceId = params.get('practice');

  function createBatch(recipients, existing) {
    let added = 0;
    for (const id of recipients) {
      if (existing.has(id)) continue;
      existing.add(id);
      added += 1;
    }
    return added;
  }

  function isSelected() {
    try {
      return localStorage.getItem(storageKey) === '1';
    } catch {
      return false;
    }
  }

  function runReviewPractice() {
    document.getElementById('simulationReviewWorkspace').hidden = false;
    const roster = document.getElementById('simulationRoster');
    const confirm = document.getElementById('simulationConfirmRoster');
    const launch = document.getElementById('simulationLaunchBatch');
    const verify = document.getElementById('simulationVerifyBatch');
    const status = document.getElementById('simulationPracticeStatus');
    const created = new Set();
    let selected = [];

    confirm.addEventListener('click', () => {
      selected = Array.from(roster.querySelectorAll('input:checked'), input => input.value);
      if (selected.length === 0) {
        status.textContent = '请至少选择一名评价者。';
        return;
      }
      roster.disabled = true;
      confirm.disabled = true;
      launch.disabled = false;
      status.textContent = '已确认 ' + selected.length + ' 名评价者，可以发起评价。';
      launch.focus();
    });
    launch.addEventListener('click', () => {
      if (selected.length === 0) return;
      const added = createBatch(selected, created);
      launch.disabled = true;
      verify.disabled = false;
      status.textContent = '已创建 ' + added + ' 条模拟表单任务。';
      verify.focus();
    });
    verify.addEventListener('click', () => {
      const added = createBatch(selected, created);
      status.textContent = '重复发起新增 ' + added + ' 条，累计 ' + created.size + ' 条模拟任务。' +
        (added === 0 ? '验证通过。' : '验证未通过。');
    });
  }

  const cases = [
    {
      id: caseId,
      title: '360 干部环评',
      category: '人力资源 · 绩效管理',
      searchAlias: '干部评价流程自动化',
      icon: 'M6 4h28v32H6zM10 15a4 4 0 1 1 8 0 4 4 0 0 1-8 0Zm-1 12c0-6 10-6 10 0m4-8h6m-6 6h6',
      summary: '在模拟 HR 环境中，从确认评价名单到批量发起问卷，验证重复发起不会重复发放。',
      overview: 'HR 过去逐人建表。本案例练习确认评价名单后批量发起问卷，并验证同一批名单不会重复发放。',
      requirements: '至少选定一名评价者。首次发起时，每名选中的评价者应生成一条模拟表单任务；用同一名单再次发起时，新增任务应为 0。',
      steps: ['确认评价名单', '批量发起评价', '验证重复发起不新增任务'],
      materials: [
        ['预置评价名单', '李经理（上级）、王同事（下级）、陈同事（跨部门协作者）。名单已内置在实操页。'],
        ['重复发起检查用例', '选择全部三人后首次应生成 3 条任务；再次提交相同名单应新增 0 条，累计仍为 3 条。']
      ],
      environment: '本地 HR 仿真工作台。操作仅生成模拟表单任务，不发送真实问卷，也不连接真实系统。',
      systems: ['HRM', '表单系统'],
      products: ['Comate / Studio', 'WPS 表单'],
      keywords: 'HRM 智能体 干部360度多维评价'
    },
    {
      id: 'approval-automation',
      title: '轻审批业务流程自动化开发',
      category: '系统集成与插件开发',
      searchAlias: '轻审批自动流转',
      icon: 'M6 4h20l8 8v22H6zM26 4v9h8M12 17h12m-12 6h7m3 4 4 4 7-8',
      summary: '把申请、审批和结果通知串起来，减少人工转发和查进度。',
      overview: '以内部申请为例，按申请类型和金额分派审批人，在审批结束后同步状态并通知申请人。',
      requirements: '选择支持审批分派的申请字段，按金额为样例安排审批路线，并验证退回后申请人的待办。',
      steps: ['定义申请表单字段', '试运行审批分派', '验证退回后的待办'],
      materials: [
        ['内部申请单样例', '申请编号 OA-001；类型：办公用品采购；金额：1,200 元；申请部门：运营部。'],
        ['审批规则样例', '示例规则：1,000 元及以下由部门审批；超过 1,000 元需追加财务审批。']
      ],
      environment: '模拟 OA 审批节点与 IM 通知回执，用于验证流转和消息送达。',
      systems: ['OA', 'IM'],
      exercise: [
        ['配置采购申请表单时，哪组字段可以支持审批规则？', ['只填备注', '申请编号、类别、金额和申请部门', '仅填申请人姓名'], 1, '已建立按类别和金额分派的申请记录。'],
        ['试运行 OA-001：采购金额 1,200 元，按素材规则应走哪条路线？', ['部门审批 → 财务审批 → 通知申请人', '部门审批后直接归档', '财务审批后不通知申请人'], 0, 'OA-001 已进入部门与财务两级模拟审批。'],
        ['财务节点将申请退回补充材料，申请人的待办应是什么？', ['继续等待财务审批', '视同通过并归档', '补充材料后重新提交'], 2, '已记录待补充状态，并生成申请人的模拟待办。']
      ],
      products: ['Comate / Studio', 'OA', 'IM']
    },
    {
      id: 'knowledge-service',
      title: '基于智能知识库的客服智能体开发',
      category: '系统集成与插件开发',
      searchAlias: '知识库客服助手',
      icon: 'M4 8h32v20H19l-9 7v-7H4zM11 17h18m-18 5h12m0-14 3-5h11v10',
      summary: '把常见问题整理成知识库，让客服助手引用依据并识别需要转人工的问题。',
      overview: '基于产品说明和售后规则搭建问答流程，检查回答是否有出处，以及知识库没有答案时能否正确转人工。',
      requirements: '输出可追溯的问答结果。知识库已覆盖的问题需引用出处；无对应规则的问题应提示转人工，不编造答案。',
      steps: ['整理产品资料与标准问答', '设计检索、引用与转人工规则', '用常见和未覆盖的问题检验回答'],
      materials: [
        ['售后知识条目样例', '条目 KB-001：用户可在订单页查看售后进度；若订单页无记录，转人工核查。'],
        ['客服会话测试问题', '已覆盖：“在哪里看售后申请进度？”；未覆盖：“跨地区更换发票要多久？”']
      ],
      environment: '模拟知识库检索、会话窗口和人工接管队列。',
      systems: ['知识库', '客服会话'],
      exercise: [
        ['用户询问“在哪里看售后申请进度？”，先检索哪份素材？', ['招聘排期表', '售后知识条目 KB-001', '采购合同示例'], 1, '已匹配售后知识条目 KB-001。'],
        ['根据检索结果，如何回复售后进度问题？', ['引导用户到订单页查看，附条目 KB-001；无记录则转人工', '给出一个未经确认的办结日期', '只回复“正在处理”'], 0, '已生成带条目出处的模拟问答。'],
        ['知识库未覆盖“跨地区更换发票要多久”，这条会话如何处理？', ['从售后进度规则直接估算', '结束会话', '说明未查到依据，并进入人工接管队列'], 2, '该会话已分配至模拟人工接管队列。']
      ],
      products: ['Comate / Studio', 'AI 开放平台', '知识库']
    },
    {
      id: 'inventory-check',
      title: '库存盘点一致性校验与准确率评估',
      category: '制造业 · 库存管理',
      searchAlias: '库存盘点校验',
      icon: 'M5 10 20 4l15 6v20l-15 6-15-6zm0 0 15 7 15-7M20 17v19m-8-23 15-6m-2 17 2 2 4-5',
      summary: '比对 ERP 账面库存和现场盘点记录，找出差异并计算库存准确率。',
      overview: '以物料和库位为键关联账面库存与盘点记录，区分数量差异、漏盘和缺少账面记录，输出可复核的差异清单。',
      requirements: '用物料和库位匹配账面与实盘记录，标记数量差异，并按应盘条目口径验证准确率。',
      steps: ['选择匹配字段和计量单位', '比对账面库存与盘点数量', '验证准确率与差异记录'],
      materials: [
        ['ERP 库存记录样例', '物料 A-102，库位 A01，账面数量 40 件。'],
        ['现场盘点记录样例', '物料 A-102，库位 A01，实盘数量 38 件，应标记为数量不符。']
      ],
      workspaceMaterials: [
        { id: 'inventory-items', name: '物料主数据.xlsx', kind: 'xlsx', grid: [
          ['物料编码', '物料名称', '计量单位'],
          ['A-102', '装配支架', '件'],
          ['B-207', '紧固螺栓', '件'],
          ['C-315', '定位销', '件'],
          ['D-440', '密封组件', '套']
        ] },
        { id: 'inventory-locations', name: '库位与应盘范围.xlsx', kind: 'xlsx', grid: [
          ['库位', '库区', '本次应盘物料'],
          ['A01', '装配区', 'A-102'],
          ['B02', '标准件区', 'B-207、C-315'],
          ['C01', '备件区', '不在本次应盘范围内，单独记录发现项']
        ] },
        { id: 'inventory-extra-counts', name: '账实比对补充样例.xlsx', kind: 'xlsx', grid: [
          ['物料编码', '库位', '账面数量', '实盘数量', '备注'],
          ['B-207', 'B02', '120', '120', '已复核'],
          ['C-315', 'B02', '60', '', '缺少实盘记录，不按 0 处理'],
          ['D-440', 'C01', '', '5', '无账面记录，单独记录']
        ] },
        { id: 'inventory-difference-template', name: '盘点差异登记模板.xlsx', kind: 'xlsx', grid: [
          ['物料编码', '库位', '计量单位', '账面数量', '实盘数量', '差异类型', '来源与备注'],
          ['', '', '', '', '', '', ''],
          ['', '', '', '', '', '', ''],
          ['', '', '', '', '', '', '']
        ] },
        { id: 'inventory-accuracy-rule', name: '库存准确率计算口径.docx', kind: 'docx',
          draft: '库存准确率计算口径\n\n以物料编码和库位作为匹配键，核对计量单位后再比较数量。原始记录中的空值应保留，不补成 0。\n\n准确率＝账实匹配且数量一致的应盘条目数 ÷ 应盘条目总数 × 100%。数量差异和漏盘条目均不计入准确条目。范围之外的发现项应另列，不计入本次分母。\n\n记录使用的样例、匹配键及每条差异的来源，方便复核。' },
        { id: 'inventory-review-checklist', name: '盘点复盘与抽查清单.pdf', kind: 'pdf',
          draft: '盘点复盘与抽查清单\n\n□ 合并基础样例与补充样例，核对应盘范围。\n□ 确认同一物料在不同库位分别匹配。\n□ 区分数量不符、缺少实盘记录和缺少账面记录。\n□ 复算准确率，并保留分子、分母与差异来源。' }
      ],
      environment: '模拟 ERP 库存查询和 WPS 表格核对。',
      systems: ['ERP', '盘点工作台'],
      exercise: [
        ['盘点表和 ERP 库存记录应使用哪组字段匹配？', ['物料编码和库位，先统一计量单位', '仅使用库位', '按表格行号对齐'], 0, '已按 A-102 与 A01 匹配两条记录，数量统一按件。'],
        ['A-102 在 A01 库位账面 40 件、实盘 38 件，应如何标记？', ['漏盘', '数量不符，实盘少 2 件', '账实一致'], 1, '已生成数量差异记录：A-102 / A01，差额 −2 件。'],
        ['此样例只有这一条应盘记录，按“账实一致条目数 ÷ 应盘条目数”计算，准确率是多少？', ['95%（用实盘件数除以账面件数）', '100%', '0%（0 条一致 ÷ 1 条应盘）'], 2, '已记录准确率 0% 和对应条目口径，差异清单保留 1 条。']
      ],
      products: ['Comate / Studio', 'ERP', 'WPS 表格']
    },
    {
      id: 'thesis-quality',
      title: '毕业设计质量检查官',
      category: '教育行业 · 教学评审',
      searchAlias: '毕业设计质检',
      icon: 'M6 4h27v32H6zM12 12h15m-15 6h11m-11 6h5m5 3 4 4 8-9',
      summary: '按院系评审规则检查文档结构、格式和引用，给出定位与修改提示。',
      overview: '用院系模板检查毕业设计文档是否缺少必备章节、图表编号或引用信息，把检查结果交由教师复核。',
      requirements: '提交可复核的检查清单，每项写明文档位置、对应规则和修改建议；不替代教师作出最终判断。',
      steps: ['整理院系模板和检查项', '识别文档结构与常见格式问题', '生成带位置标记的复核清单'],
      materials: [
        ['院系检查规则样例', '检查摘要、目录、结论和参考文献是否齐全，并核对图表编号是否连续。'],
        ['待检查文档片段', '第三章插图按“图 3-1”“图 3-3”编排，需标记编号跳号并定位到缺口。']
      ],
      environment: '模拟文档审阅和质检结果工作台。',
      systems: ['文档审阅工作台'],
      exercise: [
        ['按院系素材选取检查项，应覆盖哪些内容？', ['只看正文长度', '检查摘要、目录、结论和参考文献，并核对图表编号', '只统一封面字体'], 1, '已按院系规则设置结构与图表编号检查项。'],
        ['第三章出现“图 3-1”和“图 3-3”，样例中需要标记什么？', ['全文引用丢失', '目录字号有误', '图表编号跳号，检查“图 3-2”'], 2, '已记录第三章图表编号不连续。'],
        ['哪条记录可以提交教师复核？', ['第三章｜图 3-1 与图 3-3 之间｜核对缺图或重新编号', '整篇不合格，无需定位', '自动删除编号图并直接通过'], 0, '已生成带位置和修改建议的质检记录，等待教师复核。']
      ],
      products: ['AI 开放平台', 'WPS 文字']
    },
    {
      id: 'contract-extraction',
      title: '标书与合同要素抽取智能体开发',
      category: '交通运输行业 · 合同管理',
      searchAlias: '标书合同要素抽取',
      icon: 'M8 3h16l8 8v25H8zM24 3v9h8M14 17h12m-12 6h12m-12 6h8M3 12v25m34-15v15',
      summary: '从标书和合同中提取金额、履约期限等关键字段，并保留原文出处。',
      overview: '将交通运输采购文件中的关键条款整理成结构化记录。对缺失或不一致的字段标记待复核，不自动补写。',
      requirements: '配置金额、期限和履约要求等抽取字段；走查样例中的服务期限，保留原文章节，并将不一致的期限标记待复核。',
      steps: ['配置抽取字段与原文位置', '提取两份文件的服务期限', '标记冲突并生成核对记录'],
      materials: [
        ['采购标书片段', '第 3.2 条：服务期限为 12 个月，自合同签订之日起计算。'],
        ['合同条款片段', '第 4 条：服务期限为 10 个月。与标书不一致，应标记待复核并保留两处出处。']
      ],
      environment: '模拟文档抽取和字段核对工作台。',
      systems: ['文档抽取工作台', '合同核对工作台'],
      exercise: [
        ['结构化核对表需保留哪组字段？', ['只保留文件名', '金额、期限、履约要求和原文位置', '只保留最终结论'], 1, '已建立含原文位置的抽取字段。'],
        ['对照标书和合同，哪组期限与来源正确？', ['标书第 3.2 条 12 个月；合同第 4 条 10 个月', '两份都是 12 个月', '标书 10 个月；合同 12 个月'], 0, '已录入两份文件中的期限与对应条款。'],
        ['两处期限不一致，核对表如何输出？', ['取较长期限作为结论', '删除合同记录', '保留两处出处，标记期限冲突、待复核'], 2, '已输出带双来源的期限冲突记录，待人工复核。']
      ],
      products: ['Comate / Studio', 'AI 开放平台', 'WPS 表格']
    },
    {
      id: 'ticket-risk',
      title: '服务工单风险预警与协同催办',
      category: '企业数字化 · 服务运营',
      searchAlias: '工单预警与催办',
      icon: 'M8 28h24l-4-6v-8a8 8 0 0 0-16 0v8zm8 4a4 4 0 0 0 8 0M20 11v7m0 4h.1M6 9l-3 4m31-4 3 4',
      summary: '识别临近超时和长期未处理的工单，按责任人生成催办提醒。',
      overview: '结合工单时限、优先级和处理状态识别风险，在不同预警级别选择提醒对象，并检查重复提醒规则。',
      requirements: '配置临期和超时预警规则，为样例工单匹配提醒对象，并验证同一工单的同级预警不会重复催办。',
      steps: ['设置两级预警条件', '识别临期工单并匹配责任人', '验证同级提醒去重'],
      materials: [
        ['待处理工单样例', '工单 SR-101；状态：待处理；距处理截止还有 30 分钟；责任人：一线支持。'],
        ['预警规则样例', '距截止不足 60 分钟提醒责任人；已超时则同步主管；同一级别只提醒一次。']
      ],
      environment: '模拟工单状态与截止时间，使用 IM 通知样例核对提醒对象。',
      systems: ['工单系统', 'IM'],
      exercise: [
        ['按素材配置提醒：临近 60 分钟提醒责任人，超时后怎么处理？', ['关闭工单', '取消提醒', '同步主管，同一级别只提醒一次'], 2, '已建立临期与超时两级预警规则。'],
        ['待处理的 SR-101 距截止还有 30 分钟，这次应通知谁？', ['一线支持责任人', '仅通知主管', '不发送提醒'], 0, '已生成发给一线支持的临期模拟催办提醒。'],
        ['重复运行相同规则，且工单仍处于同一个预警级别，本次新增几条提醒？', ['1 条', '0 条', '2 条'], 1, '同级提醒已去重，本次未生成新催办。']
      ],
      products: ['Comate / Studio', '工单系统', 'IM']
    },
    {
      id: 'recruitment-workflow',
      title: '招聘业务全流程智能协同管理',
      category: '企业数字化 · 招聘管理',
      searchAlias: '招聘全流程协同',
      icon: 'M16 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM3 28v-2a8 8 0 0 1 16 0v2zm20-16h13m-13 8h13m-13 8h8m-8 7h13',
      summary: '串联招聘需求、面试安排和反馈，汇总进度并提醒待办。',
      overview: '按招聘岗位维护进度，将面试安排、反馈和后续待办同步给相关角色，候选人结论由招聘人员确认。',
      requirements: '更新候选人进度，生成面试反馈待办，并确认台账的汇总规则；候选人结论须由招聘人员确认。',
      steps: ['更新候选人进度台账', '生成面试反馈提醒', '确认待办汇总规则'],
      materials: [
        ['招聘需求样例', '岗位 REC-001：项目助理；计划招聘 1 人；已进入面试阶段。'],
        ['面试反馈样例', '候选人 C-01：面试已完成，面试官尚未提交反馈。将反馈列入待办，不自动记录录用结论。']
      ],
      environment: '模拟 HRM 招聘台账、面试排期和 IM 提醒。',
      systems: ['HRM', 'IM'],
      exercise: [
        ['候选人 C-01 面试已完成但未收到反馈，台账应记作什么状态？', ['面试完成，待反馈', '已录用', '已放弃'], 0, '候选人 C-01 已记入 REC-001 的待反馈阶段。'],
        ['按样例安排后续提醒，当前应该催谁补什么？', ['通知候选人补简历', '提醒面试官填写面试反馈', '提醒招聘人员直接发录用通知'], 1, '已生成面试官的模拟反馈待办。'],
        ['汇总招聘进度时，这条待办应如何处理？', ['自动标记为通过', '从待办移除', '记录责任角色和截止时间，候选结论留给招聘人员确认'], 2, '已输出待反馈事项；未自动作出候选人的录用结论。']
      ],
      products: ['Comate / Studio', 'HRM', 'IM']
    }
  ];

  window.WPSSimulationCase = Object.freeze({
    caseUrl,
    catalog: Object.freeze(cases.map(entry => Object.freeze({
      id: entry.id,
      title: entry.title,
      summary: entry.summary,
      systems: Object.freeze([...entry.systems]),
      caseUrl: libraryUrl + '&case=' + entry.id
    }))),
    getPracticeContent: (id) => {
      const entry = cases.find(item => item.id === id);
      if (!entry) return null;
      return {
        title: entry.title,
        category: entry.category,
        overview: entry.overview,
        requirements: entry.requirements,
        steps: [...entry.steps],
        materials: entry.materials.map(material => [...material]),
        workspaceMaterials: (entry.workspaceMaterials || []).map(file =>
          file.grid ? { ...file, grid: file.grid.map(row => [...row]) } : { ...file }),
        environment: entry.environment
      };
    },
    isCourseDraft: () => params.get('archived') !== '1' &&
      (params.get('simulation') === caseId || (params.get('archived') === '0' && isSelected())),
    focusCourseDraft: params.get('simulation') === caseId,
    resource: Object.freeze({
      id: 'resource-simulation-360',
      name: '360 干部环评 · 批量发起',
      type: 'simulation',
      format: '项目实训',
      size: 'v1.0',
      status: 'draft',
      simulationCase: true,
      caseId,
      caseUrl
    })
  });

  const library = document.getElementById('simulationLibrary');
  if (!library || params.get('view') !== 'simulation') return;

  document.body.classList.add('simulation-library-mode');
  document.getElementById('myCoursesContent').hidden = true;
  const myCourses = document.getElementById('myCoursesNav');
  const caseNav = document.getElementById('simulationCaseNav');
  myCourses.classList.remove('active');
  myCourses.removeAttribute('aria-current');
  caseNav.classList.add('active');
  caseNav.setAttribute('aria-current', 'page');

  function setText(root, selector, value) {
    root.querySelector(selector).textContent = value;
  }

  function fillItems(container, values, tag) {
    container.replaceChildren(...values.map(value => {
      const item = document.createElement(tag);
      item.textContent = value;
      return item;
    }));
  }

  function fillMaterials(container, materials) {
    container.replaceChildren(...materials.map(([name, sample]) => {
      const item = document.createElement('li');
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      const content = document.createElement('p');
      summary.textContent = name;
      content.textContent = sample;
      details.append(summary, content);
      item.append(details);
      return item;
    }));
  }

  const materialExts = ['xlsx', 'docx', 'bat', 'pptx', 'csv', 'txt'];

  function fillDetailMaterials(container, materials) {
    container.replaceChildren(...materials.map(([name, sample], index) => {
      const ext = materialExts[index % materialExts.length];
      const item = document.createElement('li');
      const icon = document.createElement('span');
      const meta = document.createElement('span');
      const fileName = document.createElement('span');
      const desc = document.createElement('span');
      item.className = 'simulation-file-item';
      icon.className = 'simulation-file-icon';
      icon.dataset.ext = ext;
      icon.textContent = ext.toUpperCase();
      meta.className = 'simulation-file-meta';
      fileName.className = 'simulation-file-name';
      fileName.textContent = name + '.' + ext;
      desc.className = 'simulation-file-desc';
      desc.textContent = sample;
      meta.append(fileName, desc);
      item.append(icon, meta);
      return item;
    }));
  }

  function fillDetailSteps(outline, steps, toggle) {
    fillItems(outline, steps, 'li');
    const collapsed = steps.length > 5;
    outline.classList.toggle('is-collapsed', collapsed);
    toggle.hidden = !collapsed;
    toggle.textContent = '展开全部步骤';
    toggle.onclick = () => {
      const open = outline.classList.toggle('is-collapsed');
      toggle.textContent = open ? '展开全部步骤' : '收起步骤';
    };
  }

  function courseLearningUrl() {
    const query = new URLSearchParams();
    if (params.get('course')) query.set('course', params.get('course'));
    if (params.get('archived')) query.set('archived', params.get('archived'));
    const text = query.toString();
    return 'course-learning.html' + (text ? '?' + text : '');
  }

  function showDetailPage(entry) {
    const page = document.getElementById('simulationDetail');
    const back = document.getElementById('simulationDetailBack');
    const fromCourse = params.get('from') === 'course';
    document.title = entry.title + ' · 案例详情 - WPS 教学平台';
    back.href = fromCourse ? courseLearningUrl() : libraryUrl;
    back.setAttribute('aria-label', '返回');
    setText(page, '#simulationDetailCategory', entry.category);
    setText(page, '#simulationDetailTitle', entry.title);
    setText(page, '#simulationDetailOverview', entry.overview);
    setText(page, '#simulationDetailRequirements', entry.requirements);
    setText(page, '#simulationDetailEnvironment', entry.environment + (entry.id === caseId ? '' : '仅使用本地样例，不连接真实系统。'));
    fillDetailSteps(
      page.querySelector('#simulationDetailOutline'),
      entry.steps,
      document.getElementById('simulationStepsToggle')
    );
    fillDetailMaterials(page.querySelector('#simulationDetailMaterials'), entry.materials);
    fillItems(page.querySelector('#simulationDetailProducts'), entry.products, 'span');
    const startPractice = document.getElementById('simulationStartPractice');
    const practiceQuery = new URLSearchParams();
    practiceQuery.set('case', entry.id);
    if (fromCourse) {
      practiceQuery.set('from', 'course');
      if (params.get('course')) practiceQuery.set('course', params.get('course'));
      if (params.get('archived')) practiceQuery.set('archived', params.get('archived'));
      startPractice.removeAttribute('target');
      startPractice.removeAttribute('rel');
    } else {
      startPractice.target = '_blank';
      startPractice.rel = 'noopener';
    }
    startPractice.href = 'training-workspace.html?' + practiceQuery.toString();
    page.hidden = false;
  }

  function runGuidedPractice(entry) {
    const workspace = document.getElementById('simulationGuidedWorkspace');
    const form = document.getElementById('simulationExerciseForm');
    const options = document.getElementById('simulationExerciseOptions');
    const feedback = document.getElementById('simulationExerciseFeedback');
    const results = document.getElementById('simulationExerciseResults');
    const restart = document.getElementById('simulationExerciseRestart');
    let current = 0;

    setText(workspace, '#simulationExerciseEnvironment', entry.environment);
    fillItems(document.getElementById('simulationExerciseSystems'), entry.systems, 'span');
    fillMaterials(document.getElementById('simulationExerciseMaterials'), entry.materials);
    workspace.hidden = false;

    function renderStep(moveFocus) {
      const step = entry.exercise[current];
      setText(workspace, '#simulationExerciseProgress', '已完成 ' + current + ' / ' + entry.exercise.length + ' 步');
      form.hidden = !step;
      restart.hidden = Boolean(step);
      if (!step) {
        feedback.textContent = '全部步骤验证通过。下方可查看本次仿真结果。';
        feedback.focus();
        return;
      }

      const [prompt, choices] = step;
      setText(form, '#simulationExerciseLegend', (current + 1) + '. ' + entry.steps[current]);
      setText(form, '#simulationExercisePrompt', prompt);
      options.replaceChildren(...choices.map((choice, index) => {
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'choice';
        input.value = String(index);
        input.required = index === 0;
        label.append(input, document.createTextNode(choice));
        return label;
      }));
      if (moveFocus) options.querySelector('input').focus({ preventScroll: true });
    }

    form.addEventListener('submit', event => {
      event.preventDefault();
      const step = entry.exercise[current];
      const selected = new FormData(form).get('choice');
      if (!step || selected === null) return;
      if (Number(selected) !== step[2]) {
        feedback.textContent = '本步未通过。请核对「实训素材」或本步提示后重试。';
        return;
      }

      const result = document.createElement('li');
      result.textContent = step[3];
      results.append(result);
      current += 1;
      feedback.textContent = '本步验证通过，可继续下一步。';
      renderStep(true);
    });

    restart.addEventListener('click', () => {
      current = 0;
      results.replaceChildren();
      feedback.textContent = '已重置，请重新验证第一步。';
      renderStep(true);
    });

    feedback.textContent = '按步骤操作，验证通过后进入下一步。';
    renderStep(false);
  }

  const detailCase = cases.find(entry => entry.id === params.get('case'));
  const practiceCase = cases.find(entry => entry.id === practiceId);
  if (practiceCase) {
    const workspace = 'training-workspace.html?case=' + encodeURIComponent(practiceCase.id);
    const opened = window.open(workspace, '_blank', 'noopener');
    const next = new URL(location.href);
    next.searchParams.delete('practice');
    next.searchParams.set('case', practiceCase.id);
    history.replaceState(null, '', next.pathname + next.search);
    if (!opened) {
      location.assign(workspace);
      return;
    }
    showDetailPage(practiceCase);
    return;
  }
  if (detailCase) {
    showDetailPage(detailCase);
    return;
  }

  document.title = '仿真案例库 - WPS 教学平台';
  library.hidden = false;
  const input = document.getElementById('simulationSearch');
  const grid = document.getElementById('simulationGrid');
  const template = document.getElementById('simulationCardTemplate');
  const empty = document.getElementById('simulationEmpty');
  const count = document.getElementById('simulationCount');
  const normalize = value => value.toLowerCase().replace(/\s+/g, '');
  const cards = cases.map(entry => {
    const card = template.content.firstElementChild.cloneNode(true);
    const title = card.querySelector('.simulation-card-title');
    const action = card.querySelector('.simulation-card-actions button');
    const detailUrl = libraryUrl + '&case=' + entry.id;
    title.textContent = entry.title;
    action.setAttribute('aria-label', '查看案例：' + entry.title);
    setText(card, '.simulation-summary', entry.summary);
    setText(card, '.simulation-card-actions .simulation-hint', '可实操 · ' + entry.steps.length + ' 个步骤');
    fillItems(card.querySelector('.simulation-tags'), entry.systems, 'span');
    card.querySelector('.simulation-topic-icon').setAttribute('d', entry.icon);
    for (const button of [title, action]) {
      button.addEventListener('click', () => { location.assign(detailUrl); });
    }
    grid.append(card);
    const searchText = [entry.title, entry.searchAlias, entry.summary, entry.category, '可实操', '仿真案例', ...entry.systems, ...entry.products, entry.keywords || ''];
    return { entry, card, title, searchText: searchText.map(normalize) };
  });

  function updateSearch() {
    const needle = normalize(input.value);
    let matches = 0;
    for (const { card, searchText } of cards) {
      card.hidden = !searchText.some(text => text.includes(needle));
      if (!card.hidden) matches += 1;
    }
    empty.hidden = matches !== 0;
    count.textContent = '共 ' + matches + ' 个案例';
  }

  input.addEventListener('input', updateSearch);
  updateSearch();
}());
