(function () {
  "use strict";

  // The writer's HTML comes only from this editor. Clipboard input is plain text.
  var icons = {
    undo: '<path d="M7 3.5 3 7l4 3.5M3 7h8a4.5 4.5 0 0 1 0 9h-1"/>',
    redo: '<path d="m13 3.5 4 3.5-4 3.5M17 7H9a4.5 4.5 0 0 0 0 9h1"/>',
    clear: '<path d="m8 15-4-4a1 1 0 0 1 0-1.5l6.5-6.5a1 1 0 0 1 1.5 0l4 4a1 1 0 0 1 0 1.5L9.5 15H8Zm-1.5-8 6.5 6.5M9 15h8"/>',
    bold: '<path d="M7 16V4h4a3 3 0 0 1 0 6H7m4 0h1a3 3 0 0 1 0 6H7"/>',
    italic: '<path d="M9 4h6M5 16h6M12 4 8 16"/>',
    underline: '<path d="M6 4v6a4 4 0 0 0 8 0V4M5 17h10"/>',
    strike: '<path d="M14 5.5C12 3 6 3.5 6 7c0 3 8 2 8 6.5 0 3.5-6 4-9 1.5M3 10h14"/>',
    highlight: '<path d="m5 11 7-7 4 4-7 7H5v-4Zm3-3 4 4M3 17h14"/>',
    color: '<path d="m5.5 13 4-9h1l4 9m-7.5-3h6M3 17h14"/>',
    left: '<path d="M3 4h14M3 8h9M3 12h14M3 16h9"/>',
    center: '<path d="M3 4h14M5.5 8h9M3 12h14M5.5 16h9"/>',
    right: '<path d="M3 4h14M8 8h9M3 12h14M8 16h9"/>',
    full: '<path d="M3 4h14M3 8h14M3 12h14M3 16h14"/>',
    bullets: '<path d="M8 4h9M8 10h9M8 16h9M3 4h.5M3 10h.5M3 16h.5"/>',
    numbering: '<path d="M8 5h9M8 14h9M3 4l1-1v4M2.5 12.5c2-2 4 0 2 2l-2 2H5"/>',
    indent: '<path d="M3 4h14M9 8h8M9 12h8M3 16h14M3 8l2.5 2L3 12"/>',
    outdent: '<path d="M3 4h14M9 8h8M9 12h8M3 16h14M5.5 8 3 10l2.5 2"/>',
    table: '<rect x="3" y="4" width="14" height="12" rx="1"/><path d="M3 8h14M3 12h14M8 4v12m4-12v12"/>'
  };
  var configs = {
    font: { label: "字体", command: "fontName", values: [["SimSun", "宋体"], ["Microsoft YaHei", "微软雅黑"], ["KaiTi", "楷体"], ["Arial", "Arial"]] },
    size: { label: "字号", command: "fontSize", values: [["2", "10"], ["3", "12"], ["4", "14"], ["5", "18"], ["6", "24"]], initial: "3" },
    style: { label: "段落样式", command: "formatBlock", values: [["div", "正文"], ["h1", "标题 1"], ["h2", "标题 2"]] }
  };
  var activeCommands = ["bold", "italic", "underline", "strikeThrough", "justifyLeft", "justifyCenter", "justifyRight", "justifyFull", "insertUnorderedList", "insertOrderedList"];

  function button(icon, label, cmd, value, text) {
    var pressed = activeCommands.indexOf(cmd) >= 0 ? ' aria-pressed="false"' : "";
    var tone = icon === "color" ? "color" : icon === "highlight" ? "marker" : icon === "table" ? "insert" : "";
    return '<button type="button" class="web-office__tool' + (tone ? " web-office__tool--" + tone : "") +
      '" aria-label="' + label + '" title="' + label + '" data-office-command="' + cmd + '"' +
      (value ? ' data-value="' + value + '"' : "") + pressed + '>' +
      '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      icons[icon] + '</svg>' + (text || "") + '</button>';
  }

  function select(kind) {
    var config = configs[kind];
    return '<select class="web-office__select web-office__' + kind + '" aria-label="' + config.label + '" title="' + config.label + '" data-office-option="' + kind + '">' +
      config.values.map(function (item) {
        return '<option value="' + item[0] + '"' + (item[0] === config.initial ? ' selected' : '') + '>' + item[1] + '</option>';
      }).join("") + '</select>';
  }

  function toolbarHtml() {
    var groups = [
      button("undo", "撤销", "undo") + button("redo", "重做", "redo") + button("clear", "清除格式", "removeFormat"),
      select("font") + select("size"),
      button("bold", "加粗", "bold") + button("italic", "斜体", "italic") + button("underline", "下划线", "underline") +
        button("strike", "删除线", "strikeThrough") + button("highlight", "黄色高亮", "hiliteColor", "#fff2a8") +
        button("color", "蓝色文字", "foreColor", "#1e5fc7"),
      select("style"),
      button("left", "左对齐", "justifyLeft") + button("center", "居中", "justifyCenter") +
        button("right", "右对齐", "justifyRight") + button("full", "两端对齐", "justifyFull"),
      button("bullets", "项目符号", "insertUnorderedList") + button("numbering", "编号列表", "insertOrderedList") +
        button("outdent", "减少缩进", "outdent") + button("indent", "增加缩进", "indent"),
      button("table", "插入 2 行 3 列表格", "table", "", "插入表格")
    ];
    return groups.map(function (group) { return '<div class="web-office__group">' + group + '</div>'; }).join("");
  }

  function seedPaper(paper, draft, material) {
    var lines = (draft || "").split(/\r?\n/);
    lines.forEach(function (line, i) {
      var tag = material && i === 0 && line ? "h1" : material && /^[一二三四五六七八九十]+、/.test(line) ? "h2" : "div";
      var block = document.createElement(tag);
      if (line) block.textContent = line;
      else block.append(document.createElement("br"));
      paper.append(block);
    });
  }

  function mountWriter(root, file, readOnly) {
    root.innerHTML = '<div class="web-office" aria-label="文字编辑器">' +
      '<div class="web-office__toolbar" role="group" aria-label="文字格式工具">' + toolbarHtml() + '</div>' +
      '<div class="web-office__surface"><div class="web-office__paper" data-draft data-office-writer role="textbox" aria-label="文档正文" aria-multiline="true" spellcheck="false" tabindex="0"></div></div>' +
      '<div class="web-office__status"><span data-office-count></span><select class="web-office__select" data-office-zoom aria-label="文档缩放比例" title="文档缩放比例"><option value=".75">75%</option><option value="1" selected>100%</option><option value="1.25">125%</option></select></div></div>';

    var paper = root.querySelector("[data-office-writer]");
    var toolbar = root.querySelector(".web-office__toolbar");
    var count = root.querySelector("[data-office-count]");
    paper.contentEditable = readOnly ? "false" : "true";
    if (readOnly) {
      paper.setAttribute("aria-readonly", "true");
      toolbar.querySelectorAll("button, select").forEach(function (control) { control.disabled = true; });
    }
    if (file.draftHtml != null) paper.innerHTML = file.draftHtml;
    else seedPaper(paper, file.draft, file.origin === "material");

    function updateCount() {
      count.textContent = (readOnly ? "只读　·　" : "") + "字数：" + Array.from(paper.textContent.replace(/\s/g, "")).length;
    }
    bindRichText(paper, toolbar);
    paper.addEventListener("input", updateCount);
    root.querySelector("[data-office-zoom]").addEventListener("change", function () {
      paper.style.setProperty("--paper-zoom", this.value);
    });
    updateCount();
  }

  function bindRichText(paper, toolbar) {
    var savedRange = null;
    function rememberSelection() {
      if (!paper.isContentEditable) return;
      var selection = window.getSelection();
      if (!selection || !selection.rangeCount) return;
      var range = selection.getRangeAt(0);
      if (!paper.contains(range.commonAncestorContainer)) return;
      savedRange = range.cloneRange();
      toolbar.querySelectorAll("[aria-pressed]").forEach(function (item) {
        item.setAttribute("aria-pressed", String(document.queryCommandState(item.dataset.officeCommand)));
      });
      Object.keys(configs).forEach(function (key) {
        var picker = toolbar.querySelector('[data-office-option="' + key + '"]');
        if (!picker) return;
        var value = document.queryCommandValue(configs[key].command).replace(/["']/g, "").split(",")[0].trim();
        if (key === "style" && (value === "p" || !value)) value = "div";
        if (Array.from(picker.options).some(function (option) { return option.value.toLowerCase() === value.toLowerCase(); })) {
          Array.from(picker.options).forEach(function (option) { option.selected = option.value.toLowerCase() === value.toLowerCase(); });
        }
      });
    }

    function edit(command, value) {
      if (!paper.isContentEditable) return;
      var range = savedRange;
      paper.focus({ preventScroll: true });
      var selection = window.getSelection();
      if (!range || !paper.contains(range.commonAncestorContainer)) {
        range = document.createRange();
        range.selectNodeContents(paper);
        range.collapse(false);
      }
      selection.removeAllRanges();
      selection.addRange(range);
      var before = paper.innerHTML;
      if (command === "table") {
        document.execCommand("insertHTML", false, '<table><tbody><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table><div><br></div>');
      } else {
        document.execCommand(command, false, value || null);
      }
      if (paper.innerHTML !== before) paper.dispatchEvent(new Event("input", { bubbles: true }));
      rememberSelection();
    }

    ["pointerup", "keyup", "focusout", "input"].forEach(function (type) { paper.addEventListener(type, rememberSelection); });
    paper.addEventListener("paste", function (event) {
      event.preventDefault();
      var text = event.clipboardData && event.clipboardData.getData("text/plain");
      if (!text) return;
      rememberSelection();
      edit("insertText", text);
    });
    paper.addEventListener("drop", function (event) { event.preventDefault(); });
    toolbar.addEventListener("pointerdown", function (event) {
      if (event.target.closest("[data-office-command]")) event.preventDefault();
    });
    toolbar.addEventListener("click", function (event) {
      var control = event.target.closest("[data-office-command]");
      if (control) edit(control.dataset.officeCommand, control.dataset.value);
    });
    toolbar.addEventListener("change", function (event) {
      var config = configs[event.target.dataset.officeOption];
      if (config) edit(config.command, event.target.value);
    });
  }

  window.TrainingWebOffice = Object.freeze({ mountWriter: mountWriter });
}());
