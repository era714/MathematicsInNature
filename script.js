const cards = [
  {
    title: "Fibonacci Sequence and Golden Ratio",
    video: "https://thefusioneer.com/wp-content/uploads/2023/11/Fibonacci-Sequence-supporting-image-scaled.jpeg",
    text: "The Fibonacci spiral is formed by drawing arcs connecting the opposite corners of squares in the Fibonacci sequence (1, 1, 2, 3, 5, 8 …). Many plants grow their leaves, petals, or seeds in spirals that follow this pattern, like sunflower seed heads and pinecones. This arrangement helps pack seeds or leaves efficiently."
  },
  {
    title: "Patterns in Nature",
    image: "https://static-cse.canva.com/blob/1171247/goldenratioinnature.jpeg",
    text: "The golden ratio (about 1.618) is a special number often seen in nature’s proportions. The shapes of seashells, pinecones, and even some animal body structures follow this ratio, creating forms that are balanced and aesthetically pleasing while supporting efficient growth."
  },
  {
    title: "Fractals in Nature",
    image: "https://res.cloudinary.com/iagetech/image/upload/v1574240008/justcontent.services/img/articles/all/916732aea12e426b119b48b15522c3cf.jpeg",
    text: "Fractals are shapes that repeat their patterns at different scales. In nature, trees, ferns, snowflakes, and river networks often show fractal geometry. This self-similarity allows structures to grow efficiently and cover space effectively while using minimal resources."
  },
  {
    title: "Hexagons in Nature",
    image: "https://www.buzzaboutbees.net/images/bees-on-honeycomb.jpg",
    text: "Bees build honeycombs using hexagonal cells. The hexagon is the most efficient shape for tiling space without gaps and using the least wax while storing the most honey. This shows nature’s use of mathematical optimization for energy and material savings."
  },
  {
    title: "Symmetry in Nature",
    image: "https://t4.ftcdn.net/jpg/14/96/37/75/360_F_1496377570_SAhvd9W9GYv84bsXkmEJGS2nYEgWoKN3.jpg",
    // image: "https://media.gettyimages.com/id/636167826/photo/red-barberton-daisy-flower-against-black-background.jpg?s=612x612&w=0&k=20&c=wNlI2MpwFedxBiNj8xJwl6ogNp6DyfwNQ1C4hF_Ijqg=",
    text: "Many flowers display radial symmetry, where petals are arranged evenly around the center. This mathematical pattern helps attract pollinators from any direction and ensures even distribution of sunlight on each petal, improving the plant’s reproductive success."
  }
];

let currentIndex = 0;

const card = document.getElementById('card');
const detailImage = document.getElementById('detailImage');
const detailText = document.getElementById('detailText');

function updateContent() {
  // Reset animation
  card.style.animation = 'none';
  document.querySelector('.details-section').style.animation = 'none';
  void card.offsetWidth; // trigger reflow
  void document.querySelector('.details-section').offsetWidth;

  card.textContent = cards[currentIndex].title;
  detailImage.src = cards[currentIndex].image;
  detailText.textContent = cards[currentIndex].text;

  card.style.animation = 'fadeSlide 0.6s forwards';
  document.querySelector('.details-section').style.animation = 'fadeSlideRight 0.8s forwards';
}

document.getElementById('prevBtn').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  updateContent();
  resetAutoSlide();
});

document.getElementById('nextBtn').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % cards.length;
  updateContent();
  resetAutoSlide();
});

card.addEventListener('click', updateContent);

updateContent();

// Auto-slide every 6s
let slideInterval = setInterval(nextCard, 6000);
function nextCard() {
  currentIndex = (currentIndex + 1) % cards.length;
  updateContent();
}

function resetAutoSlide() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextCard, 6000);
}
