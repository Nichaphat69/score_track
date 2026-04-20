/**
 * db.js — ScoreTrack database layer
 */

const DB = (() => {

  const SEED_USERS = [
    // ── STUDENTS ──
    { id: 'u001', role: 'student', name: 'Somchai Jaidee',     studentId: '65010001', email: '65010001@uni.ac.th', password: 'password', year: 3, faculty: 'Science', major: 'Computer Science', gpa: 3.42 },
    { id: 'u002', role: 'student', name: 'Mali Sawat',         studentId: '65010002', email: '65010002@uni.ac.th', password: 'password', year: 3, faculty: 'Science', major: 'Computer Science', gpa: 3.20 },
    { id: 'u003', role: 'student', name: 'Kitti Wongprai',     studentId: '65010003', email: '65010003@uni.ac.th', password: 'password', year: 3, faculty: 'Science', major: 'Computer Science', gpa: 2.30 },
    { id: 'u004', role: 'student', name: 'Naphat Sukon',       studentId: '65010004', email: '65010004@uni.ac.th', password: 'password', year: 2, faculty: 'Science', major: 'Computer Science', gpa: 3.65 },
    { id: 'u005', role: 'student', name: 'Warisa Tangtong',    studentId: '65010005', email: '65010005@uni.ac.th', password: 'password', year: 2, faculty: 'Science', major: 'Computer Science', gpa: 2.80 },
    { id: 'u006', role: 'student', name: 'Pichaya Rungrot',    studentId: '65010006', email: '65010006@uni.ac.th', password: 'password', year: 3, faculty: 'Science', major: 'Computer Science', gpa: 3.10 },
    { id: 'u007', role: 'student', name: 'Thanakorn Meechai',  studentId: '65010007', email: '65010007@uni.ac.th', password: 'password', year: 1, faculty: 'Science', major: 'Computer Science', gpa: 3.80 },
    { id: 'u008', role: 'student', name: 'Siriporn Chaiya',    studentId: '65010008', email: '65010008@uni.ac.th', password: 'password', year: 2, faculty: 'Science', major: 'Computer Science', gpa: 2.50 },
    { id: 'u009', role: 'student', name: 'Arthit Sombat',      studentId: '65010009', email: '65010009@uni.ac.th', password: 'password', year: 3, faculty: 'Science', major: 'Computer Science', gpa: 1.90 },
    { id: 'u010', role: 'student', name: 'Duangjai Phongpan',  studentId: '65010010', email: '65010010@uni.ac.th', password: 'password', year: 1, faculty: 'Science', major: 'Computer Science', gpa: 3.55 },
    // ── INSTRUCTORS ──
    { id: 't001', role: 'teacher', name: 'Asst.Prof.Dr. Orapin Mongkol',  email: 'teacher@uni.ac.th',    password: 'password', department: 'Computer Science', subject: 'CS301 Algorithms' },
    { id: 't002', role: 'teacher', name: 'Dr. Prasit Kaewmanee',          email: 'prasit@uni.ac.th',     password: 'password', department: 'Computer Science', subject: 'CS302 Database Systems' },
    { id: 't003', role: 'teacher', name: 'Assoc.Prof. Siriporn Thonglor', email: 'siriporn@uni.ac.th',   password: 'password', department: 'Computer Science', subject: 'CS303 Network Security' },
  ];

  const SEED_ASSIGNMENTS = [
    { id: 'a001', title: 'Matrix Calculation Program', subject: 'CS301 Algorithms',        type: 'Assignment', dueDate: '2024-10-15', maxScore: 100, icon: '💻', iconBg: '#EFF6FF' },
    { id: 'a002', title: 'Database Design Report',     subject: 'CS302 Database Systems',  type: 'Assignment', dueDate: '2024-10-20', maxScore: 100, icon: '🗄️', iconBg: '#F5F3FF' },
    { id: 'a003', title: 'Quiz #2: Data Structures',   subject: 'CS301 Algorithms',        type: 'Quiz',       dueDate: '2024-10-25', maxScore: 100, icon: '📝', iconBg: '#ECFDF5' },
    { id: 'a004', title: 'Midterm Exam: Network Security', subject: 'CS303 Network Security', type: 'Exam',    dueDate: '2024-10-05', maxScore: 100, icon: '🔒', iconBg: '#FEF2F2' },
    { id: 'a005', title: 'Web Application Project (Final)', subject: 'CS304 Web Development', type: 'Project', dueDate: '2024-11-10', maxScore: 100, icon: '🌐', iconBg: '#FFFBEB' },
    { id: 'a006', title: 'Final Exam: Network Security', subject: 'CS303 Network Security', type: 'Exam',     dueDate: '2024-11-20', maxScore: 100, icon: '🔐', iconBg: '#FEE2E2' },
  ];

  const SEED_GRADES = [
    // Somchai u001
    { id: 'g001', assignmentId: 'a001', studentId: 'u001', score: 92, grade: 'A',  status: 'graded',  submittedDate: '2024-10-13', teacherNote: 'Clean code, logic correct. Add error handling next time!', studentNote: 'Forgot to add comments.' },
    { id: 'g002', assignmentId: 'a002', studentId: 'u001', score: 78, grade: 'B+', status: 'graded',  submittedDate: '2024-10-18', teacherNote: 'ER Diagram excellent. Query optimization needs work.', studentNote: '' },
    { id: 'g003', assignmentId: 'a003', studentId: 'u001', score: 85, grade: 'B+', status: 'graded',  submittedDate: '2024-10-25', teacherNote: 'Dynamic programming — excellent work!', studentNote: '' },
    { id: 'g004', assignmentId: 'a004', studentId: 'u001', score: 70, grade: 'C+', status: 'graded',  submittedDate: '2024-10-05', teacherNote: 'Firewall rules off — review Lab 4.', studentNote: '' },
    { id: 'g005', assignmentId: 'a005', studentId: 'u001', score: null, grade: null, status: 'pending', submittedDate: null, teacherNote: '', studentNote: 'Frontend 70% done.' },
    // Mali u002
    { id: 'g006', assignmentId: 'a001', studentId: 'u002', score: 88, grade: 'A',  status: 'graded',  submittedDate: '2024-10-14', teacherNote: 'Outstanding, very clean structure.', studentNote: '' },
    { id: 'g007', assignmentId: 'a002', studentId: 'u002', score: 82, grade: 'B+', status: 'graded',  submittedDate: '2024-10-19', teacherNote: 'Good ER design. Indexes missing.', studentNote: '' },
    { id: 'g008', assignmentId: 'a003', studentId: 'u002', score: 75, grade: 'B',  status: 'graded',  submittedDate: '2024-10-25', teacherNote: 'Solid understanding overall.', studentNote: '' },
    { id: 'g009', assignmentId: 'a005', studentId: 'u002', score: 90, grade: 'A',  status: 'graded',  submittedDate: '2024-11-08', teacherNote: 'Outstanding — strong all-round performance.', studentNote: '' },
    // Kitti u003
    { id: 'g010', assignmentId: 'a001', studentId: 'u003', score: 65, grade: 'C+', status: 'graded',  submittedDate: '2024-10-15', teacherNote: 'Algorithm logic needs revision.', studentNote: '' },
    { id: 'g011', assignmentId: 'a002', studentId: 'u003', score: 70, grade: 'C+', status: 'graded',  submittedDate: '2024-10-20', teacherNote: 'More practice needed.', studentNote: '' },
    { id: 'g012', assignmentId: 'a003', studentId: 'u003', score: 58, grade: 'D+', status: 'graded',  submittedDate: '2024-10-25', teacherNote: 'Please come see me during office hours.', studentNote: '' },
    // Naphat u004
    { id: 'g013', assignmentId: 'a001', studentId: 'u004', score: 95, grade: 'A',  status: 'graded',  submittedDate: '2024-10-12', teacherNote: 'Excellent work! Top of the class.', studentNote: '' },
    { id: 'g014', assignmentId: 'a002', studentId: 'u004', score: 91, grade: 'A',  status: 'graded',  submittedDate: '2024-10-18', teacherNote: 'Perfect normalization.', studentNote: '' },
    { id: 'g015', assignmentId: 'a003', studentId: 'u004', score: 88, grade: 'A',  status: 'graded',  submittedDate: '2024-10-24', teacherNote: 'Great understanding of DP.', studentNote: '' },
    // Warisa u005
    { id: 'g016', assignmentId: 'a001', studentId: 'u005', score: 72, grade: 'B',  status: 'graded',  submittedDate: '2024-10-15', teacherNote: 'Good effort. Watch loop boundaries.', studentNote: '' },
    { id: 'g017', assignmentId: 'a002', studentId: 'u005', score: 68, grade: 'C+', status: 'graded',  submittedDate: '2024-10-20', teacherNote: 'Normalization incomplete.', studentNote: '' },
    { id: 'g018', assignmentId: 'a005', studentId: 'u005', score: null, grade: null, status: 'pending', submittedDate: null, teacherNote: '', studentNote: '' },
    // Pichaya u006
    { id: 'g019', assignmentId: 'a001', studentId: 'u006', score: 80, grade: 'B+', status: 'graded',  submittedDate: '2024-10-14', teacherNote: 'Good work, clean code.', studentNote: '' },
    { id: 'g020', assignmentId: 'a003', studentId: 'u006', score: 77, grade: 'B',  status: 'graded',  submittedDate: '2024-10-25', teacherNote: 'Solid attempt.', studentNote: '' },
    { id: 'g021', assignmentId: 'a004', studentId: 'u006', score: 83, grade: 'B+', status: 'graded',  submittedDate: '2024-10-05', teacherNote: 'Good security concepts.', studentNote: '' },
    // Thanakorn u007
    { id: 'g022', assignmentId: 'a001', studentId: 'u007', score: 97, grade: 'A',  status: 'graded',  submittedDate: '2024-10-11', teacherNote: 'Exceptional! Best submission this semester.', studentNote: '' },
    { id: 'g023', assignmentId: 'a002', studentId: 'u007', score: 93, grade: 'A',  status: 'graded',  submittedDate: '2024-10-17', teacherNote: 'Excellent database design.', studentNote: '' },
    // Siriporn u008
    { id: 'g024', assignmentId: 'a001', studentId: 'u008', score: 60, grade: 'C',  status: 'graded',  submittedDate: '2024-10-15', teacherNote: 'Needs more practice.', studentNote: 'Need to review recursion.' },
    { id: 'g025', assignmentId: 'a002', studentId: 'u008', score: 55, grade: 'D+', status: 'graded',  submittedDate: '2024-10-20', teacherNote: 'ER diagram incorrect. Come see me.', studentNote: '' },
    // Arthit u009
    { id: 'g026', assignmentId: 'a001', studentId: 'u009', score: 48, grade: 'F',  status: 'graded',  submittedDate: '2024-10-16', teacherNote: 'Failing — urgent counseling needed.', studentNote: '' },
    { id: 'g027', assignmentId: 'a002', studentId: 'u009', score: 52, grade: 'D+', status: 'graded',  submittedDate: '2024-10-21', teacherNote: 'Please attend extra sessions.', studentNote: '' },
    // Duangjai u010
    { id: 'g028', assignmentId: 'a001', studentId: 'u010', score: 89, grade: 'A',  status: 'graded',  submittedDate: '2024-10-13', teacherNote: 'Very impressive for year 1!', studentNote: '' },
    { id: 'g029', assignmentId: 'a003', studentId: 'u010', score: 84, grade: 'B+', status: 'graded',  submittedDate: '2024-10-25', teacherNote: 'Strong performance.', studentNote: '' },
  ];

  function init() {
    if (!localStorage.getItem('etp_seeded')) {
      localStorage.setItem('etp_users',       JSON.stringify(SEED_USERS));
      localStorage.setItem('etp_assignments', JSON.stringify(SEED_ASSIGNMENTS));
      localStorage.setItem('etp_grades',      JSON.stringify(SEED_GRADES));
      localStorage.setItem('etp_seeded',      'true');
    }
  }

  function get(key)       { return JSON.parse(localStorage.getItem(key) || '[]'); }
  function set(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

  function login(identifier, password, role) {
    const users = get('etp_users');
    const user  = users.find(u =>
      u.role === role && u.password === password &&
      (u.email === identifier || u.studentId === identifier)
    );
    if (user) { localStorage.setItem('etp_current_user', JSON.stringify(user)); return user; }
    return null;
  }

  function logout()       { localStorage.removeItem('etp_current_user'); }
  function getCurrentUser() { return JSON.parse(localStorage.getItem('etp_current_user') || 'null'); }

  function getAssignments()          { return get('etp_assignments'); }
  function addAssignment(data) {
    const assignments = get('etp_assignments');
    const item = { id: 'a' + Date.now(), ...data, icon: '📄', iconBg: '#F5F3FF' };
    assignments.push(item);
    set('etp_assignments', assignments);
    return item;
  }

  function getGradesForStudent(studentId)      { return get('etp_grades').filter(g => g.studentId === studentId); }
  function getGradesForAssignment(assignmentId){ return get('etp_grades').filter(g => g.assignmentId === assignmentId); }
  function getAllGrades()                       { return get('etp_grades'); }

  function saveGrade(assignmentId, studentId, score, grade, teacherNote) {
    const grades = get('etp_grades');
    const idx    = grades.findIndex(g => g.assignmentId === assignmentId && g.studentId === studentId);
    if (idx >= 0) {
      grades[idx] = { ...grades[idx], score, grade, teacherNote, status: 'graded' };
    } else {
      grades.push({ id: 'g' + Date.now(), assignmentId, studentId, score, grade, teacherNote, status: 'graded', submittedDate: new Date().toISOString().slice(0,10), studentNote: '' });
    }
    set('etp_grades', grades);
  }

  function saveStudentNote(assignmentId, studentId, note) {
    const grades = get('etp_grades');
    const idx    = grades.findIndex(g => g.assignmentId === assignmentId && g.studentId === studentId);
    if (idx >= 0) { grades[idx].studentNote = note; set('etp_grades', grades); }
  }

  function getAllStudents()  { return get('etp_users').filter(u => u.role === 'student'); }
  function getAllTeachers()  { return get('etp_users').filter(u => u.role === 'teacher'); }

  function getStudentAvgScore(studentId) {
    const grades = get('etp_grades').filter(g => g.studentId === studentId && g.score !== null);
    if (!grades.length) return 0;
    return Math.round(grades.reduce((s,g) => s + g.score, 0) / grades.length);
  }

  function gradeLetterToGpa(letter) {
    return ({ 'A':4.0,'B+':3.5,'B':3.0,'C+':2.5,'C':2.0,'D+':1.5,'D':1.0,'F':0 })[letter] || 0;
  }

  function calcGpa(studentId) {
    const grades = get('etp_grades').filter(g => g.studentId === studentId && g.grade);
    if (!grades.length) return '0.00';
    return (grades.reduce((s,g) => s + gradeLetterToGpa(g.grade), 0) / grades.length).toFixed(2);
  }

  return {
    init, login, logout, getCurrentUser,
    getAssignments, addAssignment,
    getGradesForStudent, getGradesForAssignment, getAllGrades,
    saveGrade, saveStudentNote,
    getAllStudents, getAllTeachers,
    getStudentAvgScore, calcGpa
  };
})();

DB.init();
