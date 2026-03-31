const express = require('express');
const app = express();

const PORT = 3000;

let isMaintenance = false;

app.use((req, res, next) => {
  if (isMaintenance) {
    return res.send("Maintenance");
  }
  next();
});

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get('/secret-data/:password', (req, res) => {
  if (req.params.password === "mySecret123") {
    return res.json({ secret: "თქვენ მოხვდით საიდუმლო გვერდზე" });
  } else {
    return res.status(401).send("Wrong Password!");
  }
});

app.get('/create-user/:username', (req, res) => {
  let username = req.params.username;

  username = username.trim().toUpperCase();

  res.send(`Member: ${username} Created`);
});

app.get('/hello', (req, res) => {
  res.send("Hello World");
});

app.get('/home', (req, res) => {
  res.send("Home");
});

app.get('/about', (req, res) => {
  res.send("About");
});

app.use((req, res) => {
  res.status(404).send("გვერდი ვერ მოიძებნა 😢");
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});