const movieData = {

    "Oppenheimer": {
        image: "Oppenhaimer.webp",
        rating: "8.3/10",
        genre: "Drama",
        year: "2023",
        duration: "3 Hours",
        director: "Christopher Nolan",
        cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.",
        description: "The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        story: "Oppenheimer follows the life of the theoretical physicist whose work changed the course of history. The film explores his scientific achievements, personal struggles and the consequences of his discoveries."
    },

    "Interstellar": {
        image: "Interstellar.webp",
        rating: "8.7/10",
        genre: "Sci-Fi",
        year: "2014",
        duration: "2 Hours 49 Minutes",
        director: "Christopher Nolan",
        cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        description: "A journey across space and time to save humanity.",
        story: "In a future where Earth is becoming uninhabitable, a group of astronauts travels through a wormhole in search of a new home for humanity. The journey explores love, time and survival."
    },

    "The Dark Knight": {
        image: "TDK.webp",
        rating: "9.0/10",
        genre: "Action",
        year: "2008",
        duration: "2 Hours 32 Minutes",
        director: "Christopher Nolan",
        cast: "Christian Bale, Heath Ledger, Aaron Eckhart",
        description: "Batman faces his greatest enemy, the Joker.",
        story: "Batman continues his fight against crime in Gotham City. However, the arrival of the Joker creates chaos and challenges Batman's beliefs about justice and responsibility."
    },

    "Deadpool & Wolverine": {
        image: "DW.webp",
        rating: "7.5/10",
        genre: "Action",
        year: "2024",
        duration: "2 Hours 8 Minutes",
        director: "Shawn Levy",
        cast: "Ryan Reynolds, Hugh Jackman, Emma Corrin",
        description: "Two unlikely heroes team up for an exciting adventure.",
        story: "Deadpool joins forces with Wolverine on an unexpected adventure. Their very different personalities create plenty of action, humour and surprises."
    },

    "Aquaman and the Lost Kingdom": {
        image: "Aquaman.webp",
        rating: "6.0/10",
        genre: "Adventure",
        year: "2023",
        duration: "2 Hours 4 Minutes",
        director: "James Wan",
        cast: "Jason Momoa, Patrick Wilson, Amber Heard",
        description: "Aquaman must protect Atlantis from a powerful enemy.",
        story: "Arthur Curry faces a new threat that puts Atlantis and his family in danger. He must form an unexpected alliance to protect his kingdom."
    },

    "Fast X": {
        image: "FF.webp",
        rating: "5.8/10",
        genre: "Action",
        year: "2023",
        duration: "2 Hours 21 Minutes",
        director: "Louis Leterrier",
        cast: "Vin Diesel, Jason Momoa, Michelle Rodriguez",
        description: "Dom Toretto faces a dangerous enemy from his past.",
        story: "Dominic Toretto and his family face a new enemy who is determined to destroy everything they care about. Their loyalty and courage are tested throughout the adventure."
    }

};


// DISPLAY MOVIE INFORMATION

function showMovieDetails(movieName) {

    const movie = movieData[movieName];

    if (!movie) {
        alert("Movie not found!");
        goHome();
        return;
    }

    document.getElementById("detailPoster").src = movie.image;

    document.getElementById("detailTitle").textContent = movieName;

    document.getElementById("detailRating").textContent =
        "⭐ Rating: " + movie.rating;

    document.getElementById("detailGenre").textContent =
        "Genre: " + movie.genre;

    document.getElementById("detailYear").textContent =
        "Release Year: " + movie.year;

    document.getElementById("detailDuration").textContent =
        "Duration: " + movie.duration;

    document.getElementById("detailDescription").textContent =
        movie.description;

    document.getElementById("detailDirector").textContent =
        "Director: " + movie.director;

    document.getElementById("detailCast").textContent =
        "Cast: " + movie.cast;

    document.getElementById("detailStory").textContent =
        movie.story;

}


// LOAD MOVIE WHEN PAGE OPENS WITH A URL

window.addEventListener("DOMContentLoaded", function() {

    const params = new URLSearchParams(window.location.search);

    const movieName = params.get("movie");

    if (movieName && movieData[movieName]) {
        openDetails(movieName);
    }

});


// HANDLE BROWSER BACK BUTTON

window.addEventListener("popstate", function() {

    const params = new URLSearchParams(window.location.search);
    const movieName = params.get("movie");

    if (movieName && movieData[movieName]) {

        document.getElementById("homePage").style.display = "none";
        document.getElementById("detailsPage").style.display = "block";

        showMovieDetails(movieName);

    } else {

        document.getElementById("detailsPage").style.display = "none";
        document.getElementById("homePage").style.display = "block";

    }

});