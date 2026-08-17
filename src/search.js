const sqlite3 = require("sqlite3");
const db = new sqlite3.Database("./data/app.db");

function searchUsersByName(name, callback) {
  const query = "SELECT * FROM users WHERE name = '" + name + "'";
  db.all(query, callback);
}

module.exports = { searchUsersByName };
