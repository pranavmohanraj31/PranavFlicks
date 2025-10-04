// Get the movie ID from the URL query string (e.g., ?id=tt0371746)
const urlParams = new URLSearchParams(window.location.search);
const movieId = urlParams.get('id'); // Retrieve the movie ID from the query string

const apiKey = "4ecba64e"; // Your OMDb API key here

// Function to fetch movie details from OMDb API
const fetchMovieDetails = (id) => {
    const url = `https://www.omdbapi.com/?i=${id}&apikey=${apiKey}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.Response === "True") {
                // Update the page with movie details
                document.getElementById('movie-title').textContent = data.Title;
                document.getElementById('movie-description').textContent = data.Plot;

                // Set the iframe URL for the VidSrc player
                const movieEmbedUrl = `https://vidsrc.to/embed/movie/${id}`;
                document.getElementById('movie-player').src = movieEmbedUrl;
            } else {
                // If the movie data is not found, show an error message
                document.getElementById('movie-title').textContent = "Movie not found";
                document.getElementById('movie-description').textContent = "The movie details are unavailable.";
            }
        })
        .catch(error => {
            console.error("Error fetching movie data from OMDb:", error);
        });
};

// Fetch and display movie details when the page loads
if (movieId) {
    fetchMovieDetails(movieId);
} else {
    document.getElementById('movie-title').textContent = "No movie ID provided";
    document.getElementById('movie-description').textContent = "Please provide a valid movie ID in the URL.";
}
