// A YouTube player only loads after its picture is clicked.
// This keeps the page fast.

const buttons = document.querySelectorAll(".video button");

for (const button of buttons) {
  button.addEventListener("click", function () {
    const player = document.createElement("iframe");

    player.src = "https://www.youtube.com/embed/" + button.id + "?autoplay=1";
    player.title = button.getAttribute("aria-label");
    player.allow = "autoplay; fullscreen";
    player.referrerPolicy = "strict-origin-when-cross-origin"; // YouTube needs this

    button.replaceWith(player);
  });
}
