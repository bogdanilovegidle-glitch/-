function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

// Порожні списки на старті — учителі, учні та КТП додаються вручну
var teachers = safeGet("simi_manual_teachers_v2", []);
var students = safeGet("simi_manual_students_v2", []);
var currentRole = null; // 'teacher' або 'student'
var currentTeacherId = null;
var currentUserName = "";
var currentSubject = "";

function saveAll() {
  safeSet("simi_manual_teachers_v2", teachers);
  safeSet("simi_manual_students_v2", students);
}

function getCurrentTeacher() {
  return teachers.find((t) => t.id === currentTeacherId) || null;
}

function showScreen(screenName) {
  if (screenName !== "login" && !currentRole) {
    screenName = "login";
  }

  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById("screen-" + screenName).classList.add("active");

  document.querySelectorAll(".nav-link").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.screen === screenName);
  });

  if (screenName === "login") renderLoginScreen();
  if (screenName === "grades") renderGrades();
  if (screenName === "attendance") renderAttendance();
  if (screenName === "ktp") renderKtp();
}

function selectTeacher(teacherObj) {
  currentRole = "teacher";
  currentTeacherId = teacherObj.id;
  currentUserName = teacherObj.name;
  currentSubject = teacherObj.subject || "";

  document.getElementById("greetingName").textContent = teacherObj.name;
  document.getElementById("currentUserLabel").textContent = teacherObj.subject
    ? `${teacherObj.name} (${teacherObj.subject})`
    : teacherObj.name;
  document.getElementById("roleSubtitle").textContent = teacherObj.subject
    ? `Учитель предмету «${teacherObj.subject}»: керуйте своїм КТП та ставте оцінки.`
    : "Режим учителя: керуйте своїм КТП та ставте оцінки учням.";
  document.getElementById("simiAdvice").textContent =
    `Вітаю, ${teacherObj.name}! Додайте теми у «Особисте КТП» або поставте бали в «Оцінюванні».`;

  showScreen("dashboard");
}

function selectStudent(studentName) {
  currentRole = "student";
  currentTeacherId = null;
  currentUserName = studentName;
  currentSubject = "";

  document.getElementById("greetingName").textContent = studentName;
  document.getElementById("currentUserLabel").textContent = `${studentName} (Учень)`;
  document.getElementById("roleSubtitle").textContent =
    "Режим учня: перегляд власних оцінок, відвідування та тем занять.";
  document.getElementById("simiAdvice").textContent =
    `Привіт, ${studentName}! Переглянь свої оцінки у розділі «Оцінювання».`;

  showScreen("dashboard");
}

function addTeacher() {
  const nameInput = document.getElementById("newTeacherName");
  const subjInput = document.getElementById("newTeacherSubject");
  const name = nameInput.value.trim();
  const subject = subjInput.value.trim();
  if (!name) return;

  teachers.push({
    id: Date.now(),
    name,
    subject,
    ktp: [] // Особисте КТП кожного вчителя
  });
  nameInput.value = "";
  subjInput.value = "";
  saveAll();
  renderLoginScreen();
}

function removeTeacher(id) {
  teachers = teachers.filter((t) => t.id !== id);
  if (currentTeacherId === id) {
    currentRole = null;
    currentTeacherId = null;
  }
  saveAll();
  renderLoginScreen();
}

function createStudentRecord(name) {
  students.push({
    id: Date.now(),
    name,
    present: true,
    grades: []
  });
  saveAll();
}

function removeStudent(id) {
  students = students.filter((s) => s.id !== id);
  saveAll();
  renderLoginScreen();
}

