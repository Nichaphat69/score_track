/**
 * auth.js — ScoreTrack authentication logic
 */

(function guardPage() {
  const isLoginPage = document.getElementById('fi-user') !== null;
  if (!isLoginPage) {
    const user = DB.getCurrentUser();
    if (!user) { window.location.href = 'index.html'; return; }
    const isTeacherPage = document.getElementById('page-tdashboard') !== null;
    const isStudentPage = document.getElementById('page-dashboard')  !== null;
    if (user.role === 'teacher' && isStudentPage) window.location.href = 'teacher.html';
    if (user.role === 'student' && isTeacherPage) window.location.href = 'student.html';
  }
})();

let selectedRole = 'student';

function pickRole(role) {
  selectedRole = role;
  const rcStudent = document.getElementById('rc-student');
  const rcTeacher = document.getElementById('rc-teacher');
  if (!rcStudent || !rcTeacher) return;
  rcStudent.classList.toggle('active', role === 'student');
  rcTeacher.classList.toggle('active', role === 'teacher');
  updateDemoHint(role);
}

function updateDemoHint(role) {
  const hint   = document.getElementById('demo-hint');
  const fiUser = document.getElementById('fi-user');
  const fiPass = document.getElementById('fi-pass');
  if (!hint) return;
  const lang = (typeof I18N !== 'undefined') ? I18N.getLang() : 'en';
  if (role === 'student') {
    hint.innerHTML = lang === 'th'
      ? 'ทดลองใช้: รหัสนักศึกษา = <strong>65010001</strong>, รหัสผ่าน = <strong>password</strong>'
      : 'Demo: Student ID = <strong>65010001</strong>, password = <strong>password</strong>';
    if (fiUser) { fiUser.value = '65010001'; fiUser.placeholder = 'e.g. 65010001'; }
  } else {
    hint.innerHTML = lang === 'th'
      ? 'ทดลองใช้: อีเมล = <strong>teacher@uni.ac.th</strong>, รหัสผ่าน = <strong>password</strong>'
      : 'Demo: email = <strong>teacher@uni.ac.th</strong>, password = <strong>password</strong>';
    if (fiUser) { fiUser.value = 'teacher@uni.ac.th'; fiUser.placeholder = 'Instructor email'; }
  }
  if (fiPass) fiPass.value = 'password';
}

function doLogin() {
  const identifier = (document.getElementById('fi-user')?.value || '').trim();
  const password   = (document.getElementById('fi-pass')?.value || '').trim();
  const errEl      = document.getElementById('login-error');
  if (!identifier || !password) {
    if (errEl) { errEl.textContent = '⚠️ Please fill in all fields.'; errEl.style.display = 'block'; }
    return;
  }
  const user = DB.login(identifier, password, selectedRole);
  if (!user) {
    if (errEl) { errEl.style.display = 'block'; errEl.textContent = '⚠️ Incorrect credentials. Please try again.'; }
    return;
  }
  window.location.href = user.role === 'student' ? 'student.html' : 'teacher.html';
}

function doLogout() {
  DB.logout();
  window.location.href = 'index.html';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.querySelector('.btn-signin')) doLogin();
});
