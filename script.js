const $ = id => document.getElementById(id);
const viewer = $("viewer");
let photos = [], index = 0;

function show(i) {
  index = (i + photos.length) % photos.length;
  const [name, caption] = photos[index];
  const video = name.endsWith(".mp4");
  const img = $("v-img"), vid = $("v-vid");
  vid.pause();
  img.hidden = video;
  vid.hidden = !video;
  if (video) {
    vid.src = `videos/${name}`;
    vid.play().catch(() => {});
  } else {
    img.src = `images/${name}.jpg`;
    img.alt = caption;
  }
  $("v-cap").textContent = `${caption} (${index + 1}/${photos.length})`;
}
// Each project button in index.html lists its photos in data-photos.
document.querySelectorAll(".shot").forEach(b => b.addEventListener("click", () => {
  photos = JSON.parse(b.dataset.photos);
  $("v-title").textContent = b.dataset.title;
  show(0);
  viewer.showModal();
}));
$("prev").onclick = () => show(index - 1);
$("next").onclick = () => show(index + 1);
$("close").onclick = () => viewer.close();
viewer.addEventListener("close", () => $("v-vid").pause());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});
if ($("print")) $("print").onclick = () => window.print();
