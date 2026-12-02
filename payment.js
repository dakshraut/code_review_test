const express = require("express");
const app = express();

let orders = [];

app.post("/pay", (req, res) => {
  const amount = req.body.amount;
  const card = req.body.card;

  console.log("Processing card", card);

  if (amount > 0) {
    const total = amount * 1.18;
    orders.push({ card: card, total: total });
    res.send("Paid " + total);
  }
});

app.get("/orders", (req, res) => {
  res.send(eval(req.query.filter));
});


app.listen(3000);
