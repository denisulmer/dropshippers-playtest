// The links also work as direct downloads or full-size images without dialogs.
const trailer = document.querySelector("#trailer");
const gallery = document.querySelector("#gallery");
const video = trailer.querySelector("video");
const shots = [...document.querySelectorAll(".shots a")];
let currentShot = 0;

function showShot(index) {
  currentShot = (index + shots.length) % shots.length;
  const shot = shots[currentShot];
  const image = gallery.querySelector("img");
  image.src = shot.href;
  image.alt = shot.querySelector("img").alt;
  gallery.querySelector("h2").textContent = shot.textContent.trim();
  gallery.querySelector(".paging span").textContent = `${currentShot + 1} / ${shots.length}`;
}

function openWith(link, dialog, onOpen) {
  if (!dialog.showModal) return;
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    onOpen();
  });
}

openWith(document.querySelector(".watch"), trailer, () => {
  video.src = video.dataset.src;
  // Browser playback policies can require a second tap on the native controls.
  video.play().catch(() => {});
});
trailer.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
});

shots.forEach((shot, index) => openWith(shot, gallery, () => showShot(index)));
const [previous, next] = gallery.querySelectorAll(".paging button");
previous.addEventListener("click", () => showShot(currentShot - 1));
next.addEventListener("click", () => showShot(currentShot + 1));
gallery.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showShot(currentShot - 1);
  if (event.key === "ArrowRight") showShot(currentShot + 1);
});

for (const dialog of [gallery, trailer]) {
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      dialog.close();
    }
  });
}
