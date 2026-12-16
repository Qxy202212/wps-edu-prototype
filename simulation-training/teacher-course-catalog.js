(function () {
  'use strict';

  const storageKey = 'wps.simulation-demo.course.ai-comprehensive.simulation-resources-v1';
  const draftSectionId = 'section-simulation-360';

  function create(caseHref) {
    const root = {
      id: 'root', title: '人工智能通识综合应用', depth: 1, status: 'draft',
      children: [
        { id: 'm1', title: '模块1 AI理论与基础', depth: 2, children: [
          { id: 'u1', title: '单元1 AI理论与基础', depth: 3, children: [
            { id: 's1', title: '第1节 人工智能概述', depth: 4, resources: [
              { id: 'r1', name: '人工智能概述', type: 'video', format: '视频', size: '98.52 MB', status: 'draft' },
              { id: 'r2', name: '人工智能概述', type: 'ppt', format: '课件', size: '28.1 MB', status: 'draft' }
            ] },
            { id: 's2', title: '第2节 机器学习入门', depth: 4, resources: [
              { id: 'r3', name: '机器学习基础概念', type: 'ppt', format: '课件', size: '18.5 MB', status: 'draft' },
              { id: 'r4', name: '神经网络入门视频', type: 'video', format: '视频', size: '180 MB', status: 'draft' }
            ] }
          ] },
          { id: 'u2', title: '单元2 AI伦理与安全', depth: 3, children: [
            { id: 's3', title: '第1节 AI伦理专题', depth: 4, resources: [
              { id: 'r5', name: 'AI伦理课件', type: 'ppt', format: '课件', size: '12.3 MB', status: 'draft' }
            ] }
          ] }
        ] },
        { id: 'm2', title: '模块2 人工智能应用实践', depth: 2, children: [
          { id: 'u3', title: '单元1 WPS AI 应用', depth: 3, children: [
            { id: 's4', title: '第1节 智能写作助手', depth: 4, resources: [
              { id: 'r6', name: 'WPS AI 写作助手实操', type: 'ppt', format: '课件', size: '8.6 MB', status: 'published' },
              { id: 'r7', name: '实操演示视频', type: 'video', format: '视频', size: '320 MB', status: 'draft' }
            ] }
          ] }
        ] }
      ]
    };

    const simulation = window.WPSSimulationCase;
    const catalog = simulation?.catalog || [];
    const availableCases = new Map(catalog.map(entry => [entry.id, entry]));
    const sections = root.children.flatMap(module => module.children.flatMap(unit => unit.children));
    const sectionById = new Map(sections.map(section => [section.id, section]));
    const saved = [];
    const showDraft = Boolean(simulation?.isCourseDraft());
    if (showDraft) {
      const resource = simulation.resource;
      root.children[1].children[0].children.push({
        id: draftSectionId, title: '第2节 企业流程自动化', depth: 4,
        resources: [{ ...resource, caseUrl: caseHref(resource.caseId, resource.id) }]
      });
    }

    function attach(sectionId, caseId) {
      const section = sectionById.get(sectionId);
      const entry = availableCases.get(caseId);
      if (!section || !entry || section.resources.some(resource => resource.caseId === caseId)) return false;
      const id = 'resource-sim-' + sectionId + '-' + caseId;
      section.resources.push({
        id, name: entry.title, type: 'simulation', format: '仿真案例', status: 'draft',
        simulationCase: true, caseId, caseUrl: caseHref(caseId, id)
      });
      saved.push({ sectionId, caseId });
      return true;
    }

    try {
      const records = JSON.parse(localStorage.getItem(storageKey) || '[{"caseId":"approval-automation","sectionId":"s1"},{"caseId":"360-review","sectionId":"s1"},{"caseId":"knowledge-service","sectionId":"s1"},{"caseId":"inventory-check","sectionId":"s1"},{"caseId":"thesis-quality","sectionId":"s1"}]');
      if (Array.isArray(records)) {
        for (const record of records) attach(record?.sectionId, record?.caseId);
      }
    } catch { /* The preset catalog is still available. */ }

    function save() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
        return true;
      } catch {
        return false;
      }
    }

    return { root, sections, catalog, showDraft, draftSectionId, attach, save };
  }

  window.WPSTeacherCourseCatalog = Object.freeze({ create });
})();
