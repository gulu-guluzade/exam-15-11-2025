const images = [
  { src: "./images/img-1.jpg", alt: "image" },
  { src: "./images/img-2.jpg", alt: "image" },
  { src: "./images/img-3.jpg", alt: "image" },
  { src: "./images/img-4.jpg", alt: "image" },
  { src: "./images/img-5.jpg", alt: "image" },
  { src: "./images/img-6.jpg", alt: "image" },
  { src: "./images/img-7.jpg", alt: "image" },
];

let index = 0;

const img = document.getElementById("slider-active-image");
const btnLeft = document.getElementById("btn-left");
const btnRight = document.getElementById("btn-right");

function updateContent(i) {
  img.setAttribute("src", images[i].src);
  img.setAttribute("alt", images[i].alt);
}

updateContent(index);

btnLeft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateContent(index);
  }
});

btnRight.addEventListener("click", () => {
  if (index < images.length - 1) {
    index++;
    updateContent(index);
  }
});
