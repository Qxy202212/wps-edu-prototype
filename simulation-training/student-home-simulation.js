(function () {
  'use strict';

  const simulation = window.WPSStudentSimulation;
  const item = simulation && simulation.featuredPendingCase();
  const taskSlot = document.querySelector('[data-simulation-task-slot]');
  const notices = document.querySelector('.notice-list');
  if (!item || !taskSlot || !notices) return;

  function span(className, text) {
    const node = document.createElement('span');
    node.className = className;
    node.textContent = text;
    return node;
  }

  const task = document.createElement('a');
  task.className = 'todo-card simulation';
  task.href = simulation.detailHref(item.id);
  task.title = item.name;
  task.append(
    span('todo-type', '仿真案例'),
    span('todo-title', item.name),
    span('todo-course', simulation.courseName + ' · ' + (item.started ? '进行中' : '未开始'))
  );
  taskSlot.replaceWith(task);

  const notice = document.createElement('a');
  notice.className = 'notice-item simulation';
  notice.href = 'notice-announcement-drawer.html?notice=' + encodeURIComponent(simulation.noticeId(item.id));
  notice.title = '仿真案例《' + item.name + '》待提交';
  const message = document.createElement('span');
  message.append(
    span('notice-title', notice.title),
    span('notice-meta', '任务通知　' + simulation.courseName + '　开放 ' + item.start)
  );
  notice.append(span('notice-tag', '任务通知'), message);
  notices.append(notice);
})();
