(function () {
  'use strict';

  const cases = [
    { id: '360-review', name: '360 干部环评', requirement: '验证重复发起不新增任务', start: '2026-11-20 10:58', end: '2026-12-11 23:36', publisher: '讲师甲', source: '案例库', limit: '3', used: 1, window: 'ended', submit: 'yes', started: true, score: 86 },
    { id: 'approval-automation', name: '轻审批业务流程自动化开发', requirement: '按金额分派审批路线', start: '2026-11-06 14:42', end: '2026-11-26 14:42', publisher: '讲师甲', source: '案例库', limit: '不限', used: 1, window: 'ended', submit: 'yes', started: true, score: 92 },
    { id: 'knowledge-service', name: '基于智能知识库的客服智能体开发', requirement: '引用出处并识别转人工', start: '2026-11-04 17:29', end: '2026-11-07 17:34', publisher: '讲师甲', source: '课程内', limit: '不限', used: 0, window: 'ended', submit: 'no', started: false, score: null },
    { id: 'inventory-check', name: '库存盘点一致性校验与准确率评估', requirement: '按物料和库位核对账实', start: '2026-11-03 15:14', end: '-', publisher: '讲师甲', source: '案例库', limit: '不限', used: 0, window: 'ongoing', submit: 'no', started: true, score: null },
    { id: 'thesis-quality', name: '毕业设计质量检查官', requirement: '提交可复核的检查清单', start: '2026-10-15 17:50', end: '-', publisher: '讲师乙', source: '案例库', limit: '不限', used: 0, window: 'ongoing', submit: 'no', started: false, score: null },
    { id: 'contract-extraction', name: '标书与合同要素抽取智能体开发', requirement: '保留原文出处并标记冲突', start: '2026-10-15 17:50', end: '-', publisher: '讲师甲', source: '课程内', limit: '不限', used: 1, window: 'ongoing', submit: 'yes', started: true, score: null },
    { id: 'ticket-risk', name: '服务工单风险预警与协同催办', requirement: '同级预警不重复催办', start: '2026-10-15 17:50', end: '-', publisher: '讲师乙', source: '案例库', limit: '不限', used: 0, window: 'ongoing', submit: 'no', started: false, score: null },
    { id: 'recruitment-workflow', name: '招聘业务全流程智能协同管理', requirement: '候选人结论由招聘人员确认', start: '2026-10-15 17:50', end: '-', publisher: '讲师甲', source: '案例库', limit: '不限', used: 1, window: 'ongoing', submit: 'yes', started: true, score: 89 }
  ].map(item => Object.freeze(item));

  const courseName = '计算机应用基础';

  function gradeListFilters(search) {
    const source = new URLSearchParams(search);
    const filters = new URLSearchParams();
    const status = source.get('status');
    const submit = source.get('submit');
    const name = (source.get('q') || '').trim();
    if (status === 'ongoing' || status === 'ended') filters.set('status', status);
    if (submit === 'yes' || submit === 'no') filters.set('submit', submit);
    if (name) filters.set('q', name);
    return filters;
  }

  function gradeListHref(search) {
    const filters = gradeListFilters(search).toString();
    return filters ? 'student-simulation-list.html?' + filters : 'student-simulation-list.html';
  }

  function teacherPreview(search, origin) {
    const source = new URLSearchParams(search);
    const context = new URLSearchParams();
    for (const key of ['course', 'archived']) {
      if (source.get(key)) context.set(key, source.get(key));
    }
    const preview = new URLSearchParams({ from: 'teacher' });
    for (const [key, value] of context) preview.set(key, value);
    const listHref = 'student-simulation-list.html?' + preview;
    const title = context.get('course') || courseName;
    if (!context.has('course')) {
      context.set('course', title);
      if (!context.has('archived')) context.set('archived', '0');
    }
    const managementHref = 'simulation-case-list.html?' + context;
    const returnTo = origin || source.get('origin');
    const courseQuery = new URLSearchParams(context);
    if (returnTo === 'course' && source.get('simulation') === '360-review') {
      preview.set('simulation', '360-review');
      courseQuery.set('simulation', '360-review');
    }
    const courseHref = 'course-learning.html?' + courseQuery;
    if (returnTo === 'course' || returnTo === 'management') preview.set('origin', returnTo);

    return {
      title,
      listHref,
      courseHref,
      sectionHref: sectionId => courseHref + '&section=' + encodeURIComponent(sectionId),
      managementHref,
      listBackHref: source.has('course') ? courseHref : 'teacher-home.html',
      detailBackHref: returnTo === 'course' ? courseHref : (returnTo === 'management' ? managementHref : listHref),
      detailHref: (id, resourceId) => {
        const query = new URLSearchParams([['id', id], ...preview]);
        if (resourceId) query.set('resource', resourceId);
        return 'student-simulation-detail.html?' + query;
      },
      workspaceHref: (id, fromList, resourceId) => {
        const query = new URLSearchParams([...preview, ['case', id]]);
        if (resourceId) query.set('resource', resourceId);
        if (fromList) query.set('back', 'case-list');
        return 'training-workspace.html?' + query;
      }
    };
  }

  window.WPSStudentSimulation = Object.freeze({
    cases: Object.freeze(cases),
    courseName,
    teacherPreview,
    featuredPendingCase: () => cases.find(item => item.window === 'ongoing' && item.submit === 'no'),
    detailHref: id => 'student-simulation-detail.html?id=' + encodeURIComponent(id),
    gradeHref: (id, search) => {
      const query = gradeListFilters(search);
      query.set('id', id);
      return 'student-simulation-grade.html?' + query;
    },
    gradeListHref,
    gradeListFilters,
    noticeId: id => 'simulation-' + id
  });
})();
