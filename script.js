const slide = document.querySelector(".slide");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const slides = [
  "./images/mountainone.jpg",
  "./images/mountainimgfive.jpg",
  "./images/mountaineimgthree.jpg",
  "./images/mountainimgfour.jpg",
  "./images/mountainimgtwo.jpg"
];

let currentIndex = 0;

// Function to change slide
function changeSlide(index) {
  slide.classList.remove("active");
  setTimeout(() => {
    slide.src = slides[index];
    slide.classList.add("active");
  }, 300); // small delay for fade-out
}

// Next button click
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= slides.length) currentIndex = 0;
  changeSlide(currentIndex);
});

// Prev button click
prevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = slides.length - 1;
  changeSlide(currentIndex);
});

// Auto-slide every 4 seconds
setInterval(() => {
  currentIndex++;
  if (currentIndex >= slides.length) currentIndex = 0;
  changeSlide(currentIndex);
}, 4000);