// ======== IMPORTY ========
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5001;

// ======== MIDDLEWARE ========
app.use(express.json());
app.use(cors());

// ======== SERWOWANIE FRONTENDU ========
app.use(express.static("public"));
// <-- W TYM folderze musi być public/index.html

// ======== DANE ========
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

let jokeDB = { funnyJoke, lameJoke };

// ======== ENDPOINTY ========

// GET /jokebook/categories → wszystkie kategorie
app.get("/jokebook/categories", (req, res) => {
  res.json({ categories });
});

// GET /jokebook/joke/:category → losowy żart z kategorii
app.get("/jokebook/joke/:category", (req, res) => {
  const category = req.params.category;
  if (!jokeDB[category]) {
    return res.status(400).json({ error: `no jokes for category ${category}` });
  }
  const jokes = jokeDB[category];
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  res.json(randomJoke);
});

// POST /jokebook/joke/:category → dodanie nowego żartu
app.post("/jokebook/joke/:category", (req, res) => {
  const category = req.params.category;
  const { joke, response } = req.body;

  if (!jokeDB[category]) {
    return res.status(400).json({ error: `no jokes for category ${category}` });
  }

  if (!joke || !response) {
    return res
      .status(400)
      .json({ error: "joke and response fields are required" });
  }

  jokeDB[category].push({ joke, response });
  res.json({
    message: `Joke added to category ${category}`,
    added: { joke, response },
  });
});

// GET /jokebook/all → wszystkie żarty
app.get("/jokebook/all", (req, res) => {
  res.json(jokeDB);
});

// GET /jokebook/flat → wszystkie żarty w jednej liście
app.get("/jokebook/flat", (req, res) => {
  const flat = [];
  for (const category of categories) {
    flat.push(...jokeDB[category]);
  }
  res.json(flat);
});

// GET /jokebook/random → losowy żart z całej bazy
app.get("/jokebook/random", (req, res) => {
  const all = [...jokeDB.funnyJoke, ...jokeDB.lameJoke];
  const random = all[Math.floor(Math.random() * all.length)];
  res.json(random);
});

// ======== START SERWERA ========
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
