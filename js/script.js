let deg = document.querySelector(".deg");
let cityName = document.querySelector(".cityName");
let condition = document.querySelector(".condition");
let weatherDesc = document.querySelector(".weatherDesc");
let humidity = document.querySelector(".humidity");
let windSpeed = document.querySelector(".windSpeed");
let windDir = document.querySelector(".windDir");
let today = document.querySelector(".day1");
let liveDate = document.querySelector(".date1");
let tomorrow = document.querySelector(".tomorrow");
let dayAfterTomorrow = document.querySelector(".dayAfterTomorrow");
let nextDayMax = document.querySelector(".nextDayMax");
let nextDayMin = document.querySelector(".nextDayMin");
let nextDayStatus = document.querySelector(".nextDayStatus");
let nextDayIcon = document.querySelector(".nextDayIcon");
let nextDayMax2 = document.querySelector(".nextDayMax2");
let nextDayMin2 = document.querySelector(".nextDayMin2");
let nextDayStatus2 = document.querySelector(".nextDayStatus2");
let nextDayIcon2 = document.querySelector(".nextDayIcon2");
let form = document.querySelector("form");
let findBtn = document.querySelector(".findBtn");
let searchInput = document.querySelector(".searchInput");
let search;
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
let weatherData;
async function getApi(search) {
  let resp = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=044e2fec39824a088b683502240712&q=${search}&days=3`
  );
  resp = await resp.json();
  weatherData = resp;
  deg.innerHTML = weatherData.current.temp_c;
  cityName.innerHTML = weatherData.location.name;
  condition.setAttribute("src", weatherData.current.condition.icon);
  weatherDesc.innerHTML = weatherData.current.condition.text;
  humidity.innerHTML = weatherData.current.humidity;
  windSpeed.innerHTML = weatherData.current.wind_kph;
  windDir.innerHTML = weatherData.current.wind_dir;
  nextDayMax.innerHTML = weatherData.forecast.forecastday[1].day.maxtemp_c;
  nextDayMin.innerHTML = weatherData.forecast.forecastday[1].day.mintemp_c;
  nextDayStatus.innerHTML =
    weatherData.forecast.forecastday[1].day.condition.text;
  nextDayIcon.innerHTML =
    weatherData.forecast.forecastday[1].day.condition.icon;
  nextDayMax2.innerHTML = weatherData.forecast.forecastday[2].day.maxtemp_c;
  nextDayMin2.innerHTML = weatherData.forecast.forecastday[2].day.mintemp_c;
  nextDayStatus2.innerHTML =
    weatherData.forecast.forecastday[2].day.condition.text;
  nextDayStatus2.innerHTML =
    weatherData.forecast.forecastday[2].day.condition.text;
  nextDayIcon2.src = weatherData.forecast.forecastday[2].day.condition.icon;
}
searchInput.addEventListener("keydown", function (e) {
  search = searchInput.value;
  getApi(search);
});
findBtn.addEventListener("click", function (e) {
  search = searchInput.value;
  getApi(search);
});

let getCurrDate = () => {
  let currMonth = new Date().getMonth();
  let currDay = new Date().getDay();
  let currDate = new Date().getDate();
  today.innerHTML = days[currDay];
  liveDate.innerHTML = currDate + months[currMonth];
};
getCurrDate();

let getNextDay = () => {
  let currDay = new Date().getDay();
  let nextDay = (currDay + 1) % days.length;
  let dayAfter = (currDay + 2) % days.length;
  tomorrow.innerHTML = days[nextDay];
  dayAfterTomorrow.innerHTML = days[dayAfter];
};
getNextDay();
