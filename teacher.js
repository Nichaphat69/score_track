/**
 * teacher.js — ScoreTrack instructor-side logic (i18n enabled)
 */

document.addEventListener('DOMContentLoaded', () => {
  applyI18n();
  initTeacher();
  document.addEventListener('langchange', () => { applyI18n(); initTeacher(); });
});

function initTeacher() {
  const user = DB.getCurrentUser();
  if (!user) return;
  const avEl   = document.getElementById('user-av');
  const nameEl = document.getElementById('user-name');
  if (avEl)   avEl.textContent   = user.name.charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = user.name;
  renderTeacherDashboard();
  renderTeacherAssignments();
  renderStudentList('all');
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
  if (score === null) return '#94A3B8';
  if (score >= 85) return '#10B981';
  if (score >= 75) return '#3B82F6';
  if (score >= 65) return '#F59E0B';
  return '#EF4444';
}

function gradeClass(letter) {
  if (!letter || letter === '—') return 'g-d';
  if (letter === 'A')           return 'g-a';
  if (letter.startsWith('B'))   return 'g-b';
  if (letter.startsWith('C'))   return 'g-c';
  return 'g-f';
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString(I18N.getLang() === 'th' ? 'th-TH' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ─── TEACHER DASHBOARD ───────────────────────────────────────
function renderTeacherDashboard() {
  const students    = DB.getAllStudents();
  const assignments = DB.getAssignments();
  const allGrades   = DB.getAllGrades();
  const gradedCount = allGrades.filter(g => g.status === 'graded').length;
  const atRisk      = students.filter(s => { const avg = DB.getStudentAvgScore(s.id); return avg > 0 && avg < 60; });
  const allScores   = allGrades.filter(g => g.score !== null).map(g => g.score);
  const classAvg    = allScores.length ? Math.round(allScores.reduce((s,x) => s+x, 0) / allScores.length) : 0;

  const statsEl = document.getElementById('t-stats');
  if (statsEl) {
    statsEl.innerHTML = `
      ${statCard('👥', students.length,      I18N.t('stat_students'),      '')}
      ${statCard('📋', assignments.length,   I18N.t('stat_active_assign'), '')}
      ${statCard('⚠️', atRisk.length,        I18N.t('stat_at_risk'),       `<span class="delta-dn">${I18N.t('stat_below60')}</span>`)}
      ${statCard('📈', classAvg + '%',       I18N.t('stat_class_avg'),     `<span class="${classAvg>=70?'delta-up':'delta-dn'}">${classAvg>=70?I18N.t('stat_on_track'):I18N.t('stat_needs_attn')}</span>`)}
    `;
  }

  buildClassChart(allScores);

  const riskEl    = document.getElementById('t-risk-list');
  const riskCount = document.getElementById('t-risk-count');
  if (riskCount) riskCount.textContent = atRisk.length + ' ' + I18N.t('flagged');
  if (riskEl) {
    riskEl.innerHTML = atRisk.length
      ? atRisk.map(s => {
          const avg = DB.getStudentAvgScore(s.id);
          return `<div class="risk-row">
            <span>⚠️</span>
            <div style="flex:1"><strong>${s.name}</strong> — ${s.studentId} — avg <strong>${avg}%</strong>
              <span style="color:var(--red-d);font-weight:700;margin-left:8px">${avg<50?'🚨':'⚠️'} ${I18N.t('risk_warning',{avg})}</span>
            </div>
            <span class="badge b-risk">${I18N.t('at_risk')}</span>
          </div>`;
        }).join('')
      : `<div style="color:var(--green);font-size:13px;padding:12px;background:var(--green-l);border-radius:8px">✅ ${I18N.getLang()==='th'?'ไม่มีนักศึกษาที่ต้องติดตามในเทอมนี้':'No at-risk students detected this term.'}</div>`;
  }
}

function statCard(icon, num, label, delta) {
  return `<div class="stat-card"><div class="sc-icon">${icon}</div><div class="sc-num">${num}</div><div class="sc-label">${label}</div><div class="sc-delta">${delta}</div></div>`;
}

function buildClassChart(scores) {
  const barsEl   = document.getElementById('t-chart-bars');
  const labelsEl = document.getElementById('t-chart-labels');
  if (!barsEl || !labelsEl) return;
  const ranges  = ['50–59','60–64','65–69','70–79','80–89','90–95','96–100'];
  const buckets = [0,0,0,0,0,0,0];
  const colors  = ['#EF4444','#F59E0B','#F59E0B','#3B82F6','#3B82F6','#10B981','#10B981'];
  scores.forEach(s => {
    if (s >= 96) buckets[6]++;
    else if (s >= 90) buckets[5]++;
    else if (s >= 80) buckets[4]++;
    else if (s >= 70) buckets[3]++;
    else if (s >= 65) buckets[2]++;
    else if (s >= 60) buckets[1]++;
    else if (s >= 50) buckets[0]++;
  });
  const maxB = Math.max(...buckets, 1);
  barsEl.innerHTML   = buckets.map((b,i) => `<div class="chart-bar" style="height:${Math.round((b/maxB)*95)+5}px;background:${colors[i]}" title="${ranges[i]}: ${b}"></div>`).join('');
  labelsEl.innerHTML = ranges.map(r => `<div class="chart-label">${r}</div>`).join('');
}

// ─── ASSIGNMENTS ─────────────────────────────────────────────
function renderTeacherAssignments() {
  const listEl      = document.getElementById('t-assign-list');
  if (!listEl) return;
  const assignments = DB.getAssignments();
  const students    = DB.getAllStudents();
  const allGrades   = DB.getAllGrades();
  listEl.innerHTML  = assignments.map(a => {
    const graded    = allGrades.filter(g => g.assignmentId === a.id && g.status === 'graded').length;
    const total     = students.length;
    const pct       = total ? Math.round(graded/total*100) : 0;
    const badgeClass = graded === total ? 'b-green' : graded > 0 ? 'b-amber' : 'b-gray';
    return `<div class="assign-row">
      <div class="ar-icon" style="background:${a.iconBg||'#F5F3FF'}">${a.icon||'📄'}</div>
      <div class="ar-body">
        <div class="ar-title">${a.title}</div>
        <div class="ar-meta">
          <span>📅 ${formatDate(a.dueDate)}</span>
          <span>${a.subject}</span>
          <span>${a.type}</span>
          <span>Max: ${a.maxScore} pts</span>
        </div>
      </div>
      <div class="ar-right">
        <span class="badge ${badgeClass}">${graded}/${total} ${I18N.getLang()==='th'?'ให้คะแนนแล้ว':'graded'}</span>
        <div class="pbar-wrap" style="width:80px"><div class="pbar" style="width:${pct}%;background:${pct===100?'var(--green)':'var(--blue)'}"></div></div>
      </div>
    </div>`;
  }).join('');
}

// ─── ADD ASSIGNMENT ───────────────────────────────────────────
let addFormVisible = false;

function toggleAddForm() {
  addFormVisible = !addFormVisible;
  const card = document.getElementById('add-form-card');
  if (card) card.style.display = addFormVisible ? 'block' : 'none';
}

function hideAddForm() {
  addFormVisible = false;
  const card = document.getElementById('add-form-card');
  if (card) card.style.display = 'none';
}

function addAssignment() {
  const title   = document.getElementById('m-title')?.value.trim();
  const subject = document.getElementById('m-subject')?.value;
  const type    = document.getElementById('m-type')?.value;
  const due     = document.getElementById('m-due')?.value;
  const max     = parseInt(document.getElementById('m-max')?.value) || 100;
  if (!title) { alert(I18N.getLang()==='th'?'กรุณากรอกชื่องาน':'Please enter an assignment title.'); return; }
  DB.addAssignment({ title, subject, type, dueDate: due, maxScore: max });
  document.getElementById('m-title').value = '';
  document.getElementById('m-due').value   = '';
  document.getElementById('m-max').value   = '100';
  hideAddForm();
  renderTeacherAssignments();
  const listEl = document.getElementById('t-assign-list');
  if (listEl) {
    const flash = document.createElement('div');
    flash.style.cssText = 'background:var(--green-l);color:var(--green-d);border-radius:8px;padding:10px 14px;font-size:13px;font-weight:700;margin-bottom:8px';
    flash.textContent   = `✅ "${title}" ${I18N.getLang()==='th'?'เพิ่มเรียบร้อยแล้ว!':'added successfully!'}`;
    listEl.prepend(flash);
    setTimeout(() => flash.remove(), 3000);
  }
}

// ─── STUDENT LIST ─────────────────────────────────────────────
function filterStudents(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderStudentList(filter);
}

function renderStudentList(filter) {
  const listEl = document.getElementById('t-student-list');
  if (!listEl) return;
  let students = DB.getAllStudents();
  if (filter === 'at-risk')    students = students.filter(s => { const avg = DB.getStudentAvgScore(s.id); return avg > 0 && avg < 65; });
  else if (filter === 'excellent') students = students.filter(s => DB.getStudentAvgScore(s.id) >= 85);
  if (!students.length) {
    listEl.innerHTML = `<div style="color:var(--ink4);padding:16px;font-size:13px">${I18N.getLang()==='th'?'ไม่พบนักศึกษาที่ตรงกับเงื่อนไข':'No students match this filter.'}</div>`;
    return;
  }
  listEl.innerHTML = students.map(s => studentCardHTML(s)).join('');
}

const AVATAR_COLORS = ['#3B82F6','#10B981','#F59E0B','#8B5CF6','#EF4444','#EC4899','#06B6D4','#84CC16','#F97316','#6366F1'];

function studentCardHTML(student) {
  const grades      = DB.getGradesForStudent(student.id);
  const assignments = DB.getAssignments();
  const graded      = grades.filter(g => g.score !== null);
  const avg         = DB.getStudentAvgScore(student.id);
  const isAtRisk    = avg > 0 && avg < 65;
  const gpa         = DB.calcGpa(student.id);
  const avColor     = AVATAR_COLORS[parseInt(student.id.replace('u','')) % AVATAR_COLORS.length];
  const overallGrade = graded.length ? (avg>=85?'A':avg>=75?'B+':avg>=65?'C+':avg>=55?'D+':'F') : '—';

  const chips = grades.map(g => {
    const a = assignments.find(x => x.id === g.assignmentId);
    if (!a) return '';
    const short = a.title.split(':')[0].substring(0,12);
    if (g.score !== null) {
      return `<div class="chip">${short} <span class="chip-score">${g.score}/100</span><span class="badge ${gradeClass(g.grade)==='g-a'?'b-green':gradeClass(g.grade)==='g-b'?'b-blue':'b-amber'}" style="font-size:10px">${g.grade}</span></div>`;
    }
    return `<div class="chip">${short} <span style="font-size:11px;color:var(--ink4)">${I18N.t('pending')}</span></div>`;
  }).join('');

  const riskWarning = isAtRisk
    ? `<div style="background:var(--amber-l);border-radius:8px;padding:8px 12px;margin-bottom:10px;font-size:12px;color:var(--amber-d);font-weight:600">⚠️ ${I18N.t('risk_warning',{avg})}</div>`
    : '';

  const pendingGrades = grades.filter(g => g.status === 'pending');
  const gradeForms = pendingGrades.map(g => {
    const a = assignments.find(x => x.id === g.assignmentId);
    if (!a) return '';
    return `<div style="margin-bottom:8px">
      <div style="font-size:12px;font-weight:700;color:var(--ink2);margin-bottom:6px">${I18N.getLang()==='th'?'ให้คะแนน':'Grade'}: ${a.title}</div>
      <div class="grade-form-row">
        <label>${I18N.getLang()==='th'?'คะแนน':'Score'}</label>
        <input class="grade-input" type="number" placeholder="0–${a.maxScore}" max="${a.maxScore}" id="gs-${student.id}-${a.id}">
        <select class="grade-select" id="gg-${student.id}-${a.id}">
          <option>A</option><option>B+</option><option>B</option><option>C+</option><option>C</option><option>D+</option><option>D</option><option>F</option>
        </select>
      </div>
    </div>`;
  }).join('');

  const latestNote = [...graded].reverse().find(g => g.teacherNote);

  return `<div class="stu-card ${isAtRisk?'at-risk-card':''}">
    <div class="sc-header">
      <div class="sc-av" style="background:${avColor}">${student.name.charAt(0)}</div>
      <div>
        <div class="sc-name">${student.name} <span class="sc-student-id">${student.studentId}</span></div>
        <div class="sc-sub">Year ${student.year} · ${student.major} · GPA ${gpa}</div>
      </div>
      <div class="sc-overall">
        <span style="font-size:12px;color:var(--ink4)">${I18N.t('overall')}</span>
        <span class="grade-tag ${gradeClass(overallGrade)}">${overallGrade}</span>
        ${isAtRisk ? `<span class="badge b-risk">${I18N.t('at_risk')}</span>` : ''}
      </div>
    </div>
    ${riskWarning}
    <div class="sc-chips">${chips}</div>
    <div class="grade-form">
      ${gradeForms || `<div style="font-size:12px;color:var(--green);margin-bottom:10px">${I18N.t('all_graded')}</div>`}
      <div style="font-size:12px;font-weight:700;color:var(--ink2);margin-bottom:4px">${I18N.t('feedback_label')}</div>
      <textarea class="fb-textarea" rows="2" id="fn-${student.id}" placeholder="${I18N.t('feedback_ph')}">${latestNote?.teacherNote||''}</textarea>
      <div class="save-row">
        <button class="btn-save" onclick="saveFeedback('${student.id}')">${I18N.t('btn_save_fb')}</button>
        <span class="save-toast" id="toast-${student.id}">✅ ${I18N.getLang()==='th'?'บันทึกแล้ว!':'Saved!'}</span>
      </div>
    </div>
  </div>`;
}

// ─── SAVE FEEDBACK ────────────────────────────────────────────
function saveFeedback(studentId) {
  const textarea = document.getElementById('fn-' + studentId);
  const toast    = document.getElementById('toast-' + studentId);
  if (!textarea) return;
  const note   = textarea.value.trim();
  const grades = DB.getGradesForStudent(studentId);
  grades.forEach(g => {
    const scoreEl = document.getElementById('gs-' + studentId + '-' + g.assignmentId);
    const gradeEl = document.getElementById('gg-' + studentId + '-' + g.assignmentId);
    if (scoreEl && scoreEl.value) {
      DB.saveGrade(g.assignmentId, studentId, parseInt(scoreEl.value), gradeEl ? gradeEl.value : 'C', note);
    } else if (note && g.status === 'graded') {
      DB.saveGrade(g.assignmentId, studentId, g.score, g.grade, note);
    }
  });
  if (toast) { toast.style.display = 'inline'; setTimeout(() => { toast.style.display = 'none'; }, 2500); }
  setTimeout(() => renderStudentList('all'), 100);
}
