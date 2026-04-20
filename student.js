/**
 * student.js — ScoreTrack student-side logic (i18n enabled)
 */

document.addEventListener('DOMContentLoaded', () => {
  applyI18n();
  initStudent();
  document.addEventListener('langchange', () => { applyI18n(); initStudent(); });
});

function initStudent() {
  const user = DB.getCurrentUser();
  if (!user) return;
  const avEl   = document.getElementById('user-av');
  const nameEl = document.getElementById('user-name');
  const subEl  = document.getElementById('user-sub');
  if (avEl)   avEl.textContent   = user.name.charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = user.name;
  if (subEl)  subEl.textContent  = `Year ${user.year} · ${user.major}`;
  renderStudentDashboard(user);
  renderAssignments(user);
  renderGrades(user);
}

// ─── LANGUAGE ────────────────────────────────────────────────
function switchLang(lang) {
  I18N.setLang(lang);
  document.getElementById('lang-en').classList.toggle('active', lang === 'en');
  document.getElementById('lang-th').classList.toggle('active', lang === 'th');
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = I18N.t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = I18N.t(el.dataset.i18nPh);
  });
  // sync lang buttons
  const lang = I18N.getLang();
  const enBtn = document.getElementById('lang-en');
  const thBtn = document.getElementById('lang-th');
  if (enBtn) enBtn.classList.toggle('active', lang === 'en');
  if (thBtn) thBtn.classList.toggle('active', lang === 'th');
}

// ─── PAGE SWITCHER ────────────────────────────────────────────
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.tn-btn').forEach(b => b.classList.remove('active'));
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('on');
  if (btn) btn.classList.add('active');
}

// ─── HELPERS ─────────────────────────────────────────────────
function gradeColor(score) {
  if (score >= 85) return '#10B981';
  if (score >= 75) return '#3B82F6';
  if (score >= 65) return '#F59E0B';
  return '#EF4444';
}

