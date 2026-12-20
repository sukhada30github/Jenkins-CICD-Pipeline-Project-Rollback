(function () {
  'use strict';
  var DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
  var toc = document.getElementById('toc');
  var main = document.getElementById('tools');
  var scoreEl = document.getElementById('score');
  var score = 0;
  var timers = {};

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function logo(tool, cls) {
    var wrap = el('span', cls);
    if (!tool.icon) { wrap.appendChild(fallback(tool, cls)); return wrap; }
    var img = new Image();
    img.alt = tool.name + ' logo';
    img.loading = 'lazy';
    img.src = DEVICON + tool.icon;
    img.onerror = function () { wrap.innerHTML = ''; wrap.appendChild(fallback(tool, cls)); };
    wrap.appendChild(img);
    return wrap;
  }
  function fallback(tool) {
    var f = el('span', 'logo-fallback', tool.name.charAt(0));
    return f;
  }

  function runFlow(id, flowEl, noteEl, tool) {
    clearInterval(timers[id]);
    var nodes = flowEl.querySelectorAll('.node');
    var i = 0;
    function tick() {
      nodes.forEach(function (n, idx) { n.classList.toggle('on', idx <= i); });
      noteEl.textContent = tool.flow[i][1];
      i++;
      if (i >= nodes.length) { clearInterval(timers[id]); }
    }
    tick();
    timers[id] = setInterval(tick, 1300);
  }

  TOOLS.forEach(function (t, n) {
    /* table of contents */
    var li = el('li');
    var a = el('a');
    a.href = '#' + t.id;
    a.id = 'toc-' + t.id;
    a.appendChild(logo(t, 'toc-logo'));
    a.appendChild(document.createTextNode(t.name));
    li.appendChild(a);
    toc.appendChild(li);

    /* tool card */
    var s = el('section', 'tool');
    s.id = t.id;

    var h = el('header');
    var lg = logo(t, 'logo');
    h.appendChild(lg);
    var hd = el('div');
    hd.appendChild(el('h2', '', t.name));
    hd.appendChild(el('p', 'tag', t.tag));
    h.appendChild(hd);
    s.appendChild(h);

    s.appendChild(el('h3', '', 'What it is'));
    s.appendChild(el('p', '', t.what));
    s.appendChild(el('h3', '', 'Why production needs it'));
    s.appendChild(el('p', '', t.why));

    s.appendChild(el('h3', '', 'Interview question: production outage'));
    s.appendChild(el('div', 'q', t.q));
    var ol = el('ol', 'steps');
    t.steps.forEach(function (st) { ol.appendChild(el('li', '', st)); });
    s.appendChild(ol);

    s.appendChild(el('h3', '', 'Animated example'));
    var flow = el('div', 'flow');
    t.flow.forEach(function (f, i) {
      if (i) flow.appendChild(el('span', 'arrow', '→'));
      flow.appendChild(el('span', 'node', f[0]));
    });
    s.appendChild(flow);
    var note = el('p', 'flow-note', '');
    note.setAttribute('aria-live', 'polite');
    s.appendChild(note);
    var rp = el('button', 'replay', 'Replay');
    rp.type = 'button';
    rp.onclick = function () { runFlow(t.id, flow, note, t); };
    s.appendChild(rp);

    s.appendChild(el('h3', '', 'Quiz'));
    var quiz = el('div', 'quiz');
    quiz.appendChild(el('p', 'qq', t.quiz.q));
    var opts = el('div', 'opts');
    var explain = el('p', 'explain', '');
    var answered = false;
    t.quiz.opts.forEach(function (o, i) {
      var b = el('button', 'opt', o);
      b.type = 'button';
      b.onclick = function () {
        if (answered) return;
        answered = true;
        var all = opts.querySelectorAll('.opt');
        all.forEach(function (x) { x.disabled = true; });
        if (i === t.quiz.a) {
          b.classList.add('right');
          score++;
          scoreEl.textContent = score;
          document.getElementById('toc-' + t.id).classList.add('done');
          explain.textContent = 'Correct. ' + t.quiz.why;
        } else {
          b.classList.add('wrong');
          all[t.quiz.a].classList.add('right');
          explain.textContent = 'Not quite. ' + t.quiz.why;
        }
      };
      opts.appendChild(b);
    });
    quiz.appendChild(opts);
    quiz.appendChild(explain);
    s.appendChild(quiz);
    main.appendChild(s);

    /* start the animation when the card scrolls into view */
    if ('IntersectionObserver' in window) {
      var seen = false;
      new IntersectionObserver(function (entries, obs) {
        if (entries[0].isIntersecting && !seen) { seen = true; runFlow(t.id, flow, note, t); obs.disconnect(); }
      }, { threshold: 0.4 }).observe(flow);
    } else {
      runFlow(t.id, flow, note, t);
    }
  });
})();
