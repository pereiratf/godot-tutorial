// Comportamento compartilhado de todas as aulas.
// O rótulo do módulo ("Módulo 02") e o total de aulas vêm da própria página.

let currentLesson = 1;

// Pasta assets/ (de onde este arquivo foi carregado), para achar o highlight.js local
const CURSO_ASSETS = (document.currentScript && document.currentScript.src)
  ? document.currentScript.src.replace(/curso\.js(\?.*)?$/, '')
  : '../assets/';

function moduleLabel() {
  const el = document.getElementById('progress-label');
  return el ? el.textContent.split(' · ')[0] : '';
}

function totalLessons() {
  return document.querySelectorAll('.lesson-content').length || 1;
}

function goLesson(n) {
  const label = moduleLabel();
  const total = totalLessons();
  document.querySelectorAll('.lesson-content').forEach(el => el.classList.remove('active'));
  document.getElementById('lesson-' + n).classList.add('active');
  document.querySelectorAll('.sidebar-nav li').forEach(el => el.classList.remove('active'));
  document.getElementById('nav-' + n).classList.add('active');
  currentLesson = n;
  document.getElementById('progress-fill').style.width = (n / total * 100) + '%';
  document.getElementById('progress-label').textContent = label + ' · Aula ' + n + ' de ' + total;
  window.scrollTo(0, 0);

  // Volta para a primeira aba da aula aberta
  const tabs = document.querySelectorAll('#lesson-' + n + ' .lesson-tab');
  if (tabs.length) {
    tabs.forEach(t => t.classList.remove('active'));
    tabs[0].classList.add('active');
    const firstId = tabs[0].getAttribute('onclick').match(/'([^']+)'/)[1];
    document.querySelectorAll('#lesson-' + n + ' [id^="conteudo-"], #lesson-' + n + ' [id^="pratica-"], #lesson-' + n + ' [id^="desafio-"], #lesson-' + n + ' [id^="resumo-"]').forEach(el => {
      el.style.display = 'none';
    });
    document.getElementById(firstId).style.display = 'block';
  }
}

function switchTab(btn, targetId) {
  const lesson = btn.closest('.lesson-content');
  lesson.querySelectorAll('.lesson-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const lessonNum = lesson.id.split('-')[1];
  ['conteudo', 'pratica', 'desafio', 'resumo'].forEach(prefix => {
    const el = document.getElementById(prefix + '-' + lessonNum);
    if (el) el.style.display = 'none';
  });
  document.getElementById(targetId).style.display = 'block';
}

function toggleHint(btn) {
  const body = btn.nextElementSibling;
  body.classList.toggle('open');
  btn.classList.toggle('open');
}

// ───────── v2: realce automático, âncoras, modo professor e botão de copiar ─────────

// Realce de sintaxe (D9): só nos blocos marcados com <code class="language-...">.
// Os blocos antigos, com <span class="kw"> feitos à mão, continuam como estão.
function realcarCodigo() {
  const blocos = document.querySelectorAll('pre code[class*="language-"]');
  if (!blocos.length) return;
  const s = document.createElement('script');
  s.src = CURSO_ASSETS + 'vendor/highlight/highlight.min.js';
  s.onload = () => blocos.forEach(b => window.hljs.highlightElement(b));
  document.head.appendChild(s);
}

// Âncoras por ciclo (modulo-02.html#aula-2.1-ciclo-2): abre a aula e a aba certas e rola até o alvo
function irParaAncora() {
  const id = decodeURIComponent(location.hash.slice(1));
  const alvo = id && document.getElementById(id);
  if (!alvo) return;
  const aula = alvo.closest('.lesson-content');
  if (!aula) return;
  if (!aula.classList.contains('active')) goLesson(Number(aula.id.split('-')[1]));
  const painel = alvo.closest('[id^="conteudo-"], [id^="pratica-"], [id^="desafio-"], [id^="resumo-"]');
  if (painel && painel.style.display === 'none') {
    const btn = aula.querySelector(`.lesson-tab[onclick*="'${painel.id}'"]`);
    if (btn) switchTab(btn, painel.id);
  }
  alvo.scrollIntoView();
}

document.addEventListener('DOMContentLoaded', () => {
  // Modo professor: só aparece o botão se a página tiver notas do professor
  if (document.querySelector('.nota-professor')) {
    const ligado = new URLSearchParams(location.search).has('professor')
      || localStorage.getItem('modo-professor') === '1';
    document.body.classList.toggle('modo-professor', ligado);
    const btn = document.createElement('button');
    btn.className = 'btn-professor';
    btn.type = 'button';
    btn.textContent = 'Modo professor';
    btn.setAttribute('aria-pressed', String(ligado));
    btn.addEventListener('click', () => {
      const on = document.body.classList.toggle('modo-professor');
      btn.setAttribute('aria-pressed', String(on));
      localStorage.setItem('modo-professor', on ? '1' : '0');
    });
    document.body.appendChild(btn);
  }

  realcarCodigo();
  irParaAncora();
  window.addEventListener('hashchange', irParaAncora);

  // Copiar código
  document.querySelectorAll('.code-block').forEach(block => {
    const header = block.querySelector('.code-header');
    const pre = block.querySelector('pre');
    if (!header || !pre) return;
    const btn = document.createElement('button');
    btn.className = 'btn-copiar';
    btn.type = 'button';
    btn.textContent = 'Copiar';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText);
        btn.textContent = 'Copiado';
      } catch {
        btn.textContent = 'Erro ao copiar';
      }
      setTimeout(() => { btn.textContent = 'Copiar'; }, 1500);
    });
    header.appendChild(btn);
  });
});
