// Get the button and image element
let mybutton = document.getElementById("myBtn");
let myImg = document.getElementById("myImg");

// When the user scrolls, execute the function
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    // Change the image when scrolled down
    myImg.src = "gambar/dd002_by_andrerugalrecife_dfrsooe-fullview.jpg"; // Ganti dengan URL gambar lain
    myImg.style.width = "40px"; // Ubah ukuran gambar jika ingin
    myImg.style.height = "40px"; // Ubah ukuran gambar jika ingin
  } else {
    // Revert back to the original image when scrolled up
    myImg.src = "gambar/total-war-shogun-2-samurai-japanese-armour-sh-gun-daimyo-png-favpng-v0MRBkM8ZEzFnjaeyLrzhbsdg.jpg"; // Kembalikan ke gambar awal
    myImg.style.width = "90px"; // Kembalikan ukuran aslinya
    myImg.style.height = "90px"; // Kembalikan ukuran aslinya
  
  }
}

