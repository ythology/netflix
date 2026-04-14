// --- SCROLL TO TOP TLAČÍTKO ---
const scrollBtn = document.querySelector(".scroll-to-top");

if (scrollBtn) {
  window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("is-visible", window.scrollY > 200);
  });

  scrollBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// --- VALIDACE HESEL registrace.html ---
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

if (password && confirmPassword) {
  const validatePasswords = () => {
    const passValue = password.value;
    const confirmValue = confirmPassword.value;

    password.classList.remove("is-valid", "is-invalid");
    confirmPassword.classList.remove("is-valid", "is-invalid");

    if (passValue === "" && confirmValue === "") {
      return;
    }

    const stateClass = passValue === confirmValue ? "is-valid" : "is-invalid";
    password.classList.add(stateClass);
    confirmPassword.classList.add(stateClass);
  };

  password.addEventListener("input", validatePasswords);
  confirmPassword.addEventListener("input", validatePasswords);
}

// --- FILTR FILMŮ movies.html ---

const movieFilter = document.getElementById("movie-filter");
const movieResults = document.getElementById("movie-results");

if (movieFilter && movieResults) { // kontrola existence elementů 
  
// Funkce pro stažení a vykreslení dat
async function loadMovies() {
  const query = movieFilter.value; // Získá slovo z roletky
  const url = `https://api.tvmaze.com/search/shows?q=${query}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    displayMovies(data); // 
  } catch (error) {
    console.error("Chyba při načítání dat:", error);
    movieResults.innerHTML = "<p class='error'>Filmy se nepodařilo načíst. Zkuste to prosím znovu.</p>";
  }
}

// Funkce pro vytvoření HTML elementu pro každý film
function displayMovies(movies) {
  movieResults.innerHTML = ""; // Vyčistí staré výsledky

  const cards = movies
    .filter((item) => item.show.image)
    .map((item) => `
      <div class="movie-card">
        <img src="${item.show.image.medium}" class="poster" alt="${item.show.name}">
      </div>`)
    .join("");

    movieResults.innerHTML = cards;
    }

// spustí vyhledávání při změně roletky
movieFilter.addEventListener("change", loadMovies);
}