(function () {
  "use strict";

  var $ = function (id) { return document.getElementById(id); };
  var form = $("form"), done = $("done");
  var nameIn = $("name"), courseIn = $("course"), phoneIn = $("phone");
  var list = $("course-list"), combo = $("combo"), chosen = $("chosen");
  var submitBtn = $("submit"), formErr = $("form-err");
  var PLACEHOLDER = "your dream course";
  var NOT_SURE = window.COURSE_GROUPS[0].courses[0];

  $("year").textContent = new Date().getFullYear();
  if (!window.SHEET_URL) $("demo").hidden = false;

  // Flat list of every course with its faculty
  var ALL = [];
  window.COURSE_GROUPS.forEach(function (g) {
    g.courses.forEach(function (c) { ALL.push({ course: c, faculty: g.faculty }); });
  });
  var selected = null;   // {course, faculty} once picked
  var active = -1;       // keyboard-highlighted option index
  var shown = [];        // options currently in the list

  function setSentence(text) {
    chosen.textContent = text || PLACEHOLDER;
    chosen.classList.toggle("empty", !text);
    chosen.classList.remove("pop");
    void chosen.offsetWidth;
    if (text) chosen.classList.add("pop");
  }
  setSentence("");

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function highlight(text, q) {
    if (!q) return escapeHtml(text);
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return escapeHtml(text);
    return escapeHtml(text.slice(0, i)) + "<mark>" + escapeHtml(text.slice(i, i + q.length)) + "</mark>" + escapeHtml(text.slice(i + q.length));
  }

  function render() {
    var q = courseIn.value.trim();
    if (selected && q === selected.course) q = "";   // show the full list when reopening
    var lower = q.toLowerCase();
    var nq = norm(q);
    var aliases = window.COURSE_ALIASES || {};
    shown = ALL.filter(function (o) {
      if (!nq) return true;
      if (nq.length <= 2) {   // very short: whole short names (AI, IT) or the start of a word only
        return (aliases[o.course] || []).indexOf(nq) >= 0 ||
          o.course.toLowerCase().split(/[^a-z]+/).some(function (w) { return w.indexOf(nq) === 0; });
      }
      if (norm(o.course).indexOf(nq) >= 0 || norm(o.faculty).indexOf(nq) >= 0) return true;
      return nq.length >= 2 && (aliases[o.course] || []).some(function (a) { return a.indexOf(nq) === 0; });
    });
    if (lower && shown.every(function (o) { return o.course !== NOT_SURE; })) {
      shown.push(ALL[0]);   // "not sure" always reachable
    }
    // Course not on the list? Let them use exactly what they typed.
    var typed = q.replace(/\s+/g, " ").trim();
    if (typed.length >= 3 && !ALL.some(function (o) { return norm(o.course) === nq; })) {
      shown.push({ course: typed, faculty: "Not on the list?", custom: true });
    }
    var html = "", lastFaculty = null;
    if (!shown.length) html = '<div class="none">No course matches that.</div>';
    shown.forEach(function (o, i) {
      if (o.faculty !== lastFaculty) {
        if (lastFaculty !== null) html += "</div>";
        html += '<div role="group" aria-label="' + escapeHtml(o.faculty) + '"><p class="group-name" aria-hidden="true">' + escapeHtml(o.faculty) + "</p>";
        lastFaculty = o.faculty;
      }
      var isChosen = selected && selected.course === o.course;
      var label = o.custom ? 'Use “' + escapeHtml(o.course) + '” as my course' : highlight(o.course, q);
      html += '<div class="opt' + (isChosen ? " chosen" : "") + (o.custom ? " opt-custom" : "") + '" role="option" id="opt-' + i + '" data-i="' + i + '" aria-selected="false">' + label + "</div>";
    });
    if (lastFaculty !== null) html += "</div>";
    list.innerHTML = html;
    active = -1;
    courseIn.removeAttribute("aria-activedescendant");
  }

  function open() {
    if (!list.hidden) return;
    render();
    list.hidden = false;
    combo.classList.add("open");
    courseIn.setAttribute("aria-expanded", "true");
  }
  function close() {
    list.hidden = true;
    combo.classList.remove("open");
    courseIn.setAttribute("aria-expanded", "false");
    courseIn.removeAttribute("aria-activedescendant");
  }
  function move(step) {
    if (!shown.length) return;
    var opts = list.querySelectorAll(".opt");
    if (active >= 0) opts[active].setAttribute("aria-selected", "false");
    active = (active + step + shown.length) % shown.length;
    var el = opts[active];
    el.setAttribute("aria-selected", "true");
    el.scrollIntoView({ block: "nearest" });
    courseIn.setAttribute("aria-activedescendant", el.id);
  }
  function choose(i) {
    selected = shown[i];
    if (selected.custom) selected = { course: selected.course, faculty: "Other", custom: true };
    courseIn.value = selected.course;
    setSentence(selected.course === NOT_SURE ? "something great" : selected.course);
    clearError(courseIn, "course-err");
    close();
    showJamb();
  }

  // Usual JAMB subjects for the chosen course
  var jambBox = $("jamb");
  function jambList() {
    return selected && selected.course !== NOT_SURE ? window.jambFor(selected.course, selected.faculty) : undefined;
  }
  function showJamb() {
    if (!selected || selected.course === NOT_SURE) { jambBox.hidden = true; jambBox.innerHTML = ""; return; }
    var subs = jambList();
    var html = '<p class="jamb-title">Usual JAMB subjects for <strong>' + escapeHtml(selected.course) + "</strong></p>";
    if (subs) {
      html += '<ul class="jamb-list"><li class="jamb-fixed"><span>Use of English</span><small>Always required</small></li>' +
        subs.map(function (s) { return "<li><span>" + escapeHtml(s) + "</span></li>"; }).join("") + "</ul>" +
        '<p class="jamb-note">Universities can differ slightly, so check the JAMB brochure for your chosen school. Your adviser will confirm it with you on WhatsApp.</p>';
    } else {
      html += '<p class="jamb-note">This one depends on the university. Your adviser will confirm the right subjects with you on WhatsApp.</p>';
    }
    jambBox.innerHTML = html;
    jambBox.hidden = false;
    updateCbt();
  }

  // The CBT screen shows the chosen course's subjects
  function updateCbt() {
    var subs = jambList();
    var items = ['<li class="fixed"><span>Use of English</span><small>60 questions, always required</small></li>'];
    for (var k = 0; k < 3; k++) {
      if (subs) items.push('<li class="filled" style="--d:' + (k * 90) + 'ms"><span>' + escapeHtml(subs[k]) + "</span><small>40 questions</small></li>");
      else items.push('<li class="empty"><span>' + (selected && selected.course !== NOT_SURE ? "Adviser confirms" : "Subject " + (k + 2)) + "</span><small>40 questions</small></li>");
    }
    $("cbt-list").innerHTML = items.join("");
    $("cbt-for").textContent = selected && selected.course !== NOT_SURE ? "Usual subjects for " + selected.course : "Your four subjects";
    $("cbt").classList.toggle("has-course", !!subs);
  }

  courseIn.addEventListener("focus", open);
  courseIn.addEventListener("click", open);
  courseIn.addEventListener("input", function () {
    if (selected && courseIn.value !== selected.course) { selected = null; setSentence(""); showJamb(); }
    if (list.hidden) open(); else render();
  });
  courseIn.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); open(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); open(); move(-1); }
    else if (e.key === "Enter" && !list.hidden) {
      e.preventDefault();
      if (active >= 0) choose(active);
      else if (shown.length === 1 || (shown.length === 2 && shown[1].course === NOT_SURE)) choose(0);
    }
    else if (e.key === "Escape") { close(); }
    else if (e.key === "Tab") { close(); }
  });
  // mousedown (not click) so the input keeps focus until we choose
  list.addEventListener("mousedown", function (e) {
    var opt = e.target.closest(".opt");
    e.preventDefault();
    if (opt) choose(Number(opt.dataset.i));
  });
  document.addEventListener("pointerdown", function (e) {
    if (!combo.contains(e.target)) close();
  });

  // ---------- School picker: same look and keys as the course picker ----------
  var schoolIn = $("school"), schoolList = $("school-list"), schoolCombo = $("school-combo");
  var SCHOOLS = [];
  window.SCHOOL_GROUPS.forEach(function (g) {
    g.schools.forEach(function (s) {
      SCHOOLS.push({ name: s[0], short: s[1], place: s[2], type: g.type, key: norm(s[0]), nshort: norm(s[1]),
        words: " " + (s[0] + " " + s[2]).toLowerCase().replace(/[^a-z0-9]+/g, " ") });
    });
  });
  var NO_SCHOOL = SCHOOLS[0];
  var school = null, sActive = -1, sShown = [];

  function schoolMatch(o, nq, wq) {
    // 0 = best match, 1 = normal match, -1 = no match. Matches start at the beginning of a word.
    if (!nq) return 1;
    if (o.nshort === nq || o.key.indexOf(nq) === 0) return 0;
    var each = wq.split(" ").every(function (w) { return o.words.indexOf(" " + w) >= 0; });
    return o.words.indexOf(" " + wq) >= 0 || each || (nq.length > 2 && o.nshort && o.nshort.indexOf(nq) === 0) ? 1 : -1;
  }
  function renderSchools() {
    var q = schoolIn.value.trim();
    if (school && q === school.name) q = "";
    var nq = norm(q), best = [], rest = [];
    var wq = q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    SCHOOLS.forEach(function (o) {
      var m = o === NO_SCHOOL ? (nq ? -1 : 1) : schoolMatch(o, nq, wq);
      if (m === 0) best.push({ o: o, group: "Best match" });
      else if (m === 1) rest.push({ o: o, group: o.type });
    });
    sShown = best.concat(rest);
    if (nq) sShown.push({ o: NO_SCHOOL, group: NO_SCHOOL.type });
    var typed = q.replace(/\s+/g, " ").trim();
    if (typed.length >= 3 && !SCHOOLS.some(function (o) { return o.key === nq || o.nshort === nq; })) {
      sShown.push({ o: { name: typed, short: "", place: "", type: "Other", custom: true }, group: "Not on the list?" });
    }
    var html = "", last = null;
    sShown.forEach(function (it, i) {
      var o = it.o;
      if (it.group !== last) {
        if (last !== null) html += "</div>";
        html += '<div role="group" aria-label="' + escapeHtml(it.group) + '"><p class="group-name" aria-hidden="true">' + escapeHtml(it.group) + "</p>";
        last = it.group;
      }
      var label = o.custom ? 'Use “' + escapeHtml(o.name) + '” as my school' : highlight(o.name, q);
      var meta = o.custom ? "" : [o.short, o.place].filter(Boolean).map(escapeHtml).join(" · ");
      html += '<div class="opt' + (school && school.name === o.name ? " chosen" : "") + (o.custom ? " opt-custom" : "") +
        '" role="option" id="sopt-' + i + '" data-i="' + i + '" aria-selected="false">' + label +
        (meta ? '<small class="opt-meta">' + meta + "</small>" : "") + "</div>";
    });
    if (last !== null) html += "</div>";
    schoolList.innerHTML = html;
    sActive = -1;
    schoolIn.removeAttribute("aria-activedescendant");
  }
  function openSchools() {
    if (!schoolList.hidden) return;
    renderSchools();
    schoolList.hidden = false;
    schoolCombo.classList.add("open");
    schoolIn.setAttribute("aria-expanded", "true");
  }
  function closeSchools() {
    schoolList.hidden = true;
    schoolCombo.classList.remove("open");
    schoolIn.setAttribute("aria-expanded", "false");
    schoolIn.removeAttribute("aria-activedescendant");
  }
  function moveSchool(step) {
    if (!sShown.length) return;
    var opts = schoolList.querySelectorAll(".opt");
    if (sActive >= 0) opts[sActive].setAttribute("aria-selected", "false");
    sActive = (sActive + step + sShown.length) % sShown.length;
    var el = opts[sActive];
    el.setAttribute("aria-selected", "true");
    el.scrollIntoView({ block: "nearest" });
    schoolIn.setAttribute("aria-activedescendant", el.id);
  }
  function chooseSchool(i) {
    school = sShown[i].o;
    schoolIn.value = school.name;
    clearError(schoolIn, "school-err");
    closeSchools();
  }
  schoolIn.addEventListener("focus", openSchools);
  schoolIn.addEventListener("click", openSchools);
  schoolIn.addEventListener("input", function () {
    if (school && schoolIn.value !== school.name) school = null;
    if (schoolList.hidden) openSchools(); else renderSchools();
  });
  schoolIn.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); openSchools(); moveSchool(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); openSchools(); moveSchool(-1); }
    else if (e.key === "Enter" && !schoolList.hidden) {
      e.preventDefault();
      if (sActive >= 0) chooseSchool(sActive);
      else if (sShown.length && sShown[0].group === "Best match" && (sShown.length < 2 || sShown[1].group !== "Best match")) chooseSchool(0);
    }
    else if (e.key === "Escape" || e.key === "Tab") { closeSchools(); }
  });
  schoolList.addEventListener("mousedown", function (e) {
    var opt = e.target.closest(".opt");
    e.preventDefault();
    if (opt) chooseSchool(Number(opt.dataset.i));
  });
  document.addEventListener("pointerdown", function (e) {
    if (!schoolCombo.contains(e.target)) closeSchools();
  });

  // Validation
  function showError(input, errId, msg) {
    var p = $(errId);
    p.textContent = msg;
    p.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }
  function clearError(input, errId) {
    $(errId).hidden = true;
    input.removeAttribute("aria-invalid");
  }

  // Returns {local: "08031234567", whatsapp: "2348031234567"} or null
  function parsePhone(raw) {
    var d = raw.replace(/[^\d+]/g, "").replace(/^\+/, "");
    if (/^234\d{10}$/.test(d)) d = d.slice(3);
    else if (/^0\d{10}$/.test(d)) d = d.slice(1);
    if (!/^[789][01]\d{8}$/.test(d)) return null;
    return { local: "0" + d, whatsapp: "234" + d };
  }

  nameIn.addEventListener("input", function () { clearError(nameIn, "name-err"); });
  phoneIn.addEventListener("input", function () { clearError(phoneIn, "phone-err"); });

  function validate() {
    var ok = true, first = null;
    var name = nameIn.value.trim().replace(/\s+/g, " ");
    if (name.split(" ").length < 2 || name.length < 4) {
      showError(nameIn, "name-err", "Enter your first name and surname.");
      ok = false; first = first || nameIn;
    }
    if (!selected) {
      showError(courseIn, "course-err", "Pick a course from the list.");
      ok = false; first = first || courseIn;
    }
    if (!school) {
      showError(schoolIn, "school-err", "Pick a school from the list. Not sure? Choose \"I'm not sure yet\".");
      ok = false; first = first || schoolIn;
    }
    var phone = parsePhone(phoneIn.value);
    if (!phone) {
      showError(phoneIn, "phone-err", "Enter an 11-digit Nigerian number, like 0803 123 4567.");
      ok = false; first = first || phoneIn;
    }
    if (first) first.focus();
    var subs = ok ? jambList() : null;
    return ok ? { name: name, course: selected.course, faculty: selected.faculty, school: school === NO_SCHOOL ? "Not sure yet" : school.name, phone: phone, jamb: subs ? "Use of English, " + subs.join(", ") : "" } : null;
  }

  function send(data) {
    var body = new URLSearchParams({
      name: data.name,
      course: data.course,
      faculty: data.faculty,
      school: data.school,
      phone: data.phone.local,
      whatsapp: data.phone.whatsapp,
      jamb: data.jamb,
      website: $("website").value
    });
    if (!window.SHEET_URL) {
      // Demo mode: keep a copy in this browser only
      return new Promise(function (resolve) {
        setTimeout(function () {
          var saved = JSON.parse(localStorage.getItem("educonsult-demo") || "[]");
          saved.push({ date: new Date().toISOString(), name: data.name, course: data.course, school: data.school, phone: data.phone.local });
          localStorage.setItem("educonsult-demo", JSON.stringify(saved));
          resolve();
        }, 700);
      });
    }
    return fetch(window.SHEET_URL, { method: "POST", body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res.ok) throw new Error(res.error || "rejected"); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    formErr.hidden = true;
    var data = validate();
    if (!data) return;
    submitBtn.disabled = true;
    submitBtn.classList.add("busy");
    submitBtn.querySelector(".cta-text").textContent = "Registering…";
    send(data).then(function () {
      $("done-name").textContent = data.name.split(" ")[0];
      $("done-course").textContent = data.course === NOT_SURE ? "getting help choosing a course" : data.course;
      $("done-phone").textContent = data.phone.local.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3");
      var knowsSchool = data.school !== "Not sure yet";
      $("done-school-wrap").hidden = !knowsSchool;
      $("done-school").textContent = knowsSchool ? data.school : "";
      var subs = jambList();
      $("done-jamb").hidden = !subs;
      if (subs) $("done-jamb").textContent = "Usual JAMB subjects: Use of English, " + subs.join(", ") + ".";
      var hello = "Hello Wardwise EduConsult, I'm " + data.name + ". I just registered to study " +
        (data.course === NOT_SURE ? "at university, but I'm not sure which course yet" : data.course) +
        (knowsSchool ? " at " + data.school : "") + ". I'd like your guidance.";
      $("chat").href = "https://wa.me/" + (window.BUSINESS_WHATSAPP || "2347069134053") + "?text=" + encodeURIComponent(hello);
      form.hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      $("register").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setTimeout(function () { window.dispatchEvent(new Event("educonsult:registered")); }, reduceMotion ? 0 : 500);
    }).catch(function () {
      formErr.textContent = "Your registration didn't go through. Check your internet connection and press Register again.";
      formErr.hidden = false;
    }).finally(function () {
      submitBtn.disabled = false;
      submitBtn.classList.remove("busy");
      submitBtn.querySelector(".cta-text").textContent = "Register";
    });
  });

  // ---------- Page extras: course count, cycling headline, faculty shelf, reveals ----------
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var realCourses = ALL.length - 1;
  $("course-count").textContent = (Math.floor(realCourses / 10) * 10) + "+";

  var words = ["Medicine", "Law", "Nursing", "Pharmacy", "Accounting", "Architecture", "Engineering", "Economics", "Dentistry"];
  var cycle = $("cycle"), wi = 0;
  if (!reduceMotion) {
    setInterval(function () {
      cycle.classList.add("out");
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        cycle.textContent = words[wi];
        cycle.classList.remove("out");
        cycle.classList.add("in");
        void cycle.offsetWidth;
        cycle.classList.remove("in");
      }, 450);
    }, 2600);
  }

  var shelf = $("shelf");
  window.COURSE_GROUPS.slice(1).forEach(function (g) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "book reveal";
    b.style.setProperty("--c", g.color);
    b.innerHTML =
      '<span class="book-name">' + escapeHtml(g.faculty) + "</span>" +
      '<span class="book-count">' + g.courses.length + " courses</span>" +
      '<span class="book-eg">' + escapeHtml(g.courses.slice(0, 3).join(", ")) + " and more</span>";
    b.setAttribute("aria-label", g.faculty + ", " + g.courses.length + " courses. Pick from these.");
    b.addEventListener("click", function () {
      selected = null;
      setSentence("");
      showJamb();
      courseIn.value = g.faculty;
      $("register").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setTimeout(function () { courseIn.focus({ preventScroll: true }); }, reduceMotion ? 0 : 650);
    });
    shelf.appendChild(b);
  });

  // Tilt the books toward the pointer (mouse only, so phones scroll freely)
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    shelf.addEventListener("pointermove", function (e) {
      var b = e.target.closest(".book");
      if (!b) return;
      var r = b.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      b.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
      b.style.setProperty("--rx", (-y * 12).toFixed(2) + "deg");
    });
    shelf.addEventListener("pointerout", function (e) {
      var b = e.target.closest(".book");
      if (b && !b.contains(e.relatedTarget)) { b.style.removeProperty("--rx"); b.style.removeProperty("--ry"); }
    });
  }

  $("faculty-count").textContent = window.COURSE_GROUPS.length - 1;

  // Countdown to JAMB's 2027 UTME deadlines
  (function () {
    var D = window.JAMB_DATES;
    var box = $("countdown");
    if (!D) { box.hidden = true; return; }
    var epin = new Date(D.epinClose).getTime(), reg = new Date(D.regClose).getTime();
    var note = $("cd-note"), title = $("cd-title");
    var source = ' <a href="https://www.jamb.gov.ng" target="_blank" rel="noopener">Check jamb.gov.ng</a> for any changes.';
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    var lastPhase = "";
    function tick() {
      var now = Date.now(), target, phase;
      if (now < epin) { target = epin; phase = "epin"; }
      else if (now < reg) { target = reg; phase = "reg"; }
      else { phase = "closed"; }
      if (phase !== lastPhase) {
        lastPhase = phase;
        box.classList.toggle("closed", phase === "closed");
        if (phase === "epin") {
          title.textContent = "Time left to buy your JAMB ePIN";
          note.innerHTML = "ePIN sales end " + D.epinLabel + ". Registration closes " + D.regLabel + ". UTME: " + D.utmeLabel + "." + source;
        } else if (phase === "reg") {
          title.textContent = "JAMB registration closes in";
          note.innerHTML = "Registration closes " + D.regLabel + ". UTME: " + D.utmeLabel + "." + source;
        } else {
          title.textContent = "2027 UTME registration has closed";
          note.innerHTML = "UTME: " + D.utmeLabel + ". Register with us anyway: we'll guide you for the exam and admission." + source;
        }
      }
      if (phase === "closed") return;
      var left = Math.max(0, Math.floor((target - now) / 1000));
      var d = Math.floor(left / 86400), h = Math.floor(left % 86400 / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
      $("cd-d").textContent = pad(d); $("cd-h").textContent = pad(h); $("cd-m").textContent = pad(m); $("cd-s").textContent = pad(s);
      $("cd-sr").textContent = d + " days, " + h + " hours and " + m + " minutes left.";
    }
    tick();
    setInterval(tick, 1000);
  })();

  // CBT screen: question navigator, a gently ticking timer, and a tilt that settles as it scrolls into view
  (function () {
    var grid = $("cbt-grid"), cells = "";
    for (var n = 1; n <= 40; n++) {
      var state = n < 23 ? (n % 7 === 0 ? "flag" : "done") : n === 23 ? "now" : "";
      cells += '<span class="' + state + '">' + n + "</span>";
    }
    grid.innerHTML = cells;
    var cbt = $("cbt"), timer = $("cbt-timer"), left = 2 * 3600, visible = false;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(cbt);
    }
    if (!reduceMotion) {
      setInterval(function () {
        if (!visible) return;
        left = left > 0 ? left - 1 : 2 * 3600;
        var h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
        timer.textContent = "0" + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
      }, 1000);
      var tilt = function () {
        var r = cbt.getBoundingClientRect();
        var p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * 0.7)));
        cbt.style.setProperty("--tilt", ((1 - p) * 18).toFixed(2) + "deg");
      };
      window.addEventListener("scroll", function () { requestAnimationFrame(tilt); }, { passive: true });
      tilt();
    }
  })();

  // Course ribbon: two rows of course names drifting in opposite directions
  (function () {
    var pool = [];
    window.COURSE_GROUPS.slice(1).forEach(function (g) {
      g.courses.slice(0, 6).forEach(function (c) { pool.push({ c: c, color: g.color }); });
    });
    var seed = 3;
    pool.sort(function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; });
    function fill(el, items) {
      var html = items.map(function (o) {
        return '<span class="chip" style="--c:' + o.color + '"><i></i>' + escapeHtml(o.c) + "</span>";
      }).join("");
      el.innerHTML = html + html;   // doubled so the loop is seamless
    }
    var half = Math.ceil(pool.length / 2);
    fill($("ribbon-1"), pool.slice(0, half));
    fill($("ribbon-2"), pool.slice(half));
  })();

  // Phones: the faculty carousel turns in 3D as you swipe
  var phoneShelf = window.matchMedia("(max-width: 699px)");
  function turnShelf() {
    if (!phoneShelf.matches || reduceMotion) return;
    var mid = shelf.getBoundingClientRect().left + shelf.clientWidth / 2;
    shelf.querySelectorAll(".book").forEach(function (b) {
      var r = b.getBoundingClientRect();
      var off = Math.max(-1.5, Math.min(1.5, (r.left + r.width / 2 - mid) / r.width));
      b.style.setProperty("--ry", (-off * 26).toFixed(2) + "deg");
      b.style.setProperty("--sc", (1 - Math.min(1, Math.abs(off)) * 0.1).toFixed(3));
    });
  }
  shelf.addEventListener("scroll", function () { requestAnimationFrame(turnShelf); }, { passive: true });
  window.addEventListener("resize", turnShelf);
  turnShelf();

  // Steps: earlier cards shrink and dim a little as the next one slides over them
  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  function settleCards() {
    if (reduceMotion) return;
    cards.forEach(function (c, i) {
      var next = cards[i + 1];
      if (!next) return;
      var r = c.getBoundingClientRect(), n = next.getBoundingClientRect();
      var cover = Math.max(0, Math.min(1, 1 - (n.top - r.top) / r.height));
      c.style.setProperty("--s", (1 - cover * 0.06).toFixed(3));
      c.style.setProperty("--b", (1 - cover * 0.08).toFixed(3));
    });
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(settleCards); }, { passive: true });
  settleCards();

  document.querySelectorAll(".section-head, .reg-title, .reg-lede").forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var t = en.target;
          t.classList.add("in");
          io.unobserve(t);
          setTimeout(function () { t.style.transitionDelay = ""; }, 1000);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = el.classList.contains("book") ? (i % 4) * 60 + "ms" : "0ms";
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  $("again").addEventListener("click", function () {
    form.reset();
    selected = null;
    school = null;
    setSentence("");
    showJamb();
    done.hidden = true;
    form.hidden = false;
    nameIn.focus();
  });
})();
