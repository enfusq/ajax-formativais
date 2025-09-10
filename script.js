const btn = document.getElementById("newJokeBtn");
const cardEl = document.getElementById("card");
const setupEl = document.getElementById("setup");
const punchEl = document.getElementById("punchline");
const statusEl = document.getElementById("status");

async function loadJoke() {
  cardEl.classList.add('hidden');

  try {
    statusEl.textContent = "Loading...";
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();

    setupEl.textContent   = data.setup;
    punchEl.textContent   = data.punchline;
    cardEl.classList.remove('hidden');
    statusEl.textContent = "";

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}

btn.addEventListener('click', loadJoke);
