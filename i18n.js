/**
 * i18n.js — ScoreTrack language switcher (Thai / English)
 */

const I18N = (() => {
  const STRINGS = {
    en: {
      // Nav
      nav_dashboard:    'My Performance',
      nav_assignments:  'Assignments',
      nav_grades:       'Grades',
      nav_tdashboard:   'Course Overview',
      nav_tassignments: 'Assignments',
      nav_tstudents:    'Students',
      // Page titles
      page_dashboard_title: 'My Performance',
      page_dashboard_sub:   'Semester 1 / 2567 — overview at a glance',
      page_assign_title:    'All Assignments & Exams',
      page_assign_sub:      'Submitted, pending, and graded work',
      page_grades_title:    'Grades & GPA',
      page_grades_sub:      'Subject breakdown and cumulative GPA',
      page_tdashboard_title:'Course Overview',
      page_tdashboard_sub:  'CS301 Algorithms · Semester 1 / 2567',
      page_tassign_title:   'Assignments & Exams',
      page_tassign_sub:     'Manage all tasks assigned to your class',
      page_tstudents_title: 'Student Performance',
      page_tstudents_sub:   'Grade work and write feedback for each student',
      // Stats
      stat_total_assign:  'Total assignments',
      stat_graded:        'Submitted & graded',
      stat_completion:    '% completion',
      stat_avg_score:     'Average score',
      stat_good_standing: '▲ Good standing',
      stat_needs_attn:    '▼ Needs attention',
      stat_gpa:           'GPA (this term)',
      stat_cumulative:    'Cumulative',
      stat_students:      'Total students',
      stat_active_assign: 'Active assignments',
      stat_at_risk:       'At-risk students',
      stat_below60:       'Below 60% avg',
      stat_class_avg:     'Class average score',
      stat_on_track:      'On track',
      // Sections
      upcoming_deadlines: 'Upcoming deadlines',
      no_pending:         'No pending assignments. All caught up! 🎉',
      at_risk_students:   'At-risk students',
      flagged:            'students flagged',
      score_dist:         'Class score distribution',
      // Badges
      submitted:  '✓ Submitted',
      overdue:    'Overdue',
      pending:    'Pending',
      at_risk:    'At risk',
      not_graded: 'Not graded',
      // Actions
      btn_signin:       'Sign In',
      btn_logout:       'Log out',
      btn_save_note:    'Save note',
      btn_save_fb:      'Save feedback',
      btn_add_assign:   '+ Add assignment',
      btn_cancel:       'Cancel',
      btn_add:          'Add assignment',
      // Filters
      filter_all:       'All students',
      filter_risk:      'At risk only',
      filter_excellent: 'Excellent (A)',
      // Add form
      add_title_label:    'Assignment title',
      add_subject_label:  'Subject',
      add_type_label:     'Type',
      add_due_label:      'Due date',
      add_max_label:      'Max score',
      add_title_ph:       'e.g. Midterm Exam: OOP',
      // Student card
      overall: 'Overall',
      all_graded: '✅ All assignments graded',
      feedback_label: 'Feedback / note to student',
      feedback_ph:    'Write instructor feedback...',
      risk_warning:   'Average {avg}% — below recommended threshold. Consider scheduling office hours.',
      // GPA
      gpa_label:    'Cumulative GPA',
      gpa_sub:      'Based on graded subjects this term',
      gpa_proj:     'Projected end-of-term:',
      // Login
      welcome_back: 'Welcome back',
      signin_sub:   'Sign in to continue to ScoreTrack',
      label_email:  'Email / Student ID',
      label_pass:   'Password',
      // Due/submitted
      due:       'Due',
      submitted: 'Submitted',
      days_left: 'days left',
      // Demo hint
      demo_student: 'Demo: Student ID = <strong>65010001</strong>, password = <strong>password</strong>',
      demo_teacher: 'Demo: email = <strong>teacher@uni.ac.th</strong>, password = <strong>password</strong>',
    },
    th: {
      nav_dashboard:    'ผลการเรียน',
      nav_assignments:  'งานและการสอบ',
      nav_grades:       'เกรด',
      nav_tdashboard:   'ภาพรวมรายวิชา',
      nav_tassignments: 'งานและการสอบ',
      nav_tstudents:    'นักศึกษา',
      page_dashboard_title: 'ผลการเรียนของฉัน',
      page_dashboard_sub:   'ภาคการศึกษา 1 / 2567 — ภาพรวมในหน้าเดียว',
      page_assign_title:    'งานและการสอบทั้งหมด',
      page_assign_sub:      'งานที่ส่งแล้ว รอส่ง และให้คะแนนแล้ว',
      page_grades_title:    'เกรดและ GPA',
      page_grades_sub:      'คะแนนแยกตามวิชาและ GPA สะสม',
      page_tdashboard_title:'ภาพรวมรายวิชา',
      page_tdashboard_sub:  'CS301 อัลกอริทึม · ภาคการศึกษา 1 / 2567',
      page_tassign_title:   'งานและการสอบ',
      page_tassign_sub:     'จัดการงานที่มอบหมายให้นักศึกษาทั้งหมด',
      page_tstudents_title: 'ผลการเรียนนักศึกษา',
      page_tstudents_sub:   'ให้คะแนนและเขียน feedback สำหรับนักศึกษาแต่ละคน',
      stat_total_assign:  'งานทั้งหมด',
      stat_graded:        'ส่งแล้วและให้คะแนนแล้ว',
      stat_completion:    '% ความสมบูรณ์',
      stat_avg_score:     'คะแนนเฉลี่ย',
      stat_good_standing: '▲ อยู่ในเกณฑ์ดี',
      stat_needs_attn:    '▼ ต้องปรับปรุง',
      stat_gpa:           'GPA (เทอมนี้)',
      stat_cumulative:    'สะสม',
      stat_students:      'นักศึกษาทั้งหมด',
      stat_active_assign: 'งานที่เปิดอยู่',
      stat_at_risk:       'นักศึกษาที่ต้องติดตาม',
      stat_below60:       'คะแนนเฉลี่ยต่ำกว่า 60%',
      stat_class_avg:     'คะแนนเฉลี่ยทั้งกลุ่ม',
      stat_on_track:      'อยู่ในเกณฑ์ปกติ',
      upcoming_deadlines: 'กำหนดส่งที่กำลังมาถึง',
      no_pending:         'ไม่มีงานค้างอยู่ เสร็จหมดแล้ว! 🎉',
      at_risk_students:   'นักศึกษาที่ต้องติดตาม',
      flagged:            'คนที่ถูกแจ้งเตือน',
      score_dist:         'การกระจายคะแนนทั้งกลุ่ม',
      submitted:  '✓ ส่งแล้ว',
      overdue:    'เกินกำหนด',
      pending:    'รอส่ง',
      at_risk:    'ต้องติดตาม',
      not_graded: 'ยังไม่ให้คะแนน',
      btn_signin:       'เข้าสู่ระบบ',
      btn_logout:       'ออกจากระบบ',
      btn_save_note:    'บันทึกโน้ต',
      btn_save_fb:      'บันทึก feedback',
      btn_add_assign:   '+ เพิ่มงาน',
      btn_cancel:       'ยกเลิก',
      btn_add:          'เพิ่มงาน',
      filter_all:       'นักศึกษาทั้งหมด',
      filter_risk:      'เฉพาะกลุ่มเสี่ยง',
      filter_excellent: 'เกรด A (ดีเยี่ยม)',
      add_title_label:    'ชื่องาน',
      add_subject_label:  'วิชา',
      add_type_label:     'ประเภท',
      add_due_label:      'กำหนดส่ง',
      add_max_label:      'คะแนนเต็ม',
      add_title_ph:       'เช่น สอบกลางภาค: OOP',
      overall: 'ภาพรวม',
      all_graded: '✅ ให้คะแนนครบทุกงานแล้ว',
      feedback_label: 'ข้อเสนอแนะ / โน้ตถึงนักศึกษา',
      feedback_ph:    'เขียน feedback ให้นักศึกษา...',
      risk_warning:   'คะแนนเฉลี่ย {avg}% — ต่ำกว่าเกณฑ์ที่แนะนำ ควรนัดพบเพื่อให้คำปรึกษา',
      gpa_label:    'GPA สะสม',
      gpa_sub:      'คำนวณจากวิชาที่ให้คะแนนแล้วในเทอมนี้',
      gpa_proj:     'คาดการณ์ปลายเทอม:',
      welcome_back: 'ยินดีต้อนรับกลับมา',
      signin_sub:   'เข้าสู่ระบบ ScoreTrack',
      label_email:  'อีเมล / รหัสนักศึกษา',
      label_pass:   'รหัสผ่าน',
      due:       'กำหนดส่ง',
      submitted: 'ส่งแล้ว',
      days_left: 'วันที่เหลือ',
      demo_student: 'ทดลองใช้: รหัสนักศึกษา = <strong>65010001</strong>, รหัสผ่าน = <strong>password</strong>',
      demo_teacher: 'ทดลองใช้: อีเมล = <strong>teacher@uni.ac.th</strong>, รหัสผ่าน = <strong>password</strong>',
    }
  };

  let current = localStorage.getItem('etp_lang') || 'en';

  function t(key, vars) {
    let str = (STRINGS[current] || STRINGS['en'])[key] || key;
    if (vars) Object.entries(vars).forEach(([k,v]) => { str = str.replace('{'+k+'}', v); });
    return str;
  }

  function setLang(lang) {
    current = lang;
    localStorage.setItem('etp_lang', lang);
    document.dispatchEvent(new CustomEvent('langchange'));
  }

  function getLang() { return current; }

  return { t, setLang, getLang };
})();
