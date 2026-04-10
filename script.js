// --- SCROLL TO TOP TLAČÍTKO ---
const scrollBtn = document.querySelector(".scroll-to-top");

if (scrollBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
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

    if (passValue === "" && confirmValue === "") {
      password.style.borderColor = "white";
      confirmPassword.style.borderColor = "white";
      return;
    }

    const matchColor = "#2ecc71";
    const mismatchColor = "rgb(214, 28, 28)";

    const finalColor = passValue === confirmValue ? matchColor : mismatchColor;

    password.style.borderColor = finalColor;
    confirmPassword.style.borderColor = finalColor;
  };

  password.addEventListener("input", validatePasswords);
  confirmPassword.addEventListener("input", validatePasswords);
}

// --- FILTR FILMŮ movies.html ---

const movieFilter = document.getElementById("movie-filter");
const movieResults = document.getElementById("movie-results");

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
  }
}

// Funkce pro vytvoření HTML elementu pro každý film
function displayMovies(movies) {
  movieResults.innerHTML = ""; // Vyčistí staré výsledky

  movies.forEach((item) => {
    // mán film obrázek?
    if (item.show.image) {
      const movieCard = `
                <div class="movie-card">
                    <img src="${item.show.image.medium}" class="poster" alt="${item.show.name}">
                </div>
            `;
      movieResults.innerHTML += movieCard;
    }
  });
}

// spustí vyhledávání při změně roletky
movieFilter.addEventListener("change", loadMovies);

