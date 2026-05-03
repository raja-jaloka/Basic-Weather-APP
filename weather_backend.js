/* Part1: Declare constants */
const API_KEY="7c0f1d88bd6fa2fd04045cb68785c2e6";
const searchBtn=document.querySelector("#searchBtn");
const weatherCard=document.querySelector("#card");

/********** Part2: Fetching data from API **********/
function getWeather(){
    const cityInput=document.querySelector("#city").value;
    const city=encodeURI(cityInput.trim());
    const API_LINK=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;
    fetch(API_LINK).then(res => res.json()).then(data => {
        console.log(data);

        const Temperature=document.createElement('h3');
        const FeelsLike=document.createElement('h3');
        const Humidity=document.createElement('h3');
        const WindSpeed=document.createElement('h3');
        const WindDir=document.createElement('h3');
        const WeatherDesc=document.createElement('h3');
        Temperature.textContent=`Temperature: ${data.main.temp - 273.15} °C`;
        FeelsLike.textContent=`Feels Like: ${data.main.feels_like -273.15} °C`;
        Humidity.textContent=`Humidity: ${data.main.humidity}`;
        WindSpeed.textContent=`Wind Speed: ${data.wind.speed}`;
        WindDir.textContent=`Wind Direction: ${data.wind.deg}`;
        WeatherDesc.textContent=`Weather Decription: ${data.weather[0].description}`;

        weatherCard.innerHTML="";
        weatherCard.innerHTML=`<h2>${cityInput}</h2>`;
        weatherCard.appendChild(Temperature);
        weatherCard.appendChild(FeelsLike);
        weatherCard.appendChild(Humidity);
        weatherCard.appendChild(WindSpeed);
        weatherCard.appendChild(WindDir);
        weatherCard.appendChild(WeatherDesc);   

        document.querySelector("#city").value="";
    })
}

//Event Listner integrated for search button
searchBtn.addEventListener("click", (e)=>{
    e.preventDefault();
    getWeather();
}); 

