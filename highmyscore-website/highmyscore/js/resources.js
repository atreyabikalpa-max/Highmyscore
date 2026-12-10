// When embedded, return to the parent portal; standalone pages keep normal links.
if (window.parent !== window) {
  document.querySelector(".resource-header")?.setAttribute("hidden", "");
  document.querySelectorAll('a[href="index.html"]').forEach(link => link.addEventListener("click", event => {
    event.preventDefault(); parent.postMessage({type:"resource-close"}, location.origin);
  }));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !document.querySelector("dialog[open]")) parent.postMessage({type:"resource-close"}, location.origin);
  });
}
const container = document.getElementById("entranceGroups");
if (container) {
  const dialog = document.getElementById("programDialog");
  document.getElementById("closeProgram").addEventListener("click", () => dialog.close());
  Object.entries(window.highmyscoreProgramCategories).forEach(([category, info]) => {
    const group = document.createElement("section"); group.className = "entrance-group";
    const label = document.createElement("h2"); label.className = "entrance-label"; label.textContent = category;
    const list = document.createElement("div"); list.className = "entrance-list";
    info.programs.forEach(program => {
      const card = document.createElement("button"); card.type = "button"; card.className = "entrance-program";
      const title = document.createElement("strong"); title.textContent = program;
      const desc = document.createElement("span"); desc.textContent = window.highmyscoreProgramSummaries[program];
      const more = document.createElement("span"); more.className = "entrance-more"; more.textContent = "Explore program →";
      card.append(title, desc, more);
      card.addEventListener("click", () => {
        const content = document.getElementById("programContent"); content.replaceChildren();
        const kicker = document.createElement("p"); kicker.className = "kicker"; kicker.textContent = category;
        const h = document.createElement("h2"); h.id = "programTitle"; h.textContent = program;
        const p = document.createElement("p"); p.textContent = window.highmyscoreProgramSummaries[program];
        const note = document.createElement("p"); note.className = "fine-print"; note.textContent = "Program availability, eligibility and entrance requirements vary. Please confirm before applying.";
        const enquiry = document.createElement("a"); enquiry.className = "button"; enquiry.textContent = "Enquire about preparation";
        enquiry.href = "index.html?entrance=" + encodeURIComponent(program) + "#register";
        enquiry.addEventListener("click", event => {
          if (window.parent !== window) { event.preventDefault(); parent.postMessage({type:"entrance-enquiry", program}, location.origin); }
        });
        content.append(kicker,h,p,note,enquiry); dialog.showModal();
      });
      list.append(card);
    });
    group.append(label,list); container.append(group);
  });
}
