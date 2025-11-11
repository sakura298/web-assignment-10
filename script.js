const movieInput = document.getElementById('movieInput');
const addMovie = document.getElementById('addMovie');
const clearMovie = document.getElementById('clearMovie');
const listedMovies = document.getElementById('listedMovies');
const moviesCount = document.getElementById('moviesCount');

let movies = [];

addMovie.addEventListener('click', () => {
    const movieName = movieInput.value;
    if (movieName === '') {
        alert('Please enter movie name');
        return;
    }
    else {
        movies.push(movieName);
        movieInput.value = '';
        updateMovieList();
    }
});


listedMovies.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
      const movieName = e.target.textContent;
      movies = movies.filter(movie => movie !== movieName);
      updateMovieList();
    }
  });


//clear movies
clearMovie.addEventListener('click', ()=>{
    movies = [];
    updateMovieList();
})
function updateMovieList() {
    listedMovies.innerHTML = '';
    movies.forEach(movie => {
      const li = document.createElement('li');
      li.textContent = movie;
      listedMovies.appendChild(li);
    });
  
    moviesCount.textContent = `Total Movies: ${movies.length}`;
  }
  
