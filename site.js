// Without JavaScript the camera links open each film and the gallery links open full-size images.
const video = document.querySelector("#crossing-video");
const track = video.querySelector("track");
const cameras = [...document.querySelectorAll(".cameras a")];
const gallery = document.querySelector("#gallery");
const shots = [...document.querySelectorAll(".shots a")];
let currentShot = 0;
// Where the newly chosen view should pick up, until its film is ready to seek.
let resumeAt = null;

const isPlainClick = event =>
  event.button === 0 && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey);

function play() {
  // Browser playback policies can require a second tap on the native controls.
  if (video.ended) video.currentTime = 0;
  video.play().catch(() => {});
}

function showCamera(link) {
  if (link.hasAttribute("aria-current")) return;
  const time = video.ended ? 0 : (resumeAt ?? video.currentTime);
  const playing = !video.paused && !video.ended;
  const rate = video.playbackRate;
  const captions = track.track.mode;

  cameras.forEach(camera => camera.removeAttribute("aria-current"));
  link.setAttribute("aria-current", "true");

  // A film nobody has started only changes its poster. Otherwise load enough to show the same moment.
  resumeAt = time > 0 ? time : null;
  video.preload = time > 0 ? "metadata" : "none";
  video.poster = link.dataset.poster;
  track.src = link.dataset.captions;
  video.src = link.href;
  video.playbackRate = rate;
  track.track.mode = captions;
  if (playing) play();
}

video.addEventListener("loadedmetadata", () => {
  if (resumeAt === null || !Number.isFinite(video.duration)) return;
  video.currentTime = Math.min(resumeAt, Math.max(0, video.duration - 0.05));
  resumeAt = null;
});

cameras.forEach(link => link.addEventListener("click", event => {
  if (!isPlainClick(event)) return;
  event.preventDefault();
  showCamera(link);
}));

// The link itself scrolls to the film.
document.querySelector(".watch").addEventListener("click", event => {
  if (isPlainClick(event)) play();
});

function showShot(index) {
  currentShot = (index + shots.length) % shots.length;
  const shot = shots[currentShot];
  const image = gallery.querySelector("img");
  image.src = shot.href;
  image.alt = shot.querySelector("img").alt;
  gallery.querySelector("h2").textContent = shot.textContent.trim();
  gallery.querySelector(".paging span").textContent = `${currentShot + 1} / ${shots.length}`;
  gallery.querySelector(".paging a").href = shot.href;
}

if (gallery.showModal) {
  shots.forEach((shot, index) => {
    shot.setAttribute("aria-haspopup", "dialog");
    shot.addEventListener("click", event => {
      if (!isPlainClick(event)) return;
      event.preventDefault();
      showShot(index);
      gallery.showModal();
    });
  });
}
const [previous, next] = gallery.querySelectorAll(".paging button");
previous.addEventListener("click", () => showShot(currentShot - 1));
next.addEventListener("click", () => showShot(currentShot + 1));
gallery.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showShot(currentShot - 1);
  if (event.key === "ArrowRight") showShot(currentShot + 1);
});
gallery.addEventListener("click", event => {
  if (event.target !== gallery) return;
  const rect = gallery.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) {
    gallery.close();
  }
});

// A link to a folded part of the guide unfolds it.
function unfold() {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
document.querySelectorAll('a[href="#controls"]').forEach(link => link.addEventListener("click", () => {
  document.querySelector("#controls").open = true;
}));
addEventListener("hashchange", unfold);
unfold();
