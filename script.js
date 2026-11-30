const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const jokeSetup = document.getElementById("jokeSetup");
const jokeDelivery = document.getElementById("jokeDelivery");

async function getQuote() {
  quoteText.textContent = "Loading...";
  quoteAuthor.textContent = "";

  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    const data = await res.json();
    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `— ${data.author}`;
  } catch (e) {
    quoteText.textContent = "Failed to load quote.";
  }
}

async function getJoke() {
  jokeSetup.textContent = "Loading...";
  jokeDelivery.textContent = "";

  try {
    const res = await fetch(
      "https://v2.jokeapi.dev/joke/Any?type=single,twopart"
    );
    const data = await res.json();

    if (data.type === "single") {
      jokeSetup.textContent = data.joke;
    } else {
      jokeSetup.textContent = data.setup;
      jokeDelivery.textContent = data.delivery;
    }
  } catch (e) {
    jokeSetup.textContent = "Failed to load joke.";
  }
}

document.getElementById("quoteBtn").addEventListener("click", getQuote);
document.getElementById("jokeBtn").addEventListener("click", getJoke);

getQuote();
getJoke();
