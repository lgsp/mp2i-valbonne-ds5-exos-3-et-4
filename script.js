const originals = {};
document.querySelectorAll('textarea.ce').forEach(ta => { originals[ta.id] = ta.value; });
let opened = new Set();
function toggleEx(id) {
  const card = document.getElementById(id);
  card.classList.toggle('open');
  if (card.classList.contains('open')) { opened.add(id); updateProg(); }
}
function openEx(id) {
  const card = document.getElementById(id);
  if (!card.classList.contains('open')) { card.classList.add('open'); opened.add(id); updateProg(); }
  setTimeout(() => card.scrollIntoView({behavior:'smooth',block:'start'}), 60);
}
const EXS = ['ex1','ex2','ex3','ex4'];
function updateProg() {
  const done = EXS.filter(id => opened.has(id)).length;
  document.getElementById('progBar').style.width = Math.round(done/EXS.length*100)+'%';
  document.getElementById('progCount').textContent = `${done} / ${EXS.length}`;
}
function switchTab(prefix, lang, btn) {
  const panel = document.getElementById(`${prefix}-${lang}`);
  const other = lang === 'c' ? 'ocaml' : 'c';
  const op = document.getElementById(`${prefix}-${other}`);
  if (op) { op.classList.remove('active'); }
  panel.classList.add('active');
  btn.closest('.code-tabs').querySelectorAll('.code-tab').forEach(t => {
    t.classList.remove('act-c','act-ocaml');
  });
  btn.classList.add(lang === 'c' ? 'act-c' : 'act-ocaml');
}
function reset(panelId) {
  const ta = document.getElementById(panelId + '-ed');
  if (ta && originals[ta.id]) ta.value = originals[ta.id];
  const out = document.getElementById(panelId + '-out');
  if (out) out.classList.remove('vis');
}
function esc(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>'); }

const sims = {
  'q1e1-ocaml': `ababbaba         → 0 1 2 3 4 0\nabbabbabbabbabba → 0 1 3 4 5 3 6`,
  'q2e1-ocaml': `Décompression 0 1 3 4 5 3 6 → abbabbabbabbabba`,
  'q4e1-ocaml': `Codes de Huffman pour gangnamagnat :\n  'a' → 0\n  'g' → 100\n  'n' → 101\n  'm' → 1100\n  't' → 1101\n\nPoids de la racine : 12 (= longueur du texte = 12)`,
  'q7e2-c': `i=0 : j=-1 (attendu -1)\ni=1 : j=2 (attendu 2)`,
  'q11e2-c': `dec['a'] = 2 (attendu 2 = M-1-0)\ndec['b'] = 1 (attendu 1 = M-1-1)\ndec['c'] = 3 (attendu 3 = M)\ndec['x'] = 3 (attendu 3 = M)`,
  'q12e2-c': `bmh("abcababcab","abc") = 2 (attendu 2)\nbmh("aaa","a") = 3 (attendu 3)\nbmh("babarabarbababra","bab") = 2 (attendu 2)`,
  'q14e2-c': `i=0,j0=0 : j=3 (attendu 3)\ni=1,j0=0 : j=0 (attendu 0)`,
  'q17e2-c': `Table préfixe de "aababcaababc" :\n  pref[0] = 0\n  pref[1] = 1\n  pref[2] = 0\n  pref[3] = 1\n  pref[4] = 2\n  pref[5] = 0\n  pref[6] = 1\n  pref[7] = 2\n  pref[8] = 3\n  pref[9] = 4\n  pref[10] = 5`,
  'q20e2-c': `kmp("abcababcab","abc") = 2 (attendu 2)\nkmp("aaa","a") = 3 (attendu 3)`,
  'q21e3-ocaml': `length example_rope = 65  (attendu 65)\nheight example_rope = 3   (attendu 3)\nlength empty_rope   = 0   (attendu 0)\nheight empty_rope   = 0   (attendu 0)`,
  'q22e3-ocaml': `get 0  = 'L'  (attendu 'L')\nget 1  = '\\'  (attendu '\\'')\nget 64 = '.'  (attendu '.')`,
  'q23e3-ocaml': `length (concat0 r1 r2) = 11  (attendu 11)\nheight (concat0 r1 r2) = 1   (attendu 1)`,
  'q24e3-ocaml': `concat Leaf "hello" Leaf " world" : length=11, type=Leaf (fusionné)`,
  'q25e3-ocaml': `insert 5 "hello world" "OCAML " :\n  résultat = "helloOCAML  world"\n  (attendu "helloOCAML  world")`,
  'q26e3-ocaml': `delete 5 1 "hello world" = "helloworld"\n  (attendu "helloworld")`,
  'q27e3-ocaml': `split 33 example :\n  pref = "L'informatique, c'est ecolo..."\n  length pref = 33  (attendu 33)\n  length suf  = 32  (attendu 32)`,
  'q29e3-ocaml': `replace : implémentation prête (nécessite find_all)`,
  'q35e4-ocaml': `lev(KITTEN, SITTING) = 3  (attendu 3)\nlev("chat", "chien")  = 4\nlev("", "abcde")      = 5  (attendu 5)\nlev("abcde", "")      = 5  (attendu 5)`,
  'q35e4-c': `lev(KITTEN,SITTING) = 3 (attendu 3)\nlev(chat,chien)     = 4`,
};

function run(panelId) {
  const out = document.getElementById(panelId + '-out');
  if (!out) return;
  out.classList.add('vis');
  const s = sims[panelId];
  out.querySelector('.out-text').innerHTML = s
    ? esc(s)
    : '<span style="color:rgba(255,255,255,.3);font-style:italic">⚠ Compilez localement avec ocamlopt / gcc.</span>';
}
function dl(panelId, filename) {
  const ta = document.getElementById(panelId + '-ed');
  if (!ta) return;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ta.value],{type:'text/plain'}));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
document.querySelectorAll('textarea.ce').forEach(ta => {
  ta.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = ta.selectionStart;
      ta.value = ta.value.slice(0,s) + '  ' + ta.value.slice(ta.selectionEnd);
      ta.selectionStart = ta.selectionEnd = s + 2;
    }
  });
});
window.addEventListener('load', () => setTimeout(() => toggleEx('ex1'), 150));