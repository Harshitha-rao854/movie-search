let api='https://www.omdbapi.com/?apikey=1b805f12&t='

function search(){
    let inputMovie = document.querySelector('#inputMovie');
    let query = api + inputMovie.value;
    let watch = document.getElementById('watch');
    console.log(query);
    fetch(query).then((data)=>data.json()).then(data=>{
        document.querySelector("#title").innerText = data.Title;
        document.querySelector("#genre").innerText = data.Genre;
        document.querySelector("#year").innerText ="year : "+ data.Year;
        document.querySelector("#rated").innerText ="Rated : "+ data.Rated;
        document.querySelector("#released").innerText ="Released : "+ data.Released;
        document.querySelector("#director").innerText ="Director : "+ data.Director;
        document.querySelector("#writer").innerText ="Writer : "+ data.Writer;
        document.querySelector("#actors").innerText ="Actors : "+ data.Actors;
        document.querySelector("#language").innerText ="Language : "+ data.Language;
        document.querySelector("#awards").innerText ="Awards : "+ data.Awards;
        document.querySelector("#imdbRating").innerText ="imdbRating : "+ data.imdbRating;
        document.querySelector("#poster").src = data.Poster;
        if(data.imdbRating > 7){
            watch.innerText = "worth watch";
            watch.style.color="green";
            watch.style.backgroundColor = "rgb(164, 226, 164)";
        }
        else if(data.imdbRating > 6){
            watch.innerText = "can watch";
            watch.style.color="blue";
            watch.style.backgroundColor = "rgb(175, 175, 240)";
        }
        else{
            watch.innerText = "Time waste";
            watch.style.color="red";
            watch.style.backgroundColor = "rgb(243, 180, 180)";
        }

    })
}

