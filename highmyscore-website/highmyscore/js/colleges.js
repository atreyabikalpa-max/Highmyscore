const colleges = window.highmyscoreColleges;
const fields = ["search", "city", "program", "type", "sort"];
const controls = Object.fromEntries(
  fields.map((name) => [name, document.getElementById(name)]),
);
const params = new URLSearchParams(location.search);
fields.forEach((name) => {
  const value = params.get(name);
  if (
    value &&
    (name === "search" ||
      Array.from(controls[name].options).some(
        (option) => option.value === value,
      ))
  )
    controls[name].value = value;
});
function renderColleges() {
  const query = controls.search.value.trim().toLowerCase();
  const matches = colleges.filter((college) => {
    const keywords = [
      college.name,
      college.city,
      college.focus,
      ...college.programs,
    ]
      .join(" ")
      .toLowerCase();
    return (
      keywords.includes(query) &&
      (!controls.city.value || college.city === controls.city.value) &&
      (!controls.program.value ||
        college.programs.includes(controls.program.value)) &&
      (!controls.type.value || college.type === controls.type.value)
    );
  });
  matches.sort((a, b) =>
    controls.sort.value === "fee-low"
      ? a.fee - b.fee
      : controls.sort.value === "fee-high"
        ? b.fee - a.fee
        : a.name.localeCompare(b.name),
  );
  const container = document.getElementById("collegeResults");
  container.replaceChildren();
  matches.forEach((college) => {
    const article = document.createElement("article");
    article.className = "college-card";
    // Every interpolated value below is from the local sample catalog.
    article.innerHTML = `<a class="campus-image" href="college.html?id=${college.id}" aria-label="View ${college.name}"><img src="assets/sample-campus.webp" alt="Illustrative sample college campus" loading="lazy"><span>Sample campus</span></a><div class="college-content"><div class="college-title"><div><a href="college.html?id=${college.id}"><h2>${college.name}</h2></a><p>${college.city}, Nepal · ${college.type}</p></div><span class="sample-pill">Sample</span></div><div class="college-facts"><div><span>Programs offered</span><strong>${college.programs.length} programs</strong><p>${college.programs.join(" · ")}</p></div><div><span>Illustrative total tuition</span><strong>NPR ${(college.fee / 100000).toFixed(1)} lakh</strong><p>Sample figure for the full course</p></div></div><div class="college-bottom"><span>${college.focus}</span><a class="primary" href="college.html?id=${college.id}">View college</a></div></div>`;
    container.append(article);
  });
  document.getElementById("resultCount").textContent =
    `${matches.length} ${matches.length === 1 ? "college" : "colleges"} found`;
  document.getElementById("emptyState").hidden = matches.length !== 0;
  const nextParams = new URLSearchParams();
  fields.forEach((name) => {
    if (
      controls[name].value &&
      !(name === "sort" && controls[name].value === "name")
    )
      nextParams.set(name, controls[name].value);
  });
  try {
    history.replaceState(
      null,
      "",
      location.pathname + (nextParams.size ? "?" + nextParams : ""),
    );
  } catch (_) {
    /* Local file viewing still supports filters. */
  }
}
function resetFilters() {
  fields.forEach((name) => {
    controls[name].value = name === "sort" ? "name" : "";
  });
  renderColleges();
}
controls.search.addEventListener("input", renderColleges);
fields
  .filter((name) => name !== "search")
  .forEach((name) => controls[name].addEventListener("change", renderColleges));
document.getElementById("clearFilters").addEventListener("click", resetFilters);
document.getElementById("resetEmpty").addEventListener("click", resetFilters);
renderColleges();
