const spotify = document.querySelector("#spotify");
const currentTrack = document.querySelector("#pista-actual");
const albumLink = document.querySelector("#volver-al-album");
const albumEmbed = spotify.src;

for (const link of document.querySelectorAll(".song-link")) {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const track = new URL(link.href);
    spotify.src = new URL(`/embed${track.pathname}`, track.origin).href;
    currentTrack.textContent = `Olivia Rodrigo · ${link.querySelector("cite").textContent}`;
    albumLink.hidden = false;
    currentTrack.focus();
  });
}

albumLink.addEventListener("click", event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  spotify.src = albumEmbed;
  currentTrack.textContent = "Olivia Rodrigo · Álbum completo";
  albumLink.hidden = true;
  currentTrack.focus();
});