function renderLoginScreen() {
  const tContainer = document.getElementById("teachersList");
  tContainer.innerHTML = "";

  if (!teachers.length) {
    tContainer.innerHTML = '<div class="empty-hint">Поки немає жодного вчителя. Додайте першого вище.</div>';
  } else {
    teachers.forEach((t) => {
      const ktpCount = Array.isArray(t.ktp) ? t.ktp.length : 0;
      const card = document.createElement("div");
      card.className = "teacher-card";
      card.innerHTML = `
        <div class="teacher-top">
          <div>
            <div class="teacher-name">${t.name}</div>
            <div class="teacher-subject">${t.subject || "Предмет не вказано"} · тем у КТП: ${ktpCount}</div>
          </div>
          <button class="del-icon-btn" title="Видалити">×</button>
        </div>
        <button class="pill-btn">✱ Це я (Учитель)</button>
      `;
      card.querySelector(".del-icon-btn").addEventListener("click", () => removeTeacher(t.id));
      card.querySelector(".pill-btn").addEventListener("click", () => selectTeacher(t));
      tContainer.appendChild(card);
    });
  }

  const sContainer = document.getElementById("loginUsersList");
  sContainer.innerHTML = "";

  if (!students.length) {
    sContainer.innerHTML = '<div class="empty-hint">Поки немає жодного учня. Додайте учнів вище.</div>';
  } else {
    students.forEach((st) => {
      const row = document.createElement("div");
      row.className = "user-row";
      row.innerHTML = `
        <span class="user-name">${st.name}</span>
        <div class="user-row-actions">
          <button class="pill-btn">● Це я (Учень)</button>
          <button class="del-icon-btn" title="Видалити">×</button>
        </div>
      `;
      row.querySelector(".pill-btn").addEventListener("click", () => selectStudent(st.name));
      row.querySelector(".del-icon-btn").addEventListener("click", () => removeStudent(st.id));
      sContainer.appendChild(row);
    });
  }
}

/* --- ОСОБИСТЕ КТП УЧИТЕЛЯ --- */
function addKtpItem() {
  if (currentRole !== "teacher") return;
  const teacher = getCurrentTeacher();
  if (!teacher) return;

  const topicInput = document.getElementById("newKtpTopic");
  const dateInput = document.getElementById("newKtpDate");
  const statusSelect = document.getElementById("newKtpStatus");

  const topic = topicInput.value.trim();
  const date = dateInput.value.trim();
  const status = statusSelect.value;
  if (!topic) return;

  if (!Array.isArray(teacher.ktp)) teacher.ktp = [];
  teacher.ktp.push({
    id: Date.now(),
    topic,
    date,
    status
  });

  topicInput.value = "";
  dateInput.value = "";
  saveAll();
  renderKtp();
}

function cycleKtpStatus(itemId) {
  if (currentRole !== "teacher") return;
  const teacher = getCurrentTeacher();
  if (!teacher || !teacher.ktp) return;

  const order = ["Заплановано", "Поточний урок", "Виконано"];
  const item = teacher.ktp.find((k) => k.id === itemId);
  if (item) {
    const nextIdx = (order.indexOf(item.status) + 1) % order.length;
    item.status = order[nextIdx];
    saveAll();
    renderKtp();
  }
}

function removeKtpItem(itemId) {
  if (currentRole !== "teacher") return;
  const teacher = getCurrentTeacher();
  if (!teacher || !teacher.ktp) return;

  teacher.ktp = teacher.ktp.filter((k) => k.id !== itemId);
  saveAll();
  renderKtp();
}

function getStatusClass(status) {
  if (status === "Виконано") return "status-done";
  if (status === "Поточний урок") return "status-current";
  return "status-planned";
}

