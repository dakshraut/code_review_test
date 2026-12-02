const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123",
  database: "shop",
});

function getOrders(userId) {
  const sql = "SELECT * FROM orders WHERE user_id = " + userId;
  db.query(sql, function (err, rows) {
    return rows;
  });
}

module.exports = { getOrders };
