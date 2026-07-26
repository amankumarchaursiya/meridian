/* ==================================================================
   meridian - "The Ledger" (Supabase Edition)
   Plain HTML/CSS/JS, no build step. Core data structures are now
   synced directly with Supabase, with automatic local persistence.
   ================================================================== */

/* ---------------------- 1. ICONS ---------------------- */

var ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21"/><path d="M4 5.5V19a2.5 2.5 0 0 0 2.5 2H20"/></svg>',
  upload:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l6 6v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5a1 1 0 0 0 1 1h5"/><path d="M9 16l3-3 3 3M12 13v6"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4A8.4 8.4 0 0 1 4 15a8.4 8.4 0 0 1 12.6-9.9A8.4 8.4 0 0 1 21 11.5Z"/><path d="M8.5 11.5h7M8.5 14.5h4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/></svg>',
  mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12v16l-6-4-6 4Z"/></svg>',
  users:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.6"/><path d="M15 14.3c2.9.3 5 2.4 5 5.7"/></svg>',
  logout:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8 4 12l5 4M15 8l5 4-5 4"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 21.5 20h-19Z"/><path d="M12 9.5v4.2M12 17h.01"/></svg>',
  layers:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>'
};
function ic(name) {
  return '<span class="icon">' + (ICONS[name] || "") + "</span>";
}

/* ---------------------- 2. TOAST ---------------------- */

function toast(message, type) {
  var root = document.getElementById("toast-root");
  if (!root) return;
  var el = document.createElement("div");
  el.className = "toast" + (type ? " " + type : "");
  var iconName =
    type === "success" ? "check" : type === "error" ? "warn" : "bell";
  el.innerHTML = ic(iconName) + "<span>" + message + "</span>";
  root.appendChild(el);
  setTimeout(function () {
    el.classList.add("leaving");
    setTimeout(function () {
      el.remove();
    }, 260);
  }, 3200);
}

/* ---------------------- 3. MODAL ---------------------- */

function openConfirm(opts) {
  var overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "modal-overlay";
  overlay.innerHTML =
    '<div class="modal-box">' +
    "<h3>" +
    opts.title +
    "</h3>" +
    "<p>" +
    opts.body +
    "</p>" +
    '<div class="modal-actions">' +
    '<button class="btn btn-sm btn-ghost" onclick="closeModal()">Cancel</button>' +
    '<button class="btn btn-sm ' +
    (opts.danger ? "btn-danger" : "btn-stamp") +
    '" id="modal-confirm-btn">' +
    opts.confirmLabel +
    "</button>" +
    "</div>" +
    "</div>";
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });
  document.body.appendChild(overlay);
  document.getElementById("modal-confirm-btn").onclick = function () {
    closeModal();
    opts.onConfirm();
  };
}
function closeModal() {
  var overlay = document.getElementById("modal-overlay");
  if (overlay) overlay.remove();
}

/* ---------------------- 4. DATA & SUPABASE CONFIG ---------------------- */

var SUPABASE_URL = 'https://kqpgrjuzptwmcnnfawlo.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxcGdyanV6cHR3bWNubmZhd2xvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNTc4ODAsImV4cCI6MjEwMDYzMzg4MH0.NOiPt_gX62J7-XHYWwl5Jz_EmHvsE47E0qjyYvD0t9Y';
var supabaseClient = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

var users = [];
var courses = [];
var lectures = [];
var assignments = [];
var submissions = [];
var doubts = [];
var announcements = [];
var enrollments = [];

/* ---------------------- 5. STATE & HELPERS ---------------------- */

var state = {
  page: "home",
  authTab: "login",
  currentUser: null,
  errorMessage: "",

  teacherTab: "courses",
  studentTab: "browse",

  selectedcourseid: null,
  selectedLectureId: null,
  announcecourseid: null,

  showCreateCourseForm: false,
  showAddLectureForm: false,
  showAddAssignmentForm: false,
  
  // Editing states
  editingCourseId: null,
  editingLectureId: null,
  editingAssignmentId: null
};

