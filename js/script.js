const apiKey = "4ecba64e"; // Your OMDb API key here
const movieListContainer = document.getElementById('movie-list');
const moviePlayerSection = document.getElementById('movie-player-section');
const moviePlayer = document.getElementById('movie-player');

// List of MCU Movies with IMDb IDs
const marvelMovies = [
    { imdbId: "tt0371746", title: "Iron Man (2008)" },
    { imdbId: "tt0800080", title: "The Incredible Hulk (2008)" },
    { imdbId: "tt1228705", title: "Iron Man 2 (2010)" },
    { imdbId: "tt0800369", title: "Thor (2011)" },
    { imdbId: "tt0458339", title: "Captain America: The First Avenger (2011)" },
    { imdbId: "tt0848228", title: "The Avengers (2012)" },
    { imdbId: "tt1300854", title: "Iron Man 3 (2013)" },
    { imdbId: "tt1981115", title: "Thor: The Dark World (2013)" },
    { imdbId: "tt1843866", title: "Captain America: The Winter Soldier (2014)" },
    { imdbId: "tt2015381", title: "Guardians of the Galaxy (2014)" },
    { imdbId: "tt2395427", title: "Avengers: Age of Ultron (2015)" },
    { imdbId: "tt0478970", title: "Ant-Man (2015)" },
    { imdbId: "tt3498820", title: "Captain America: Civil War (2016)" },
    { imdbId: "tt1211837", title: "Doctor Strange (2016)" },
    { imdbId: "tt3896198", title: "Guardians of the Galaxy Vol. 2 (2017)" },
    { imdbId: "tt2250912", title: "Spider-Man: Homecoming (2017)" },
    { imdbId: "tt3501632", title: "Thor: Ragnarok (2017)" },
    { imdbId: "tt1825683", title: "Black Panther (2018)" },
    { imdbId: "tt4154756", title: "Avengers: Infinity War (2018)" },
    { imdbId: "tt5095030", title: "Ant-Man and the Wasp (2018)" },
    { imdbId: "tt4154664", title: "Captain Marvel (2019)" },
    { imdbId: "tt4154796", title: "Avengers: Endgame (2019)" },
    { imdbId: "tt6320628", title: "Spider-Man: Far From Home (2019)" },
    { imdbId: "tt3480822", title: "Black Widow (2021)" },
    { imdbId: "tt9376612", title: "Shang-Chi and the Legend of the Ten Rings (2021)" },
    { imdbId: "tt10872600", title: "Spider-Man: No Way Home (2021)" },
    { imdbId: "tt9419884", title: "Doctor Strange in the Multiverse of Madness (2022)" },
    { imdbId: "tt10648342", title: "Thor: Love and Thunder (2022)" },
    { imdbId: "tt6791350", title: "Guardians of the Galaxy Vol. 3 (2023)" }
];

// Function to fetch and display movies in chronological order
const fetchMovies = () => {
    movieListContainer.innerHTML = ""; // Clear the movie list before adding new ones
    const moviePromises = [];

    // Fetch details for each movie
    marvelMovies.forEach(movie => {
        const url = `https://www.omdbapi.com/?i=${movie.imdbId}&apikey=${apiKey}`;
        const movieDataPromise = fetch(url)
            .then(response => response.json())
            .then(data => data); // Get movie data
        moviePromises.push(movieDataPromise);
    });

    // Wait for all movie details to be fetched
    Promise.all(moviePromises)
        .then(movieDataArray => {
            // Sort movies by the 'Year' field to ensure correct chronological order
            movieDataArray.sort((a, b) => {
                return parseInt(a.Year) - parseInt(b.Year); // Sort based on the release year
            });

            // Display the sorted movies
            movieDataArray.forEach(movieData => {
                const movieItem = document.createElement('div');
                movieItem.classList.add('movie-item');
                movieItem.innerHTML = `
                    <img src="${movieData.Poster}" alt="${movieData.Title}">
                    <h3>${movieData.Title}</h3>
                    <p>${movieData.Plot}</p>
                    <button onclick="goToMovieDetails('${movieData.imdbID}')">Play</button>
                `;
                movieListContainer.appendChild(movieItem);
            });
        })
        .catch(error => {
            console.error("Error fetching movie data from OMDb:", error);
        });
};

// Function to redirect to the movie details page with the IMDb ID
function goToMovieDetails(imdbId) {
    // Redirect to the movie details page with the IMDb ID as a query parameter
    window.location.href = `movie-details.html?id=${imdbId}`;
}

// Function to open the modal and embed the VidSrc player
function openMoviePlayer(imdbId) {
    // Set the iframe src to the VidSrc movie URL
    const movieUrl = `https://vidsrc.to/embed/movie/${imdbId}`;
    document.getElementById('movie-player-iframe').src = movieUrl;

    // Display the modal
    document.getElementById('movie-player-modal').style.display = "block";
}

// Function to close the modal
function closeMoviePlayer() {
    // Clear the iframe src to stop the video
    document.getElementById('movie-player-iframe').src = "";

    // Hide the modal
    document.getElementById('movie-player-modal').style.display = "none";
}


// Call the function to fetch and display movies when the page loads
fetchMovies();
