
var audio = document.getElementById("myAudio");
var audioImage = document.getElementById("audioImage");

function togglePlayPause() {
  if (audio.paused) {
    audio.play();
    audioImage.src = "gambar/play.png"; // Ganti ke gambar "play" saat audio diputar
  } else {
    audio.pause();
    audioImage.src = "gambar/pause.png"; // Ganti kembali ke gambar "stop" saat audio dihentikan
  }
}

audio.onended = function() {
  audioImage.src = "gambar/pause.png"; // Kembalikan gambar ke "stop" saat audio selesai diputar
};

