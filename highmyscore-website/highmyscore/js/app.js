const $ = (s) => document.querySelector(s);
const intent = $("#intent"),
  dependent = $("#dependent"),
  dialog = $("#info");
const options = {
  tuition: {
    label: "Subject",
    values: [
      "Physics",
      "Chemistry",
      "Maths",
      "Biology",
      "Accounting",
      "Economics",
      "MAT",
      "Finance",
    ],
  },
  entrance: {
    label: "Entrance program",
    values: ["Civil Engineer", "Computer Engineer", "Mechanical Engineer", "Electrical Engineer", "BIT", "BSc CSIT", "BCA-IT", "BHM", "BBA", "BBM", "CA", "ACCA", "MBBS", "BSc Nursing", "BDS", "Pharmacy", "BPH"],
  },
  career: {
    label: "What would you like guidance on?",
    values: ["Choosing a course", "Exploring career options", "Planning my next steps", "Still exploring"],
  },
};
const selectedPreferences = { tuition: new Set(), entrance: new Set() };
function syncPreferenceUI() {
  document
    .querySelectorAll("#dependent input[type=checkbox]")
    .forEach(
      (input) =>
        (input.checked = selectedPreferences[intent.value].has(input.value)),
    );
  document
    .querySelectorAll("[data-subject]")
    .forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(selectedPreferences.tuition.has(b.dataset.subject)),
      ),
    );
  const status = $("#preferenceStatus");
  if (status)
    status.textContent = selectedPreferences[intent.value].size
      ? `${selectedPreferences[intent.value].size} selected`
      : "Choose one or more";
}
function updateFields() {
  dependent.replaceChildren();
  const config = options[intent.value];
  if (!config) return;
  if (intent.value !== "career") {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "multi-preferences";
    const legend = document.createElement("legend");
    legend.textContent =
      intent.value === "tuition" ? "Tuition subjects" : "Entrance programs";
    fieldset.append(legend);
    const grid = document.createElement("div");
    grid.className = "preference-grid";
    config.values.forEach((value) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "preference";
      input.value = value;
      input.checked = selectedPreferences[intent.value].has(value);
      input.addEventListener("change", () => {
        input.checked
          ? selectedPreferences[intent.value].add(value)
          : selectedPreferences[intent.value].delete(value);
        syncPreferenceUI();
      });
      const span = document.createElement("span");
      span.textContent = value;
      label.append(input, span);
      grid.append(label);
    });
    fieldset.append(grid);
    const status = document.createElement("p");
    status.id = "preferenceStatus";
    status.className = "preference-status";
    status.setAttribute("aria-live", "polite");
    fieldset.append(status);
    dependent.append(fieldset);
    syncPreferenceUI();
    return;
  }
  const label = document.createElement("label");
  label.textContent = config.label;
  const select = document.createElement("select");
  select.name = "preference";
  select.required = true;
  select.add(new Option("Choose an option", ""));
  config.values.forEach((v) => select.add(new Option(v, v)));
  label.append(select);
  dependent.append(label);

}
intent.addEventListener("change", updateFields);
document.querySelectorAll("[data-route]").forEach((a) =>
  a.addEventListener("click", () => {
    intent.value = a.dataset.route;
    updateFields();
    $("#register").scrollIntoView({ behavior: "smooth", block: "center" });
    intent.focus({ preventScroll: true });
  }),
);
let selectedCurriculum = "NEB +2";
function selectBackground(value) {
  selectedCurriculum = value;
  $("#backgroundInput").value = value;
  document
    .querySelectorAll("[data-background]")
    .forEach((x) =>
      x.setAttribute("aria-pressed", String(x.dataset.background === value)),
    );
  document
    .querySelectorAll("[data-curriculum]")
    .forEach((x) =>
      x.setAttribute("aria-pressed", String(x.dataset.curriculum === value)),
    );
  $("#backgroundStatus").textContent =
    `${value} selected. This will be included in your registration.`;
  $("#curriculum-title").textContent = `Explore subjects for ${value}`;
  $("#subjectStatus").textContent =
    `${value} selected. Choose a subject to personalise your registration.`;
}
document
  .querySelectorAll("[data-background]")
  .forEach((b) =>
    b.addEventListener("click", () => selectBackground(b.dataset.background)),
  );
