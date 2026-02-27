
        const apiKey = "f9fa47241e4ff6215c2ca5640884443c";
        const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
        const serachBox = document.querySelector(".search input");
        const serachBtn = document.querySelector(".search button");
        const weatherIcon= document.querySelector(".weather-icon")
        async function checkWeather(city) {
            const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
            var data = await response.json();
            console.log(data);
            document.querySelector(".city").innerHTML = data.name;
            document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°"
            document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
            document.querySelector(".wind").innerHTML = data.wind.speed + "km/hr";
        
const weatherCondition = data.weather[0].main;

switch (weatherCondition) {
    case "Clouds":
        weatherIcon.src = "images/clouds.png";
        break;
    case "Clear":
        weatherIcon.src = "images/clear.png";
        break;
    case "Rain":
        weatherIcon.src = "images/rain.png";
        break;
    case "Drizzle":
        weatherIcon.src = "images/drizzle.png";
        break;
    case "Mist":
        weatherIcon.src = "images/mist.png";
        break; 
}
             document.querySelector(".weather").style.display = "block";
        }
        serachBtn.addEventListener("click", () => {
            checkWeather(serachBox.value);
        })