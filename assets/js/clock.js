const clock = document.getElementById("clock");
const date = document.getElementById("date");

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

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function addZero(num) {
  if (num < 10) {
    return "0" + num;
  }
  return num;
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = "AM";

  if (hours >= 12) {
    ampm = "PM";
  }
  if (hours > 12) {
    hours = hours - 12;
  }
  if (hours === 0) {
    hours = 12;
  }

  hours = addZero(hours);
  minutes = addZero(minutes);
  seconds = addZero(seconds);

  const fullTime = hours + ":" + minutes + ":" + seconds + " " + ampm;
  if (clock) {
    clock.innerText = fullTime;
  }

  if (date) {
    const day = days[now.getDay()];
    const month = months[now.getMonth()];
    const dayOfMonth = now.getDate();
    const year = now.getFullYear();
    const fullDate = day + ", " + month + " " + dayOfMonth + ", " + year;
    date.innerText = fullDate;
  }
}

updateClock();
setInterval(updateClock, 1000);
