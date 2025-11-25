const express = require("express");
const app = express();
const PORT = 5000;

// ======= DANE =======

let categories = ["funnyJoke", "lameJoke"];

let funnyJoke = [
  {
    joke: "Dlaczego komputer poszedł do lekarza?",
    response: "Bo złapał wirusa!",
  },
  {
    joke: "Dlaczego komputer nie może być głodny?",
    response: "Bo ma pełen dysk!",
  },
  {
    joke: "Co mówi jeden bit do drugiego?",
    response: "„Trzymaj się, zaraz się przestawiamy!”",
  },
];

let lameJoke = [
  {
    joke: "Dlaczego programiści preferują noc?",
    response: "Bo w nocy jest mniej bugów do łapania!",
  },
  {
    joke: "Jak nazywa się bardzo szybki programista?",
    response: "Błyskawiczny kompilator!",
  },
];

let jokeDB = {
  funnyJoke: funnyJoke,
  lameJoke: lameJoke,
};

app.get("/jokebook/categories", (req, res) => {
  res.json({ categories: categories });
});

app.get("/jokebook/joke/:category", (req, res) => {
  const category = req.params.category;

  if (!jokeDB[category]) {
    return res.status(400).json({
      error: `no jokes for category ${category}`,
    });
  }

  const jokes = jokeDB[category];
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];

  res.json(randomJoke);
});

app.get("/jokebook/all/:category", (req, res) => {
  const category = req.params.category;

  if (!jokeDB[category]) {
    return res.status(400).json({ error: `no jokes for category ${category}` });
  }

  res.json(jokeDB[category]);
});


app.get("/jokebook/all", (req, res) => {
  res.json(jokeDB);
});

app.get("/", (req, res) => {
  res.json({ message: "JokeBook API is running!" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