document
  .querySelectorAll("[data-curriculum]")
  .forEach((b) =>
    b.addEventListener("click", () => selectBackground(b.dataset.curriculum)),
  );
// Make the initially displayed curriculum explicit and keep both selectors in sync.
selectBackground(selectedCurriculum);
document.querySelectorAll("[data-subject]").forEach((b) =>
  b.addEventListener("click", () => {
    selectBackground(selectedCurriculum);
    const value = b.dataset.subject;
    selectedPreferences.tuition.has(value)
      ? selectedPreferences.tuition.delete(value)
      : selectedPreferences.tuition.add(value);
    intent.value = "tuition";
    updateFields();
    $("#subjectStatus").textContent = selectedPreferences.tuition.size
      ? `${[...selectedPreferences.tuition].join(", ")} selected for ${selectedCurriculum}. Your form is updated.`
      : "No subjects selected. Choose one or more subjects.";
  }),
);
function showInfo(title, text) {
  const content = $("#dialogContent");
  content.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = title;
  const p = document.createElement("p");
  p.textContent = text;
  content.append(h, p);
  dialog.showModal();
}
$(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
$("#contactButton").addEventListener("click", () =>
  showInfo(
    "Let’s find your next step.",
    "Choose your preferred centre and complete the registration details to prepare your enquiry. Online delivery to Highmyscore is not connected yet; you can download your details for sharing.",
  ),
);
$("#centresButton").addEventListener("click", () =>
  showInfo(
    "Closer to your classroom.",
    "Samakhushi · Kalanki · Sukedhara · Gaushala · Tinkune · Gwarko · Kalimati · Sorakhutte · Satdobato. Choose a preferred centre using the location selector at the top of the page.",
  ),
);
$("#registration").addEventListener("submit", (e) => {
  e.preventDefault();
  if (
    selectedPreferences[intent.value] &&
    !selectedPreferences[intent.value].size
  ) {
    $("#preferenceStatus").textContent = "Please choose at least one option.";
    dependent.querySelector("input").focus();
    return;
  }
  const data = new FormData(e.target),
    content = $("#dialogContent");
  content.replaceChildren();
  const h = document.createElement("h2");
  h.textContent = "Your next step, reviewed.";
  content.append(h);
  const rows = [
    ["Name", data.get("name")],
    ["College", data.get("college")],
    ["Email", data.get("email")],
    ["Mobile", data.get("phone")],
    ["Centre", $("#centre").value || "Not selected"],
    ["Looking for", intent.options[intent.selectedIndex].text],
    ["Preference", data.getAll("preference").join(", ")],
    ["Study level", data.get("studyLevel")],
    ["+2 background", data.get("background") || "Not selected"],
  ].filter((x) => x[1]);
  const dl = document.createElement("dl");
  dl.className = "review-list";
  for (const [k, v] of rows) {
    const dt = document.createElement("dt"),
      dd = document.createElement("dd");
    dt.textContent = k;
    dd.textContent = v;
    dl.append(dt, dd);
  }
  content.append(dl);
  const p = document.createElement("p");
  p.className = "reduced-note";
  p.textContent =
    "Your details have not been sent. Download a copy to share with Highmyscore; online registration delivery is not connected yet.";
  content.append(p);
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const download = document.createElement("button");
  download.className = "button";
  download.textContent = "Download my enquiry";
  download.onclick = () => {
    const blob = new Blob(
      [
        "Highmyscore registration enquiry\n\n" +
          rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      ],
      { type: "text/plain;charset=utf-8" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Highmyscore-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const edit = document.createElement("button");
  edit.className = "outline";
  edit.textContent = "Edit details";
  edit.onclick = () => dialog.close();
  actions.append(download, edit);
  content.append(actions);
  dialog.showModal();
});
// Small bespoke line drawings, kept crisp at every screen size.
const svgIcon = (paths) =>
  `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
const routeDrawings = [
  '<path d="M4 7c4-2 8-1 12 2 4-3 8-4 12-2v18c-4-2-8-1-12 2-4-3-8-4-12-2zM16 9v18M8 12l4 1M8 17l4 1M20 13l4-1M20 18l4-1"/>',
  '<rect x="7" y="5" width="18" height="24" rx="3"/><path d="M12 5V3h8v2M11 13l2 2 4-4M11 22l2 2 4-4M20 14h2M20 23h2"/>',
  '<path d="M6 6h20v13H15l-5 4v-4H6zM10 11h12M10 15h8M7 28c1-3 4-5 7-5M25 28c-1-3-4-5-7-5"/><circle cx="9" cy="23" r="2"/><circle cx="23" cy="23" r="2"/>',
];
document.querySelectorAll(".path-grid article").forEach((card, i) => {
  const icon = document.createElement("div");
  icon.className = "path-icon";
  icon.innerHTML = svgIcon(routeDrawings[i]);
  card.prepend(icon);
});
const drawings = {
  Physics:
    '<ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(45 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-45 16 16)"/><circle cx="16" cy="16" r="2"/>',
  Chemistry:
    '<path d="M12 4h8M14 4v10L6 26q-1 3 3 3h14q4 0 3-3l-8-12V4M10 21h12"/><circle cx="15" cy="25" r="1"/>',
  Maths: '<path d="M5 9h8M9 5v8M21 6l6 6M27 6l-6 6M5 23h8M21 21h7M21 26h7"/>',
  Biology:
    '<path d="M6 25C1 11 13 5 27 5c1 14-8 25-21 20ZM7 25L23 9M13 19v-7M13 19h8"/>',
  Accounting:
    '<rect x="7" y="3" width="19" height="26" rx="3"/><path d="M11 7h11v6H11zM11 18h2M19 18h2M11 23h2M19 23h2"/>',
  MAT: '<path d="M7 7h7v7H7zM19 7h7v7h-7zM7 19h7v7H7zM19 19h7v7h-7z"/>',
  Finance: '<path d="M6 26V15h5v11M14 26V10h5v16M22 26V5h5v21M4 28h25"/>',
  Economics:
    '<path d="M5 5v22h23M8 21l6-7 5 3 8-10"/><circle cx="14" cy="14" r="2"/><circle cx="19" cy="17" r="2"/>',
};
document.querySelectorAll("[data-subject]").forEach((button) => {
  const icon = document.createElement("span");
  icon.className = "subject-icon";
  icon.innerHTML = svgIcon(drawings[button.dataset.subject]);
  button.prepend(icon);
});
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".section-heading,.path-grid,.subject-grid,.faq-list")
    .forEach((el) => {
      el.classList.add("reveal-ready");
      observer.observe(el);
    });
}
const degreeInfo = {
  "BSc CSIT": {
    name: "Bachelor of Science in Computer Science and Information Technology",
    brief:
      "A computing degree combining the scientific foundations of computer science with practical information technology. It explores how software, data and computer systems work.",
    topics: [
      "Programming & algorithms",
      "Mathematics & computing theory",
      "Computer architecture & operating systems",
      "Databases & networks",
      "Software engineering & projects",
    ],
    source: "https://cdcsit.tu.edu.np/downloads?category=207",
  },
  BIT: {
    name: "Bachelor of Information Technology",
    brief:
      "An applied technology degree focused on building, using and managing information systems. It connects software development with the infrastructure that supports digital services.",
    topics: [
      "Programming & web technologies",
      "Databases & information systems",
      "Networks & operating systems",
      "Software development",
      "IT projects & practical work",
    ],
    source: "https://cdcsit.tu.edu.np/downloads?category=207",
  },
  BCA: {
    name: "Bachelor of Computer Applications",
    brief:
      "An application-focused computing degree that builds skills for designing and developing software. It introduces programming foundations and progresses toward practical systems and projects.",
    topics: [
      "Programming & application development",
      "Web technologies",
      "Database management",
      "Software engineering",
      "Projects & practical experience",
    ],
    source: "https://fohss.tu.edu.np/downloads?category=352",
  },
  BBA: {
    name: "Bachelor of Business Administration",
    brief:
      "A broad business degree introducing how organisations operate and make decisions. It develops an understanding of core business functions alongside analytical and communication skills.",
    topics: [
      "Accounting & finance",
      "Marketing",
      "Management & organisational behaviour",
      "Economics & business statistics",
      "Operations & business strategy",
    ],
    source: "https://www.fomecd.edu.np/syllabuses",
  },
  BBM: {
    name: "Bachelor of Business Management",
    brief:
      "A management-focused business degree exploring how people, teams and organisations work. It develops decision-making skills and an understanding of entrepreneurship and business operations.",
    topics: [
      "Management & leadership",
      "Human resource management",
      "Marketing & entrepreneurship",
      "Accounting & finance",
      "Business research & strategy",
    ],
    source: "https://www.fomecd.edu.np/syllabuses",
  },
  BHM: {
    name: "Bachelor of Hotel Management",
    brief:
      "A hospitality degree covering the service and business sides of hotel operations. It combines operational knowledge with management skills for hospitality settings.",
    topics: [
      "Food production & service",
      "Front office operations",
      "Housekeeping management",
      "Hospitality accounting & marketing",
      "Hotel operations & practical training",
    ],
    source: "https://www.fomecd.edu.np/syllabuses",
  },
};
// The category menu keeps the top panel concise while letting students explore
// individual programs. Engineering branches are examples, not availability claims.
const programCategories = window.highmyscoreProgramCategories;
const programSummaries = window.highmyscoreProgramSummaries;
degreeInfo["BCA-IT"] = degreeInfo.BCA;

function openCategory(category) {
  const info = programCategories[category];
  const content = $("#dialogContent");
  content.replaceChildren();
  const tag = document.createElement("p");
  tag.className = "program-tag";
  tag.textContent = "EXPLORE PROGRAMS";
  const heading = document.createElement("h2");
  heading.textContent = category;
  const intro = document.createElement("p");
  intro.textContent = info.description || "Choose a program to explore or enquire about entrance preparation.";
  const list = document.createElement("div");
  list.className = "category-program-list";
  info.programs.forEach((program) => {
    const button = document.createElement("button");
    button.type = "button";
    const title = document.createElement("strong");
    title.textContent = program;
    const summary = document.createElement("span");
    summary.textContent = programSummaries[program];
    button.append(title, summary);
    button.addEventListener("click", () => openProgram(program, category));
    list.append(button);
  });
  content.append(tag, heading, intro, list);
  if (!dialog.open) dialog.showModal();
}
function openProgram(key, category) {
  const info = degreeInfo[key];
  const content = $("#dialogContent");
  content.replaceChildren();
  const back = document.createElement("button");
  back.type = "button";
  back.className = "category-back";
  back.textContent = "← Back to " + category;
  back.addEventListener("click", () => openCategory(category));
  const tag = document.createElement("p");
  tag.className = "program-tag";
  tag.textContent = "EXPLORE YOUR OPTIONS";
  const h = document.createElement("h2");
  h.textContent = key;
  content.append(back, tag, h);
  if (info) {
    const full = document.createElement("h3");
    full.className = "degree-full";
    full.textContent = info.name;
    const brief = document.createElement("p");
    brief.textContent = info.brief;
    const label = document.createElement("h4");
    label.textContent = "What you’ll typically study";
    const list = document.createElement("ul");
    list.className = "degree-topics";
    info.topics.forEach((topic) => {
      const li = document.createElement("li");
      li.textContent = topic;
      list.append(li);
    });
    content.append(full, brief, label, list);
    if (info.source) {
      const source = document.createElement("a");
      source.href = info.source;
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      source.className = "degree-source";
      source.textContent = "Explore official TU curriculum resources";
      content.append(source);
    }
  } else {
    const brief = document.createElement("p");
    brief.textContent = programSummaries[key];
    content.append(brief);
  }
  const note = document.createElement("p");
  note.className = "degree-note";
  note.textContent = "Program availability, eligibility and entrance requirements vary. Please confirm details before applying.";
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const enquire = document.createElement("button");
  enquire.className = "button";
  enquire.textContent = "Enquire about preparation";
  enquire.onclick = () => {
    dialog.close();
    intent.value = "entrance";
    updateFields();
    selectedPreferences.entrance.add(key);
    syncPreferenceUI();
    $("#register").scrollIntoView({ behavior: "smooth", block: "center" });
    intent.focus({ preventScroll: true });
  };
  actions.append(enquire);
  content.append(note, actions);
}
document.querySelectorAll("[data-category]").forEach((button) =>
  button.addEventListener("click", () => openCategory(button.dataset.category)),
);
const locationToggle = $("#locationToggle"),
  locationMenu = $("#locationMenu");
function closeLocations(returnFocus = false) {
  locationMenu.hidden = true;
  locationToggle.setAttribute("aria-expanded", "false");
  if (returnFocus) locationToggle.focus();
}
locationToggle.addEventListener("click", () => {
  const open = locationMenu.hidden;
  locationMenu.hidden = !open;
  locationToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("[data-centre]").forEach((b) =>
  b.addEventListener("click", () => {
    $("#centre").value = b.dataset.centre;
    $("#locationName").textContent = b.dataset.centre;
    document
      .querySelectorAll("[data-centre]")
      .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    closeLocations(true);
  }),
);
document.addEventListener("click", (e) => {
  if (!e.target.closest(".location-picker")) closeLocations();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !locationMenu.hidden) closeLocations(true);
});
const motionToggle = $("#motionToggle");
motionToggle.addEventListener("click", () => {
  const paused = $(".message-marquee").classList.toggle("paused");
  motionToggle.setAttribute("aria-pressed", String(paused));
  motionToggle.setAttribute(
    "aria-label",
    paused ? "Resume moving messages" : "Pause moving messages",
  );
  motionToggle.textContent = paused ? "▶" : "Ⅱ";
});

// Keep a selected sample college in the enquiry review and download.
const selectedCollegeId = new URLSearchParams(location.search).get("college");
const selectedCollege = (window.highmyscoreColleges || []).find(
  (item) => item.id === selectedCollegeId,
);
if (selectedCollege) {
  const collegeInput = document.createElement("input");
  collegeInput.type = "hidden";
  collegeInput.name = "college";
  collegeInput.value = selectedCollege.name + " (sample college)";
  document.getElementById("registration").append(collegeInput);
  const context = document.createElement("p");
  context.className = "form-note college-interest";
  context.textContent =
    "College interest: " + selectedCollege.name + " (sample)";
  document.getElementById("registration").prepend(context);
  intent.value = "entrance";
  updateFields();
}

// Browse colleges inside the current landing page, without navigating away.
const collegePortal = document.getElementById("collegePortal");
const portalFrame = collegePortal.querySelector("iframe");
document.querySelectorAll("[data-open-colleges]").forEach((link) =>
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (!portalFrame.getAttribute("src"))
      portalFrame.src = portalFrame.dataset.src;
    collegePortal.showModal();
    document.body.classList.add("portal-open");
  }),
);
document
  .getElementById("closeCollegePortal")
  .addEventListener("click", () => collegePortal.close());
collegePortal.addEventListener("close", () =>
  document.body.classList.remove("portal-open"),
);
window.addEventListener("message", (event) => {
  if (
    event.source !== portalFrame.contentWindow ||
    event.origin !== location.origin
  )
    return;
  if (event.data?.type === "close-colleges") collegePortal.close();
  if (event.data?.type === "college-enquiry") {
    const college = (window.highmyscoreColleges || []).find(
      (item) => item.id === event.data.id,
    );
    if (!college) return;
    const form = document.getElementById("registration");
    let input = form.querySelector('[name="college"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = "college";
      form.append(input);
    }
    input.value = college.name + " (sample college)";
    let note = form.querySelector(".college-interest");
    if (!note) {
      note = document.createElement("p");
      note.className = "form-note college-interest";
      form.prepend(note);
    }
    note.textContent = "College interest: " + college.name + " (sample)";
    intent.value = "entrance";
    updateFields();
    collegePortal.close();
    document
      .getElementById("register")
      .scrollIntoView({ behavior: "smooth", block: "center" });
    form.querySelector('input[name="name"]').focus({ preventScroll: true });
  }
});

const careerDetails = [
  [
    "Computing & technology",
    "Explore careers such as software developer, IT support specialist and data analyst. Computing degrees typically introduce programming, databases, networking and software development.",
    "BSc CSIT, BIT and BCA are paths to explore. Compare curricula and entrance requirements before choosing.",
  ],
  [
    "Finance & accounting",
    "Explore careers in accounting, financial analysis, banking and investment. Build confidence with financial statements, quantitative reasoning and business decisions.",
    "Start by strengthening Accounting, Finance, Economics and Maths, then explore relevant business degrees.",
  ],
  [
    "Business & management",
    "Explore entrepreneurship, operations, marketing and team leadership. Business studies introduce how organisations work, make decisions and serve customers.",
    "BBA and BBM are paths to explore. Program content and entry requirements vary by institution.",
  ],
  [
    "Hospitality & tourism",
    "Explore hotel operations, guest services, food and beverage management, and tourism. Learn how to plan and deliver thoughtful customer experiences.",
    "BHM is a path to explore. Look at practical training, course content and entrance requirements.",
  ],
];
document.querySelectorAll("[data-career]").forEach((button) =>
  button.addEventListener("click", () => {
    const details = careerDetails[Number(button.dataset.career)];
    const box = document.getElementById("dialogContent");
    box.replaceChildren();
    const heading = document.createElement("h2");
    heading.textContent = details[0];
    box.append(heading);
    details.slice(1).forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      box.append(p);
    });
    const note = document.createElement("p");
    note.className = "fine-print";
    note.textContent =
      "Career examples are for exploration; qualifications and opportunities vary.";
    box.append(note);
    document.getElementById("info").showModal();
  }),
);
const benefitsButton = document.getElementById("benefitsMotion");
benefitsButton.addEventListener("click", () => {
  const paused = document
    .querySelector(".benefits-strip")
    .classList.toggle("paused");
  benefitsButton.setAttribute("aria-pressed", String(paused));
  benefitsButton.textContent = paused ? "Play" : "Pause";
});
const portalBack = document.getElementById("collegePortalBack");
portalBack.addEventListener("click", () => {
  let directory = "colleges.html";
  try { directory = sessionStorage.getItem("college-directory-url") || directory; } catch (_) {}
  portalFrame.src = directory;
});
window.addEventListener("message", (event) => {
  if (
    event.source === portalFrame.contentWindow &&
    event.origin === location.origin &&
    event.data?.type === "college-view"
  )
    portalBack.hidden = !event.data.detail;
});

document
  .querySelector(".career-register")
  .addEventListener("click", (event) => {
    event.preventDefault();
    const formPanel = document.getElementById("register");
    formPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    formPanel
      .querySelector('input[name="name"]')
      .focus({ preventScroll: true });
  });

// My tutor: a local, review-and-download enquiry. No details are sent to a server.
const tutorDialog = document.getElementById("tutorDialog");
const tutorForm = document.getElementById("tutorForm");
const tutorFormView = document.getElementById("tutorFormView");
const tutorReview = document.getElementById("tutorReview");
const tutorSubject = document.getElementById("tutorSubject");
const tutorGroups = { "+2 subjects": options.tuition.values };
Object.entries(programCategories).forEach(([category, info]) => {
  tutorGroups[category] = info.programs;
});
Object.entries(tutorGroups).forEach(([name, subjects]) => {
  const group = document.createElement("optgroup");
  group.label = name;
  subjects.forEach((subject) => group.append(new Option(subject, subject)));
  tutorSubject.add(group);
});
document.getElementById("openTutor").addEventListener("click", () => {
  tutorFormView.hidden = false;
  tutorReview.hidden = true;
  const currentLocation = document.getElementById("centre").value;
  if (currentLocation && !tutorForm.elements.location.value) tutorForm.elements.location.value = currentLocation;
  tutorDialog.showModal();
});
document.getElementById("closeTutor").addEventListener("click", () => tutorDialog.close());
tutorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(tutorForm);
  const rows = [["Student name", data.get("name")], ["Phone number", data.get("phone")], ["Preferred location", data.get("location")], ["Preferred mode", data.get("mode")], ["Subject or course", data.get("subject")]];
  tutorReview.replaceChildren();
  const heading = document.createElement("h2");
  heading.textContent = "Review your tutor enquiry";
  const list = document.createElement("dl");
  list.className = "review-list";
  rows.forEach(([label, value]) => {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = label; dd.textContent = value; list.append(dt, dd);
  });
  const note = document.createElement("p");
  note.className = "reduced-note";
  note.textContent = "Your details have not been sent. Download a copy to share with Highmyscore; online submission is not connected yet.";
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const download = document.createElement("button");
  download.type = "button"; download.className = "button"; download.textContent = "Download my enquiry";
  download.addEventListener("click", () => {
    const file = new Blob(["Highmyscore tutor enquiry\n\n" + rows.map(([k,v]) => `${k}: ${v}`).join("\n")], {type: "text/plain;charset=utf-8"});
    const url = URL.createObjectURL(file), link = document.createElement("a");
    link.href = url; link.download = "Highmyscore-tutor-enquiry.txt"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const edit = document.createElement("button");
  edit.type = "button"; edit.className = "outline"; edit.textContent = "Edit details";
  edit.addEventListener("click", () => { tutorReview.hidden = true; tutorFormView.hidden = false; tutorForm.elements.name.focus(); });
  actions.append(download, edit); tutorReview.append(heading, list, note, actions);
  tutorFormView.hidden = true; tutorReview.hidden = false; heading.tabIndex = -1; heading.focus();
});


// Open the entrances and video pages in a portal, just like college discovery.
const resourcePortal = document.getElementById("resourcePortal");
const resourceFrame = document.getElementById("resourceFrame");
const resourceTitle = document.getElementById("resourcePortalTitle");
document.querySelectorAll("[data-resource-title]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    resourceTitle.textContent = link.dataset.resourceTitle;
    resourceFrame.title = link.dataset.resourceTitle;
    resourceFrame.src = link.getAttribute("href");
    resourcePortal.showModal();
    document.body.classList.add("portal-open");
  });
});
document.getElementById("closeResourcePortal").addEventListener("click", () => resourcePortal.close());
resourcePortal.addEventListener("close", () => document.body.classList.remove("portal-open"));
window.addEventListener("message", (event) => {
  if (event.origin !== location.origin || event.source !== resourceFrame.contentWindow) return;
  if (event.data?.type === "resource-close") resourcePortal.close();
  if (event.data?.type === "entrance-enquiry" && options.entrance.values.includes(event.data.program)) {
    selectedPreferences.entrance.add(event.data.program);
    intent.value = "entrance";
    updateFields();
    resourcePortal.close();
    document.getElementById("register").scrollIntoView({behavior: "smooth", block: "center"});
    intent.focus({preventScroll: true});
  }
});
// Standalone entrance page can return to the main registration form too.
const requestedProgram = new URLSearchParams(location.search).get("entrance");
if (requestedProgram && options.entrance.values.includes(requestedProgram)) {
  selectedPreferences.entrance.add(requestedProgram);
  intent.value = "entrance";
  updateFields();
}
