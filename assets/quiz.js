/* ICT 自學課程 — 互動 Quiz widget（純前端，即時對答）
   用法：每題 .q 內每個選項用 <button class="opt" data-correct="true|false">…</button>
   可選：每題加 <div class="explain">解釋…</div>，答完顯示。 */
(function () {
  function handle(q) {
    var opts = q.querySelectorAll('.opt');
    var explain = q.querySelector('.explain');
    opts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (q.dataset.done) return;
        q.dataset.done = '1';
        var correct = btn.dataset.correct === 'true';
        opts.forEach(function (o) {
          o.disabled = true;
          if (o.dataset.correct === 'true') o.classList.add('correct');
        });
        if (!correct) btn.classList.add('wrong');
        if (explain) explain.classList.add('show');
      });
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.q').forEach(handle);
  });
})();
