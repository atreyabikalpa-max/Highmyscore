if (window.parent !== window) {
  document.querySelector(".portal-header")?.setAttribute("hidden", "");
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !url.pathname.endsWith("/index.html"))
      return;
    event.preventDefault();
    const id = url.searchParams.get("college");
    parent.postMessage(
      id ? { type: "college-enquiry", id } : { type: "close-colleges" },
      location.origin,
    );
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape")
      parent.postMessage({ type: "close-colleges" }, location.origin);
  });
}

if (location.pathname.endsWith("/colleges.html")) {
  const saveDirectory = () => {
    try {
      sessionStorage.setItem("college-directory-url", location.href);
    } catch (_) {}
  };
  document.addEventListener("click", saveDirectory);
  document.addEventListener("change", saveDirectory);
  document.addEventListener("input", saveDirectory);
}
if (window.parent !== window) {
  parent.postMessage(
    {
      type: "college-view",
      detail: location.pathname.endsWith("/college.html"),
    },
    location.origin,
  );
  const back = document.querySelector(".back-link");
  if (back) {
    try {
      back.href =
        sessionStorage.getItem("college-directory-url") || "colleges.html";
    } catch (_) {}
  }
}
