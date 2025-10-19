const txtWeatherElem = document.getElementById("weatherInput");
const btnChangeElem = document.getElementById("changeBtn");
const txtMessageElem = document.getElementById("message");
const sunnyImg =
  "url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg?_gl=1*nccale*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NTk4OTgkajM4JGwwJGgw')";

const rainyImg =
  "url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg?_gl=1*la1e0p*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAyMjAkajM3JGwwJGgw')";

const cloudyImg =
  "url('https://images.pexels.com/photos/7919/pexels-photo.jpg?_gl=1*uh7pk5*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAzMDMkajE1JGwwJGgw')";

const weatherImg = [sunnyImg, rainyImg, cloudyImg];
btnChangeElem.addEventListener("click", () => {
  let weather = txtWeatherElem.value.toLowerCase().trim();
  switch (weather) {
    case "sunny":
      document.body.style.backgroundImage = weatherImg[0];
      txtMessageElem.innerText = "It 's a bright and sunny day!";
      break;
    case "rainy":
      document.body.style.backgroundImage = weatherImg[1];
      txtMessageElem.innerText = "Don't forget your umbrella!";
      break;
    case "cloudy":
      document.body.style.backgroundImage = weatherImg[2];
      txtMessageElem.innerText = "A calm and cloudy day";
      break;
    default:
      document.body.style.backgroundImage = "none";
      txtMessageElem.innerText = "Please enter sunny, rainy, or cloudy!";
  }
  txtWeatherElem.value = "";
});
