(function () {
  'use strict';

  var availability = document.documentElement.getAttribute('data-gemini');

  function entry() {
    var actions = availability === 'ready' ?
      '<div class="test-actions">' +
      '<a class="btn btn-outline btn-sm" href="#essay-coach-c1">Đến Câu 1</a>' +
      '<a class="btn btn-outline btn-sm" href="#essay-coach-c2">Đến Câu 2</a>' +
      '</div>' :
      '<p class="questions-hint">Mở <strong>Mo-HSCA.cmd</strong> trên máy Windows để dùng Gemini với khóa đã lưu.</p>' +
      '<div class="test-actions">' +
      '<a class="btn btn-outline btn-sm" href="http://127.0.0.1:8787/#phong-viet">Mở Phòng viết trên máy</a>' +
      '<a class="btn btn-ghost btn-sm" href="https://github.com/hoanganh159271-rgb/hsca-ngu-van#gemini-4-hydrogen-tr%C3%AAn-m%C3%A1y-ch%E1%BB%A7-ri%C3%AAng">Hướng dẫn bật Gemini</a>' +
      '</div>';
    return '<section class="rubric-checklist" aria-label="Gemini 4 Hydrogen">' +
      '<h2 class="rubric-title">Gemini 4 Hydrogen</h2>' + actions + '</section>';
  }

  function panel(slot) {
    if (availability !== 'ready') return '';
    return '<details id="essay-coach-' + slot + '" class="essay-outline-box essay-coach" open>' +
      '<summary>Gemini 4 Hydrogen</summary>' +
      '<div class="essay-outline-body">' +
        '<p class="questions-hint">Khi bạn bấm một nút bên dưới, đề, ngữ liệu và bản nháp hiện tại được gửi tới Google. Yêu cầu có thể tính phí API.</p>' +
        '<div class="test-actions">' +
        '<button type="button" class="btn btn-outline btn-sm" data-coach-mode="grade">Chấm bản nháp</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-coach-mode="hint">Gợi ý tư duy</button>' +
        '</div><p class="questions-hint essay-coach-status" role="status"></p>' +
        '<div class="essay-coach-result"></div>' +
      '</div></details>';
  }

  function append(parent, tag, text) {
    var child = document.createElement(tag);
    child.textContent = text;
    parent.appendChild(child);
    return child;
  }

  function renderResult(target, result, mode) {
    var grade = mode === 'grade';
    var format = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });
    append(target, 'h3', grade ? 'Điểm tham khảo: ' + format.format(result.total) + ' / ' + format.format(result.maxScore) + ' điểm' : 'Câu hỏi gợi mở');
    append(target, 'p', result.summary);
    if (grade) {
      var scores = append(target, 'dl', '');
      result.criteria.forEach(function (criterion) {
        append(scores, 'dt', criterion.label + ' · ' + format.format(criterion.score) + ' / ' + format.format(criterion.maxScore) + ' điểm');
        append(scores, 'dd', criterion.feedback);
      });
      append(target, 'h4', 'Việc nên sửa trước');
    }
    var steps = append(target, 'ol', '');
    result.steps.forEach(function (step) { append(steps, 'li', step); });
  }

  var studio = document.getElementById('essay-list');
  studio.addEventListener('click', async function (event) {
    var button = event.target.closest('button[data-coach-mode]');
    if (!button) return;

    var card = button.closest('.essay-card');
    var editor = card.querySelector('.essay-textarea');
    var panel = button.closest('.essay-coach');
    var status = panel.querySelector('[role="status"]');
    var output = panel.querySelector('.essay-coach-result');
    var buttons = panel.querySelectorAll('button[data-coach-mode]');
    var mode = button.dataset.coachMode;
    var draft = editor.value.trim();
    if (mode === 'grade' && !draft) {
      status.textContent = 'Hãy viết một bản nháp trước khi chấm điểm.';
      editor.focus();
      return;
    }

    var reference = card.querySelector('.essay-reference');
    output.replaceChildren();
    buttons.forEach(function (item) { item.disabled = true; });
    status.textContent = 'Đang chờ Gemini 4 Hydrogen…';
    try {
      var response = await fetch('./api/essay-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: mode,
          slot: card.dataset.slotKey,
          prompt: card.querySelector('.essay-prompt').textContent,
          reference: reference ? reference.textContent : '',
          draft: draft
        })
      });
      var result = await response.json();
      if (!response.ok) throw new Error(result.error);
      if (!card.isConnected) return;
      if (draft !== editor.value.trim()) {
        status.textContent = 'Bản nháp đã thay đổi. Bạn có thể gửi lại bản hiện tại.';
        return;
      }
      renderResult(output, result, mode);
      status.textContent = 'Đã nhận phản hồi cho bản hiện tại.';
    } catch (error) {
      output.replaceChildren();
      status.textContent = error instanceof SyntaxError || error instanceof TypeError ? 'Chưa kết nối được máy chủ. Bạn thử lại nhé.' : error.message;
    } finally {
      buttons.forEach(function (item) { item.disabled = false; });
    }
  });

  studio.addEventListener('input', function (event) {
    if (!event.target.matches('.essay-textarea')) return;
    var card = event.target.closest('.essay-card');
    var output = card.querySelector('.essay-coach-result');
    if (output && output.childElementCount) {
      output.replaceChildren();
      card.querySelector('.essay-coach-status').textContent = 'Bản nháp đã thay đổi. Bạn có thể gửi lại bản hiện tại.';
    }
  });

  window.HSCA_ESSAY_COACH = { entry: entry, panel: panel };
})();
