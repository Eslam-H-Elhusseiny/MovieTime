// fd1153f63cc622e967678f178fd408bf

// Variables
const navLink = document.querySelectorAll(".nav-link");

const global = {
  currentPage: window.location.pathname,
};
console.log(window.location.pathname);

// Fetch Data From TMDB
async function fetchAPIData(endpoint) {
  const API_KEY = "fd1153f63cc622e967678f178fd408bf";
  const API_URL = "https://api.themoviedb.org/3/";

  const response = await fetch(
    `${API_URL}${endpoint}?api_key=${API_KEY}&language=en-US`
  );

  return await response.json();
}

// Display Slider
async function displaySlider() {
  const { results } = await fetchAPIData("movie/now_playing");

  results.forEach((result) => {
    const sliderDiv = document.createElement("div");
    sliderDiv.classList.add("swiper-slide");

    sliderDiv.innerHTML = `
    <a href="movie-details.html?id=${result.id}">
    <img src="https://image.tmdb.org/t/p/w500${result.poster_path}" alt="${
      result.title
    }" />
    </a>
    <h4 class="swiper-rating">
      <i class="fas fa-star text-secondary"></i> ${result.vote_average.toFixed(
        2
      )} / 10
    </h4>
    `;

    document.querySelector(".swiper-wrapper").appendChild(sliderDiv);

    initSwiper();
  });
}

// Display SliderShows
async function displaySliderShow() {
  const { results } = await fetchAPIData("tv/top_rated");

  results.forEach((result) => {
    const sliderDiv = document.createElement("div");
    sliderDiv.classList.add("swiper-slide");

    sliderDiv.innerHTML = `
    <a href="tv-details.html?id=${result.id}">
    <img src="https://image.tmdb.org/t/p/w500${result.poster_path}" alt="${
      result.name
    }" />
    </a>
    <h4 class="swiper-rating">
      <i class="fas fa-star text-secondary"></i> ${result.vote_average.toFixed(
        2
      )} / 10
    </h4>
    `;

    document.querySelector(".swiper-wrapper").appendChild(sliderDiv);

    initSwiper();
  });
}

// INIT Swiper function
function initSwiper() {
  const swiper = new Swiper(".swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    freeMode: true,
    loop: false,

    breakpoints: {
      500: {
        slidesPerView: 2,
      },
      700: {
        slidesPerView: 3,
      },
      1200: {
        slidesPerView: 4,
      },
    },
  });
}

// Display Popular Movies
async function displayPopularMovies() {
  const { results } = await fetchAPIData("movie/popular");

  results.forEach((movie) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    cardDiv.innerHTML = `
        <a href="movie-details.html?id=${movie.id}">
          <img
            src="
              ${
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : `images/no-image.jpg`
              }
            "
            class="card-img-top"
            alt="${movie.title}"
          />
        </a>
        <div class="card-body">
          <h5 class="card-title">${movie.title}</h5>
          <p class="card-text">
            <small class="text-muted">Release: ${movie.release_date}</small>
          </p>
        </div>
    `;

    document.getElementById("popular-movies").appendChild(cardDiv);
  });
}

// Display Popular Shows
async function displayPopularShows() {
  const { results } = await fetchAPIData("tv/top_rated");
  results.forEach((show) => {
    const cardDiv = document.createElement("div");
    cardDiv.classList.add("card");

    cardDiv.innerHTML = `
    <a href="tv-details.html?id=${show.id}">
      <img
      src="
            ${
              show.poster_path
                ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
                : `images/no-image.jpg`
            }
          "
            class="card-img-top"
        alt="${show.name}"
      />
    </a>
    <div class="card-body">
      <h5 class="card-title">${show.name}</h5>
      <p class="card-text">
        <small class="text-muted">Aired: ${show.first_air_date}</small>
      </p>
    </div>
    `;

    document.getElementById("popular-shows").appendChild(cardDiv);
  });
}

