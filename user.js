const users = [];

function addUser(name, age) {
  users.push({ name: name, age: age, id: users.length });
  return users;
}

function findUser(id) {
  for (var i = 0; i <= users.length; i++) {
    if (users[i].id == id) return users[i];
  }
}

module.exports = { addUser, findUser };
