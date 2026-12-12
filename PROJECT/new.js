// SEARCH MOVIES

const search = document.getElementById("search");

search.addEventListener("input", function() {

    const value = search.value.toLowerCase();
    const movies = document.querySelectorAll(".movie-card");

    let count = 0;

    movies.forEach(movie => {

        const title = movie.dataset.title.toLowerCase();
        const genre = movie.dataset.genre.toLowerCase();

        if (title.includes(value) || genre.includes(value)) {
            movie.style.display = "block";
            count++;
        } else {
            movie.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";

});


// FILTER MOVIES BY GENRE

function filterMovies(genre, button) {

    const movies = document.querySelectorAll(".movie-card");

    document.querySelectorAll(".filters button").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    search.value = "";

    let count = 0;

    movies.forEach(movie => {

        if (genre === "All" || movie.dataset.genre === genre) {
            movie.style.display = "block";
            count++;
        } else {
            movie.style.display = "none";
        }

    });

    document.getElementById("noResults").style.display =
        count === 0 ? "block" : "none";

}


// OPEN MOVIE DETAILS

function openDetails(movieName) {

    document.getElementById("homePage").style.display = "none";

    document.getElementById("detailsPage").style.display = "block";

    showMovieDetails(movieName);

    window.history.pushState(
        { movie: movieName },
        "",
        "?movie=" + encodeURIComponent(movieName)
    );

    window.scrollTo(0, 0);

}


// BACK TO HOME

function goHome() {

    document.getElementById("detailsPage").style.display = "none";

    document.getElementById("homePage").style.display = "block";

    window.history.pushState({}, "", window.location.pathname);

    window.scrollTo(0, 0);

}