// Display Movie Details
async function displayMovieDetails() {
  const movieId = window.location.search.split("=")[1];
  const movie = await fetchAPIData(`movie/${movieId}`);
  console.log(movie);
  // Background Overlay
  displayBackground("movie", movie.backdrop_path);

  const detailsDiv = document.createElement("div");
  detailsDiv.innerHTML = `
    <div class="details-top">
      <div class="details-img">
        <img
          src="https://image.tmdb.org/t/p/w500${movie.poster_path}"
          class="card-img-top"
          alt="${movie.title}"
        />
      </div>
    <div class="details-info">
      <h2>${movie.title}</h2>
      <p>
        <i class="fas fa-star text-primary"></i>
        ${movie.vote_average.toFixed(2)} / 10
      </p>
      <p class="text-muted">Release Date: ${movie.release_date}</p>
      <p>
        ${movie.overview}
      </p>
      <h3>Genres</h3>
      <ul class="list-group">
        ${movie.genres.map((genre) => `<li>${genre.name}</li>`).join("")}
      </ul>
      <a href="${
        movie.homepage
      }" target="_blank" class="btn">Visit Movie Homepage</a>
    </div>
    </div>
      <div class="details-bottom">
        <h2>Movie Info</h2>
        <ul>
          <li><span class="text-secondary">Budget:</span> 
          $${toMillion(movie.budget)}
          </li>
          <li><span class="text-secondary">Revenue:</span> 
          $${toMillion(movie.revenue)}
          </li>
          <li><span class="text-secondary">Runtime:</span> 
          ${movie.runtime} minutes
          </li>
          <li><span class="text-secondary">Status:</span> ${movie.status}</li>
        </ul>
        <h4>Production Companies</h4>
        <div class="list-group">${movie.production_companies
          .map((company) => company.name)
          .join(", ")}</div>
    </div>
  `;

  document.getElementById("movie-details").appendChild(detailsDiv);
}

// Display Shows Details
async function displayShowsDetails() {
  const showId = window.location.search.split("=")[1];
  const show = await fetchAPIData(`tv/${showId}`);
  console.log(show);

  // Background Overlay
  displayBackground("show", show.backdrop_path);

  const detailsDiv = document.createElement("div");
  detailsDiv.innerHTML = `
    <div class="details-top">
      <div class="details-img">
        <img
          src="https://image.tmdb.org/t/p/w500${show.poster_path}"
          class="card-img-top"
          alt="${show.name}"
        />
      </div>
      <div class="details-info">
        <h2>${show.name}</h2>
        <p>
          <i class="fas fa-star text-primary"></i>
          ${show.vote_average.toFixed(2)} / 10
        </p>
        <p class="text-muted">First Air Date: ${show.first_air_date}</p>
        <p>
          ${show.overview}
        </p>
        <h3>Genres</h3>
        <ul class="list-group">
          ${show.genres.map((genre) => `<li>${genre.name}</li>`).join("")}
        </ul>
        <a href="${
          show.homepage
        }" target="_blank" class="btn">Visit Show Homepage</a>
      </div>
      </div>
      <div class="details-bottom">
        <h2>Show Info</h2>
        <ul>
          <li><span class="text-secondary">Number Of Episodes:</span> ${
            show.number_of_episodes
          }</li>
          <li>
            <span class="text-secondary">Last Episode To Air: </span>  ${
              show.last_air_date
            }
          </li>
          <li><span class="text-secondary">Status: </span>  ${show.status}</li>
        </ul>
        <h4>Production Companies</h4>
        <div class="list-group">${show.production_companies
          .map((company) => company.name)
          .join(", ")}</div>
    </div>
  `;
  document.getElementById("show-details").appendChild(detailsDiv);
}

// Display Details Page Background Image
function displayBackground(type, backgroundPath) {
  const overlayDiv = document.createElement("div");
  overlayDiv.style.backgroundImage = `url(https://image.tmdb.org/t/p/original/${backgroundPath})`;
  overlayDiv.style.backgroundSize = "cover";
  overlayDiv.style.backgroundPosition = "center";
  overlayDiv.style.backgroundRepeat = "no-repeat";
  overlayDiv.style.height = "130vh";
  overlayDiv.style.width = "100vw";
  overlayDiv.style.position = "absolute";
  overlayDiv.style.top = "0";
  overlayDiv.style.left = "0";
  overlayDiv.style.zIndex = "-1";
  overlayDiv.style.opacity = "0.1";

  if (type === "movie") {
    document.getElementById("movie-details").appendChild(overlayDiv);
  } else {
    document.getElementById("show-details").appendChild(overlayDiv);
  }
}

// Convert toMillions Function
function toMillion(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Highlight Active Link
function highlightActiveLink() {
  navLink.forEach((link) => {
    if (global.currentPage === link.getAttribute("href")) {
      link.classList.add("active");
    }
  });
}

// init app
function init() {
  switch (global.currentPage) {
    case "/":
    case "/index.html":
      displaySlider();
      displayPopularMovies();
      break;
    case "/shows.html":
      displaySliderShow();
      displayPopularShows();
      break;
    case "/movie-details.html":
      displayMovieDetails();
      break;
    case "/tv-details.html":
      displayShowsDetails();
      break;
  }
  highlightActiveLink();
}

document.addEventListener("DOMContentLoaded", init);