function renderKtp() {
  const container = document.getElementById("ktpContainer");
  const addBar = document.getElementById("ktpAddBar");
  const titleEl = document.getElementById("ktpTitle");
  const subEl = document.getElementById("ktpSubtitle");

  container.innerHTML = "";

  if (currentRole === "teacher") {
    const teacher = getCurrentTeacher();
    addBar.style.display = "flex";
    titleEl.textContent = `Особисте КТП · ${teacher.name}`;
    subEl.textContent = teacher.subject
      ? `Предмет: ${teacher.subject}. Натисніть на статус теми, щоб змінити його.`
      : "Додавайте власні теми уроків. Натисніть на статус, щоб змінити його.";

    const items = teacher.ktp || [];
    if (!items.length) {
      container.innerHTML = '<div class="empty-hint">У вашому особистому КТП ще немає тем. Додайте першу тему вище.</div>';
      return;
    }

    items.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "ktp-card";
      card.innerHTML = `
        <div class="ktp-main">
          <strong>Урок ${index + 1}. ${item.topic}</strong>
          <span class="ktp-meta">${item.date || "Дата / години не вказані"}</span>
        </div>
        <div class="ktp-actions">
          <button class="ktp-status-btn ${getStatusClass(item.status)}" title="Натисніть, щоб змінити статус">${item.status}</button>
          <button class="del-icon-btn" title="Видалити тему">×</button>
        </div>
      `;
      card.querySelector(".ktp-status-btn").addEventListener("click", () => cycleKtpStatus(item.id));
      card.querySelector(".del-icon-btn").addEventListener("click", () => removeKtpItem(item.id));
      container.appendChild(card);
    });
  } else {
    // Режим учня: бачить теми вчителів
    addBar.style.display = "none";
    titleEl.textContent = "Календарно-тематичне планування";
    subEl.textContent = "Теми уроків від ваших учителів";

    let totalItems = 0;
    teachers.forEach((t) => {
      (t.ktp || []).forEach((item, index) => {
        totalItems++;
        const card = document.createElement("div");
        card.className = "ktp-card";
        card.innerHTML = `
          <div class="ktp-main">
            <strong>${t.subject ? t.subject + ": " : ""}Урок ${index + 1}. ${item.topic}</strong>
            <span class="ktp-meta">Учитель: ${t.name}${item.date ? " · " + item.date : ""}</span>
          </div>
          <span class="ktp-status-btn ${getStatusClass(item.status)}" style="cursor:default;">${item.status}</span>
        `;
        container.appendChild(card);
      });
    });

    if (!totalItems) {
      container.innerHTML = '<div class="empty-hint">Учителі ще не додали тем до КТП.</div>';
    }
  }
}

/* --- ОЦІНЮВАННЯ ТА УЧНІ --- */
function updateFilterOptions() {
  const select = document.getElementById("studentFilter");
  const prev = select.value;
  select.innerHTML = '<option value="all">Усі учні</option>';
  students.forEach((st) => {
    const opt = document.createElement("option");
    opt.value = st.id;
    opt.textContent = st.name;
    select.appendChild(opt);
  });
  if ([...select.options].some((o) => o.value === prev)) {
    select.value = prev;
  }

  // Підтягуємо особисте КТП поточного вчителя у вибір теми уроку
  const ktpSelect = document.getElementById("ktpTopicSelect");
  const prevTopic = ktpSelect.value;
  ktpSelect.innerHTML = '<option value="">— Тема з мого КТП —</option>';
  const teacher = getCurrentTeacher();
  if (teacher && Array.isArray(teacher.ktp)) {
    teacher.ktp.forEach((item, idx) => {
      const opt = document.createElement("option");
      opt.value = item.topic;
      opt.textContent = `Урок ${idx + 1}: ${item.topic}`;
      ktpSelect.appendChild(opt);
    });
  }
  if ([...ktpSelect.options].some((o) => o.value === prevTopic)) {
    ktpSelect.value = prevTopic;
  }
}

function addStudentFromGrades() {
  const input = document.getElementById("newStudentName");
  const name = input.value.trim();
  if (!name) return;
  createStudentRecord(name);
  input.value = "";
  renderGrades();
}

function addStudentFromLogin() {
  const input = document.getElementById("loginNewStudentName");
  const name = input.value.trim();
  if (!name) return;
  createStudentRecord(name);
  input.value = "";
  renderLoginScreen();
}

function addGrade(studentId, value) {
  if (currentRole !== "teacher") return;
  const fromKtp = document.getElementById("ktpTopicSelect").value;
  const manualTopic = document.getElementById("lessonTopic").value.trim();
  const topicRaw = manualTopic || fromKtp || "Урок";
  const topic = currentSubject ? `${topicRaw} · ${currentSubject}` : topicRaw;

  const student = students.find((s) => s.id === studentId);
  if (student) {
    student.grades.push({ value, topic, teacher: currentUserName });
    saveAll();
    renderGrades();
  }
}

function removeGrade(studentId, gradeIndex) {
  if (currentRole !== "teacher") return;
  const student = students.find((s) => s.id === studentId);
  if (student) {
    student.grades.splice(gradeIndex, 1);
    saveAll();
    renderGrades();
  }
}

function calcAverage(grades) {
  if (!grades.length) return "—";
  const sum = grades.reduce((acc, g) => acc + g.value, 0);
  return (sum / grades.length).toFixed(1);
}

