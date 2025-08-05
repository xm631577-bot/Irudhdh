
document.getElementById('musicBtn').addEventListener('click', function () {
  const audio = document.getElementById('bgMusic');
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});
