// Evidence Locker lightbox
(function () {
  const box = document.getElementById("lightbox");
  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-cap");
  const closeBtn = box.querySelector(".lb-close");
  let lastFocus = null;

  function open(shot) {
    lastFocus = shot;
    img.src = shot.dataset.full;
    img.alt = shot.querySelector("img").alt;
    cap.textContent = shot.dataset.caption || "";
    box.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    img.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll(".shot").forEach(function (shot) {
    shot.addEventListener("click", function () { open(shot); });
  });
  closeBtn.addEventListener("click", close);
  box.addEventListener("click", function (e) { if (e.target === box) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
})();
