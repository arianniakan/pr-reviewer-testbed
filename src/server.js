const express = require("express");
const { users, findUserById } = require("./db");
const { searchUsersByName } = require("./search");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/search", (req, res) => {
  searchUsersByName(req.query.name, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "search failed" });
    }
    res.json(rows);
  });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = findUserById(Number(req.params.id));

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

module.exports = app;
