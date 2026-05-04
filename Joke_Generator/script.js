let btn = document.querySelector("#btn");
let display = document.querySelector(".joke");

const URL = "https://official-joke-api.appspot.com/random_joke";

btn.addEventListener("click", async () => {
  let response = await fetch(URL);
  let data = await response.json();

  display.innerHTML = data.setup + data.punchline;
});