function findUser(id) {
  return users.find(function (u) {
    return u.id === id;
  });
}
function findCourse(id) {
  return courses.find(function (c) {
    return c.id === id;
  });
}
function findLecture(id) {
  return lectures.find(function (l) {
    return l.id === id;
  });
}
function todayStr() {
  return new Date().toISOString().split("T")[0];
}
function initials(name) {
  return (name || "?")
    .split(" ")
    .map(function (w) {
      return w[0];
    })
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function downloadFile(url) {
  if (!url) {
    toast("No file available for download.", "error");
    return;
  }
  window.open(url, '_blank');
}

// Interactive helper to preview multiple file selections dynamically in forms
function handleFilePreview(inputElementId, previewContainerId) {
  var input = document.getElementById(inputElementId);
  var container = document.getElementById(previewContainerId);
  if (!input || !container) return;

  container.innerHTML = "";
  if (!input.files || input.files.length === 0) return;

  var list = document.createElement("ul");
  list.style.cssText = "margin: 6px 0 0 16px; font-size: 12.5px; color: var(--paper-ink-soft);";

  Array.from(input.files).forEach(function(file) {
    var li = document.createElement("li");
    li.textContent = file.name + " (" + Math.round(file.size / 1024) + " KB)";
    list.appendChild(li);

    // If it's an image, generate a clean inline thumbnail preview for each selected file
    if (file.type.startsWith('image/')) {
      var reader = new FileReader();
      reader.onload = function(e) {
        var img = document.createElement("img");
        img.src = e.target.result;
        img.style.cssText = "max-height: 80px; max-width: 100px; display: block; margin-top: 4px; border-radius: 4px; border: 1px solid var(--paper-line);";
        container.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  });
  container.appendChild(list);
}

function saveData() {
  var persistentState = {
    currentUser: state.currentUser,
    page: state.page,
    authTab: state.authTab,
    teacherTab: state.teacherTab,
    studentTab: state.studentTab,
    selectedcourseid: state.selectedcourseid,
    selectedLectureId: state.selectedLectureId,
    announcecourseid: state.announcecourseid
  };
  try {
    localStorage.setItem("classflowState", JSON.stringify(persistentState));
  } catch (e) {}
}

async function loadDataFromSupabase() {
  if (!supabaseClient) {
    toast("Supabase client failed to load.", "error");
    return;
  }
  try {
    let [uRes, cRes, lRes, asgnRes, subRes, dRes, aRes, eRes] = await Promise.all([
      supabaseClient.from('users').select('*'),
      supabaseClient.from('courses').select('*'),
      supabaseClient.from('lectures').select('*'),
      supabaseClient.from('assignments').select('*'),
      supabaseClient.from('submissions').select('*'),
      supabaseClient.from('doubts').select('*'),
      supabaseClient.from('announcements').select('*'),
      supabaseClient.from('enrollments').select('*')
    ]);

    if (uRes.data) users = uRes.data;
    if (cRes.data) courses = cRes.data;
    if (lRes.data) lectures = lRes.data;
    if (asgnRes.data) assignments = asgnRes.data;
    if (subRes.data) submissions = subRes.data;
    if (dRes.data) doubts = dRes.data;
    if (aRes.data) announcements = aRes.data;
    if (eRes.data) enrollments = eRes.data;

    var savedState = localStorage.getItem("classflowState");
    if (savedState) {
      var data = JSON.parse(savedState);
      if (data.currentUser) {
        var freshUser = users.find(function(u) { return u.id === data.currentUser.id; });
        state.currentUser = freshUser || data.currentUser;
      }
      if (data.page) state.page = data.page;
      if (data.authTab) state.authTab = data.authTab;
      if (data.teacherTab) state.teacherTab = data.teacherTab;
      if (data.studentTab) state.studentTab = data.studentTab;
      if (data.selectedcourseid) state.selectedcourseid = data.selectedcourseid;
      if (data.selectedLectureId) state.selectedLectureId = data.selectedLectureId;
      if (data.announcecourseid) state.announcecourseid = data.announcecourseid;
    }
  } catch (err) {
    console.error("Error loading data from Supabase:", err);
  }
  render();
}

/* ---------------------- 6. RENDER ---------------------- */

function render() {
  var app = document.getElementById("app");
  if (!app) return;

  if (state.page === "home") {
    app.innerHTML = renderPublicHeader() + renderHomePage();
    return;
  }
  if (state.page === "courses") {
    app.innerHTML = renderPublicHeader() + renderPublicCoursesPage();
    return;
  }
  if (state.page === "auth") {
    app.innerHTML = renderAuthPage();
    return;
  }

  var nav = renderSidebar();
  var body = "";
  if (state.page === "admin") body = renderAdminPage();
  if (state.page === "teacher") body = renderTeacherPage();
  if (state.page === "student") body = renderStudentPage();

  app.innerHTML =
    '<div class="app-shell">' +
    nav +
    '<main class="app-main">' +
    body +
    "</main></div>";
}

/* ---- public header ---- */

function renderPublicHeader() {
  return (
    // <div class="brand-mark">CF</div>\
    '\
    <header class="public-header">\
      <div class="brand">\
        <div class="brand-name">meridian</div>\
        <span class="brand-tag">NOT another WhatsApp group</span>\
      </div>\
      <nav class="public-nav">\
        <button class="nav-link ' +
    (state.page === "home" ? "active" : "") +
    '" onclick="goToPage(\'home\')">Home</button>\
        <button class="nav-link ' +
    (state.page === "courses" ? "active" : "") +
    '" onclick="goToPage(\'courses\')">Courses</button>\
        <span class="nav-divider"></span>\
        <button class="btn btn-sm btn-ghost" onclick="goToAuth(\'login\')">Log in</button>\
        <button class="btn btn-sm btn-stamp" onclick="goToAuth(\'signup\')">Sign up free</button>\
      </nav>\
    </header>'
  );
}

/* ---- home ---- */

function renderHomePage() {
  var previewCourses = courses.slice(0, 3);
  var previewHtml = previewCourses
    .map(function (c) {
      var teacher = findUser(c.teacherid);
      var lectureCount = lectures.filter(function (l) {
        return l.courseid === c.id;
      }).length;
      return (
        '<div class="course-card">\
      <span class="badge badge-gold">' +
        c.category +
        "</span>\
      <h3>" +
        c.title +
        "</h3>\
      <p>" +
        (c.description || "") +
        '</p>\
      <div class="course-card-foot">' +
        lectureCount +
        " lecture(s) &middot; " +
        (teacher ? teacher.name : "Independent teacher") +
        '</div>\
      <button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="goToAuth(\'signup\')">Sign up to enroll</button>\
    </div>'
      );
    })
    .join("");

  var ledgerRows =
    lectures
      .slice(0, 3)
      .map(function (l, i) {
        return (
          '<div class="ledger-row">\
      <span class="stamp-num ' +
          (i === 0 ? "is-done" : i === 1 ? "is-current" : "") +
          '">' +
          String(l.number).padStart(2, "0") +
          '</span>\
      <div><div class="ledger-row-title">' +
          l.title +
          '</div><div class="ledger-row-meta">' +
          l.date +
          "</div></div>\
    </div>"
        );
      })
      .join("") ||
    '<p class="empty-text">Add your first lecture to see it here.</p>';

  return (
    '\
    <div class="public-main">\
      <section class="hero">\
        <div>\
          <div class="eyebrow hero-eyebrow">a lecture workspace</div>\
          <h1>Every lecture gets <em>its own page.</em><br>Nothing buried in chat again.</h1>\
          <p class="hero-sub">meridian replaces the WhatsApp-group workflow coaching institutes and solo teachers rely on - notes, source code, assignments and doubts, kept in one permanent, searchable ledger.</p>\
          <div class="hero-actions">\
            <button class="btn btn-stamp" onclick="goToPage(\'courses\')">Browse courses ' +
    ic("arrow") +
    '</button>\
            <button class="btn btn-ghost" onclick="goToAuth(\'signup\')">Get started free</button>\
          </div>\
          <div class="hero-proof">\
            <div class="proof-item"><span class="proof-num">' +
    courses.length +
    '</span><span class="proof-label">Courses running</span></div>\
            <div class="proof-item"><span class="proof-num">' +
    lectures.length +
    '</span><span class="proof-label">Lectures logged</span></div>\
            <div class="proof-item"><span class="proof-num">' +
    users.filter(function (u) {
      return u.role === "student";
    }).length +
    '</span><span class="proof-label">Students enrolled</span></div>\
          </div>\
        </div>\
        <div>\
          <div class="ledger-card">' +
    ledgerRows +
    '</div>\
        </div>\
      </section>\
\
      <section class="section">\
        <div class="section-head">\
          <div class="eyebrow">Why switch</div>\
          <h2>Built for the way classes actually run</h2>\
          <p>Three habits that disappear the moment you move off group chat.</p>\
        </div>\
        <div class="feature-grid">\
          <div class="feature-card">\
            <div class="feature-icon">' +
    ic("book") +
    '</div>\
            <h3>One page per lecture</h3>\
            <p>Notes, source code and assigned tasks live together - no more scrolling chat history to find last week\'s file.</p>\
          </div>\
          <div class="feature-card">\
            <div class="feature-icon">' +
    ic("upload") +
    '</div>\
            <h3>Multi-file code & media submissions</h3>\
            <p>Students can upload extension code files (.html, .js, .css) alongside outcome images/videos, all downloadable by everyone.</p>\
          </div>\
          <div class="feature-card">\
            <div class="feature-icon">' +
    ic("chat") +
    '</div>\
            <h3>Doubts without the noise</h3>\
            <p>Questions stay tied to the course and lecture they\'re about, with a clear open or answered status.</p>\
          </div>\
        </div>\
      </section>\
\
      <section class="section" style="padding-top:8px;">\
        <div class="section-head">\
          <div class="eyebrow">Catalog</div>\
          <h2>Popular courses</h2>\
        </div>\
        <div class="course-grid">' +
    (previewHtml || '<p class="empty-text">No courses published yet.</p>') +
    "</div>\
      </section>\
    </div>"
  );
}

/* ---- public courses ---- */

function renderPublicCoursesPage() {
  var rows = courses
    .map(function (c) {
      var teacher = findUser(c.teacherid);
      var lectureCount = lectures.filter(function (l) {
        return l.courseid === c.id;
      }).length;
      return (
        '<div class="course-card">\
      <span class="badge badge-gold">' +
        c.category +
        "</span>\
      <h3>" +
        c.title +
        "</h3>\
      <p>" +
        (c.description || "") +
        '</p>\
      <div class="course-card-foot">' +
        lectureCount +
        " lecture(s) &middot; " +
        (teacher ? teacher.name : "Independent teacher") +
        '</div>\
      <button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="goToAuth(\'signup\')">Sign up to enroll</button>\
    </div>'
      );
    })
    .join("");

  return (
    '\
    <div class="public-main">\
      <div class="section" style="padding-bottom:12px;">\
        <div class="eyebrow">Catalog</div>\
        <h1 class="page-title" style="margin-top:10px;">Every course on meridian</h1>\
        <p class="page-subtitle">Sign up to enroll and start submitting work.</p>\
      </div>\
      <div class="course-grid">' +
    (rows || '<p class="empty-text">No courses published yet.</p>') +
    "</div>\
    </div>"
  );
}

/* ---- auth ---- */

function renderAuthPage() {
  var loginForm =
    '\
    <form onsubmit="return handleLogin(event)">\
      <div class="field"><label>Email</label><input type="email" id="loginEmail" required></div>\
      <div class="field"><label>Password</label><input type="password" id="loginPassword" required></div>\
      <button class="btn btn-stamp btn-block" type="submit">Log in ' +
    ic("arrow") +
    "</button>\
    </form>";

  var signupForm =
    '\
    <form onsubmit="return handleSignup(event)">\
      <div class="field"><label>Full name</label><input type="text" id="signupName" required></div>\
      <div class="field"><label>Email</label><input type="email" id="signupEmail" required></div>\
      <div class="field"><label>Password</label><input type="password" id="signupPassword" required></div>\
      <div class="field">\
        <label>I am a</label>\
        <select id="signupRole">\
          <option value="student">Student</option>\
          <option value="teacher">Teacher</option>\
        </select>\
      </div>\
      <button class="btn btn-stamp btn-block" type="submit">Create account ' +
    ic("arrow") +
    "</button>\
    </form>";

  return (
    // <div class="brand-mark">CF</div>\
    '\
    <div class="auth-shell">\
      <div class="auth-side">\
        <div class="brand">\
          <div class="brand-name">meridian</div>\
        </div>\
        <p class="auth-side-quote">&ldquo;Every lecture gets <span>its own page</span>. Nothing is ever buried in chat again.&rdquo;</p>\
        <p class="auth-side-foot">The ledger for institutes and independent teachers - ' +
    courses.length +
    " courses, " +
    lectures.length +
    // <div class="brand-mark">CF</div>\
    ' lectures logged so far.</p>\
      </div>\
      <div class="auth-form-col">\
        <div class="auth-box">\
          <button class="btn-link" style="margin-bottom:10px;" onclick="goToPage(\'home\')">&lsaquo; Back to home</button>\
          <div class="brand">\
            <div class="brand-name">meridian</div>\
          </div>\
          <p style="color:var(--text-mute); font-size:13.5px; margin-top:8px;">NOT another WhatsApp group.</p>\
\
          <div class="auth-tabs">\
            <button class="' +
    (state.authTab === "login" ? "active" : "") +
    '" onclick="setAuthTab(\'login\')">Login</button>\
            <button class="' +
    (state.authTab === "signup" ? "active" : "") +
    '" onclick="setAuthTab(\'signup\')">Sign up</button>\
          </div>\
\
          ' +
    (state.authTab === "login" ? loginForm : signupForm) +
    "\
          " +
    (state.errorMessage
      ? '<p class="error-text">' + state.errorMessage + "</p>"
      : "") +
    '\
        </div>\
      </div>\
    </div>'
  );
}

/* ---- sidebar (post-login shell) ---- */

function renderSidebar() {
  var u = state.currentUser;
  if (!u) return "";
  var links = "";

  if (state.page === "admin") {
    links = sidebarLink("home", "Overview", true, "");
  }
  if (state.page === "teacher") {
    links =
      sidebarLink(
        "book",
        "My Courses",
        state.teacherTab === "courses",
        "setTeacherTab('courses')",
      ) +
      sidebarLink(
        "upload",
        "Submissions",
        state.teacherTab === "submissions",
        "setTeacherTab('submissions')",
      ) +
      sidebarLink(
        "chat",
        "Doubts",
        state.teacherTab === "doubts",
        "setTeacherTab('doubts')",
      ) +
      sidebarLink(
        "bell",
        "Announcements",
        state.teacherTab === "announcements",
        "setTeacherTab('announcements')",
      );
  }
  if (state.page === "student") {
    links =
      sidebarLink(
        "grid",
        "Browse Courses",
        state.studentTab === "browse",
        "setStudentTab('browse')",
      ) +
      sidebarLink(
        "mark",
        "My Courses",
        state.studentTab === "mycourses",
        "setStudentTab('mycourses')",
      ) +
      sidebarLink(
        "chat",
        "Doubts",
        state.studentTab === "doubts",
        "setStudentTab('doubts')",
      ) +
      sidebarLink(
        "bell",
        "Announcements",
        state.studentTab === "announcements",
        "setStudentTab('announcements')",
      );
  }

  return (
    // <div class="brand-mark">CF</div>\
    '\
    <aside class="sidebar">\
      <div class="sidebar-brand">\
      <div class="brand-name" style="font-size:16px;">meridian</div>\
      </div>\
      <nav class="sidebar-nav">' +
    links +
    '</nav>\
      <div class="sidebar-foot">\
        <div class="avatar">' +
    initials(u.name) +
    '</div>\
        <div>\
          <div class="sidebar-user-name">' +
    u.name +
    '</div>\
          <div class="sidebar-user-role">' +
    u.role.toUpperCase() +
    '</div>\
        </div>\
        <button class="sidebar-logout" title="Log out" onclick="logout()">' +
    ic("logout") +
    "</button>\
      </div>\
    </aside>"
  );
}
function sidebarLink(icon, label, isActive, onclick) {
  return (
    '<button class="sidebar-link ' +
    (isActive ? "active" : "") +
    '" ' +
    (onclick ? 'onclick="' + onclick + '"' : "") +
    ">" +
    ic(icon) +
    "<span>" +
    label +
    "</span></button>"
  );
}

/* ---- admin ---- */

function renderAdminPage() {
  var teacherCount = users.filter(function (u) {
    return u.role === "teacher";
  }).length;
  var studentCount = users.filter(function (u) {
    return u.role === "student";
  }).length;

  var teacherRows = users
    .filter(function (u) {
      return u.role === "teacher";
    })
    .map(function (t) {
      var myTitles =
        courses
          .filter(function (c) {
            return c.teacherid === t.id;
          })
          .map(function (c) {
            return c.title;
          })
          .join(", ") || "No courses yet";
      return (
        '<div class="card-row">\
      <div><strong>' +
        t.name +
        '</strong><br><span style="color:var(--paper-ink-soft); font-size:13px">' +
        myTitles +
        '</span></div>\
      <button class="btn btn-sm btn-danger" onclick="confirmDeleteUser(\'' +
        t.id +
        "','" +
        t.name +
        "')\">Remove</button>\
    </div>"
      );
    })
    .join("");

  var studentRows = users
    .filter(function (u) {
      return u.role === "student";
    })
    .map(function (s) {
      var count = enrollments.filter(function (e) {
        return e.studentid === s.id;
      }).length;
      return (
        '<div class="card-row">\
      <div><strong>' +
        s.name +
        '</strong><br><span style="color:var(--paper-ink-soft); font-size:13px">' +
        count +
        ' course(s) enrolled</span></div>\
      <button class="btn btn-sm btn-danger" onclick="confirmDeleteUser(\'' +
        s.id +
        "','" +
        s.name +
        "')\">Remove</button>\
    </div>"
      );
    })
    .join("");

  return (
    '\
    <div class="page">\
      <div class="eyebrow">Admin</div>\
      <h1 class="page-title" style="margin-top:8px;">Institute overview</h1>\
      <p class="page-subtitle">Manage every teacher and student on meridian from here.</p>\
\
      <div class="stats-grid" style="margin-top:26px;">\
        <div class="stat-card"><div><div class="stat-number">' +
    teacherCount +
    '</div><div class="stat-label">Teachers</div></div><div class="stat-icon" style="background:rgba(62,128,116,.18); color:var(--teal-300);">' +
    ic("users") +
    '</div></div>\
        <div class="stat-card"><div><div class="stat-number">' +
    studentCount +
    '</div><div class="stat-label">Students</div></div><div class="stat-icon" style="background:rgba(217,164,65,.16); color:var(--gold-400);">' +
    ic("mark") +
    '</div></div>\
        <div class="stat-card"><div><div class="stat-number">' +
    courses.length +
    '</div><div class="stat-label">Courses</div></div><div class="stat-icon" style="background:rgba(76,154,92,.16); color:var(--success-500);">' +
    ic("book") +
    '</div></div>\
        <div class="stat-card"><div><div class="stat-number">' +
    lectures.length +
    '</div><div class="stat-label">Lectures logged</div></div><div class="stat-icon" style="background:rgba(181,80,58,.15); color:var(--brick-500);">' +
    ic("layers") +
    '</div></div>\
      </div>\
\
      <div class="two-col" style="margin-top:20px;">\
        <div class="card"><h3 style="margin-bottom:12px;">Teachers</h3>' +
    (teacherRows || '<p class="empty-text">No teachers yet.</p>') +
    '</div>\
        <div class="card"><h3 style="margin-bottom:12px;">Students</h3>' +
    (studentRows || '<p class="empty-text">No students yet.</p>') +
    "</div>\
      </div>\
    </div>"
  );
}

/* ---- teacher ---- */

function renderTeacherPage() {
  var titleMap = {
    courses: "My Courses",
    submissions: "Submissions",
    doubts: "Doubts",
    announcements: "Announcements",
  };
  var body = "";
  if (state.teacherTab === "courses")
    body = state.selectedcourseid
      ? renderTeacherCourseDetail()
      : renderTeacherCoursesList();
  if (state.teacherTab === "submissions") body = renderTeacherSubmissions();
  if (state.teacherTab === "doubts") body = renderTeacherDoubts();
  if (state.teacherTab === "announcements")
    body = renderAnnouncementsPage(true);

  return (
    '<div class="page">\
    <div class="eyebrow">Teacher dashboard</div>\
    <h1 class="page-title" style="margin-top:8px;">' +
    titleMap[state.teacherTab] +
    "</h1>\
    " +
    body +
    "</div>"
  );
}

function renderTeacherCoursesList() {
  if (!state.currentUser) return "";
  var myCourses = courses.filter(function (c) {
    return c.teacherid === state.currentUser.id;
  });
  var rows = myCourses
    .map(function (c) {
      var count = lectures.filter(function (l) {
        return l.courseid === c.id;
      }).length;
      
      if (state.editingCourseId === c.id) {
        return (
          '<div class="card-row" style="display:block;">\
            <form onsubmit="return handleEditCourse(event, \'' + c.id + '\')">\
              <div class="field"><label>Course title</label><input type="text" id="editCourseTitle-' + c.id + '" value="' + c.title + '" required></div>\
              <div class="field"><label>Category</label><input type="text" id="editCourseCategory-' + c.id + '" value="' + c.category + '" required></div>\
              <div class="field"><label>Description</label><textarea id="editCourseDesc-' + c.id + '" rows="2">' + (c.description || '') + '</textarea></div>\
              <div style="display:flex; gap:8px; margin-top:8px;">\
                <button class="btn btn-sm btn-stamp" type="submit">Save Changes</button>\
                <button class="btn btn-sm btn-ghost" type="button" onclick="cancelEditCourse()">Cancel</button>\
              </div>\
            </form>\
          </div>'
        );
      }

      return (
        '<div class="card-row">\
      <div style="flex:1; cursor:pointer;" onclick="openCourse(\'' + c.id + '\')"><strong>' +
        c.title +
        '</strong><br><span style="color:var(--paper-ink-soft); font-size:13px">' +
        c.category +
        " &middot; " +
        count +
        ' lecture(s)</span></div>\
      <div style="display:flex; gap:6px; align-items:center;">\
        <button class="btn btn-sm btn-outline-paper" title="Edit Course" onclick="startEditCourse(\'' + c.id + '\')">' + ic('edit') + '</button>\
        <button class="btn btn-sm btn-danger" title="Delete Course" onclick="confirmDeleteCourse(\'' + c.id + '\')">' + ic('trash') + '</button>\
        <span class="icon" style="color:var(--paper-ink-soft); cursor:pointer;" onclick="openCourse(\'' + c.id + '\')">' + ICONS.arrow + '</span>\
      </div>\
    </div>'
      );
    })
    .join("");

  return (
    '\
    <div class="card" style="margin-top:22px;">\
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">\
        <h3>Your courses</h3>\
        <button class="btn btn-sm btn-stamp" onclick="toggleCreateCourseForm()">' +
    ic("plus") +
    " New course</button>\
      </div>\
      " +
    (state.showCreateCourseForm ? renderCreateCourseForm() : "") +
    "\
      " +
    (rows || '<p class="empty-text">You haven\'t created a course yet.</p>') +
    "\
    </div>"
  );
}

function renderCreateCourseForm() {
  return '\
    <form onsubmit="return handleCreateCourse(event)">\
      <div class="field"><label>Course title</label><input type="text" id="courseTitle" required></div>\
      <div class="field"><label>Category</label><input type="text" id="courseCategory" placeholder="e.g. Coding" required></div>\
      <div class="field"><label>Description</label><textarea id="courseDescription" rows="2"></textarea></div>\
      <button class="btn btn-sm btn-stamp" type="submit">Create course</button>\
    </form>';
}

function renderTeacherCourseDetail() {
  var course = findCourse(state.selectedcourseid);
  if (!course) return '<p class="empty-text">Course not found.</p>';
  var courseLectures = lectures
    .filter(function (l) {
      return l.courseid === course.id;
    })
    .sort(function (a, b) {
      return a.number - b.number;
    });
  var selectedLecture = state.selectedLectureId
    ? findLecture(state.selectedLectureId)
    : courseLectures[0];

  var lectureListHtml = courseLectures
    .map(function (l) {
      var isActive = selectedLecture && l.id === selectedLecture.id;
      
      if (state.editingLectureId === l.id) {
        return (
          '<div class="card-row" style="display:block;">\
            <form onsubmit="return handleEditLecture(event, \'' + l.id + '\')">\
              <div class="field"><label>Lecture Title</label><input type="text" id="editLecTitle-' + l.id + '" value="' + l.title + '" required></div>\
              <div class="field"><label>Date</label><input type="date" id="editLecDate-' + l.id + '" value="' + l.date + '" required></div>\
              <div class="field"><label>Replace Resource Files (Multiple allowed)</label><input type="file" id="editLecFile-' + l.id + '" multiple onchange="handleFilePreview(\'editLecFile-' + l.id + '\', \'editLecPreview-' + l.id + '\')"><div id="editLecPreview-' + l.id + '"></div></div>\
              <div class="field"><label>Source Code Link / URL</label><input type="text" id="editLecCodeUrl-' + l.id + '" value="' + (l.sourcecodeurl || '') + '"></div>\
              <div style="display:flex; gap:8px; margin-top:8px;">\
                <button class="btn btn-sm btn-stamp" type="submit">Save</button>\
                <button class="btn btn-sm btn-ghost" type="button" onclick="cancelEditLecture()">Cancel</button>\
              </div>\
            </form>\
          </div>'
        );
      }

      return (
        '<div class="card-row">\
      <div style="display:flex; align-items:center; gap:10px; flex:1; cursor:pointer;" onclick="selectLecture(\'' + l.id + '\')">\
        <span class="num-circle ' + (isActive ? "done" : "") + '">' + l.number + '</span>\
        <div><strong>' + l.title + '</strong><br><span style="font-size:12px; color:var(--paper-ink-soft)">' + l.date + '</span></div>\
      </div>\
      <div style="display:flex; gap:4px; align-items:center;">\
        <button class="btn btn-sm btn-outline-paper" title="Edit Lecture" onclick="startEditLecture(\'' + l.id + '\')">' + ic('edit') + '</button>\
        <button class="btn btn-sm btn-danger" title="Delete Lecture" onclick="confirmDeleteLecture(\'' + l.id + '\')">' + ic('trash') + '</button>\
      </div>\
    </div>'
      );
    })
    .join("");

  var detailHtml =
    '<div class="card"><p class="empty-text">No lectures yet &mdash; add the first one.</p></div>';
  if (selectedLecture) {
    var lectureAssignments = assignments.filter(function(a) { return a.lectureid === selectedLecture.id; });
    var subCount = submissions.filter(function (s) {
      return s.lectureid === selectedLecture.id;
    }).length;
    var enrolledCount = enrollments.filter(function (e) {
      return e.courseid === course.id;
    }).length;

    var assignmentsHtml = lectureAssignments.map(function(asgn, idx) {
      var instructionMedia = '';
      if (asgn.mediaurl) {
        var mediaUrls = asgn.mediaurl.split(' | ');
        mediaUrls.forEach(function(url) {
          if (asgn.mediatype === 'video') {
            instructionMedia += '<div style="margin-top:8px;"><video src="' + url + '" controls style="max-width:100%; max-height:180px; border-radius:6px;"></video></div>';
          } else {
            instructionMedia += '<div style="margin-top:8px;"><img src="' + url + '" style="max-width:100%; max-height:180px; border-radius:6px;" /></div>';
          }
        });
      }

      if (state.editingAssignmentId === asgn.id) {
        return (
          '<div style="border-top:1px solid var(--paper-line); padding-top:10px; margin-top:10px;">\
            <form onsubmit="return handleEditAssignment(event, \'' + asgn.id + '\')">\
              <div class="field"><label>Task Title</label><input type="text" id="editAsgnTitle-' + asgn.id + '" value="' + asgn.title + '" required></div>\
              <div class="field"><label>Instructions</label><textarea id="editAsgnDesc-' + asgn.id + '" rows="2">' + (asgn.description || '') + '</textarea></div>\
              <div class="field"><label>Replace Media (Optional)</label><input type="file" id="editAsgnMedia-' + asgn.id + '" accept="image/*,video/*" multiple onchange="handleFilePreview(\'editAsgnMedia-' + asgn.id + '\', \'editAsgnMediaPreview-' + asgn.id + '\')"><div id="editAsgnMediaPreview-' + asgn.id + '"></div></div>\
              <div class="field"><label>Due Date</label><input type="date" id="editAsgnDueDate-' + asgn.id + '" value="' + (asgn.duedate || '') + '" required></div>\
              <div style="display:flex; gap:8px; margin-top:8px;">\
                <button class="btn btn-sm btn-stamp" type="submit">Save Task</button>\
                <button class="btn btn-sm btn-ghost" type="button" onclick="cancelEditAssignment()">Cancel</button>\
              </div>\
            </form>\
          </div>'
        );
      }

      return '<div style="border-top:1px solid var(--paper-line); padding-top:10px; margin-top:10px;">\
        <div style="display:flex; justify-content:space-between; align-items:center;">\
          <strong>Task ' + (idx + 1) + ': ' + asgn.title + '</strong>\
          <div style="display:flex; gap:6px; align-items:center;">\
            <span class="ink-stamp">Due ' + (asgn.duedate || '&mdash;') + '</span>\
            <button class="btn btn-sm btn-outline-paper" title="Edit Task" onclick="startEditAssignment(\'' + asgn.id + '\')">' + ic('edit') + '</button>\
            <button class="btn btn-sm btn-danger" title="Delete Task" onclick="confirmDeleteAssignment(\'' + asgn.id + '\')">' + ic('trash') + '</button>\
          </div>\
        </div>\
        <p style="margin-top:6px; font-size:13.5px;">' + (asgn.description || '') + '</p>\
        ' + instructionMedia + '\
      </div>';
    }).join('') || '<p style="font-size:13px; color:var(--paper-ink-soft)">No assignments added yet for this lecture.</p>';

    // Build multi-file resource list correctly for preview & download
    var resourceFilesHtml = '<p style="margin:8px 0 0;">No file uploaded</p>';
    if (selectedLecture.resourceurl) {
      var urls = selectedLecture.resourceurl.split(' | ');
      var names = selectedLecture.resourcename ? selectedLecture.resourcename.split(', ') : [];
      resourceFilesHtml = urls.map(function(url, i) {
        var fileName = names[i] || 'Resource File ' + (i + 1);
        return '<div style="margin-top:6px; display:flex; justify-content:space-between; align-items:center; background:var(--paper-100); padding:6px 10px; border-radius:4px;">\
          <span style="font-size:13px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:200px;" title="' + fileName + '">' + fileName + '</span>\
          <button class="btn btn-sm btn-outline-paper" onclick="downloadFile(\'' + url + '\')">' + ic("download") + ' Download</button>\
        </div>';
      }).join('');
    }

    detailHtml =
      '\
      <div class="card">\
        <span class="script-tag">Lecture ' +
      selectedLecture.number +
      '</span>\
        <h2 style="margin-top:6px;">' +
      selectedLecture.title +
      '</h2>\
        <p style="color:var(--paper-ink-soft); font-size:13px; margin-top:4px;">' +
      selectedLecture.date +
      '</p>\
        <div class="two-col" style="margin-top:20px;">\
          <div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px;">\
            <strong>' +
      ic("upload") +
      ' Resource Files</strong>\
            ' + resourceFilesHtml + '\
          </div>\
          <div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px;">\
            <strong>' +
      ic("code") +
      ' Source code</strong>\
            <p style="margin:8px 0 0;">' +
      (selectedLecture.sourcecodeurl || "No link added") +
      '</p>\
            ' + (selectedLecture.sourcecodeurl ? '<button class="btn btn-sm btn-outline-paper" style="margin-top:8px;" onclick="downloadFile(\'' + selectedLecture.sourcecodeurl + '\')">' + ic("download") + ' Open/Download Code</button>' : '') + '\
          </div>\
        </div>\
        <div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px; margin-top:16px;">\
          <div style="display:flex; justify-content:space-between; align-items:center;">\
            <strong>Assignments / Tasks</strong>\
            <button class="btn btn-sm btn-stamp" onclick="toggleAddAssignmentForm()">' + ic("plus") + ' Add Task</button>\
          </div>\
          ' + (state.showAddAssignmentForm ? renderAddAssignmentForm() : '') + '\
          <div style="margin-top:10px;">' + assignmentsHtml + '</div>\
          <p style="margin-top:14px; font-size:13px; color:var(--paper-ink-soft)">' +
      subCount +
      " submission(s) received &middot; " +
      enrolledCount +
      ' student(s) enrolled</p>\
          <button class="btn btn-sm btn-outline-paper" style="margin-top:6px;" onclick="setTeacherTab(\'submissions\')">Review submissions</button>\
        </div>\
      </div>';
  }

  return (
    '\
    <button class="btn-link" onclick="backToCourses()">&lsaquo; Back to my courses</button>\
    <h2 style="margin:12px 0 20px;">' +
    course.title +
    '</h2>\
    <div class="detail-layout">\
      <div class="card">\
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">\
          <strong>Lectures</strong>\
          <button class="btn btn-sm btn-stamp" onclick="toggleAddLectureForm()">' +
    ic("plus") +
    " Add</button>\
        </div>\
        " +
    (state.showAddLectureForm ? renderAddLectureForm() : "") +
    "\
        " +
    (lectureListHtml || '<p class="empty-text">No lectures yet.</p>') +
    "\
      </div>\
      <div>" +
    detailHtml +
    "</div>\
    </div>"
  );
}

function renderAddLectureForm() {
  return '\
    <form onsubmit="return handleAddLecture(event)">\
      <div class="field"><label>Lecture title</label><input type="text" id="lectureTitle" required></div>\
      <div class="field"><label>Date</label><input type="date" id="lectureDate" required></div>\
      <div class="field"><label>Resource files (Multiple files allowed)</label><input type="file" id="lectureFile" multiple onchange="handleFilePreview(\'lectureFile\', \'lecturePreview\')"><div id="lecturePreview"></div></div>\
      <div class="field"><label>Source code link or file URL (optional)</label><input type="text" id="lectureCodeUrl" placeholder="github.com/... or file link"></div>\
      <button class="btn btn-sm btn-stamp" type="submit">Add lecture</button>\
    </form>';
}

function renderAddAssignmentForm() {
  return '\
    <form onsubmit="return handleAddAssignment(event)" style="margin-top:12px; background:var(--paper-100); padding:10px; border-radius:6px;">\
      <div class="field"><label>Task Title</label><input type="text" id="asgnTitle" required></div>\
      <div class="field"><label>Instructions (Text)</label><textarea id="asgnDesc" rows="2" placeholder="Describe what to make..."></textarea></div>\
      <div class="field"><label>Instruction Media (Optional Images or Videos with live preview)</label><input type="file" id="asgnMediaFile" accept="image/*,video/*" multiple onchange="handleFilePreview(\'asgnMediaFile\', \'asgnMediaPreview\')"><div id="asgnMediaPreview"></div></div>\
      <div class="field"><label>Due Date</label><input type="date" id="asgnDueDate" required></div>\
      <button class="btn btn-sm btn-stamp" type="submit">Publish Task</button>\
    </form>';
}

function renderTeacherSubmissions() {
  if (!state.currentUser) return "";
  var mycourseids = courses
    .filter(function (c) {
      return c.teacherid === state.currentUser.id;
    })
    .map(function (c) {
      return c.id;
    });
  var mySubmissions = submissions.filter(function (s) {
    return mycourseids.indexOf(s.courseid) !== -1;
  });

  var rows = mySubmissions
    .map(function (s) {
      var student = findUser(s.studentid);
      var lecture = findLecture(s.lectureid);
      var asgn = assignments.find(function(a) { return a.id === s.assignmentid; });
      var statusBadge =
        s.status === "reviewed"
          ? '<span class="badge badge-teal">' +
            ic("check") +
            " " +
            s.grade +
            "</span>"
          : '<span class="badge badge-gold">' + ic("clock") + " Pending</span>";
      var actions =
        s.status === "reviewed"
          ? ""
          : '\
      <select id="grade-' +
            s.id +
            '" style="padding:8px 10px; border-radius:8px; border:1px solid var(--paper-line-strong); background:var(--paper-100);">\
        <option value="">Grade&hellip;</option><option value="A">A</option><option value="B">B</option><option value="C">C</option>\
      </select>\
      <button class="btn btn-sm btn-outline-paper" onclick="reviewSubmission(\'' +
            s.id +
            "')\">Mark reviewed</button>";

      var codeDownloadBtn = s.codefileurl ? '<button class="btn btn-sm btn-outline-paper" style="margin-left:6px;" onclick="downloadFile(\'' + s.codefileurl.split(' | ')[0] + '\')">' + ic("download") + ' Code Files (' + (s.codefilename || 'download') + ')</button>' : '';
      
      var mediaPreviewOrDownload = '';
      if (s.mediafileurl) {
        var mediaUrls = s.mediafileurl.split(' | ');
        mediaUrls.forEach(function(url) {
          if (s.mediatype === 'video') {
            mediaPreviewOrDownload += '<div style="margin-top:6px;"><video src="' + url + '" controls style="max-height:120px; border-radius:4px;"></video></div>';
          } else {
            mediaPreviewOrDownload += '<div style="margin-top:6px;"><img src="' + url + '" style="max-height:120px; border-radius:4px;" /></div>';
          }
        });
        mediaPreviewOrDownload += '<button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="downloadFile(\'' + mediaUrls[0] + '\')">' + ic("download") + ' Download Outcome Media</button>';
      }

      return (
        '<div class="card-row">\
      <div>\
        <strong>' + (lecture ? lecture.title : "Lecture") + '</strong> &rarr; <em>' + (asgn ? asgn.title : 'Task') + '</em><br>\
        <span style="font-size:13px; color:var(--paper-ink-soft)">Student: <strong>' + (student ? student.name : "Student") + '</strong></span>\
        <div style="margin-top:6px;">' + codeDownloadBtn + '</div>\
        ' + mediaPreviewOrDownload + '\
      </div>\
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">' +
        statusBadge +
        " " +
        actions +
        "</div>\
    </div>"
      );
    })
    .join("");

  return (
    '<div class="card" style="margin-top:22px;">' +
    (rows || '<p class="empty-text">No submissions yet.</p>') +
    "</div>"
  );
}

function renderTeacherDoubts() {
  if (!state.currentUser) return "";
  var mycourseids = courses
    .filter(function (c) {
      return c.teacherid === state.currentUser.id;
    })
    .map(function (c) {
      return c.id;
    });
  var myDoubts = doubts.filter(function (d) {
    return mycourseids.indexOf(d.courseid) !== -1;
  });

  var rows = myDoubts
    .map(function (d) {
      var student = findUser(d.studentid);
      var course = findCourse(d.courseid);
      var replyBox =
        d.status === "answered"
          ? '<div style="background:var(--success-soft); border-radius:8px; padding:10px; margin-top:8px;"><strong>Your reply:</strong> ' +
            d.reply +
            "</div>"
          : '<div style="display:flex; gap:8px; margin-top:8px;">\
           <input type="text" id="reply-' +
            d.id +
            '" placeholder="Type a reply..." style="flex:1; padding:9px 11px; border-radius:8px; border:1px solid var(--paper-line-strong); background:var(--paper-100);">\
           <button class="btn btn-sm btn-outline-paper" onclick="replyToDoubt(\'' +
            d.id +
            "')\">Reply</button>\
         </div>";
      return (
        '<div class="card-row" style="display:block;">\
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;">\
        <strong>' +
        d.title +
        "</strong>\
        " +
        (d.status === "answered"
          ? '<span class="badge badge-teal">Answered</span>'
          : '<span class="badge badge-gold">Open</span>') +
        '\
      </div>\
      <p style="font-size:13px; color:var(--paper-ink-soft); margin:4px 0;">' +
        (student ? student.name : "") +
        " &middot; " +
        (course ? course.title : "") +
        '</p>\
      <p style="font-size:14px;">' +
        d.question +
        "</p>\
      " +
        replyBox +
        "\
    </div>"
      );
    })
    .join("");

  return (
    '<div class="card" style="margin-top:22px;">' +
    (rows || '<p class="empty-text">No doubts yet.</p>') +
    "</div>"
  );
}

/* ---- announcements (shared) ---- */

function renderAnnouncementsPage(isTeacher) {
  if (!state.currentUser) return "";
  var relevantCourses = isTeacher
    ? courses.filter(function (c) {
        return c.teacherid === state.currentUser.id;
      })
    : courses.filter(function (c) {
        return enrollments.some(function (e) {
          return e.studentid === state.currentUser.id && e.courseid === c.id;
        });
      });

  if (!state.announcecourseid && relevantCourses.length > 0) {
    state.announcecourseid = relevantCourses[0].id;
  }

  var courseButtons = relevantCourses
    .map(function (c) {
      return (
        '<button class="' +
        (state.announcecourseid === c.id ? "active" : "") +
        '" onclick="setAnnounceCourse(\'' +
        c.id +
        "')\">" +
        c.title +
        "</button>"
      );
    })
    .join("");

  var list = announcements.filter(function (a) {
    return a.courseid === state.announcecourseid;
  });
  var listHtml = list
    .map(function (a) {
      return (
        '<div class="card-row" style="display:block;">\
      <div style="display:flex; justify-content:space-between;"><strong>' +
        a.title +
        '</strong><span style="font-size:12px; color:var(--paper-ink-soft)">' +
        a.date +
        '</span></div>\
      <p style="font-size:14px; margin-top:4px;">' +
        a.body +
        "</p>\
    </div>"
      );
    })
    .join("");

  var postForm = isTeacher
    ? '\
    <form onsubmit="return handlePostAnnouncement(event)">\
      <div class="field"><label>Title</label><input type="text" id="announceTitle" required></div>\
      <div class="field"><label>Message</label><textarea id="announceBody" rows="2" required></textarea></div>\
      <button class="btn btn-sm btn-stamp" type="submit">Post announcement</button>\
    </form>'
    : "";

  return (
    '\
    <div class="card" style="margin-top:22px;">\
      <div class="tab-row" style="margin-top:0;">' +
    (courseButtons || '<span class="empty-text">No courses yet.</span>') +
    "</div>\
      " +
    postForm +
    "\
      " +
    (listHtml ||
      '<p class="empty-text">No announcements for this course yet.</p>') +
    "\
    </div>"
  );
}

/* ---- student ---- */

function renderStudentPage() {
  var titleMap = {
    browse: "Browse Courses",
    mycourses: "My Courses",
    doubts: "Doubts",
    announcements: "Announcements",
  };
  var body = "";
  if (state.studentTab === "browse") body = renderBrowseCourses();
  if (state.studentTab === "mycourses") {
    if (state.selectedLectureId) body = renderStudentLectureDetail();
    else if (state.selectedcourseid) body = renderStudentCourseDetail();
    else body = renderMyCoursesList();
  }
  if (state.studentTab === "doubts") body = renderStudentDoubts();
  if (state.studentTab === "announcements")
    body = renderAnnouncementsPage(false);

  return (
    '<div class="page">\
    <div class="eyebrow">Student dashboard</div>\
    <h1 class="page-title" style="margin-top:8px;">' +
    titleMap[state.studentTab] +
    "</h1>\
    " +
    body +
    "</div>"
  );
}

function renderBrowseCourses() {
  if (!state.currentUser) return "";
  var rows = courses
    .map(function (c) {
      var isEnrolled = enrollments.some(function (e) {
        return e.studentid === state.currentUser.id && e.courseid === c.id;
      });
      var teacher = findUser(c.teacherid);
      return (
        '<div class="card-row">\
      <div><strong>' +
        c.title +
        '</strong><br><span style="font-size:13px; color:var(--paper-ink-soft)">' +
        c.category +
        " &middot; by " +
        (teacher ? teacher.name : "Independent teacher") +
        '</span><br><span style="font-size:13px;">' +
        (c.description || "") +
        "</span></div>\
      " +
        (isEnrolled
          ? '<span class="badge badge-teal">' + ic("check") + " Enrolled</span>"
          : '<button class="btn btn-sm btn-stamp" onclick="enrollInCourse(\'' +
            c.id +
            "')\">Enroll</button>") +
        "\
    </div>"
      );
    })
    .join("");
  return (
    '<div class="card" style="margin-top:22px;">' +
    (rows || '<p class="empty-text">No courses published yet.</p>') +
    "</div>"
  );
}

function renderMyCoursesList() {
  if (!state.currentUser) return "";
  var mycourseids = enrollments
    .filter(function (e) {
      return e.studentid === state.currentUser.id;
    })
    .map(function (e) {
      return e.courseid;
    });
  var myCourses = courses.filter(function (c) {
    return mycourseids.indexOf(c.id) !== -1;
  });

  var rows = myCourses
    .map(function (c) {
      var total = lectures.filter(function (l) {
        return l.courseid === c.id;
      }).length;
      var done = submissions.filter(function (s) {
        return s.studentid === state.currentUser.id && s.courseid === c.id;
      }).length;
      var pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return (
        '<div class="card-row" style="display:block;">\
      <div class="link-item" style="display:flex; justify-content:space-between; align-items:center;" onclick="openStudentCourse(\'' +
        c.id +
        "')\">\
        <div><strong>" +
        c.title +
        '</strong><br><span style="font-size:13px; color:var(--paper-ink-soft)">' +
        c.category +
        '</span></div>\
        <span class="icon" style="color:var(--paper-ink-soft);">' +
        ICONS.arrow +
        '</span>\
      </div>\
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:' +
        pct +
        '%"></div></div>\
      <p style="font-size:12px; color:var(--paper-ink-soft); margin-top:4px;">' +
        done +
        "/" +
        total +
        " lectures submitted</p>\
    </div>"
      );
    })
    .join("");

  return (
    '<div class="card" style="margin-top:22px;">' +
    (rows ||
      '<p class="empty-text">You haven\'t enrolled in any course yet &mdash; check Browse Courses.</p>') +
    "</div>"
  );
}

function renderStudentCourseDetail() {
  var course = findCourse(state.selectedcourseid);
  if (!course) return '<p class="empty-text">Course not found.</p>';
  var courseLectures = lectures
    .filter(function (l) {
      return l.courseid === course.id;
    })
    .sort(function (a, b) {
      return a.number - b.number;
    });
  var total = courseLectures.length;
  var done = submissions.filter(function (s) {
    return s.studentid === state.currentUser.id && s.courseid === course.id;
  }).length;
  var pct = total > 0 ? Math.round((done / total) * 100) : 0;

  var rows = courseLectures
    .map(function (l) {
      var mySub = submissions.find(function (s) {
        return s.studentid === state.currentUser.id && s.lectureid === l.id;
      });
      var iconName = mySub
        ? mySub.status === "reviewed"
          ? "check"
          : "clock"
        : null;
      return (
        '<div class="card-row link-item" onclick="openStudentLecture(\'' +
        l.id +
        '\')">\
      <div style="display:flex; align-items:center; gap:10px;">\
        <span class="num-circle ' +
        (mySub ? "done" : "") +
        '">' +
        l.number +
        "</span>\
        <div><strong>" +
        l.title +
        '</strong><br><span style="font-size:12px; color:var(--paper-ink-soft)">' +
        l.date +
        '</span></div>\
      </div>\
      <span class="icon" style="color:var(--paper-ink-soft);">' +
        (iconName ? ICONS[iconName] : "") +
        "</span>\
    </div>"
      );
    })
    .join("");

  return (
    '\
    <button class="btn-link" onclick="backToMyCourses()">&lsaquo; Back to my courses</button>\
    <h2 style="margin:12px 0 4px;">' +
    course.title +
    '</h2>\
    <p style="color:var(--text-soft); font-size:14px; margin-bottom:14px;">Every lecture, in order &mdash; nothing buried in chat.</p>\
    <div class="progress-track" style="margin-bottom:6px;"><div class="progress-fill" style="width:' +
    pct +
    '%"></div></div>\
    <p style="font-size:13px; color:var(--text-soft); margin-bottom:16px;">' +
    done +
    "/" +
    total +
    ' lectures submitted</p>\
    <div class="card">' +
    (rows || '<p class="empty-text">No lectures posted yet.</p>') +
    "</div>"
  );
}

function renderStudentLectureDetail() {
  var lecture = findLecture(state.selectedLectureId);
  if (!lecture) return '<p class="empty-text">Lecture not found.</p>';
  var course = findCourse(lecture.courseid);
  var lectureAssignments = assignments.filter(function(a) { return a.lectureid === lecture.id; });

  var assignmentsSubmissionHtml = lectureAssignments.map(function(asgn) {
    var mySub = submissions.find(function(s) {
      return s.studentid === state.currentUser.id && s.assignmentid === asgn.id;
    });

    var instructionMedia = '';
    if (asgn.mediaurl) {
      var mediaUrls = asgn.mediaurl.split(' | ');
      mediaUrls.forEach(function(url) {
        if (asgn.mediatype === 'video') {
          instructionMedia += '<div style="margin-top:6px;"><video src="' + url + '" controls style="max-width:100%; max-height:160px; border-radius:6px;"></video></div>';
        } else {
          instructionMedia += '<div style="margin-top:6px;"><img src="' + url + '" style="max-width:100%; max-height:160px; border-radius:6px;" /></div>';
        }
      });
      instructionMedia += '<button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="downloadFile(\'' + mediaUrls[0] + '\')">' + ic("download") + ' Download Task Instruction File</button>';
    }

    var submissionStatusBlock = '';
    if (mySub) {
      var codeDown = mySub.codefileurl ? '<button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="downloadFile(\'' + mySub.codefileurl.split(' | ')[0] + '\')">' + ic("download") + ' Download Code Files (' + (mySub.codefilename || 'code') + ')</button>' : '';
      
      var mediaDown = '';
      if (mySub.mediafileurl) {
        var subMediaUrls = mySub.mediafileurl.split(' | ');
        subMediaUrls.forEach(function(url) {
          if (mySub.mediatype === 'video') {
            mediaDown += '<div style="margin-top:6px;"><video src="' + url + '" controls style="max-width:100%; max-height:160px; border-radius:6px;"></video></div>';
          } else {
            mediaDown += '<div style="margin-top:6px;"><img src="' + url + '" style="max-width:100%; max-height:160px; border-radius:6px;" /></div>';
          }
        });
        mediaDown += '<button class="btn btn-sm btn-outline-paper" style="margin-top:4px;" onclick="downloadFile(\'' + subMediaUrls[0] + '\')">' + ic("download") + ' Download Outcome Media</button>';
      }

      submissionStatusBlock = mySub.status === 'reviewed'
        ? '<div class="badge badge-teal" style="margin-top:8px;">' + ic("check") + ' Reviewed &mdash; Grade: <strong>' + mySub.grade + '</strong></div><div style="margin-top:6px;">' + codeDown + ' ' + mediaDown + '</div>'
        : '<div class="badge badge-gold" style="margin-top:8px;">' + ic("clock") + ' Submitted &mdash; waiting for review</div><div style="margin-top:6px;">' + codeDown + ' ' + mediaDown + '</div>';
    } else {
      submissionStatusBlock = '\
        <form onsubmit="return handleSubmitTask(event, \'' + asgn.id + '\')" style="margin-top:10px; background:var(--paper-100); padding:10px; border-radius:6px;">\
          <div class="field"><label>Code Files (.html, .js, .css, etc. - multiple allowed with preview)</label><input type="file" id="subCodeFiles-' + asgn.id + '" multiple required onchange="handleFilePreview(\'subCodeFiles-' + asgn.id + '\', \'subCodePreview-' + asgn.id + '\')"><div id="subCodePreview-' + asgn.id + '"></div></div>\
          <div class="field"><label>Outcome Image or Video of Code Result with preview</label><input type="file" id="subMediaFile-' + asgn.id + '" accept="image/*,video/*" required onchange="handleFilePreview(\'subMediaFile-' + asgn.id + '\', \'subMediaPreview-' + asgn.id + '\')"><div id="subMediaPreview-' + asgn.id + '"></div></div>\
          <button class="btn btn-sm btn-stamp" type="submit">Submit Task</button>\
        </form>';
    }

    return '<div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px; margin-top:12px;">\
      <div style="display:flex; justify-content:space-between; align-items:center;">\
        <strong>' + asgn.title + '</strong>\
        <span class="ink-stamp">Due ' + (asgn.duedate || '&mdash;') + '</span>\
      </div>\
      <p style="margin-top:6px; font-size:13.5px;">' + (asgn.description || '') + '</p>\
      ' + instructionMedia + '\
      <div style="margin-top:10px;">' + submissionStatusBlock + '</div>\
    </div>';
  }).join('') || '<p class="empty-text">No assignments posted for this lecture yet.</p>';

  // Student view multi-file resource rendering mapping
  var studentResourceFilesHtml = '<p style="margin:8px 0 0;">No file uploaded</p>';
  if (lecture.resourceurl) {
    var sUrls = lecture.resourceurl.split(' | ');
    var sNames = lecture.resourcename ? lecture.resourcename.split(', ') : [];
    studentResourceFilesHtml = sUrls.map(function(url, i) {
      var fileName = sNames[i] || 'Resource File ' + (i + 1);
      return '<div style="margin-top:6px; display:flex; justify-content:space-between; align-items:center; background:var(--paper-100); padding:6px 10px; border-radius:4px;">\
        <span style="font-size:13px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:200px;" title="' + fileName + '">' + fileName + '</span>\
        <button class="btn btn-sm btn-outline-paper" onclick="downloadFile(\'' + url + '\')">' + ic("download") + ' Download</button>\
      </div>';
    }).join('');
  }

  return (
    '\
    <button class="btn-link" onclick="backToCourseDetail()">&lsaquo; Back to ' +
    course.title +
    '</button>\
    <div class="card" style="margin-top:12px;">\
      <span class="script-tag">Lecture ' +
    lecture.number +
    '</span>\
      <h2 style="margin-top:6px;">' +
    lecture.title +
    '</h2>\
      <p style="color:var(--paper-ink-soft); font-size:13.5px; margin-top:4px;">' +
    lecture.date +
    '</p>\
\
      <div class="two-col" style="margin-top:20px;">\
        <div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px;">\
          <strong>' +
    ic("upload") +
    ' Resource Files</strong>\
          ' + studentResourceFilesHtml + '\
        </div>\
        <div style="border:1px solid var(--paper-line); border-radius:var(--r-md); padding:14px;">\
          <strong>' +
    ic("code") +
    ' Source code</strong>\
          <p style="margin:8px 0 0;">' +
    (lecture.sourcecodeurl || "No link added") +
    '</p>\
          ' + (lecture.sourcecodeurl ? '<button class="btn btn-sm btn-outline-paper" style="margin-top:8px;" onclick="downloadFile(\'' + lecture.sourcecodeurl + '\')">' + ic("download") + ' Open/Download Code</button>' : '') + '\
        </div>\
      </div>\
\
      <div style="margin-top:20px;">\
        <h3 style="margin-bottom:8px;">Assignments / Tasks</h3>\
        ' + assignmentsStatusBlockDummyGuard(assignmentsSubmissionHtml) + '\
      </div>\
    </div>'
  );
}

function assignmentsStatusBlockDummyGuard(html) {
  return html;
}

function renderStudentDoubts() {
  if (!state.currentUser) return "";
  var myDoubts = doubts.filter(function (d) {
    return d.studentid === state.currentUser.id;
  });
  var mycourseids = enrollments
    .filter(function (e) {
      return e.studentid === state.currentUser.id;
    })
    .map(function (e) {
      return e.courseid;
    });
  var myCourses = courses.filter(function (c) {
    return mycourseids.indexOf(c.id) !== -1;
  });
  var courseOptions = myCourses
    .map(function (c) {
      return '<option value="' + c.id + '">' + c.title + "</option>";
    })
    .join("");

  var rows = myDoubts
    .map(function (d) {
      var course = findCourse(d.courseid);
      var statusBadge =
        d.status === "answered"
          ? '<span class="badge badge-teal">Answered</span>'
          : '<span class="badge badge-gold">Open</span>';
      var replyHtml =
        d.status === "answered"
          ? '<div style="background:var(--success-soft); border-radius:8px; padding:10px; margin-top:8px;"><strong>Teacher\'s reply:</strong> ' +
            d.reply +
            "</div>"
          : "";
      return (
        '<div class="card-row" style="display:block;">\
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px;"><strong>' +
        d.title +
        "</strong>" +
        statusBadge +
        '</div>\
      <p style="font-size:13px; color:var(--paper-ink-soft); margin:4px 0;">' +
        (course ? course.title : "") +
        '</p>\
      <p style="font-size:14px;">' +
        d.question +
        "</p>\
      " +
        replyHtml +
        "\
    </div>"
      );
    })
    .join("");

  var askForm =
    myCourses.length > 0
      ? '\
    <form onsubmit="return handleAskDoubt(event)">\
      <div class="field"><label>Course</label><select id="doubtCourse">' +
        courseOptions +
        '</select></div>\
      <div class="field"><label>Title</label><input type="text" id="doubtTitle" required></div>\
      <div class="field"><label>Your question</label><textarea id="doubtQuestion" rows="2" required></textarea></div>\
      <button class="btn btn-sm btn-stamp" type="submit">Ask doubt</button>\
    </form>'
      : '<p class="empty-text">Enroll in a course first to ask a doubt.</p>';

  return (
    '<div class="card" style="margin-top:22px;">' +
    askForm +
    (rows || '<p class="empty-text">You haven\'t asked anything yet.</p>') +
    "</div>"
  );
}

/* ---------------------- 7. ACTIONS (SUPABASE WRITES) ---------------------- */

function goToPage(page) {
  state.page = page;
  saveData();
  render();
  window.scrollTo(0, 0);
}

function goToAuth(tab) {
  state.page = "auth";
  state.authTab = tab;
  state.errorMessage = "";
  saveData();
  render();
}

function setAuthTab(tab) {
  state.authTab = tab;
  state.errorMessage = "";
  saveData();
  render();
}

async function handleLogin(event) {
  event.preventDefault();
  var email = document.getElementById("loginEmail").value.trim();
  var password = document.getElementById("loginPassword").value;
  
  var user = users.find(function (u) {
    return u.email === email && u.password === password;
  });
  
  if (!user) {
    state.errorMessage = "Incorrect email or password.";
    render();
    return false;
  }
  state.currentUser = user;
  state.page = user.role;
  state.errorMessage = "";
  saveData();
  render();
  toast("Welcome back, " + user.name.split(" ")[0] + ".", "success");
  return false;
}

async function handleSignup(event) {
  event.preventDefault();
  var name = document.getElementById("signupName").value.trim();
  var email = document.getElementById("signupEmail").value.trim();
  var password = document.getElementById("signupPassword").value;
  var role = document.getElementById("signupRole").value;

  if (!name || !email || !password) {
    state.errorMessage = "Please fill in every field.";
    render();
    return false;
  }
  var alreadyExists = users.some(function (u) {
    return u.email === email;
  });
  if (alreadyExists) {
    state.errorMessage = "An account with this email already exists.";
    render();
    return false;
  }

  var newUser = {
    id: "u" + Date.now(),
    name: name,
    email: email,
    password: password,
    role: role,
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('users').insert([newUser]);
    if (error) {
      state.errorMessage = "Failed to create account: " + error.message;
      render();
      return false;
    }
  }

  users.push(newUser);
  state.currentUser = newUser;
  state.page = role;
  state.errorMessage = "";
  saveData();
  render();
  toast(
    "Account created &mdash; welcome, " + name.split(" ")[0] + ".",
    "success",
  );
  return false;
}

function logout() {
  state.currentUser = null;
  state.page = "home";
  state.authTab = "login";
  state.teacherTab = "courses";
  state.studentTab = "browse";
  state.selectedcourseid = null;
  state.selectedLectureId = null;
  state.announcecourseid = null;
  saveData();
  render();
}

function confirmDeleteUser(id, name) {
  openConfirm({
    title: "Remove " + name + "?",
    body: "This removes their account from meridian. This can't be undone.",
    confirmLabel: "Remove",
    danger: true,
    onConfirm: function () {
      deleteUser(id);
    },
  });
}
async function deleteUser(id) {
  if (supabaseClient) {
    await supabaseClient.from('users').delete().eq('id', id);
  }
  users = users.filter(function (u) {
    return u.id !== id;
  });
  saveData();
  render();
  toast("User removed.", "success");
}

function setTeacherTab(tab) {
  state.teacherTab = tab;
  state.selectedcourseid = null;
  state.selectedLectureId = null;
  state.showCreateCourseForm = false;
  state.showAddLectureForm = false;
  state.showAddAssignmentForm = false;
  state.editingCourseId = null;
  state.editingLectureId = null;
  state.editingAssignmentId = null;
  saveData();
  render();
}

function toggleCreateCourseForm() {
  state.showCreateCourseForm = !state.showCreateCourseForm;
  render();
}

async function handleCreateCourse(event) {
  event.preventDefault();
  var title = document.getElementById("courseTitle").value.trim();
  var category = document.getElementById("courseCategory").value.trim();
  var description = document.getElementById("courseDescription").value.trim();
  if (!title) return false;

  var newCourse = {
    id: "c" + Date.now(),
    title: title,
    category: category,
    description: description,
    teacherid: state.currentUser.id,
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('courses').insert([newCourse]);
    if (error) {
      toast("Error creating course.", "error");
      return false;
    }
  }

  courses.push(newCourse);
  state.showCreateCourseForm = false;
  saveData();
  render();
  toast("Course created.", "success");
  return false;
}

function startEditCourse(id) {
  state.editingCourseId = id;
  render();
}
function cancelEditCourse() {
  state.editingCourseId = null;
  render();
}
async function handleEditCourse(event, id) {
  event.preventDefault();
  var title = document.getElementById("editCourseTitle-" + id).value.trim();
  var category = document.getElementById("editCourseCategory-" + id).value.trim();
  var description = document.getElementById("editCourseDesc-" + id).value.trim();
  if (!title) return false;

  var updates = { title: title, category: category, description: description };
  if (supabaseClient) {
    var { error } = await supabaseClient.from('courses').update(updates).eq('id', id);
    if (error) {
      toast("Error updating course: " + error.message, "error");
      return false;
    }
  }

  courses = courses.map(function(c) {
    if (c.id === id) {
      c.title = title;
      c.category = category;
      c.description = description;
    }
    return c;
  });
  state.editingCourseId = null;
  saveData();
  render();
  toast("Course updated successfully.", "success");
  return false;
}

function confirmDeleteCourse(id) {
  openConfirm({
    title: "Delete Course?",
    body: "This will remove the course and its related contents.",
    confirmLabel: "Delete",
    danger: true,
    onConfirm: function() { deleteCourse(id); }
  });
}
async function deleteCourse(id) {
  if (supabaseClient) {
    await supabaseClient.from('courses').delete().eq('id', id);
  }
  courses = courses.filter(function(c) { return c.id !== id; });
  if (state.selectedcourseid === id) {
    state.selectedcourseid = null;
    state.selectedLectureId = null;
  }
  saveData();
  render();
  toast("Course deleted.", "success");
}

function openCourse(id) {
  state.selectedcourseid = id;
  state.selectedLectureId = null;
  saveData();
  render();
}
function backToCourses() {
  state.selectedcourseid = null;
  state.selectedLectureId = null;
  saveData();
  render();
}
function selectLecture(id) {
  state.selectedLectureId = id;
  state.showAddAssignmentForm = false;
  saveData();
  render();
}
function toggleAddLectureForm() {
  state.showAddLectureForm = !state.showAddLectureForm;
  render();
}

function toggleAddAssignmentForm() {
  state.showAddAssignmentForm = !state.showAddAssignmentForm;
  render();
}

async function handleAddLecture(event) {
  event.preventDefault();
  var course = findCourse(state.selectedcourseid);
  var courseLectures = lectures.filter(function (l) { return l.courseid === course.id; });
  var fileInput = document.getElementById("lectureFile");
  var files = fileInput.files ? Array.from(fileInput.files) : [];
  
  let fileUrls = [];
  let fileNames = [];

  if (files.length > 0 && supabaseClient) {
    for (let i = 0; i < files.length; i++) {
      var file = files[i];
      fileNames.push(file.name);
      var filePath = "lecture_" + Date.now() + "_" + i + "_" + file.name;
      var { data, error } = await supabaseClient.storage.from('resources').upload(filePath, file);
      if (error) {
        toast("Error uploading resource file (" + file.name + "): " + error.message, "error");
        return false;
      }
      var { data: publicUrlData } = supabaseClient.storage.from('resources').getPublicUrl(filePath);
      fileUrls.push(publicUrlData.publicUrl);
    }
  }

  var newLecture = {
    id: "l" + Date.now(),
    courseid: course.id,
    number: courseLectures.length + 1,
    title: document.getElementById("lectureTitle").value.trim(),
    date: document.getElementById("lectureDate").value,
    resourcename: fileNames.join(", "),
    resourceurl: fileUrls.join(" | "),
    sourcecodeurl: document.getElementById("lectureCodeUrl").value.trim(),
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('lectures').insert([newLecture]);
    if (error) {
      toast("Error adding lecture.", "error");
      return false;
    }
  }

  lectures.push(newLecture);
  state.showAddLectureForm = false;
  state.selectedLectureId = newLecture.id;
  saveData();
  render();
  toast("Lecture added successfully with multiple files.", "success");
  return false;
}

function startEditLecture(id) {
  state.editingLectureId = id;
  render();
}
function cancelEditLecture() {
  state.editingLectureId = null;
  render();
}
async function handleEditLecture(event, id) {
  event.preventDefault();
  var title = document.getElementById("editLecTitle-" + id).value.trim();
  var date = document.getElementById("editLecDate-" + id).value;
  var codeUrl = document.getElementById("editLecCodeUrl-" + id).value.trim();
  var fileInput = document.getElementById("editLecFile-" + id);
  var files = fileInput.files ? Array.from(fileInput.files) : [];

  var currentLec = findLecture(id);
  let fileUrl = currentLec.resourceurl;
  let fileName = currentLec.resourcename;

  if (files.length > 0 && supabaseClient) {
    let fileUrls = [];
    let fileNames = [];
    for (let i = 0; i < files.length; i++) {
      var file = files[i];
      fileNames.push(file.name);
      var filePath = "lecture_" + Date.now() + "_" + i + "_" + file.name;
      var { data, error } = await supabaseClient.storage.from('resources').upload(filePath, file);
      if (error) {
        toast("Error uploading file: " + error.message, "error");
        return false;
      }
      fileUrls.push(supabaseClient.storage.from('resources').getPublicUrl(filePath).data.publicUrl);
    }
    fileUrl = fileUrls.join(" | ");
    fileName = fileNames.join(", ");
  }

  var updates = {
    title: title,
    date: date,
    sourcecodeurl: codeUrl,
    resourcename: fileName,
    resourceurl: fileUrl
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('lectures').update(updates).eq('id', id);
    if (error) {
      toast("Error updating lecture: " + error.message, "error");
      return false;
    }
  }

  lectures = lectures.map(function(l) {
    if (l.id === id) {
      l.title = title;
      l.date = date;
      l.sourcecodeurl = codeUrl;
      l.resourcename = fileName;
      l.resourceurl = fileUrl;
    }
    return l;
  });
  state.editingLectureId = null;
  saveData();
  render();
  toast("Lecture updated successfully.", "success");
  return false;
}

function confirmDeleteLecture(id) {
  openConfirm({
    title: "Delete Lecture?",
    body: "This removes the lecture and its contents.",
    confirmLabel: "Delete",
    danger: true,
    onConfirm: function() { deleteLecture(id); }
  });
}
async function deleteLecture(id) {
  if (supabaseClient) {
    await supabaseClient.from('lectures').delete().eq('id', id);
  }
  lectures = lectures.filter(function(l) { return l.id !== id; });
  if (state.selectedLectureId === id) {
    state.selectedLectureId = null;
  }
  saveData();
  render();
  toast("Lecture deleted.", "success");
}

async function handleAddAssignment(event) {
  event.preventDefault();
  var lecture = findLecture(state.selectedLectureId);
  var title = document.getElementById("asgnTitle").value.trim();
  var desc = document.getElementById("asgnDesc").value.trim();
  var dueDate = document.getElementById("asgnDueDate").value;
  var mediaFileInput = document.getElementById("asgnMediaFile");
  var mediaFiles = mediaFileInput.files ? Array.from(mediaFileInput.files) : [];

  let mediaUrls = [];
  let mediaType = "image";

  if (mediaFiles.length > 0 && supabaseClient) {
    for (let i = 0; i < mediaFiles.length; i++) {
      var mediaFile = mediaFiles[i];
      if (mediaFile.type.startsWith('video')) mediaType = 'video';
      var filePath = "asgn_media_" + Date.now() + "_" + i + "_" + mediaFile.name;
      var { data, error } = await supabaseClient.storage.from('resources').upload(filePath, mediaFile);
      if (error) {
        toast("Error uploading instruction media: " + error.message, "error");
        return false;
      }
      var { data: publicUrlData } = supabaseClient.storage.from('resources').getPublicUrl(filePath);
      mediaUrls.push(publicUrlData.publicUrl);
    }
  }

  var newAsgn = {
    id: "asgn" + Date.now(),
    lectureid: lecture.id,
    courseid: lecture.courseid,
    title: title,
    description: desc,
    mediaurl: mediaUrls.join(" | "),
    mediatype: mediaType,
    duedate: dueDate
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('assignments').insert([newAsgn]);
    if (error) {
      toast("Error creating task assignment.", "error");
      return false;
    }
  }

  assignments.push(newAsgn);
  state.showAddAssignmentForm = false;
  saveData();
  render();
  toast("Assignment task added successfully with multi-file support.", "success");
  return false;
}

function startEditAssignment(id) {
  state.editingAssignmentId = id;
  render();
}
function cancelEditAssignment() {
  state.editingAssignmentId = null;
  render();
}
async function handleEditAssignment(event, id) {
  event.preventDefault();
  var title = document.getElementById("editAsgnTitle-" + id).value.trim();
  var desc = document.getElementById("editAsgnDesc-" + id).value.trim();
  var dueDate = document.getElementById("editAsgnDueDate-" + id).value;
  var mediaInput = document.getElementById("editAsgnMedia-" + id);
  var mediaFiles = mediaInput.files ? Array.from(mediaInput.files) : [];

  var currentAsgn = assignments.find(function(a) { return a.id === id; });
  let mediaUrl = currentAsgn.mediaurl;
  let mediaType = currentAsgn.mediatype;

  if (mediaFiles.length > 0 && supabaseClient) {
    let mediaUrls = [];
    for (let i = 0; i < mediaFiles.length; i++) {
      var mediaFile = mediaFiles[i];
      if (mediaFile.type.startsWith('video')) mediaType = 'video';
      var filePath = "asgn_media_" + Date.now() + "_" + i + "_" + mediaFile.name;
      var { data, error } = await supabaseClient.storage.from('resources').upload(filePath, mediaFile);
      if (error) {
        toast("Error uploading media: " + error.message, "error");
        return false;
      }
      mediaUrls.push(supabaseClient.storage.from('resources').getPublicUrl(filePath).data.publicUrl);
    }
    mediaUrl = mediaUrls.join(" | ");
  }

  var updates = {
    title: title,
    description: desc,
    duedate: dueDate,
    mediaurl: mediaUrl,
    mediatype: mediaType
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('assignments').update(updates).eq('id', id);
    if (error) {
      toast("Error updating task: " + error.message, "error");
      return false;
    }
  }

  assignments = assignments.map(function(a) {
    if (a.id === id) {
      a.title = title;
      a.description = desc;
      a.duedate = dueDate;
      a.mediaurl = mediaUrl;
      a.mediatype = mediaType;
    }
    return a;
  });
  state.editingAssignmentId = null;
  saveData();
  render();
  toast("Task updated successfully.", "success");
  return false;
}

function confirmDeleteAssignment(id) {
  openConfirm({
    title: "Delete Task?",
    body: "This removes the task assignment.",
    confirmLabel: "Delete",
    danger: true,
    onConfirm: function() { deleteAssignment(id); }
  });
}
async function deleteAssignment(id) {
  if (supabaseClient) {
    await supabaseClient.from('assignments').delete().eq('id', id);
  }
  assignments = assignments.filter(function(a) { return a.id !== id; });
  saveData();
  render();
  toast("Task deleted.", "success");
}

async function reviewSubmission(id) {
  var select = document.getElementById("grade-" + id);
  var grade = select ? select.value : "";
  if (!grade) {
    toast("Pick a grade first.", "error");
    return;
  }

  if (supabaseClient) {
    await supabaseClient.from('submissions').update({ status: 'reviewed', grade: grade }).eq('id', id);
  }

  submissions = submissions.map(function (s) {
    if (s.id === id) {
      s.status = "reviewed";
      s.grade = grade;
    }
    return s;
  });
  saveData();
  render();
  toast("Submission graded " + grade + ".", "success");
}

async function replyToDoubt(id) {
  var input = document.getElementById("reply-" + id);
  var text = input ? input.value.trim() : "";
  if (!text) return;

  if (supabaseClient) {
    await supabaseClient.from('doubts').update({ status: 'answered', reply: text }).eq('id', id);
  }

  doubts = doubts.map(function (d) {
    if (d.id === id) {
      d.status = "answered";
      d.reply = text;
    }
    return d;
  });
  saveData();
  render();
  toast("Reply sent.", "success");
}

function setAnnounceCourse(id) {
  state.announcecourseid = id;
  saveData();
  render();
}

async function handlePostAnnouncement(event) {
  event.preventDefault();
  var title = document.getElementById("announceTitle").value.trim();
  var body = document.getElementById("announceBody").value.trim();
  if (!title || !body) return false;

  var newAnnounce = {
    id: "a" + Date.now(),
    courseid: state.announcecourseid,
    title: title,
    body: body,
    date: todayStr(),
  };

  if (supabaseClient) {
    await supabaseClient.from('announcements').insert([newAnnounce]);
  }

  announcements.push(newAnnounce);
  saveData();
  render();
  toast("Announcement posted.", "success");
  return false;
}

function setStudentTab(tab) {
  state.studentTab = tab;
  state.selectedcourseid = null;
  state.selectedLectureId = null;
  saveData();
  render();
}

async function enrollInCourse(courseid) {
  var already = enrollments.some(function (e) {
    return e.studentid === state.currentUser.id && e.courseid === courseid;
  });
  if (!already) {
    var newEnroll = { studentid: state.currentUser.id, courseid: courseid };
    if (supabaseClient) {
      await supabaseClient.from('enrollments').insert([newEnroll]);
    }
    enrollments.push(newEnroll);
  }
  saveData();
  render();
  toast("Enrolled. Find it under My Courses.", "success");
}

function openStudentCourse(id) {
  state.selectedcourseid = id;
  state.selectedLectureId = null;
  saveData();
  render();
}
function backToMyCourses() {
  state.selectedcourseid = null;
  state.selectedLectureId = null;
  saveData();
  render();
}
function openStudentLecture(id) {
  state.selectedLectureId = id;
  saveData();
  render();
}
function backToCourseDetail() {
  state.selectedLectureId = null;
  saveData();
  render();
}

async function handleSubmitTask(event, assignmentId) {
  event.preventDefault();
  var lecture = findLecture(state.selectedLectureId);
  var codeFilesInput = document.getElementById("subCodeFiles-" + assignmentId);
  var mediaFileInput = document.getElementById("subMediaFile-" + assignmentId);

  var codeFiles = codeFilesInput.files ? Array.from(codeFilesInput.files) : [];
  var mediaFiles = mediaFileInput.files ? Array.from(mediaFileInput.files) : [];

  if (codeFiles.length === 0 || mediaFiles.length === 0) {
    toast("Please provide multiple code files and outcome media (image/video).", "error");
    return false;
  }

  let codeFileUrls = [];
  let codeFileNames = codeFiles.map(function(f) { return f.name; }).join(", ");
  let mediaFileUrls = [];
  let mediaType = mediaFiles[0].type.startsWith('video') ? 'video' : 'image';

  if (supabaseClient) {
    // Upload multiple code files
    for (let i = 0; i < codeFiles.length; i++) {
      var file = codeFiles[i];
      var codePath = "sub_code_" + state.currentUser.id + "_" + Date.now() + "_" + i + "_" + file.name;
      var res1 = await supabaseClient.storage.from('submissions').upload(codePath, file);
      if (res1.error) {
        toast("Error uploading code file (" + file.name + "): " + res1.error.message, "error");
        return false;
      }
      var publicUrl = supabaseClient.storage.from('submissions').getPublicUrl(codePath).data.publicUrl;
      codeFileUrls.push(publicUrl);
    }

    // Upload multiple outcome media files
    for (let j = 0; j < mediaFiles.length; j++) {
      var mediaFile = mediaFiles[j];
      var mediaPath = "sub_media_" + state.currentUser.id + "_" + Date.now() + "_" + j + "_" + mediaFile.name;
      var res2 = await supabaseClient.storage.from('submissions').upload(mediaPath, mediaFile);
      if (res2.error) {
        toast("Error uploading outcome media: " + res2.error.message, "error");
        return false;
      }
      var mediaPublicUrl = supabaseClient.storage.from('submissions').getPublicUrl(mediaPath).data.publicUrl;
      mediaFileUrls.push(mediaPublicUrl);
    }
  }

  var newSub = {
    id: "sub" + Date.now(),
    studentid: state.currentUser.id,
    courseid: lecture.courseid,
    lectureid: lecture.id,
    assignmentid: assignmentId,
    codefilename: codeFileNames,
    codefileurl: codeFileUrls.join(" | "),
    mediafileurl: mediaFileUrls.join(" | "),
    mediatype: mediaType,
    status: "pending",
    grade: null,
  };

  if (supabaseClient) {
    var { error } = await supabaseClient.from('submissions').insert([newSub]);
    if (error) {
      toast("Error submitting assignment.", "error");
      return false;
    }
  }

  submissions.push(newSub);
  saveData();
  render();
  toast("Task submitted successfully with multi-file storage & preview support.", "success");
  return false;
}

async function handleAskDoubt(event) {
  event.preventDefault();
  var courseid = document.getElementById("doubtCourse").value;
  var title = document.getElementById("doubtTitle").value.trim();
  var question = document.getElementById("doubtQuestion").value.trim();
  if (!title || !question) return false;

  var newDoubt = {
    id: "d" + Date.now(),
    studentid: state.currentUser.id,
    courseid: courseid,
    lectureid: null,
    title: title,
    question: question,
    status: "open",
    reply: "",
  };

  if (supabaseClient) {
    await supabaseClient.from('doubts').insert([newDoubt]);
  }

  doubts.push(newDoubt);
  saveData();
  render();
  toast("Doubt posted.", "success");
  return false;
}

/* ---------------------- START THE APP ---------------------- */

loadDataFromSupabase();