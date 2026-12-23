const movies = [
  {
    title: "Big Buck Bunny",
    category: "Animation",
    year: "2008",
    poster: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Big_buck_bunny_poster_big.jpg",
    download: "https://download.blender.org/demo/movies/BBB/bbb_sunflower_1080p_30fps_normal.mp4.zip"
  }
];

const grid = document.getElementById("movie-grid");
const search = document.getElementById("search");
const buttons = document.querySelectorAll("[data-category]");
const empty = document.getElementById("empty");

let currentCategory = "All";

function displayMovies() {
  const term = search.value.toLowerCase();

  const filtered = movies.filter(movie => {
    const matchesSearch =
      movie.title.toLowerCase().includes(term);

    const matchesCategory =
      currentCategory === "All" ||
      movie.category === currentCategory;

    return matchesSearch && matchesCategory;
  });

  grid.innerHTML = filtered.map(movie => `
    <article class="movie">
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>${movie.year} · ${movie.category}</p>
        <a class="download"
           href="${movie.download}"
           download
           target="_blank"
           rel="noopener">
           Download
        </a>
      </div>
    </article>
  `).join("");

  empty.hidden = filtered.length > 0;
}

search.addEventListener("input", displayMovies);

buttons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    buttons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    displayMovies();
  });
});

buttons[0].classList.add("active");
displayMovies();