const inputText = document.querySelector("#inputText");
const searchBtn = document.querySelector("#searchBtn");
const movie = document.querySelector("#movieName");
const rating = document.querySelector("#ratingVal");
const releasedDate = document.querySelector("#releasedDate");
const duration = document.querySelector("#durationTime");
const cast = document.querySelector("#cast");
const plot = document.querySelector("#plot");
const genreVal = document.querySelector(".genre");
const movieImage = document.querySelector("#image");
const searchBox = document.querySelector(".searchBox");
const contentBox = document.querySelector(".contentBox");

function addGenre(Genres) {
  // .split() METHOD IS USED TO DESTRUCTURE THE STRING INTO ARRAY
  // .join() METHOD IS USED TO CONVERT THE ARRAY INTO STRING
  // CONVERTING THE STRING INTO GENRE
  genreVal.innerHTML = "";
  const genres = Genres.split(",");
  for (let genre of genres) {
    let div = document.createElement("div");
    div.textContent = genre;
    genreVal.appendChild(div);
  }
}

function setData(data) {
  movie.textContent = data.Title;
  rating.textContent = data.imdbRating;
  addGenre(data.Genre);
  movieImage.src = `${data.Poster}`;
  releasedDate.textContent = data.Year;
  duration.textContent = data.Runtime;
  cast.textContent = data.Actors;
  plot.textContent = data.Plot;
}

async function movieData(movieName) {
  // API FETCHING TAKES TIME SO I AM USING THE
  searchBox.textContent = "Fetching data....";
  const api_key = "6776963b";
  const url = `http://www.omdbapi.com/?apikey=${api_key}&t=${movieName}`;
 
  try{
    const res = await fetch(url);
    if(!res.ok){
      throw new Error("Something went wrong");
    }
    const data = await res.json();
    setData(data);
    searchBox.classList.add("hide");
    contentBox.classList.remove("hide");
  }catch(err){
    searchBox.textContent = "No Results Found";
    contentBox.classList.add("hide");
    searchBox.classList.remove("hide");
  }
}

searchBtn.addEventListener("click", (evt) => {
  // TO STOP THE AUTO SUBMISSION OF THE FORM WE USE .preventDefault(); METHOD
  evt.preventDefault();

  // TO REMOVE THE EXTRA SPACES FORM START AND END OF THE INPUT
  const movieName = inputText.value.trim();
  if (movieName === "") {
    alert("Enter The Movie Name");
    return;
  }
  movieData(movieName);
});