function renderGrades() {
  updateFilterOptions();
  const toolbar = document.getElementById("teacherToolbar");
  toolbar.style.display = currentRole === "teacher" ? "flex" : "none";

  const filterVal = document.getElementById("studentFilter").value;
  const container = document.getElementById("gradesContainer");
  container.innerHTML = "";

  let visibleStudents = students;
  if (currentRole === "student") {
    visibleStudents = students.filter((s) => s.name === currentUserName);
  } else if (filterVal !== "all") {
    visibleStudents = students.filter((s) => String(s.id) === filterVal);
  }

  if (!visibleStudents.length) {
    container.innerHTML = '<div class="empty-hint">Список учнів порожній. Додайте учня вище.</div>';
    return;
  }

  visibleStudents.forEach((st) => {
    const card = document.createElement("div");
    card.className = "student-card";

    const gradesHtml = st.grades.length
      ? st.grades
          .map(
            (g, idx) => `
          <span class="grade-chip">
            ${g.value} <small>(${g.topic})</small>
            ${currentRole === "teacher" ? `<button data-del="${idx}">×</button>` : ""}
          </span>
        `
          )
          .join("")
      : '<span style="opacity:0.75; font-size:13px;">Оцінок поки немає</span>';

    let buttonsHtml = "";
    if (currentRole === "teacher") {
      buttonsHtml = '<div class="grade-buttons"><span style="font-size:12px; margin-right:4px;">Поставити:</span>';
      for (let b = 1; b <= 12; b++) {
        buttonsHtml += `<button class="grade-btn" data-grade="${b}">${b}</button>`;
      }
      buttonsHtml += "</div>";
    }

    card.innerHTML = `
      <div class="student-header">
        <div class="student-info">
          <strong style="font-size:18px;">${st.name}</strong>
          <span class="avg-badge">Середній бал: ${calcAverage(st.grades)}</span>
        </div>
      </div>
      <div class="grades-list">${gradesHtml}</div>
      ${buttonsHtml}
    `;

    card.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => removeGrade(st.id, Number(btn.dataset.del)));
    });

    card.querySelectorAll("[data-grade]").forEach((btn) => {
      btn.addEventListener("click", () => addGrade(st.id, Number(btn.dataset.grade)));
    });

    container.appendChild(card);
  });
}

function toggleAttendance(studentId) {
  if (currentRole !== "teacher") return;
  const st = students.find((s) => s.id === studentId);
  if (st) {
    st.present = !st.present;
    saveAll();
    renderAttendance();
  }
}

function renderAttendance() {
  const container = document.getElementById("attendanceContainer");
  container.innerHTML = "";

  if (!students.length) {
    container.innerHTML = '<div class="empty-hint">Список учнів порожній. Додайте учнів на екрані входу або в «Оцінюванні».</div>';
    return;
  }

  students.forEach((st) => {
    const card = document.createElement("div");
    card.className = "student-card";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    card.innerHTML = `
      <strong style="font-size:17px;">${st.name}</strong>
      <button class="attendance-btn ${st.present ? "present" : "absent"}">
        ${st.present ? "✓ Присутній(я)" : "✕ Відсутній(я)"}
      </button>
    `;
    card.querySelector("button").addEventListener("click", () => toggleAttendance(st.id));
    container.appendChild(card);
  });
}

function exportCSV() {
  let csv = "\uFEFFУчень;Присутність;Оцінки;Середній бал\n";
  students.forEach((st) => {
    const gradesStr = st.grades.map((g) => `${g.value} (${g.topic})`).join(", ");
    csv += `${st.name};${st.present ? "Присутній" : "Відсутній"};"${gradesStr}";${calcAverage(st.grades)}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "zhurnal_simi.csv";
  link.click();
}

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.screen));
});

document.querySelectorAll(".menu-card[data-screen]").forEach((card) => {
  card.addEventListener("click", () => showScreen(card.dataset.screen));
});

document.getElementById("roleSwitchBtn").addEventListener("click", () => showScreen("login"));
document.getElementById("addTeacherBtn").addEventListener("click", addTeacher);
document.getElementById("loginAddStudentBtn").addEventListener("click", addStudentFromLogin);
document.getElementById("addStudentBtn").addEventListener("click", addStudentFromGrades);
document.getElementById("studentFilter").addEventListener("change", renderGrades);
document.getElementById("exportCsvCard").addEventListener("click", exportCSV);
document.getElementById("addKtpBtn").addEventListener("click", addKtpItem);

renderLoginScreen();