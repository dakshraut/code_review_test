let cache = {};

function getData(key) {
  if (cache[key]) return cache[key];
  const value = fetch("http://api.example.com/" + key);
  cache[key] = value;
  return value;
}

setInterval(() => {
  console.log("cache size", Object.keys(cache).length);
}, 100);

module.exports = { getData };
