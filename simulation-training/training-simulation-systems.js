(function () {
  "use strict";

  // 按系统 ID 填写正式仿真环境的 HTTP(S) 地址。未配置时打开同一系统的独立演示页。
  const externalUrls = {};
  const systems = [
    { id: "perf", name: "绩效系统", letter: "绩", tone: "perf", pin: true, heading: "大赛执行考核", desc: "查看宣传、组织和志愿者相关指标。此处为仿真，不连接真实绩效系统。", nav: ["考核周期", "指标", "结果"], rows: [
      ["宣传物料按时完成率", "宣传部", "进行中"],
      ["评委组织满意度", "学习部", "待评分"],
      ["志愿者到岗率", "办公室", "已完成"]
    ] },
    { id: "hire", name: "招聘系统", letter: "招", tone: "hire", pin: true, heading: "评委与志愿者招募", desc: "按职位查看候选人进度。此处为仿真，不发起真实招聘。", nav: ["职位", "候选人", "面试"], rows: [
      ["职业规划大赛评委", "学习部", "筛选中"],
      ["现场志愿者", "办公室", "待面试"],
      ["开幕式主持人", "宣传部", "已发通知"]
    ] },
    { id: "oa", name: "OA系统", letter: "OA", tone: "oa", pin: true, heading: "活动审批", desc: "处理方案、场地和采购等待办。此处为仿真，不会真的流转审批。", nav: ["待办", "已发", "公文"], rows: [
      ["活动方案审批", "学生会主席", "待审批"],
      ["报告厅场地借用", "后勤", "已通过"],
      ["物料采购申请", "办公室", "审批中"]
    ] },
    { id: "crm", name: "CRM系统", letter: "C", tone: "crm", pin: true, heading: "合作与赞助", desc: "跟进企业、校友导师和赞助进度。此处为仿真，不连接真实客户数据。", nav: ["客户", "商机", "跟进"], rows: [
      ["合作企业 A", "外联部", "跟进中"],
      ["校友导师库", "学习部", "已建联"],
      ["赞助商预算确认", "外联部", "待回访"]
    ] },
    { id: "hrm", name: "HRM系统", letter: "人", tone: "hrm", heading: "人员与组织", desc: "查看学生会编制和大赛工作人员。此处为仿真，不连接真实人事系统。", nav: ["组织", "员工", "岗位"], rows: [
      ["宣传部", "外联负责人", "在岗"],
      ["学习部", "评委联络人", "在岗"],
      ["志愿者库", "办公室", "待补充"]
    ] },
    { id: "book", name: "通讯录", letter: "录", tone: "book", heading: "大赛通讯录", desc: "查找评委、志愿者和合作单位联系人。此处为仿真，不会拨出真实电话。", nav: ["全部", "评委", "合作方"], rows: [
      ["李老师 · 评委", "学习部", "已确认"],
      ["王同学 · 志愿者", "办公室", "待联系"],
      ["合作企业 A", "外联部", "跟进中"]
    ] },
    { id: "im", name: "IM系统", letter: "IM", tone: "im", heading: "协作消息", desc: "查看筹备群消息。此处为仿真，不会发送到真实会话。", nav: ["消息", "群组", "通知"], rows: [
      ["大赛筹备群", "学生会", "3 条未读"],
      ["评委联络群", "学习部", "已读"],
      ["赞助对接", "外联部", "待回复"]
    ] },
    { id: "mail", name: "邮箱", letter: "邮", tone: "mail", heading: "通知邮件", desc: "查看邀请函和报名回执。此处为仿真，不会发出真实邮件。", nav: ["收件箱", "已发送", "草稿"], rows: [
      ["评委邀请函", "学习部", "待发送"],
      ["赞助方案", "外联部", "已发送"],
      ["志愿者通知", "办公室", "草稿"]
    ] }
  ];

  function forCase(contractPractice) {
    const list = systems.slice();
    if (contractPractice) {
      list.push({
        id: "contract-system", name: "合同管理系统", tone: "contract", letter: "合",
        heading: "采购合同条款核对",
        desc: "对照本案例的标书与合同，逐条核对服务期限及其原文出处。",
        nav: ["条款与来源"], headers: ["来源", "条款要点", "核对状态"],
        rows: [
          ["采购标书 · 第 3.2 条", contractPractice.materials[0][1], "待人工复核"],
          ["合同条款 · 第 4 条", contractPractice.materials[1][1], "待人工复核"]
        ]
      });
    }
    return list.map(system => ({ ...system, group: "sim" }));
  }

  function href(id) {
    try {
      const url = new URL(externalUrls[id]);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch (_) {}
    return "training-simulation-system.html?system=" + encodeURIComponent(id);
  }

  window.TrainingSimulationSystems = Object.freeze({ forCase, href });
})();
