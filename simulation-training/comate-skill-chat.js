/**
 * comate 教学助手 · Skill 抽取交互（原型）
 * 挂载到 teacher-home 助手面板：补槽 / 消歧 / 确认 / 学情卡 / 邀请 QR
 */
(function (global) {
  'use strict';

  var OFFICIAL_COURSES = [
    { id: 'oc_ai', name: '人工智能通识（官方）', subject: '计算机 · AI' },
    { id: 'oc_wps', name: 'WPS Office 高级应用（官方）', subject: '办公软件' },
    { id: 'oc_lv1', name: '计算机一级 · WPS Office', subject: '等级考试' }
  ];

  var MY_COURSES = [
    { id: 'c_123', name: '人工智能通识课程' },
    { id: 'c_456', name: 'WPS 表格实训' },
    { id: 'c_789', name: '计算机基础' }
  ];

  var STUDENTS = [
    { id: 'stu_001', name: '演示教师', classId: 'cls_45', className: '演示教师的1班', studentNo: '2024001' },
    { id: 'stu_002', name: '张三', classId: 'cls_45', className: '演示教师的1班', studentNo: '2024002' },
    { id: 'stu_003', name: '李四', classId: 'cls_01', className: '2024春1班', studentNo: '2024011' },
    { id: 'stu_004', name: '演示教师', classId: 'cls_01', className: '2024春1班', studentNo: '2024012' }
  ];

  var CLASSES = [
    { id: 'cls_45', name: '演示教师的1班', courseId: 'c_123' },
    { id: 'cls_01', name: '2024春1班', courseId: 'c_123' },
    { id: 'cls_02', name: '45班', courseId: 'c_123' }
  ];

  var TASKS = [
    { id: 'tk1', name: 'WPS 表格课后作业', type: '课后任务' },
    { id: 'tk2', name: '课后作业 1', type: '课后任务' },
    { id: 'tk3', name: '表格函数测验', type: '测验' }
  ];

  var EXAMS = [
    { id: 'ex1', name: '期中考试', type: '考试', date: '2026-04-18' },
    { id: 'ex2', name: '期末考试', type: '考试', date: '2026-06-20' },
    { id: 'ex3', name: '创建6月考试', type: '考试', date: '2026-06-05' },
    { id: 'ex4', name: 'AI 应用测验', type: '测验', date: '2026-05-12' },
    { id: 'ex5', name: '神经网络单元测', type: '测验', date: '2026-03-28' }
  ];

  var COURSE_RESOURCES = [
    { id: 'res_ppt', name: '第3章 · 机器学习基础.pptx', type: '课件', courseName: '人工智能通识课程' },
    { id: 'res_doc', name: '神经网络结构讲义.docx', type: '讲义', courseName: '人工智能通识课程' },
    { id: 'res_pdf', name: '伦理与安全阅读材料.pdf', type: '资料', courseName: '人工智能通识课程' },
    { id: 'res_xls', name: 'VLOOKUP 实训案例.xlsx', type: '案例', courseName: 'WPS 表格实训' }
  ];

  var CLOUD_DOCS = [
    { id: 'cloud_1', name: '人工智能通识 · 备课笔记.otl', loc: '我的云文档' },
    { id: 'cloud_2', name: '第4章 深度学习提纲.docx', loc: '团队文档 / 教学组' },
    { id: 'cloud_3', name: '期中复习要点汇总.pdf', loc: '我的云文档 / 课程资料' },
    { id: 'cloud_4', name: 'WPS 表格函数速查.pptx', loc: '共享文件夹 / 实训课' }
  ];

  var QUIZ_BANK = {
    '单选题': [
      {
        stem: '下列哪一项最能概括监督学习的特点？',
        options: ['A. 仅使用无标注数据聚类', 'B. 用已标注样本学习输入到标签的映射', 'C. 必须依赖强化学习奖励', 'D. 无法用于分类任务'],
        answer: 'B'
      },
      {
        stem: '过拟合通常表现为？',
        options: ['A. 训练集与测试集表现均很差', 'B. 训练集很好、测试集明显变差', 'C. 测试集优于训练集', 'D. 与模型复杂度无关'],
        answer: 'B'
      },
      {
        stem: 'WPS 表格中，查找并返回匹配行某一列的值，常用函数是？',
        options: ['A. SUMIF', 'B. VLOOKUP / XLOOKUP', 'C. COUNTBLANK', 'D. TEXTJOIN'],
        answer: 'B'
      },
      {
        stem: '关于 AI 伦理，下列说法更合理的是？',
        options: ['A. 模型准确即可忽略隐私', 'B. 需兼顾公平性、透明度与数据合规', 'C. 开源模型无需安全评估', 'D. 生成内容无需人工复核'],
        answer: 'B'
      },
      {
        stem: '激活函数 ReLU 的主要作用是？',
        options: ['A. 仅用于归一化输入', 'B. 引入非线性，缓解梯度消失', 'C. 替代损失函数', 'D. 只用于输出层分类'],
        answer: 'B'
      },
      {
        stem: '交叉熵损失更常用于哪类任务？',
        options: ['A. 回归预测房价', 'B. 分类问题', 'C. 无监督聚类', 'D. 仅用于时间序列'],
        answer: 'B'
      }
    ],
    '多选题': [
      {
        stem: '常见的特征工程手段包括？',
        options: ['A. 归一化 / 标准化', 'B. 缺失值处理', 'C. 特征交叉', 'D. 仅增加网络层数'],
        answer: 'A、B、C'
      },
      {
        stem: '神经网络训练中可用于缓解过拟合的做法有？',
        options: ['A. Dropout', 'B. 早停', 'C. 数据增强', 'D. 去掉所有正则项'],
        answer: 'A、B、C'
      },
      {
        stem: '以下哪些属于监督学习任务？',
        options: ['A. 图像分类', 'B. 垃圾邮件识别', 'C. 房价回归', 'D. 仅做数据可视化'],
        answer: 'A、B、C'
      },
      {
        stem: '评估分类模型时，常用指标包括？',
        options: ['A. 精确率', 'B. 召回率', 'C. F1-score', 'D. 仅用训练集损失'],
        answer: 'A、B、C'
      },
      {
        stem: 'WPS 表格数据清洗时可关注？',
        options: ['A. 重复值', 'B. 空值', 'C. 格式不一致', 'D. 忽略异常值一律保留'],
        answer: 'A、B、C'
      }
    ],
    '判断题': [
      {
        stem: '深度学习模型参数越多，在任意数据集上都一定效果更好。',
        options: ['正确', '错误'],
        answer: '错误'
      },
      {
        stem: '混淆矩阵可用于分析分类任务中的误判类型。',
        options: ['正确', '错误'],
        answer: '正确'
      },
      {
        stem: '无监督学习完全不需要任何数据即可训练模型。',
        options: ['正确', '错误'],
        answer: '错误'
      },
      {
        stem: '批量归一化（Batch Normalization）有助于稳定训练过程。',
        options: ['正确', '错误'],
        answer: '正确'
      },
      {
        stem: '精确率和召回率在任何场景下都同等重要，无需权衡。',
        options: ['正确', '错误'],
        answer: '错误'
      }
    ],
    '简答题': [
      {
        stem: '请简述交叉验证的作用，并举一个适用场景。',
        options: [],
        answer: '用于更稳健地评估模型泛化能力；如小样本分类中的 K 折验证。'
      },
      {
        stem: '请用一两句话解释「精确率」与「召回率」的区别。',
        options: [],
        answer: '精确率关注预测为正例中真正正确的比例；召回率关注真实正例中被找出的比例。'
      },
      {
        stem: '简述 Dropout 如何帮助缓解过拟合。',
        options: [],
        answer: '训练时随机丢弃部分神经元，减少共适应，提升模型泛化能力。'
      },
      {
        stem: '举例说明在教学场景中如何应用 AI 出题助手提升备课效率。',
        options: [],
        answer: '基于课件/讲义自动生成测验题，快速覆盖知识点并保存到题库复用。'
      },
      {
        stem: '说明为什么需要将训练集与测试集分开。',
        options: [],
        answer: '避免用已见过的数据评估，导致对泛化能力过于乐观。'
      }
    ]
  };

  var QUIZ_TYPE_ORDER = ['单选题', '多选题', '判断题', '简答题'];
  var QUIZ_TYPE_SHORT = { '单选题': '单选', '多选题': '多选', '判断题': '判断', '简答题': '简答题' };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function detectSkill(text) {
    var t = text.trim();
    if (/出题|生成.*题|智能出题|组卷|出几道|出\s*\d+\s*道/.test(t)) return 'generate_quiz';
    if (/官方课|官方库|标准课|选用官方|添加.*官方/.test(t)) return 'create_official_course';
    if (/创建班级|新建班级|建个.*班|建班/.test(t)) return 'create_class';
    // 综合成绩分析：选考试 → 优劣学生 + 薄弱知识点
    if (/综合成绩|成绩分析|表现.*(好|差|优秀|薄弱)|薄弱知识点|知识点.*(薄弱|掌握)|分析.*(考试|成绩|测验)|哪些学生.*(好|差|优秀)|优劣学生|学霸|学困/.test(t)) {
      return 'analyze_grade';
    }
    // 总览优先：总览 / 整体 / 全课 / 整个课程 / 这门课怎么样
    if (/总览|整体学情|课程整体|全课|整个课程|各班概况|这门课.*(怎么样|学情)|学得怎么样/.test(t)) {
      return 'query_overview_stats';
    }
    if (/任务|作业|测验/.test(t) && /(完成|交了|学情|多少人|完成情况|完成率)/.test(t) && !/学生|同学|分析|成绩/.test(t)) {
      return 'query_task_stats';
    }
    if (/班/.test(t) && /(学情|及格|得分|整体|完成)/.test(t) && !/学生|同学/.test(t)) {
      return 'query_class_stats';
    }
    // 学生学情：需有人名/学号倾向，避免「课程学情」误判
    if (/学生|同学/.test(t) && /(学情|成绩|完成率|考得|表现)/.test(t) && !/哪些学生|表现好|表现差/.test(t)) {
      return 'query_student_stats';
    }
    if (extractStudentName(t) && /(学情|成绩|完成率|考得|表现)/.test(t)) return 'query_student_stats';
    if (/查询.*的学情|的学情/.test(t) && extractStudentName(t)) return 'query_student_stats';
    if (/学情/.test(t)) return 'query_overview_stats';
    return null;
  }

  function extractCourseName(text) {
    var m = text.match(/《([^》]+)》/);
    if (m) return m[1];
    // 「整个课程 / 全课」不是具体课程名，交给总览补槽或会话继承
    if (/整个课程|全课|课程整体|这门课|当前课|本课/.test(text) && !/人工智能|表格实训|计算机基础|WPS/.test(text)) {
      return null;
    }
    for (var i = 0; i < MY_COURSES.length; i++) {
      var shortName = MY_COURSES[i].name.replace(/课程$/, '');
      if (!shortName) continue;
      if (text.indexOf(MY_COURSES[i].name) >= 0 || text.indexOf(shortName) >= 0) {
        return MY_COURSES[i].name;
      }
    }
    if (/人工智能/.test(text)) return '人工智能通识课程';
    if (/表格实训|WPS 表格/.test(text)) return 'WPS 表格实训';
    if (/计算机基础/.test(text)) return '计算机基础';
    return null;
  }

  function extractStudentName(text) {
    var names = ['演示教师', '张三', '李四'];
    for (var i = 0; i < names.length; i++) {
      if (text.indexOf(names[i]) >= 0) return names[i];
    }
    var m = text.match(/(?:查询|查一下)?[\u4e00-\u9fa5]{0,8}课程([\u4e00-\u9fa5]{2,4})的学情/);
    if (m) return m[1];
    m = text.match(/([\u4e00-\u9fa5]{2,4})(?:的学情|任务完成|考得|表现)/);
    if (m && !/课程|班级|整体|总览/.test(m[1])) return m[1];
    return null;
  }

  function extractClassName(text) {
    if (/45\s*班/.test(text)) return '45班';
    if (/2024春1班|春1班/.test(text)) return '2024春1班';
    if (/1班|演示教师的1班/.test(text)) return '演示教师的1班';
    var m = text.match(/([\u4e00-\u9fa5A-Za-z0-9]{1,12}班)/);
    return m ? m[1] : null;
  }

  function extractClassNameForCreate(text) {
    var m = text.match(/建(?:个|一个)?\s*([^\s，,。]{1,20}班)/);
    if (m) return m[1];
    m = text.match(/叫\s*([^\s，,。]{1,20})/);
    if (m) return m[1];
    m = text.match(/班级[，,]?\s*([^\s，,。]{1,20})/);
    if (m) return m[1];
    return null;
  }

  function extractTaskName(text) {
    for (var i = 0; i < TASKS.length; i++) {
      if (text.indexOf(TASKS[i].name) >= 0) return TASKS[i].name;
    }
    if (/课后作业\s*1|作业\s*1/.test(text)) return '课后作业 1';
    if (/表格.*测验|测验/.test(text)) return '表格函数测验';
    if (/课后作业/.test(text)) return 'WPS 表格课后作业';
    return null;
  }

  function extractExamIds(text) {
    var ids = [];
    EXAMS.forEach(function (ex) {
      if (text.indexOf(ex.name) >= 0) ids.push(ex.id);
    });
    if (/期中/.test(text) && ids.indexOf('ex1') < 0) ids.push('ex1');
    if (/期末/.test(text) && ids.indexOf('ex2') < 0) ids.push('ex2');
    if (/6\s*月|六月/.test(text) && ids.indexOf('ex3') < 0) ids.push('ex3');
    return ids;
  }

  function findCoursesByKeyword(kw) {
    if (!kw) return OFFICIAL_COURSES.slice();
    return OFFICIAL_COURSES.filter(function (c) {
      return c.name.indexOf(kw) >= 0 || c.subject.indexOf(kw) >= 0;
    });
  }

  function findStudentsByName(name) {
    return STUDENTS.filter(function (s) { return s.name === name || s.name.indexOf(name) >= 0; });
  }

  function findClassesByName(name) {
    return CLASSES.filter(function (c) {
      return c.name === name || c.name.indexOf(name) >= 0 || (name === '45班' && c.name === '45班');
    });
  }

  function findTasksByName(name) {
    return TASKS.filter(function (t) { return t.name === name || t.name.indexOf(name) >= 0; });
  }

  function cardSlotFill(prompt, candidates, slotKey) {
    var chips = (candidates || []).map(function (c) {
      return '<button type="button" class="skill-chip" data-slot="' + esc(slotKey) + '" data-value="' + esc(c.value) + '">' + esc(c.label) +
        (c.meta ? '<span class="skill-chip-meta">' + esc(c.meta) + '</span>' : '') + '</button>';
    }).join('');
    return (
      '<div class="skill-card skill-card-slot" data-kind="slot" data-slot="' + esc(slotKey) + '">' +
        '<div class="skill-card-title">请补充信息</div>' +
        '<div class="skill-card-desc">' + esc(prompt) + '</div>' +
        '<div class="skill-chip-row">' + chips + '</div>' +
        '<div class="skill-card-hint">或直接在下方输入</div>' +
      '</div>'
    );
  }

  function cardDisambiguate(title, options, entityType) {
    var opts = options.map(function (o) {
      return (
        '<button type="button" class="skill-option" data-entity="' + esc(entityType) + '" data-id="' + esc(o.id) + '" data-label="' + esc(o.label) + '">' +
          '<span class="skill-option-cover">' + esc((o.label || '').slice(0, 1)) + '</span>' +
          '<span class="skill-option-text"><strong>' + esc(o.label) + '</strong>' +
          (o.subtitle ? '<em>' + esc(o.subtitle) + '</em>' : '') + '</span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="skill-card skill-card-disambig" data-kind="disambig" data-entity="' + esc(entityType) + '">' +
        '<div class="skill-card-title">' + esc(title) + '</div>' +
        '<div class="skill-option-list">' + opts + '</div>' +
        '<button type="button" class="skill-link-btn" data-action="retry">都不是，重新输入</button>' +
      '</div>'
    );
  }

  function cardConfirm(title, details, confirmAction) {
    var lines = (details || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
    return (
      '<div class="skill-card skill-card-confirm" data-kind="confirm" data-action="' + esc(confirmAction) + '">' +
        '<div class="skill-card-title">请确认</div>' +
        '<div class="skill-card-desc">' + esc(title) + '</div>' +
        (lines ? '<ul class="skill-detail-list">' + lines + '</ul>' : '') +
        '<div class="skill-card-actions">' +
          '<button type="button" class="skill-btn skill-btn-ghost" data-action="cancel">取消</button>' +
          '<button type="button" class="skill-btn skill-btn-primary" data-action="confirm">确认执行</button>' +
        '</div>' +
      '</div>'
    );
  }

  function cardExamPick(prompt, exams, selectedIds) {
    selectedIds = selectedIds || [];
    var items = (exams || []).map(function (ex) {
      var on = selectedIds.indexOf(ex.id) >= 0;
      return (
        '<button type="button" class="skill-exam-item' + (on ? ' is-on' : '') + '" data-action="toggle-exam" data-exam-id="' + esc(ex.id) + '">' +
          '<span class="skill-exam-check" aria-hidden="true">' + (on ? '✓' : '') + '</span>' +
          '<span class="skill-exam-text"><strong>' + esc(ex.name) + '</strong><em>' + esc(ex.type) + ' · ' + esc(ex.date) + '</em></span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="skill-card skill-card-exam-pick" data-kind="exam-pick">' +
        '<div class="skill-card-title">选择要分析的考试 / 测验</div>' +
        '<div class="skill-card-desc">' + esc(prompt) + '</div>' +
        '<div class="skill-exam-list">' + items + '</div>' +
        '<div class="skill-card-actions skill-card-actions-spread">' +
          '<button type="button" class="skill-btn skill-btn-ghost" data-action="select-all-exams">全选</button>' +
          '<button type="button" class="skill-btn skill-btn-primary" data-action="analyze-exams">开始分析</button>' +
        '</div>' +
      '</div>'
    );
  }

  function cardGradeAnalysis(opts) {
    opts = opts || {};
    var href = opts.detailHref || 'index.html#scope';
    var topHtml = (opts.topStudents || []).map(function (s, i) {
      return (
        '<div class="grade-stu is-top">' +
          '<span class="grade-rank">' + (i + 1) + '</span>' +
          '<div class="grade-stu-main"><strong>' + esc(s.name) + '</strong><em>' + esc(s.className) + '</em></div>' +
          '<span class="grade-score">' + esc(s.score) + '</span>' +
        '</div>'
      );
    }).join('');
    var weakHtml = (opts.weakStudents || []).map(function (s, i) {
      return (
        '<div class="grade-stu is-weak">' +
          '<span class="grade-rank">' + (i + 1) + '</span>' +
          '<div class="grade-stu-main"><strong>' + esc(s.name) + '</strong><em>' + esc(s.className) + '</em></div>' +
          '<span class="grade-score">' + esc(s.score) + '</span>' +
        '</div>'
      );
    }).join('');
    var kpHtml = (opts.knowledge || []).map(function (k) {
      return (
        '<div class="stats-kp">' +
          '<span class="stats-kp-name">' + esc(k.name) + '</span>' +
          '<span class="stats-kp-bar"><i class="lv-' + esc(k.level || 'low') + '" style="width:' + esc(k.mastery) + '%"></i></span>' +
          '<span class="stats-kp-pct">' + esc(k.mastery) + '%</span>' +
        '</div>'
      );
    }).join('');
    return (
      '<div class="skill-card skill-card-stats skill-card-grade" data-kind="grade-analysis">' +
        '<div class="stats-head">' +
          '<div class="stats-head-main">' +
            '<span class="stats-tab-badge">综合成绩</span>' +
            '<div class="stats-title">' + esc(opts.title || '综合成绩分析') + '</div>' +
            (opts.scope ? '<div class="stats-scope">' + esc(opts.scope) + '</div>' : '') +
          '</div>' +
          '<span class="stats-time">' + esc(opts.timeLabel || '已选考试') + '</span>' +
        '</div>' +
        renderKpiGrid(opts.kpis || []) +
        '<div class="grade-split">' +
          '<div class="grade-col">' +
            '<div class="stats-block-title">表现较好</div>' +
            '<div class="grade-stu-list">' + topHtml + '</div>' +
          '</div>' +
          '<div class="grade-col">' +
            '<div class="stats-block-title">表现较弱</div>' +
            '<div class="grade-stu-list">' + weakHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="stats-block stats-knowledge">' +
          '<div class="stats-block-title">薄弱知识点 <span class="stats-optional">建议关注</span></div>' +
          '<div class="stats-kp-list">' + kpHtml + '</div>' +
        '</div>' +
        (opts.insight ? '<div class="grade-insight">' + esc(opts.insight) + '</div>' : '') +
        '<div class="skill-card-actions">' +
          '<a class="skill-btn skill-btn-primary" href="' + esc(href) + '">查看成绩详情</a>' +
        '</div>' +
      '</div>'
    );
  }

  function cardResult(headline, details, primaryLabel, primaryHref) {
    var lines = (details || []).map(function (d) { return '<div class="skill-line">' + esc(d) + '</div>'; }).join('');
    return (
      '<div class="skill-card skill-card-result" data-kind="result">' +
        '<div class="skill-card-title">✅ ' + esc(headline) + '</div>' +
        lines +
        '<div class="skill-card-actions">' +
          '<a class="skill-btn skill-btn-primary" href="' + esc(primaryHref || 'course-learning.html') + '">' + esc(primaryLabel || '进入课程学习') + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function cardInvite(className, courseName, code) {
    return (
      '<div class="skill-card skill-card-invite" data-kind="invite">' +
        '<div class="skill-card-title">班级「' + esc(className) + '」创建成功</div>' +
        '<div class="skill-line">所属课程：' + esc(courseName) + '</div>' +
        '<div class="skill-line">邀请码：<strong class="skill-invite-code">' + esc(code) + '</strong></div>' +
        '<div class="skill-invite-row">' +
          '<div class="skill-qr" title="点击放大" data-action="expand-qr">' +
            '<svg viewBox="0 0 80 80" width="88" height="88"><rect width="80" height="80" fill="#fff"/><path fill="#1a1a1a" d="M8 8h28v28H8zm6 6h16v16H14zm32-6h28v28H46zm6 6h16v16H52zM8 44h28v28H8zm6 6h16v16H14zm38 2h8v8h-8zm12 0h8v8h-8zm-12 12h8v8h-8zm12 0h8v8h-8zm-6-6h8v8h-8z"/></svg>' +
          '</div>' +
          '<div class="skill-invite-meta">' +
            '<div>邀请学生加入班级</div>' +
            '<button type="button" class="skill-btn skill-btn-ghost skill-btn-sm" data-action="copy-code" data-code="' + esc(code) + '">复制邀请码</button>' +
          '</div>' +
        '</div>' +
        '<div class="skill-card-actions">' +
          '<a class="skill-btn skill-btn-primary" href="course-learning.html">进入课程学习</a>' +
        '</div>' +
      '</div>'
    );
  }

  function cardQuizSource() {
    return (
      '<div class="skill-card skill-card-quiz-source" data-kind="quiz-source">' +
        '<div class="skill-card-title">AI 出题助手</div>' +
        '<div class="skill-card-desc">请你选择一门课程 / 一个课程资源 / 上传文档，我将为你智能出题</div>' +
        '<div class="skill-option-list">' +
          '<button type="button" class="skill-option" data-action="quiz-source" data-source="course">' +
            '<span class="skill-option-cover">课</span>' +
            '<span class="skill-option-text"><strong>选择一门课程</strong><em>基于整门课程知识点智能出题</em></span>' +
          '</button>' +
          '<button type="button" class="skill-option" data-action="quiz-source" data-source="resource">' +
            '<span class="skill-option-cover">资</span>' +
            '<span class="skill-option-text"><strong>选择一个课程资源</strong><em>针对课件 / 讲义 / 资料出题</em></span>' +
          '</button>' +
          '<button type="button" class="skill-option" data-action="quiz-source" data-source="upload">' +
            '<span class="skill-option-cover">文</span>' +
            '<span class="skill-option-text"><strong>选择文档</strong><em>支持本地上传或云文档</em></span>' +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function cardQuizUpload() {
    var cloudItems = CLOUD_DOCS.map(function (d) {
      return (
        '<button type="button" class="skill-option" data-action="quiz-pick-cloud" data-id="' + esc(d.id) + '" data-label="' + esc(d.name) + '">' +
          '<span class="skill-option-cover">云</span>' +
          '<span class="skill-option-text"><strong>' + esc(d.name) + '</strong><em>' + esc(d.loc) + '</em></span>' +
        '</button>'
      );
    }).join('');
    return (
      '<div class="skill-card skill-card-quiz-upload" data-kind="quiz-upload">' +
        '<div class="skill-card-title">选择文档</div>' +
        '<div class="skill-card-desc">可上传本地文档，或从云文档中选择文件后智能出题</div>' +
        '<button type="button" class="skill-upload-zone" data-action="quiz-pick-file">' +
          '<strong>上传本地文档</strong>' +
          '<em>支持 Word / PDF / PPT 等，也可在下方输入文件名</em>' +
        '</button>' +
        '<div class="skill-line" style="margin-top:12px;margin-bottom:6px;font-weight:500;color:var(--text,#1f2329)">或选择云文档</div>' +
        '<div class="skill-option-list">' + cloudItems + '</div>' +
      '</div>'
    );
  }

  function cardQuizConfig(sourceLabel, selectedTypes) {
    var selected = selectedTypes || [];
    var typeChips = QUIZ_TYPE_ORDER.map(function (t) {
      var on = selected.indexOf(t) >= 0 ? ' is-on' : '';
      return '<button type="button" class="skill-chip' + on + '" data-action="quiz-qtype-toggle" data-value="' + esc(t) + '">' +
        esc(QUIZ_TYPE_SHORT[t] || t) + '</button>';
    }).join('');
    return (
      '<div class="skill-card skill-card-quiz-config" data-kind="quiz-config">' +
        '<div class="skill-card-title">确认出题设置</div>' +
        '<div class="skill-card-desc">出题来源：' + esc(sourceLabel) + '</div>' +
        '<div class="skill-line" style="margin-top:8px;margin-bottom:6px;font-weight:500;color:var(--text,#1f2329)">题目数量</div>' +
        '<div class="skill-chip-row">' +
          '<button type="button" class="skill-chip" data-action="quiz-count" data-value="5">5 题</button>' +
          '<button type="button" class="skill-chip" data-action="quiz-count" data-value="10">10 题</button>' +
          '<button type="button" class="skill-chip" data-action="quiz-count" data-value="20">20 题</button>' +
        '</div>' +
        '<div class="quiz-count-custom">' +
          '<input type="number" min="1" max="100" step="1" placeholder="自定义 1-100" data-quiz-count-input />' +
          '<button type="button" class="skill-btn skill-btn-ghost skill-btn-sm" data-action="quiz-count-custom">确定</button>' +
        '</div>' +
        '<div class="skill-line" style="margin-top:12px;margin-bottom:6px;font-weight:500;color:var(--text,#1f2329)">题型（可多选）</div>' +
        '<div class="skill-chip-row" data-quiz-type-row>' + typeChips + '</div>' +
        '<div class="skill-card-hint">可同时选择多种题型，生成时将按所选题型真实配比出题</div>' +
        '<div class="skill-card-actions" style="margin-top:12px">' +
          '<button type="button" class="skill-btn skill-btn-primary" data-action="quiz-generate">开始生成</button>' +
        '</div>' +
      '</div>'
    );
  }

  function cardQuizResult(opts) {
    var qs = opts.questions || [];
    var items = qs.map(function (q, i) {
      var optsHtml = (q.options || []).map(function (o) {
        return '<div class="quiz-q-opt">' + esc(o) + '</div>';
      }).join('');
      return (
        '<div class="quiz-q-item">' +
          '<div class="quiz-q-head"><span class="quiz-q-idx">' + (i + 1) + '</span><span class="quiz-q-type">' + esc(q.type) + '</span></div>' +
          '<div class="quiz-q-stem">' + esc(q.stem) + '</div>' +
          (optsHtml ? '<div class="quiz-q-opts">' + optsHtml + '</div>' : '') +
          '<div class="quiz-q-answer">参考答案：' + esc(q.answer) + '</div>' +
        '</div>'
      );
    }).join('');
    return (
      '<div class="skill-card skill-card-quiz-result" data-kind="quiz-result">' +
        '<div class="skill-card-title">已生成 ' + qs.length + ' 道题目</div>' +
        '<div class="skill-card-desc">来源：' + esc(opts.sourceLabel || '') + ' · 题型：' + esc(opts.qtypeLabel || '') + '</div>' +
        '<div class="quiz-q-list">' + items + '</div>' +
        '<div class="skill-card-actions skill-card-actions-spread">' +
          '<button type="button" class="skill-btn skill-btn-ghost" data-action="quiz-download">下载本地文档</button>' +
          '<button type="button" class="skill-btn skill-btn-primary" data-action="quiz-save-bank">保存到校本题库</button>' +
        '</div>' +
      '</div>'
    );
  }

  function clampQuizCount(n) {
    var num = parseInt(n, 10);
    if (isNaN(num)) return null;
    if (num < 1) return 1;
    if (num > 100) return 100;
    return num;
  }

  function normalizeQuizType(raw) {
    if (!raw) return null;
    if (/多选/.test(raw)) return '多选题';
    if (/判断/.test(raw)) return '判断题';
    if (/简答/.test(raw)) return '简答题';
    if (/单选/.test(raw)) return '单选题';
    return null;
  }

  function parseQuizTypesFromText(raw) {
    var types = [];
    QUIZ_TYPE_ORDER.forEach(function (t) {
      var short = QUIZ_TYPE_SHORT[t];
      if (raw.indexOf(t) >= 0 || (short && raw.indexOf(short) >= 0)) {
        if (types.indexOf(t) < 0) types.push(t);
      }
    });
    return types;
  }

  function formatQuizTypes(types) {
    return (types || []).map(function (t) { return QUIZ_TYPE_SHORT[t] || t; }).join('、');
  }

  function allocateByType(count, types) {
    var n = types.length;
    if (!n) return [];
    var base = Math.floor(count / n);
    var rem = count % n;
    return types.map(function (t, i) {
      return { type: t, count: base + (i < rem ? 1 : 0) };
    });
  }

  function cloneQuestion(type, item, variantIndex) {
    var q = {
      type: type,
      stem: item.stem,
      options: (item.options || []).slice(),
      answer: item.answer
    };
    if (variantIndex > 0) {
      q.stem = item.stem.replace(/？$/, '') + '（结合知识点变式 ' + (variantIndex + 1) + '）？';
    }
    return q;
  }

  function pickQuestionsByTypes(count, types) {
    var selected = (types && types.length) ? types.slice() : ['单选题'];
    var plan = allocateByType(count, selected);
    var out = [];
    plan.forEach(function (p) {
      var bank = QUIZ_BANK[p.type] || [];
      if (!bank.length) return;
      for (var i = 0; i < p.count; i++) {
        var base = bank[i % bank.length];
        var variant = Math.floor(i / bank.length);
        out.push(cloneQuestion(p.type, base, variant));
      }
    });
    return out;
  }

  function renderKpiGrid(kpis) {
    return '<div class="stats-kpi-grid">' + (kpis || []).map(function (k) {
      return (
        '<div class="stats-kpi tone-' + esc(k.tone || 'blue') + '">' +
          '<div class="stats-kpi-label">' + esc(k.label) + '</div>' +
          '<div class="stats-kpi-value">' + esc(k.value) + '</div>' +
          (k.rate != null ? '<div class="stats-kpi-rate">' + esc(k.rate) + '</div>' : '') +
        '</div>'
      );
    }).join('') + '</div>';
  }

  function renderDist(dist) {
    if (!dist || !dist.items || !dist.items.length) return '';
    var max = 1;
    dist.items.forEach(function (it) {
      if (Number(it.value) > max) max = Number(it.value);
    });
    var rows = dist.items.map(function (it) {
      var w = Math.max(6, Math.round((Number(it.value) / max) * 100));
      return (
        '<div class="stats-dist-row">' +
          '<span class="stats-dist-label">' + esc(it.label) + '</span>' +
          '<span class="stats-dist-track"><i style="width:' + w + '%"></i></span>' +
          '<span class="stats-dist-num">' + esc(it.value) + (it.unit || '人') + '</span>' +
        '</div>'
      );
    }).join('');
    return (
      '<div class="stats-block">' +
        '<div class="stats-block-title">' + esc(dist.title || '分布') + '</div>' +
        '<div class="stats-dist">' + rows + '</div>' +
      '</div>'
    );
  }

  function renderExtraRow(extras) {
    if (!extras || !extras.length) return '';
    return '<div class="stats-extra-row">' + extras.map(function (e) {
      return (
        '<div class="stats-extra">' +
          '<em>' + esc(e.label) + '</em>' +
          '<strong>' + esc(e.value) + '</strong>' +
        '</div>'
      );
    }).join('') + '</div>';
  }

  function renderKnowledge(items) {
    if (!items || !items.length) return '';
    return (
      '<div class="stats-block stats-knowledge">' +
        '<div class="stats-block-title">知识点掌握 <span class="stats-optional">选看</span></div>' +
        '<div class="stats-kp-list">' + items.map(function (k) {
          var level = k.level || 'mid';
          return (
            '<div class="stats-kp">' +
              '<span class="stats-kp-name">' + esc(k.name) + '</span>' +
              '<span class="stats-kp-bar"><i class="lv-' + esc(level) + '" style="width:' + esc(k.mastery) + '%"></i></span>' +
              '<span class="stats-kp-pct">' + esc(k.mastery) + '%</span>' +
            '</div>'
          );
        }).join('') + '</div>' +
      '</div>'
    );
  }

  function renderPeek(peek) {
    if (!peek || !peek.items || !peek.items.length) return '';
    return (
      '<div class="stats-block">' +
        '<div class="stats-block-title">' + esc(peek.title || '各班概览') + '</div>' +
        '<div class="stats-peek-list">' + peek.items.map(function (p) {
          return (
            '<div class="stats-peek-item">' +
              '<strong>' + esc(p.name) + '</strong>' +
              '<span>' + esc(p.meta) + '</span>' +
            '</div>'
          );
        }).join('') + '</div>' +
      '</div>'
    );
  }

  /**
   * 学情结果卡（对齐学习统计页维度）
   * opts: { tab, title, scope, timeLabel, detailHref, kpis, dist, extras, knowledge, peek }
   */
  function cardStats(opts) {
    opts = opts || {};
    var href = opts.detailHref || 'index.html#scope';
    var tabLabel = ({ overview: '总览学情', class: '班级学情', student: '学生学情', task: '任务报告' })[opts.tab] || '学情';
    return (
      '<div class="skill-card skill-card-stats" data-kind="stats" data-tab="' + esc(opts.tab || '') + '">' +
        '<div class="stats-head">' +
          '<div class="stats-head-main">' +
            '<span class="stats-tab-badge">' + esc(tabLabel) + '</span>' +
            '<div class="stats-title">' + esc(opts.title || '') + '</div>' +
            (opts.scope ? '<div class="stats-scope">' + esc(opts.scope) + '</div>' : '') +
          '</div>' +
          '<span class="stats-time">' + esc(opts.timeLabel || '全部时间') + '</span>' +
        '</div>' +
        renderKpiGrid(opts.kpis) +
        renderExtraRow(opts.extras) +
        renderDist(opts.dist) +
        renderKnowledge(opts.knowledge) +
        renderPeek(opts.peek) +
        '<div class="skill-card-actions">' +
          '<a class="skill-btn skill-btn-primary" href="' + esc(href) + '">查看详情</a>' +
        '</div>' +
      '</div>'
    );
  }

  function ComateSkillChat(opts) {
    this.bodyEl = opts.bodyEl;
    this.canvasEl = opts.canvasEl;
    this.chatEl = opts.chatEl;
    this.inputEl = opts.inputEl;
    this.toastFn = opts.toastFn || function () {};
    this.onHistory = opts.onHistory || null;
    this.session = { courseId: 'c_123', courseName: '人工智能通识课程', classId: null, className: null };
    this.pending = null;
    this.mode = 'lingxi';
    this.lastQuiz = null;
    this._bind();
  }

  ComateSkillChat.prototype._bind = function () {
    var self = this;
    this.chatEl.addEventListener('click', function (e) {
      var t = e.target.closest('[data-action], .skill-chip, .skill-option');
      if (!t) return;
      if (t.classList.contains('skill-chip') && !t.getAttribute('data-action')) {
        self._onChip(t.getAttribute('data-slot'), t.getAttribute('data-value'));
        return;
      }
      if (t.classList.contains('skill-option') && !t.getAttribute('data-action')) {
        self._onOption(t.getAttribute('data-entity'), t.getAttribute('data-id'), t.getAttribute('data-label'));
        return;
      }
      var action = t.getAttribute('data-action');
      if (action === 'confirm') self._onConfirm();
      else if (action === 'cancel') self._onCancel();
      else if (action === 'retry') {
        if (self.mode === 'quiz' || (self.pending && self.pending.skill === 'generate_quiz')) {
          self.pending = { skill: 'generate_quiz', text: '', slots: {}, status: 'need_source' };
          self._appendBotText('好的，请重新选择出题来源。');
          self._appendBotHtml(cardQuizSource());
        } else {
          self.pending = null;
          self._appendBotText('好的，请重新描述你的需求。');
        }
      } else if (action === 'toggle-exam') {
        self._toggleExam(t.getAttribute('data-exam-id'), t);
      } else if (action === 'select-all-exams') {
        self._selectAllExams();
      } else if (action === 'analyze-exams') {
        self._confirmExamSelection();
      } else if (action === 'copy-code') {
        var code = t.getAttribute('data-code') || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            self.toastFn('已复制邀请码 ' + code);
          }).catch(function () { self.toastFn('邀请码：' + code); });
        } else {
          self.toastFn('邀请码：' + code);
        }
      } else if (action === 'expand-qr') {
        self.toastFn('二维码已放大（原型示意）');
      } else if (action === 'quiz-source') {
        self._onQuizSource(t.getAttribute('data-source'));
      } else if (action === 'quiz-pick-file') {
        self._appendUser('上传本地文档');
        self._onQuizUploadFile('机器学习讲义（示例）.pdf', 'local');
      } else if (action === 'quiz-pick-cloud') {
        var cloudName = t.getAttribute('data-label') || '云文档';
        self._appendUser('云文档：' + cloudName);
        self._onQuizUploadFile(cloudName, 'cloud', t.getAttribute('data-id'));
      } else if (action === 'quiz-count') {
        self._onQuizCount(t.getAttribute('data-value'));
      } else if (action === 'quiz-count-custom') {
        var card = t.closest('.skill-card-quiz-config') || self.chatEl;
        var input = card.querySelector('[data-quiz-count-input]');
        var customVal = input ? input.value : '';
        self._onQuizCount(customVal, true);
      } else if (action === 'quiz-qtype-toggle') {
        self._onQuizQtypeToggle(t.getAttribute('data-value'), t);
      } else if (action === 'quiz-generate') {
        self._tryGenerateQuiz();
      } else if (action === 'quiz-save-bank') {
        self._saveQuizToBank();
      } else if (action === 'quiz-download') {
        self._downloadQuizDoc();
      }
    });

    this.chatEl.addEventListener('keydown', function (e) {
      var input = e.target.closest('[data-quiz-count-input]');
      if (!input) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        self._onQuizCount(input.value, true);
      }
    });
  };

  ComateSkillChat.prototype.setMode = function (mode) {
    this.mode = mode || 'lingxi';
  };

  ComateSkillChat.prototype.startQuizAssistant = function () {
    this.showQuizHome();
  };

  ComateSkillChat.prototype.showQuizHome = function () {
    this.mode = 'quiz';
    this.pending = null;
    this.lastQuiz = null;
    this.chatEl.innerHTML = '';
    this.chatEl.hidden = true;
    if (this.canvasEl) this.canvasEl.hidden = false;
  };

  ComateSkillChat.prototype.reset = function () {
    this.pending = null;
    this.lastQuiz = null;
    this.chatEl.innerHTML = '';
    this.chatEl.hidden = true;
    if (this.canvasEl) this.canvasEl.hidden = false;
  };

  ComateSkillChat.prototype._ensureChat = function () {
    if (this.canvasEl) this.canvasEl.hidden = true;
    this.chatEl.hidden = false;
  };

  ComateSkillChat.prototype._appendUser = function (text) {
    this._ensureChat();
    var div = document.createElement('div');
    div.className = 'skill-msg skill-msg-user';
    div.innerHTML = '<div class="skill-bubble">' + esc(text) + '</div>';
    this.chatEl.appendChild(div);
    this.chatEl.scrollTop = this.chatEl.scrollHeight;
  };

  ComateSkillChat.prototype._appendBotText = function (text) {
    this._ensureChat();
    var div = document.createElement('div');
    div.className = 'skill-msg skill-msg-bot';
    div.innerHTML = '<div class="skill-bubble">' + esc(text).replace(/\n/g, '<br>') + '</div>';
    this.chatEl.appendChild(div);
    this.chatEl.scrollTop = this.chatEl.scrollHeight;
  };

  ComateSkillChat.prototype._appendBotHtml = function (html) {
    this._ensureChat();
    var div = document.createElement('div');
    div.className = 'skill-msg skill-msg-bot';
    div.innerHTML = html;
    this.chatEl.appendChild(div);
    this.chatEl.scrollTop = this.chatEl.scrollHeight;
  };

  function isQuizRelatedText(text) {
    var t = String(text || '');
    return /出题|题目|题型|单选|多选|判断|简答|组卷|题库|试卷|课程|资源|课件|讲义|文档|上传|云文档|文件|生成.*题|保存|下载|选课|智能出题|几道题|\d+\s*题/.test(t);
  }

  function offTopicReply(mode) {
    if (mode === 'quiz') {
      return '我只可以回答关于「AI 出题」的问题，例如：选择课程 / 课程资源 / 文档出题、设置题型与数量、保存到校本题库或下载本地文档。其他问题暂不支持，请切换到 comate 教学助手再试。';
    }
    return '我只可以回答关于教学助手能力的问题，例如：创建官方课程、创建班级、查询学情、综合成绩分析等。其他问题暂不支持。';
  }

  ComateSkillChat.prototype._emitHistory = function (item) {
    if (typeof this.onHistory === 'function' && item) this.onHistory(item);
  };

  ComateSkillChat.prototype.handleUserText = function (text) {
    var raw = (text || '').trim();
    if (!raw) return;

    // 出题：上传文档补槽
    if (this.pending && this.pending.skill === 'generate_quiz' && this.pending.status === 'need_upload') {
      this._appendUser(raw);
      if (/学情|班级|官方课|创建班|成绩分析/.test(raw) && !isQuizRelatedText(raw)) {
        this._appendBotText(offTopicReply('quiz'));
        return;
      }
      this._onQuizUploadFile(raw);
      return;
    }

    // 出题：配置数量 / 题型
    if (this.pending && this.pending.skill === 'generate_quiz' && this.pending.status === 'need_config') {
      this._appendUser(raw);
      if (!isQuizRelatedText(raw) && !/^\d+$/.test(raw) && !/开始|生成/.test(raw)) {
        this._appendBotText(offTopicReply('quiz'));
        return;
      }
      this._parseQuizConfigText(raw);
      return;
    }

    // 出题：选择来源类型时支持文字
    if (this.pending && this.pending.skill === 'generate_quiz' && this.pending.status === 'need_source') {
      this._appendUser(raw);
      if (/上传|文档|文件|云文档/.test(raw)) this._onQuizSource('upload');
      else if (/资源|课件|讲义|资料/.test(raw)) this._onQuizSource('resource');
      else if (/课程|出题/.test(raw)) this._onQuizSource('course');
      else if (!isQuizRelatedText(raw)) {
        this._appendBotText(offTopicReply('quiz'));
      } else {
        this._appendBotText('请选择：一门课程、一个课程资源，或上传/云文档。');
        this._appendBotHtml(cardQuizSource());
      }
      return;
    }

    // 补槽中：用户直接输入
    if (this.pending && this.pending.status === 'need_slot') {
      this._appendUser(raw);
      this._fillSlot(this.pending.slotKey, raw);
      return;
    }

    // 选考试中：可直接打字「期中、期末」确认
    if (this.pending && this.pending.status === 'need_exam_select' && this.pending.skill === 'analyze_grade') {
      var typedIds = extractExamIds(raw);
      if (typedIds.length) {
        this._appendUser(raw);
        this.pending.slots.exam_ids = typedIds;
        this._renderGradeResult();
        return;
      }
      if (/全部|全选|所有考试/.test(raw)) {
        this._appendUser(raw);
        this.pending.slots.exam_ids = EXAMS.map(function (ex) { return ex.id; });
        this._renderGradeResult();
        return;
      }
    }

    this._appendUser(raw);

    if (this.mode === 'quiz') {
      if (!isQuizRelatedText(raw)) {
        this._appendBotText(offTopicReply('quiz'));
        return;
      }
      this._startSkill('generate_quiz', raw);
      return;
    }

    var skill = detectSkill(raw);
    if (!skill) {
      this._appendBotText(offTopicReply('lingxi'));
      return;
    }
    this._emitHistory({
      agent: 'lingxi',
      title: raw.slice(0, 20),
      prompt: raw,
      ts: Date.now()
    });
    this._startSkill(skill, raw);
  };

  ComateSkillChat.prototype._startSkill = function (skill, text) {
    this.pending = { skill: skill, text: text, slots: {} };
    if (skill === 'generate_quiz') this._flowQuiz(text);
    else if (skill === 'create_official_course') this._flowOfficial(text);
    else if (skill === 'create_class') this._flowCreateClass(text);
    else if (skill === 'query_overview_stats') this._flowOverview(text);
    else if (skill === 'query_student_stats') this._flowStudent(text);
    else if (skill === 'query_class_stats') this._flowClass(text);
    else if (skill === 'query_task_stats') this._flowTask(text);
    else if (skill === 'analyze_grade') this._flowGrade(text);
  };

  ComateSkillChat.prototype._askSlot = function (slotKey, prompt, candidates) {
    this.pending.status = 'need_slot';
    this.pending.slotKey = slotKey;
    this._appendBotHtml(cardSlotFill(prompt, candidates, slotKey));
  };

  ComateSkillChat.prototype._onChip = function (slotKey, value) {
    this._appendUser(value);
    this._fillSlot(slotKey, value);
  };

  ComateSkillChat.prototype._fillSlot = function (slotKey, value) {
    if (!this.pending) return;
    this.pending.slots[slotKey] = value;
    this.pending.status = null;
    var skill = this.pending.skill;
    if (skill === 'generate_quiz') this._flowQuizContinue();
    else if (skill === 'create_official_course') this._flowOfficialContinue();
    else if (skill === 'create_class') this._flowCreateClassContinue();
    else if (skill === 'query_overview_stats') this._flowOverviewContinue();
    else if (skill === 'query_student_stats') this._flowStudentContinue();
    else if (skill === 'query_class_stats') this._flowClassContinue();
    else if (skill === 'query_task_stats') this._flowTaskContinue();
    else if (skill === 'analyze_grade') this._flowGradeContinue();
  };

  ComateSkillChat.prototype._onOption = function (entity, id, label) {
    this._appendUser(label);
    if (!this.pending) return;
    if (entity === 'official_course') {
      this.pending.slots.official_course_id = id;
      this.pending.slots.official_course_name = label;
      this.pending.status = 'need_confirm';
      this.pending.confirmAction = 'add_official';
      this._appendBotHtml(cardConfirm('将《' + label + '》添加到我的课程？', ['课程来源：平台官方课程库'], 'add_official'));
    } else if (entity === 'course') {
      this.pending.slots.course_id = id;
      this.pending.slots.course_name = label;
      if (this.pending.skill === 'generate_quiz') {
        this.pending.slots.source_label = '课程《' + label + '》';
        this._askQuizConfig();
      } else if (this.pending.skill === 'query_overview_stats') this._flowOverviewContinue();
      else this._flowCreateClassContinue();
    } else if (entity === 'resource') {
      this.pending.slots.resource_id = id;
      this.pending.slots.resource_name = label;
      var res = COURSE_RESOURCES.filter(function (r) { return r.id === id; })[0];
      this.pending.slots.source_label = (res ? res.type + '「' + label + '」' : '课程资源「' + label + '」');
      this._askQuizConfig();
    } else if (entity === 'student') {
      var stu = STUDENTS.filter(function (s) { return s.id === id; })[0];
      if (stu) {
        this.pending.slots.student_id = stu.id;
        this.pending.slots.student_name = stu.name;
        this.pending.slots.class_id = stu.classId;
        this.pending.slots.class_name = stu.className;
      }
      this._renderStudentResult();
    } else if (entity === 'class') {
      this.pending.slots.class_id = id;
      this.pending.slots.class_name = label;
      if (this.pending.skill === 'query_class_stats') this._renderClassResult();
      else if (this.pending.skill === 'query_task_stats') this._flowTaskContinue();
      else this._flowCreateClassContinue();
    } else if (entity === 'task') {
      this.pending.slots.task_id = id;
      this.pending.slots.task_name = label;
      this._renderTaskResult();
    }
  };

  ComateSkillChat.prototype._onConfirm = function () {
    if (!this.pending || this.pending.status !== 'need_confirm') return;
    var action = this.pending.confirmAction;
    if (action === 'add_official') {
      var name = this.pending.slots.official_course_name || '官方课程';
      this._appendBotText('已为你添加官方课程《' + name + '》到「我的课程」，并进入课程学习页。');
      this._appendBotHtml(cardResult('已添加官方课程《' + name + '》', ['课程来源：平台官方课程库'], '进入课程学习', 'course-learning.html'));
      this.pending = null;
    } else if (action === 'create_class') {
      var cn = this.pending.slots.class_name;
      var courseName = this.pending.slots.course_name || this.session.courseName;
      var code = 'AB12CD';
      this._appendBotText('已在《' + courseName + '》下创建班级「' + cn + '」。邀请码 ' + code + '，学生可扫码或输入邀请码入班。');
      this._appendBotHtml(cardInvite(cn, courseName, code));
      this.pending = null;
    }
  };

  ComateSkillChat.prototype._onCancel = function () {
    this._appendBotText('已取消，未执行任何操作。');
    this.pending = null;
  };

  // —— Official course ——
  ComateSkillChat.prototype._flowOfficial = function (text) {
    var kw = null;
    if (/人工智能|通识/.test(text)) kw = '人工智能';
    else if (/计算机一级|一级/.test(text)) kw = '计算机一级';
    else if (/WPS|表格|Office/.test(text)) kw = 'WPS';
    else if (/官方库添加(.+)/.test(text)) kw = RegExp.$1.replace(/[《》]/g, '').trim();
    this.pending.slots.course_keyword = kw;
    var list = findCoursesByKeyword(kw);
    if (!list.length) {
      this._appendBotText('未找到相关官方课程，请换个关键词试试。');
      this.pending = null;
      return;
    }
    if (list.length === 1) {
      this.pending.slots.official_course_id = list[0].id;
      this.pending.slots.official_course_name = list[0].name;
      this.pending.status = 'need_confirm';
      this.pending.confirmAction = 'add_official';
      this._appendBotHtml(cardConfirm('将《' + list[0].name + '》添加到我的课程？', ['课程来源：平台官方课程库'], 'add_official'));
      return;
    }
    this.pending.status = 'need_disambiguate';
    this._appendBotHtml(cardDisambiguate('找到多门官方课程，请选择：', list.map(function (c) {
      return { id: c.id, label: c.name, subtitle: c.subject };
    }), 'official_course'));
  };

  ComateSkillChat.prototype._flowOfficialContinue = function () {
    var kw = this.pending.slots.course_keyword || this.pending.slots.slot_value;
    if (!this.pending.slots.official_course_id && kw) {
      this.pending.slots.course_keyword = kw;
      this._flowOfficial(kw);
    }
  };

  // —— Create class ——
  ComateSkillChat.prototype._flowCreateClass = function (text) {
    var courseName = extractCourseName(text);
    var className = extractClassNameForCreate(text);
    if (courseName) {
      var hit = MY_COURSES.filter(function (c) { return c.name.indexOf(courseName.replace(/课程$/, '')) >= 0 || courseName.indexOf(c.name) >= 0; })[0];
      if (hit) {
        this.pending.slots.course_id = hit.id;
        this.pending.slots.course_name = hit.name;
      } else {
        this.pending.slots.course_name = courseName;
        this.pending.slots.course_id = this.session.courseId;
      }
    } else if (this.session.courseId) {
      this.pending.slots.course_id = this.session.courseId;
      this.pending.slots.course_name = this.session.courseName;
    }
    if (className) this.pending.slots.class_name = className;
    this._flowCreateClassContinue();
  };

  ComateSkillChat.prototype._flowCreateClassContinue = function () {
    if (!this.pending.slots.course_id) {
      this._askSlot('course_name', '在哪门课程下创建班级？', MY_COURSES.map(function (c) {
        return { label: c.name, value: c.name, meta: c.id };
      }));
      return;
    }
    // resolve course_name chip
    if (this.pending.slots.course_name && !MY_COURSES.some(function (c) { return c.id === this.pending.slots.course_id; }.bind(this))) {
      var byName = MY_COURSES.filter(function (c) {
        return c.name === this.pending.slots.course_name || c.name.indexOf(this.pending.slots.course_name) >= 0;
      }.bind(this))[0];
      if (byName) {
        this.pending.slots.course_id = byName.id;
        this.pending.slots.course_name = byName.name;
      }
    }
    if (this.pending.slotKey === 'course_name' && this.pending.slots.course_name) {
      var c = MY_COURSES.filter(function (x) { return x.name === this.pending.slots.course_name; }.bind(this))[0];
      if (c) {
        this.pending.slots.course_id = c.id;
        this.pending.slots.course_name = c.name;
      }
    }
    if (!this.pending.slots.class_name) {
      this._askSlot('class_name', '班级名称是什么？', [
        { label: '2024春1班', value: '2024春1班' },
        { label: '实验班', value: '实验班' },
        { label: '45班', value: '45班' }
      ]);
      return;
    }
    this.pending.status = 'need_confirm';
    this.pending.confirmAction = 'create_class';
    this._appendBotHtml(cardConfirm(
      '在《' + (this.pending.slots.course_name || '') + '》下创建班级「' + this.pending.slots.class_name + '」？',
      ['自动创建协作群：是'],
      'create_class'
    ));
  };

  // —— Overview ——
  ComateSkillChat.prototype._flowOverview = function (text) {
    var courseName = extractCourseName(text);
    // 仅「这门课 / 当前课 / 本课」继承会话课程；「整个课程 / 总览」等需确认课程
    if (!courseName && /这门课|当前课|本课|这门课程/.test(text || '') && !/整个课程|全课|课程整体/.test(text || '')) {
      courseName = this.session.courseName;
      this.pending.slots.course_id = this.session.courseId;
    }
    if (courseName) {
      this.pending.slots.course_name = courseName;
    }
    this._flowOverviewContinue();
  };

  ComateSkillChat.prototype._flowOverviewContinue = function () {
    if (!this.pending.slots.course_name && !this.pending.slots.course_id) {
      this._askSlot('course_name', '要查询哪门课程的总览学情？请选择或输入课程名称', MY_COURSES.map(function (c) {
        return { label: c.name, value: c.name, meta: c.id };
      }));
      return;
    }

    // chip / 手输课程名 → 解析 course_id
    if (this.pending.slots.course_name && !this.pending.slots.course_id) {
      var name = String(this.pending.slots.course_name || '').trim();
      // 仍说「整个课程 / 全课」等非具体课名 → 继续补槽
      if (/整个课程|全课|课程整体|总览学情|这门课|当前课|本课/.test(name) && !/人工智能|表格实训|计算机基础|WPS/.test(name)) {
        this.pending.slots.course_name = null;
        this._appendBotText('请先确认要查看的课程。');
        this._askSlot('course_name', '要查询哪门课程的总览学情？', MY_COURSES.map(function (c) {
          return { label: c.name, value: c.name, meta: c.id };
        }));
        return;
      }
      var list = MY_COURSES.filter(function (c) {
        return c.name === name || c.name.indexOf(name.replace(/课程$/, '')) >= 0 || name.indexOf(c.name) >= 0;
      });
      if (!list.length) {
        this._appendBotText('未找到课程「' + name + '」，请从列表中选择或换个课程名。');
        this.pending.slots.course_name = null;
        this._askSlot('course_name', '要查询哪门课程的总览学情？', MY_COURSES.map(function (c) {
          return { label: c.name, value: c.name, meta: c.id };
        }));
        return;
      }
      if (list.length > 1) {
        this.pending.status = 'need_disambiguate';
        this._appendBotHtml(cardDisambiguate('找到多门课程，请选择：', list.map(function (c) {
          return { id: c.id, label: c.name, subtitle: '我的课程' };
        }), 'course'));
        return;
      }
      this.pending.slots.course_id = list[0].id;
      this.pending.slots.course_name = list[0].name;
    }

    this._renderOverviewResult();
  };

  ComateSkillChat.prototype._renderOverviewResult = function () {
    var name = this.pending.slots.course_name || this.session.courseName;
    this._appendBotText('已为你查询到《' + name + '》的课程总览学情（全部时间）。');
    this._appendBotHtml(cardStats({
      tab: 'overview',
      title: '《' + name + '》总览学情',
      scope: '全课 · 共 3 个班级',
      timeLabel: '全部时间',
      detailHref: 'index.html#scope',
      kpis: [
        { label: '应参加人数', value: '128', tone: 'blue' },
        { label: '已参加人数', value: '105', rate: '参加率 82.0%', tone: 'violet' },
        { label: '未参加人数', value: '23', tone: 'sky' },
        { label: '完成人数', value: '89', rate: '完成率 69.5%', tone: 'indigo' }
      ],
      dist: {
        title: '学习进度分布',
        items: [
          { label: '0%–20%', value: 12 },
          { label: '21%–40%', value: 18 },
          { label: '41%–60%', value: 28 },
          { label: '61%–80%', value: 42 },
          { label: '81%–100%', value: 28 }
        ]
      },
      knowledge: [
        { name: '机器学习基础', mastery: 78, level: 'high' },
        { name: '神经网络入门', mastery: 52, level: 'mid' },
        { name: '伦理与安全', mastery: 31, level: 'low' }
      ],
      peek: {
        title: '各班概览',
        items: [
          { name: '演示教师的1班', meta: '参加率 84% · 完成率 71%' },
          { name: '2024春1班', meta: '参加率 79% · 完成率 66%' },
          { name: '45班', meta: '参加率 82% · 完成率 68%' }
        ]
      }
    }));
    this.pending = null;
  };

  // —— Student ——
  ComateSkillChat.prototype._flowStudent = function (text) {
    var courseName = extractCourseName(text) || this.session.courseName;
    var studentName = extractStudentName(text);
    this.pending.slots.course_name = courseName;
    this.pending.slots.course_id = this.session.courseId;
    if (!studentName) {
      this._askSlot('student_name', '请问要查询哪位学生的学情？', STUDENTS.slice(0, 5).map(function (s) {
        return { label: s.name, value: s.name, meta: s.className + ' · ' + s.studentNo };
      }));
      return;
    }
    this.pending.slots.student_name = studentName;
    this._flowStudentContinue();
  };

  ComateSkillChat.prototype._flowStudentContinue = function () {
    var name = this.pending.slots.student_name;
    if (!name) {
      this._flowStudent(this.pending.text || '');
      return;
    }
    var list = findStudentsByName(name);
    if (!list.length) {
      this._appendBotText('未找到学生「' + name + '」，请换姓名或学号试试。');
      this.pending = null;
      return;
    }
    if (list.length > 1) {
      this.pending.status = 'need_disambiguate';
      this._appendBotHtml(cardDisambiguate('找到多名「' + name + '」，请选择：', list.map(function (s) {
        return { id: s.id, label: s.name, subtitle: s.className + ' · 学号 ' + s.studentNo };
      }), 'student'));
      return;
    }
    this.pending.slots.student_id = list[0].id;
    this.pending.slots.student_name = list[0].name;
    this.pending.slots.class_id = list[0].classId;
    this.pending.slots.class_name = list[0].className;
    this._renderStudentResult();
  };

  ComateSkillChat.prototype._renderStudentResult = function () {
    var s = this.pending.slots;
    var course = s.course_name || this.session.courseName;
    this._appendBotText('已为你查询到' + s.student_name + '在《' + course + '》下的学情（全部时间）。');
    this._appendBotHtml(cardStats({
      tab: 'student',
      title: s.student_name + ' · 学生学情',
      scope: s.class_name + ' · 《' + course + '》',
      timeLabel: '全部时间',
      detailHref: 'index.html#scope',
      kpis: [
        { label: '任务完成数', value: '17', rate: '完成率 43.0%', tone: 'blue' },
        { label: '测验参与数', value: '6', tone: 'violet' },
        { label: '考试参与数', value: '5', tone: 'indigo' }
      ],
      extras: [
        { label: '任务整体完成率', value: '43.0%' },
        { label: '课程完成率', value: '54.5%' },
        { label: '测验平均得分率', value: '27.0%' },
        { label: '考试平均得分率', value: '3.2%' }
      ],
      dist: {
        title: '任务完成情况',
        items: [
          { label: '全部任务', value: 40, unit: '个' },
          { label: '已完成', value: 17, unit: '个' },
          { label: '进行中', value: 1, unit: '个' },
          { label: '逾期待完成', value: 22, unit: '个' }
        ]
      },
      knowledge: [
        { name: '课件学习', mastery: 100, level: 'high' },
        { name: '教案练习', mastery: 100, level: 'high' },
        { name: '课中测验', mastery: 0, level: 'low' },
        { name: '视频观看', mastery: 20, level: 'low' }
      ]
    }));
    this.pending = null;
  };

  // —— Class ——
  ComateSkillChat.prototype._flowClass = function (text) {
    this.pending.slots.course_id = this.session.courseId;
    this.pending.slots.course_name = extractCourseName(text) || this.session.courseName;
    var className = extractClassName(text);
    if (!className) {
      this._askSlot('class_name', '要查询哪个班级的学情？', CLASSES.map(function (c) {
        return { label: c.name, value: c.name };
      }));
      return;
    }
    this.pending.slots.class_name = className;
    this._flowClassContinue();
  };

  ComateSkillChat.prototype._flowClassContinue = function () {
    var name = this.pending.slots.class_name;
    if (this.pending.slotKey === 'class_name') name = this.pending.slots.class_name;
    var list = findClassesByName(name);
    if (!list.length) {
      // soft match 45班
      list = CLASSES.filter(function (c) { return c.name.indexOf('45') >= 0 || name.indexOf(c.name) >= 0; });
    }
    if (list.length > 1) {
      this._appendBotHtml(cardDisambiguate('找到多个班级，请选择：', list.map(function (c) {
        return { id: c.id, label: c.name, subtitle: '人工智能通识课程' };
      }), 'class'));
      return;
    }
    if (list.length === 1) {
      this.pending.slots.class_id = list[0].id;
      this.pending.slots.class_name = list[0].name;
    }
    this._renderClassResult();
  };

  ComateSkillChat.prototype._renderClassResult = function () {
    var s = this.pending.slots;
    var course = s.course_name || this.session.courseName;
    var cn = s.class_name || '班级';
    this._appendBotText('已为你查询到「' + cn + '」在《' + course + '》下的班级学情（全部时间）。');
    this._appendBotHtml(cardStats({
      tab: 'class',
      title: '「' + cn + '」班级学情',
      scope: '《' + course + '》',
      timeLabel: '全部时间',
      detailHref: 'index.html#scope',
      kpis: [
        { label: '应参与人数', value: '45', tone: 'blue' },
        { label: '参与学生人数', value: '38', rate: '参加率 84.4%', tone: 'violet' },
        { label: '已发布任务', value: '40', tone: 'sky' },
        { label: '已发布考试', value: '18', tone: 'indigo' }
      ],
      extras: [
        { label: '课程资源', value: '11' },
        { label: '独立实验', value: '11' },
        { label: '课程总进度', value: '57.9%' },
        { label: '班级平均完成率', value: '67%' }
      ],
      dist: {
        title: '测验/考试得分率分布',
        items: [
          { label: '0%–59%', value: 18 },
          { label: '60%–74%', value: 9 },
          { label: '75%–89%', value: 7 },
          { label: '90%–100%', value: 4 }
        ]
      },
      knowledge: [
        { name: '表格函数', mastery: 71, level: 'high' },
        { name: '数据分析', mastery: 48, level: 'mid' },
        { name: 'AI 应用实践', mastery: 36, level: 'low' }
      ]
    }));
    this.pending = null;
  };

  // —— Task ——
  ComateSkillChat.prototype._flowTask = function (text) {
    this.pending.slots.course_id = this.session.courseId;
    this.pending.slots.course_name = extractCourseName(text) || this.session.courseName;
    var className = extractClassName(text);
    if (className) this.pending.slots.class_name = className;
    var taskName = extractTaskName(text);
    if (!taskName) {
      this._askSlot('task_name', '要查询哪个任务 / 测验？', TASKS.map(function (t) {
        return { label: t.name, value: t.name, meta: t.type };
      }));
      return;
    }
    this.pending.slots.task_name = taskName;
    this._flowTaskContinue();
  };

  ComateSkillChat.prototype._flowTaskContinue = function () {
    var name = this.pending.slots.task_name;
    var list = findTasksByName(name);
    if (!list.length) {
      this._appendBotText('未找到任务「' + name + '」。');
      this.pending = null;
      return;
    }
    if (list.length > 1) {
      this._appendBotHtml(cardDisambiguate('找到多个任务，请选择：', list.map(function (t) {
        return { id: t.id, label: t.name, subtitle: t.type };
      }), 'task'));
      return;
    }
    this.pending.slots.task_id = list[0].id;
    this.pending.slots.task_name = list[0].name;
    this.pending.slots.task_type = list[0].type;
    this._renderTaskResult();
  };

  ComateSkillChat.prototype._renderTaskResult = function () {
    var s = this.pending.slots;
    var course = s.course_name || this.session.courseName;
    var scope = s.class_name ? s.class_name + ' · ' : '';
    this._appendBotText('已为你查询到任务「' + s.task_name + '」的学情报告（全部时间）。');
    this._appendBotHtml(cardStats({
      tab: 'task',
      title: '「' + s.task_name + '」任务报告',
      scope: scope + '《' + course + '》 · ' + (s.task_type || '任务'),
      timeLabel: '全部时间',
      detailHref: 'index.html#scope',
      kpis: [
        { label: '应参与人数', value: '45', tone: 'blue' },
        { label: '已完成人数', value: '32', rate: '完成率 71.1%', tone: 'violet' },
        { label: '未完成人数', value: '13', tone: 'sky' }
      ],
      extras: [
        { label: '平均分', value: '75.2' },
        { label: '及格率', value: '78%' }
      ],
      dist: {
        title: '得分率分布',
        items: [
          { label: '0%–59%', value: 10 },
          { label: '60%–74%', value: 12 },
          { label: '75%–89%', value: 14 },
          { label: '90%–100%', value: 9 }
        ]
      },
      knowledge: [
        { name: '核心操作步骤', mastery: 74, level: 'high' },
        { name: '易错考点', mastery: 41, level: 'low' }
      ]
    }));
    this.pending = null;
  };

  // —— 综合成绩分析 ——
  ComateSkillChat.prototype._flowGrade = function (text) {
    var courseName = extractCourseName(text) || this.session.courseName;
    this.pending.slots.course_name = courseName;
    this.pending.slots.course_id = this.session.courseId;
    this.pending.slots.exam_ids = extractExamIds(text || '');
    this.pending.status = 'need_exam_select';
    this._askExamPick();
  };

  ComateSkillChat.prototype._flowGradeContinue = function () {
    // 手输课程名等扩展位暂不处理，直接回到选考试
    this._askExamPick();
  };

  ComateSkillChat.prototype._askExamPick = function () {
    var selected = this.pending.slots.exam_ids || [];
    this.pending.status = 'need_exam_select';
    this._appendBotText('请选择要纳入分析的考试 / 测验（可多选），我会给出表现较好 / 较弱的学生，以及薄弱知识点。');
    this._appendBotHtml(cardExamPick(
      '基于《' + (this.pending.slots.course_name || this.session.courseName) + '》综合分析',
      EXAMS,
      selected
    ));
  };

  ComateSkillChat.prototype._toggleExam = function (examId, btnEl) {
    if (!this.pending || this.pending.skill !== 'analyze_grade') return;
    if (!this.pending.slots.exam_ids) this.pending.slots.exam_ids = [];
    var ids = this.pending.slots.exam_ids;
    var idx = ids.indexOf(examId);
    if (idx >= 0) ids.splice(idx, 1);
    else ids.push(examId);
    if (btnEl) {
      var on = ids.indexOf(examId) >= 0;
      btnEl.classList.toggle('is-on', on);
      var check = btnEl.querySelector('.skill-exam-check');
      if (check) check.textContent = on ? '✓' : '';
    }
  };

  ComateSkillChat.prototype._selectAllExams = function () {
    if (!this.pending || this.pending.skill !== 'analyze_grade') return;
    this.pending.slots.exam_ids = EXAMS.map(function (ex) { return ex.id; });
    var card = this.chatEl.querySelector('.skill-card-exam-pick:last-of-type');
    if (card) {
      card.querySelectorAll('.skill-exam-item').forEach(function (el) {
        el.classList.add('is-on');
        var check = el.querySelector('.skill-exam-check');
        if (check) check.textContent = '✓';
      });
    }
  };

  ComateSkillChat.prototype._confirmExamSelection = function () {
    if (!this.pending || this.pending.skill !== 'analyze_grade') return;
    var ids = this.pending.slots.exam_ids || [];
    if (!ids.length) {
      this.toastFn('请至少选择一场考试 / 测验');
      return;
    }
    var names = EXAMS.filter(function (ex) { return ids.indexOf(ex.id) >= 0; }).map(function (ex) { return ex.name; });
    this._appendUser('已选：' + names.join('、'));
    this._renderGradeResult();
  };

  ComateSkillChat.prototype._flowQuiz = function (text) {
    var t = text || '';
    var courseName = extractCourseName(t);
    if (courseName) {
      var hit = MY_COURSES.filter(function (c) { return c.name === courseName; })[0];
      this.pending.slots.source_type = 'course';
      this.pending.slots.course_id = hit ? hit.id : 'c_123';
      this.pending.slots.course_name = courseName;
      this.pending.slots.source_label = '课程《' + courseName + '》';
      this._askQuizConfig();
      return;
    }
    if (/上传|文档|\.pdf|\.docx?|\.pptx?/i.test(t)) {
      var m = t.match(/[《「]?([^》」\s]+\.(?:pdf|docx?|pptx?))[》」]?/i);
      if (m) {
        this._onQuizUploadFile(m[1]);
        return;
      }
      this.pending.slots.source_type = 'upload';
      this.pending.status = 'need_upload';
      this._appendBotHtml(cardQuizUpload());
      return;
    }
    if (/资源|课件|讲义/.test(t)) {
      this._onQuizSource('resource');
      return;
    }
    this.pending.status = 'need_source';
    this._appendBotHtml(cardQuizSource());
  };

  ComateSkillChat.prototype._flowQuizContinue = function () {
    if (!this.pending) return;
    if (this.pending.slots.source_type === 'course' && !this.pending.slots.course_name) {
      this._askCourseForQuiz();
      return;
    }
    if (!this.pending.slots.count || !this.pending.slots.qtypes || !this.pending.slots.qtypes.length) {
      this._askQuizConfig();
      return;
    }
    this._generateQuiz();
  };

  ComateSkillChat.prototype._onQuizSource = function (source) {
    if (!this.pending || this.pending.skill !== 'generate_quiz') {
      this.pending = { skill: 'generate_quiz', text: '', slots: {} };
    }
    var labelMap = { course: '选择一门课程', resource: '选择一个课程资源', upload: '选择文档' };
    this._appendUser(labelMap[source] || source);
    this.pending.slots.source_type = source;
    if (source === 'course') {
      this._askCourseForQuiz();
    } else if (source === 'resource') {
      this._askResourceForQuiz();
    } else {
      this.pending.status = 'need_upload';
      this._appendBotHtml(cardQuizUpload());
    }
  };

  ComateSkillChat.prototype._askCourseForQuiz = function () {
    this.pending.status = 'need_disambig';
    var list = MY_COURSES.map(function (c) {
      return { id: c.id, label: c.name, subtitle: '我的课程' };
    });
    this._appendBotHtml(cardDisambiguate('请选择一门课程作为出题来源：', list, 'course'));
  };

  ComateSkillChat.prototype._askResourceForQuiz = function () {
    this.pending.status = 'need_disambig';
    var list = COURSE_RESOURCES.map(function (r) {
      return { id: r.id, label: r.name, subtitle: r.type + ' · ' + r.courseName };
    });
    this._appendBotHtml(cardDisambiguate('请选择一个课程资源：', list, 'resource'));
  };

  ComateSkillChat.prototype._onQuizUploadFile = function (fileName, sourceKind, cloudId) {
    if (!this.pending || this.pending.skill !== 'generate_quiz') {
      this.pending = { skill: 'generate_quiz', text: '', slots: {} };
    }
    var name = (fileName || '').trim() || '机器学习讲义（示例）.pdf';
    var kind = sourceKind || 'local';
    if (kind === 'local' && !/\.(pdf|docx?|pptx?|xlsx?|otl)$/i.test(name)) name = name + '.pdf';
    this.pending.slots.source_type = kind === 'cloud' ? 'cloud' : 'upload';
    this.pending.slots.file_name = name;
    if (cloudId) this.pending.slots.cloud_id = cloudId;
    this.pending.slots.source_label = kind === 'cloud'
      ? '云文档「' + name + '」'
      : '本地文档「' + name + '」';
    this.pending.status = null;
    this._appendBotText('已选择' + (kind === 'cloud' ? '云文档' : '本地文档') + '「' + name + '」，接下来确认出题设置。');
    this._askQuizConfig();
  };

  ComateSkillChat.prototype._askQuizConfig = function () {
    if (!this.pending) return;
    this.pending.status = 'need_config';
    this.pending.slots.count = this.pending.slots.count || null;
    this.pending.slots.qtypes = this.pending.slots.qtypes || [];
    this._appendBotHtml(cardQuizConfig(this.pending.slots.source_label || '已选内容', this.pending.slots.qtypes));
  };

  ComateSkillChat.prototype._onQuizCount = function (value, fromCustom) {
    if (!this.pending || this.pending.skill !== 'generate_quiz') return;
    var count = clampQuizCount(value);
    if (count == null) {
      this.toastFn('请输入 1-100 的题目数量');
      return;
    }
    if (fromCustom && parseInt(value, 10) > 100) {
      this.toastFn('题目数量不可超过 100，已按 100 题处理');
    }
    this._appendUser(count + ' 题');
    this.pending.slots.count = count;
    this.toastFn('已设置 ' + count + ' 题，请选择题型后点击「开始生成」');
  };

  ComateSkillChat.prototype._onQuizQtypeToggle = function (value, btnEl) {
    if (!this.pending || this.pending.skill !== 'generate_quiz') return;
    var qtype = normalizeQuizType(value);
    if (!qtype) return;
    if (!this.pending.slots.qtypes) this.pending.slots.qtypes = [];
    var list = this.pending.slots.qtypes;
    var idx = list.indexOf(qtype);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(qtype);
    // keep stable order
    this.pending.slots.qtypes = QUIZ_TYPE_ORDER.filter(function (t) { return list.indexOf(t) >= 0; });
    if (btnEl) btnEl.classList.toggle('is-on', this.pending.slots.qtypes.indexOf(qtype) >= 0);
  };

  ComateSkillChat.prototype._tryGenerateQuiz = function () {
    if (!this.pending || this.pending.skill !== 'generate_quiz') return;
    if (!this.pending.slots.count) {
      this.toastFn('请先设置题目数量（1-100）');
      return;
    }
    if (!this.pending.slots.qtypes || !this.pending.slots.qtypes.length) {
      this.toastFn('请至少选择一种题型');
      return;
    }
    this._appendUser('开始生成：' + this.pending.slots.count + ' 题 · ' + formatQuizTypes(this.pending.slots.qtypes));
    this._generateQuiz();
  };

  ComateSkillChat.prototype._parseQuizConfigText = function (raw) {
    if (!this.pending) return;
    var countMatch = raw.match(/(\d+)\s*题/) || raw.match(/^(\d+)$/);
    if (countMatch) {
      var rawCount = parseInt(countMatch[1], 10);
      if (rawCount > 100) this.toastFn('题目数量不可超过 100，已按 100 题处理');
      this.pending.slots.count = clampQuizCount(rawCount);
    }
    var types = parseQuizTypesFromText(raw);
    if (types.length) this.pending.slots.qtypes = types;

    if (/开始|生成|出题/.test(raw) || (this.pending.slots.count && this.pending.slots.qtypes && this.pending.slots.qtypes.length)) {
      if (!this.pending.slots.count) {
        this._appendBotText('请补充题目数量（1-100）。');
        return;
      }
      if (!this.pending.slots.qtypes || !this.pending.slots.qtypes.length) {
        this._appendBotText('请选择题型：可多选单选、多选、判断、简答题。');
        return;
      }
      this._generateQuiz();
      return;
    }

    this._appendBotText('可设置数量与题型（支持多选），然后点击「开始生成」。例如：「出 12 道单选和判断题」');
  };

  ComateSkillChat.prototype._generateQuiz = function () {
    if (!this.pending) return;
    var count = clampQuizCount(this.pending.slots.count) || 10;
    var qtypes = (this.pending.slots.qtypes && this.pending.slots.qtypes.length)
      ? this.pending.slots.qtypes.slice()
      : ['单选题'];
    var qtypeLabel = formatQuizTypes(qtypes);
    var sourceLabel = this.pending.slots.source_label || '已选内容';
    this.pending.status = null;
    this._appendBotText('正在基于「' + sourceLabel + '」生成 ' + count + ' 道题目（' + qtypeLabel + '），请稍候…');
    var questions = pickQuestionsByTypes(count, qtypes);
    var self = this;
    window.setTimeout(function () {
      self.lastQuiz = {
        sourceLabel: sourceLabel,
        qtype: qtypeLabel,
        qtypes: qtypes,
        questions: questions
      };
      self._emitHistory({
        agent: 'quiz',
        title: '出题 · ' + (sourceLabel || '智能出题').replace(/^[「」]|[「」]$/g, '').slice(0, 16),
        prompt: '基于' + sourceLabel + '生成' + count + '道' + qtypeLabel,
        ts: Date.now()
      });
      self._appendBotText('题目已生成：共 ' + questions.length + ' 道（' + qtypeLabel + '）。可保存到校本题库，或下载为本地文档。');
      self._appendBotHtml(cardQuizResult({
        sourceLabel: sourceLabel,
        qtypeLabel: qtypeLabel,
        questions: questions
      }));
      self.pending = null;
    }, 650);
  };

  ComateSkillChat.prototype._saveQuizToBank = function () {
    if (!this.lastQuiz || !this.lastQuiz.questions || !this.lastQuiz.questions.length) {
      this.toastFn('暂无可保存的题目，请先生成');
      return;
    }
    var n = this.lastQuiz.questions.length;
    this._appendBotText('已将 ' + n + ' 道题目保存到校本题库（原型示意）。');
    this._appendBotHtml(cardResult(
      '已保存到校本题库',
      ['题目数：' + n, '来源：' + this.lastQuiz.sourceLabel, '题型：' + this.lastQuiz.qtype],
      '打开校本题库',
      'index.html#scope'
    ));
    this.toastFn('已保存到校本题库');
  };

  ComateSkillChat.prototype._downloadQuizDoc = function () {
    if (!this.lastQuiz || !this.lastQuiz.questions || !this.lastQuiz.questions.length) {
      this.toastFn('暂无可下载的题目，请先生成');
      return;
    }
    var lines = [];
    lines.push('AI 出题助手 · 题目导出');
    lines.push('来源：' + this.lastQuiz.sourceLabel);
    lines.push('题型：' + this.lastQuiz.qtype);
    lines.push('生成时间：' + new Date().toLocaleString());
    lines.push('');
    this.lastQuiz.questions.forEach(function (q, idx) {
      lines.push((idx + 1) + '. 【' + q.type + '】' + q.stem);
      (q.options || []).forEach(function (o) { lines.push('   ' + o); });
      lines.push('   参考答案：' + q.answer);
      lines.push('');
    });
    var blob = new Blob([lines.join('\r\n')], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'AI出题助手-题目导出.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.toastFn('已下载本地文档');
    this._appendBotText('已为你下载本地文档「AI出题助手-题目导出.txt」。');
  };

  ComateSkillChat.prototype._renderGradeResult = function () {
    var s = this.pending.slots;
    var course = s.course_name || this.session.courseName;
    var ids = s.exam_ids || [];
    var exams = EXAMS.filter(function (ex) { return ids.indexOf(ex.id) >= 0; });
    var examLabel = exams.map(function (ex) { return ex.name; }).join('、');
    this._appendBotText('已基于「' + examLabel + '」完成《' + course + '》综合成绩分析。');
    this._appendBotHtml(cardGradeAnalysis({
      title: '综合成绩分析',
      scope: '《' + course + '》 · ' + exams.length + ' 场考试/测验',
      timeLabel: examLabel.length > 18 ? exams.length + ' 场已选' : examLabel,
      detailHref: 'index.html#scope',
      kpis: [
        { label: '分析考试数', value: String(exams.length), tone: 'blue' },
        { label: '参考学生', value: '45', tone: 'violet' },
        { label: '综合均分', value: '72.6', tone: 'indigo' },
        { label: '及格率', value: '78%', rate: '优秀率 16%', tone: 'sky' }
      ],
      topStudents: [
        { name: '张三', className: '演示教师的1班', score: '94.5' },
        { name: '王敏', className: '2024春1班', score: '91.2' },
        { name: '李华', className: '45班', score: '88.0' }
      ],
      weakStudents: [
        { name: '演示教师', className: '演示教师的1班', score: '41.3' },
        { name: '赵磊', className: '45班', score: '46.8' },
        { name: '陈雪', className: '2024春1班', score: '52.1' }
      ],
      knowledge: [
        { name: '神经网络结构', mastery: 28, level: 'low' },
        { name: '伦理与安全', mastery: 35, level: 'low' },
        { name: '特征工程', mastery: 47, level: 'mid' },
        { name: '机器学习基础', mastery: 69, level: 'mid' }
      ],
      insight: '建议：对表现较弱的 3 名学生推送薄弱知识点巩固练习；班级可补「神经网络结构」「伦理与安全」专题课。'
    }));
    this.pending = null;
  };

  global.ComateSkillChat = ComateSkillChat;
})(window);
