let search = document.getElementById("search");
let name = document.getElementById("name");
const body = document.querySelector("body");

async function getData(lat, lon) {
  const data = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=bf3819df1e1f49a4a3264829252312&q=${lat},${lon}&aqi=no`
  );
  return await data.json();
}

// Helper function to clear old results
function clearOld() {
  const oldThree = document.getElementById("three");
  const oldFour = document.getElementById("four");
  const oldFive = document.getElementById("five");

  if (oldThree) oldThree.remove();
  if (oldFour) oldFour.remove();
  if (oldFive) oldFive.remove();
}

async function got(position) {
  const amp = await getData(position.coords.latitude, position.coords.longitude);

  clearOld(); 

  const three = document.createElement("div");
  three.id = "three";
  three.innerText = `NAME: ${amp.location.name}`;
  body.appendChild(three);

  const four = document.createElement("div");
  four.id = "four";
  four.innerText = `TIME: ${amp.location.localtime}`;
  body.appendChild(four);

  const five = document.createElement("div");
  five.id = "five";
  five.innerText = `TEMP: ${amp.current.temp_c}*C`;
  body.appendChild(five);
}

const loca = document.getElementById("location");
loca.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(got, () => {
    console.log("cannot fetch location");
  });
});

search.addEventListener("click", async () => {
  const poke = name.value;
  const amp = await getData(poke);

  clearOld(); 

  const three = document.createElement("div");
  three.id = "three";
  three.innerText = `NAME: ${amp.location.name}`;
  body.appendChild(three);

  const four = document.createElement("div");
  four.id = "four";
  four.innerText = `TIME: ${amp.location.localtime}`;
  body.appendChild(four);

  const five = document.createElement("div");
  five.id = "five";
  five.innerText = `TEMP: ${amp.current.temp_c}*C`;
  body.appendChild(five);
});