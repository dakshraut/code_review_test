const fs = require("fs");

function saveFile(req, res) {
  const filename = req.query.name;
  fs.writeFileSync("./uploads/" + filename, req.body);
  res.send("saved " + filename);
}

function readFile(req, res) {
  const data = fs.readFileSync("./uploads/" + req.query.name);
  res.send(data);
}

module.exports = { saveFile, readFile };
