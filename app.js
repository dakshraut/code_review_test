const express = require("express");
const mysql = require("mysql");
const app = express();
const db = mysql.createConnection({ host: "localhost", password: "admin123" });

app.get("/user", (req, res) => {
  const query = "SELECT * FROM users WHERE id = " + req.query.id;
  db.query(query, (err, result) => {
    res.send(result);
  });
});

app.listen(3000);