function gradeClass(letter) {
  if (!letter) return '';
  if (letter === 'A') return 'g-a';
  if (letter.startsWith('B')) return 'g-b';
  if (letter.startsWith('C')) return 'g-c';
  return 'g-f';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(I18N.getLang() === 'th' ? 'th-TH' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  return Math.ceil((new Date(dateStr) - new Date()) / 86400000);
}

// ─── DASHBOARD ───────────────────────────────────────────────
function renderStudentDashboard(user) {
  const grades      = DB.getGradesForStudent(user.id);
  const assignments = DB.getAssignments();
  const graded      = grades.filter(g => g.score !== null);
  const avgScore    = graded.length ? Math.round(graded.reduce((s,g) => s + g.score, 0) / graded.length) : 0;
  const pct         = Math.round(graded.length / (grades.length || 1) * 100);

  const statsEl = document.getElementById('s-stats');
  if (statsEl) {
    statsEl.innerHTML = `
      ${statCard('📋', grades.length,   I18N.t('stat_total_assign'), '')}
      ${statCard('✅', graded.length,   I18N.t('stat_graded'),       `<span class="delta-up">${pct}% ${I18N.t('stat_completion')}</span>`)}
      ${statCard('⭐', avgScore + '%',  I18N.t('stat_avg_score'),    `<span class="${avgScore >= 75 ? 'delta-up' : 'delta-dn'}">${avgScore >= 75 ? I18N.t('stat_good_standing') : I18N.t('stat_needs_attn')}</span>`)}
      ${statCard('🎯', DB.calcGpa(user.id), I18N.t('stat_gpa'),     `<span class="delta-up">${I18N.t('stat_cumulative')}</span>`)}
    `;
  }

  const chartTitle = document.getElementById('chart-title');
  if (chartTitle) chartTitle.textContent = I18N.getLang() === 'th' ? 'คะแนนรายงาน — ทุกงาน' : 'Score performance — all assignments';

  buildStudentChart(user);

  const upcomingEl = document.getElementById('s-upcoming');
  if (upcomingEl) {
    const upcoming = grades.filter(g => g.status === 'pending')
      .map(g => { const a = assignments.find(x => x.id === g.assignmentId); return a ? {...g, assignment: a} : null; })
      .filter(Boolean);
    upcomingEl.innerHTML = upcoming.length
      ? upcoming.map(item => assignmentRowHTML(item.assignment, item)).join('')
      : `<div style="color:var(--ink4);font-size:13px;padding:16px">${I18N.t('no_pending')}</div>`;
  }
}

function statCard(icon, num, label, delta) {
  return `<div class="stat-card"><div class="sc-icon">${icon}</div><div class="sc-num">${num}</div><div class="sc-label">${label}</div><div class="sc-delta">${delta}</div></div>`;
}

function buildStudentChart(user) {
  const grades      = DB.getGradesForStudent(user.id).filter(g => g.score !== null);
  const assignments = DB.getAssignments();
  const barsEl      = document.getElementById('s-chart-bars');
  const labelsEl    = document.getElementById('s-chart-labels');
  if (!barsEl || !labelsEl) return;
  const items = grades.map(g => {
    const a = assignments.find(x => x.id === g.assignmentId);
    return { label: a ? a.title.split(':')[0].substring(0, 10) : g.assignmentId, score: g.score };
  });
  const max = Math.max(...items.map(i => i.score), 1);
  barsEl.innerHTML   = items.map(i => `<div class="chart-bar" style="height:${Math.round((i.score/max)*95)+5}px;background:${gradeColor(i.score)}" title="${i.label}: ${i.score}"></div>`).join('');
  labelsEl.innerHTML = items.map(i => `<div class="chart-label">${i.label}</div>`).join('');
}

// ─── ASSIGNMENTS ─────────────────────────────────────────────
function renderAssignments(user) {
  const el = document.getElementById('s-all-assignments');
  if (!el) return;
  const grades      = DB.getGradesForStudent(user.id);
  const assignments = DB.getAssignments();
  const rows = assignments.map(a => {
    const grade = grades.find(g => g.assignmentId === a.id);
    return grade ? assignmentRowHTML(a, grade) : null;
  }).filter(Boolean);
  el.innerHTML = rows.join('') || `<div style="color:var(--ink4);padding:16px">${I18N.getLang()==='th'?'ยังไม่มีงาน':'No assignments yet.'}</div>`;
}

function assignmentRowHTML(assignment, grade) {
  const days     = daysUntil(assignment.dueDate);
  const overdue  = days !== null && days < 0 && grade.status === 'pending';
  const urgent   = days !== null && days <= 30 && days > 0 && grade.status === 'pending';
  const rowClass = urgent ? 'assign-row urgent' : overdue ? 'assign-row overdue' : 'assign-row';

  let statusBadge = '';
  if (grade.status === 'graded') statusBadge = `<span class="badge b-green">${I18N.t('submitted')}</span>`;
  else if (overdue)              statusBadge = `<span class="badge b-red">${I18N.t('overdue')}</span>`;
  else                           statusBadge = `<span class="badge b-amber">${I18N.t('pending')}</span>`;

  let scoreHTML = '';
  if (grade.score !== null) {
    const pct = Math.round((grade.score / assignment.maxScore) * 100);
    scoreHTML = `
      <div class="score-big">${grade.score}<span class="score-max">/${assignment.maxScore}</span></div>
      <span class="grade-tag ${gradeClass(grade.grade)}">${grade.grade || '—'}</span>
      <div class="pbar-wrap"><div class="pbar" style="width:${pct}%;background:${gradeColor(grade.score)}"></div></div>`;
  } else {
    scoreHTML = `<div style="font-size:12px;color:var(--ink4)">${I18N.t('not_graded')}</div>`;
  }

  const teacherNote = grade.teacherNote
    ? `<div class="note-teacher"><div class="note-label" style="color:#1E40AF">💬 ${I18N.getLang()==='th'?'ข้อเสนอแนะจากอาจารย์':'Instructor feedback'}</div>${grade.teacherNote}</div>`
    : '';

  const studentNote = grade.studentNote
    ? `<div class="note-student"><div class="note-label" style="color:var(--amber-d)">📝 ${I18N.getLang()==='th'?'โน้ตของฉัน':'My note'}</div>${grade.studentNote}</div>`
    : `<div style="margin-top:8px">
        <textarea id="sn-${assignment.id}" rows="2" placeholder="${I18N.getLang()==='th'?'เพิ่มโน้ตส่วนตัวสำหรับงานนี้...':'Add a personal note for this task...'}"
          style="width:100%;border:1.5px solid var(--border);border-radius:8px;padding:7px 10px;font-size:12px;font-family:inherit;resize:none;outline:none;color:var(--ink)"></textarea>
        <button onclick="saveStudentNoteBtn('${assignment.id}','${grade.id}')"
          style="margin-top:4px;padding:4px 12px;background:var(--blue);color:#fff;border:none;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer">${I18N.t('btn_save_note')}</button>
      </div>`;

  const dueText = `📅 ${I18N.t('due')} ${formatDate(assignment.dueDate)}`
    + (grade.submittedDate ? ` &nbsp; ✓ ${I18N.t('submitted')} ${formatDate(grade.submittedDate)}` : '')
    + (days !== null && grade.status === 'pending'
      ? ` &nbsp; <span style="color:${days<=7?'var(--red)':'var(--amber)'};font-weight:700">⚠️ ${days > 0 ? days + ' ' + I18N.t('days_left') : I18N.t('overdue')}</span>` : '');

  return `
    <div class="${rowClass}">
      <div class="ar-icon" style="background:${assignment.iconBg}">${assignment.icon}</div>
      <div class="ar-body">
        <div class="ar-title">${assignment.title} <span class="badge b-gray" style="font-size:10px;margin-left:4px">${assignment.subject}</span></div>
        <div class="ar-meta">${dueText}</div>
        ${teacherNote}
        ${studentNote}
      </div>
      <div class="ar-right">${statusBadge}${scoreHTML}</div>
    </div>`;
}

function saveStudentNoteBtn(assignmentId) {
  const ta   = document.getElementById('sn-' + assignmentId);
  if (!ta) return;
  const user = DB.getCurrentUser();
  DB.saveStudentNote(assignmentId, user.id, ta.value);
  const noteDiv = `<div class="note-student"><div class="note-label" style="color:var(--amber-d)">📝 ${I18N.getLang()==='th'?'โน้ตของฉัน':'My note'}</div>${ta.value}</div>`;
  ta.closest('.assign-row').querySelector('[id^="sn-"]').parentElement.outerHTML = noteDiv;
}

// ─── GRADES ──────────────────────────────────────────────────
function renderGrades(user) {
  const gradesEl = document.getElementById('s-grades-grid');
  const gpaEl    = document.getElementById('s-gpa');
  const projEl   = document.getElementById('s-proj-gpa');
  if (!gradesEl) return;

  const grades      = DB.getGradesForStudent(user.id).filter(g => g.score !== null);
  const assignments = DB.getAssignments();

  const subjects = {};
  grades.forEach(g => {
    const a = assignments.find(x => x.id === g.assignmentId);
    if (!a) return;
    if (!subjects[a.subject]) subjects[a.subject] = [];
    subjects[a.subject].push(g);
  });

  const colors = ['#10B981','#3B82F6','#F59E0B','#8B5CF6','#EF4444'];
  let ci = 0;
  gradesEl.innerHTML = Object.entries(subjects).map(([subj, gs]) => {
    const avg    = Math.round(gs.reduce((s,g) => s + g.score, 0) / gs.length);
    const color  = colors[ci++ % colors.length];
    const letter = gs[gs.length-1]?.grade || '—';
    return `<div class="grade-subject-card" style="border-left-color:${color}">
      <div class="gs-name">${subj}</div>
      <div><span class="gs-score">${avg}</span><span class="gs-avg-lbl">/ 100 avg</span></div>
      <span class="grade-tag ${gradeClass(letter)}" style="margin-top:8px;display:inline-block">${letter}</span>
    </div>`;
  }).join('');

  const gpa = DB.calcGpa(user.id);
  if (gpaEl)  gpaEl.textContent = gpa;
  if (projEl) projEl.textContent = (parseFloat(gpa) + 0.08).toFixed(2) + '+';
}
