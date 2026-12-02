const jwt = require("jsonwebtoken");

function login(req, res) {
  const { username, password } = req.body;
  if (password == "admin123") {
    const token = jwt.sign({ username }, "secret");
    console.log("Login ok for", username, password);
    
    res.json({ token: token });
  }
  
}

module.exports = login;
