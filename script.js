const apiKey = "c0cb9827af9df85d80244e1d6d15a356";

function getWeather(){

const city = document.getElementById("cityInput").value;

fetchWeather(city);

}

function fetchWeather(city){

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)

.then(res=>res.json())

.then(data=>{

document.getElementById("city").innerText = data.name;

document.getElementById("temp").innerText =
data.main.temp + "°C";

document.getElementById("desc").innerText =
data.weather[0].description;

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

setBackground(data.weather[0].main);

getForecast(city);

});

}

/* 7 day forecast */

function getForecast(city){

const url =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)

.then(res=>res.json())

.then(data=>{

const forecastDiv =
document.getElementById("forecast");

forecastDiv.innerHTML="";

for(let i=0;i<7;i++){

let item=data.list[i*5];

let day=new Date(item.dt_txt)
.toLocaleDateString("en-US",{weekday:"short"});

forecastDiv.innerHTML +=

`<div class="card">

<p>${day}</p>

<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<p>${item.main.temp}°C</p>

</div>`;

}

});

}

/* auto location */

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(pos=>{

const lat=pos.coords.latitude;
const lon=pos.coords.longitude;

const url=
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

fetch(url)

.then(res=>res.json())

.then(data=>{

fetchWeather(data.name);

});

});

}

/* animated background */

function setBackground(weather){

if(weather==="Rain"){

document.body.style.background=
"linear-gradient(135deg,#314755,#26a0da)";

}

else if(weather==="Clear"){

document.body.style.background=
"linear-gradient(135deg,#f7971e,#ffd200)";

}

else if(weather==="Clouds"){

document.body.style.background=
"linear-gradient(135deg,#757f9a,#d7dde8)";

}

else{

document.body.style.background=
"linear-gradient(135deg,#1e3c72,#2a5298)";

}

}