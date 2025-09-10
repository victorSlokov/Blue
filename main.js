document.addEventListener('DOMContentLoaded', function () {
  // Time in milliseconds before hiding the loading screen (e.g., 5 seconds)
  var loadingTime = 3000; // 5000 milliseconds = 5 seconds

  setTimeout(function () {
    // Hide the loading screen
    document.getElementById('loading-screen').style.display = 'none';
  }, loadingTime);
});



// Get the button and image element
let mybutton = document.getElementById("myBtn");
let myImg = document.getElementById("myImg");

// When the user scrolls, execute the function
window.onscroll = function () { scrollFunction() };

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    // Change the image when scrolled down
    myImg.src = "gambar/blue-archive-seeklogo-japan.svg"; // Ganti dengan URL gambar lain
    myImg.style.width = "190px"; // Ubah ukuran gambar jika ingin
    myImg.style.height = "190px"; // Ubah ukuran gambar jika ingin

  } else {
    // Revert back to the original image when scrolled up
    myImg.src = "gambar/blue-archive-seeklogo.svg"; // Kembalikan ke gambar awal
    myImg.style.width = "300px"; // Kembalikan ukuran aslinya
    myImg.style.height = "390px"; // Kembalikan ukuran aslinya


  }
}

var slideIndex = 1;
var numOfImagesToShow = 3; // Menampilkan dua gambar sekaligus

showDivs(slideIndex);

function plusDivs(n) {
  showDivs(slideIndex += n);
}

function showDivs(n) {
  var i;
  var x = document.getElementsByClassName("mySlides");

  // Jika slideIndex lebih besar dari jumlah gambar, kembali ke slide pertama
  if (n > x.length) { slideIndex = 1 }

  // Jika slideIndex kurang dari 1, kembali ke slide terakhir
  if (n < 1) { slideIndex = x.length - (numOfImagesToShow - 1); }

  // Sembunyikan semua gambar
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";
  }

  // Tampilkan dua gambar sekaligus
  for (i = 0; i < numOfImagesToShow; i++) {
    if (slideIndex + i - 1 < x.length) {
      x[slideIndex + i - 1].style.display = "block";
    } else {
      x[(slideIndex + i - 1) % x.length].style.display = "block";
    }
  }
}

// Mendapatkan elemen kursor
const cursor = document.getElementById('customCursor');

// Mengikuti gerakan mouse
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.pageX + 'px';
  cursor.style.top = e.pageY + 'px';
});

// Elemen hover untuk contoh (opsional)
document.querySelectorAll('button').forEach((button) => {
  button.addEventListener('mouseenter', () => {
    cursor.style.backgroundImage = "url('momoi.gif')"; // Ganti dengan GIF untuk hover
  });
  button.addEventListener('mouseleave', () => {
    cursor.style.backgroundImage = "url('5f037c5eee5735c790efd50bdd99c258.gif')"; // Ganti kembali ke GIF asli
  });
});

var slideIndex = 1;
showVideo(slideIndex);

function showVideo(n) {
  var i;
  var videos = document.getElementsByClassName("video-container");

  // Jika n lebih besar dari jumlah video, kembali ke video pertama
  if (n > videos.length) {
    slideIndex = 1;
  }

  // Jika n lebih kecil dari 1, kembali ke video terakhir
  if (n < 1) {
    slideIndex = videos.length;
  }

  // Sembunyikan semua video
  for (i = 0; i < videos.length; i++) {
    videos[i].style.display = "none";
  }

  // Tampilkan video yang sesuai
  videos[slideIndex - 1].style.display = "block";
}

function showNextVideo() {
  showVideo(slideIndex += 1);
}

function showPreviousVideo() {
  showVideo(slideIndex -= 1);
}



