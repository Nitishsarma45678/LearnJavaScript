// Exercise: Build a function that executes an operation only once per key.
// Repeated calls for a key return the first result, even if later arguments differ.
// Extend it so different keys remain independent.

function oncePerKey(fn) {
  const cache = new Map();
  return function (key, ...args) {
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}

let calls = 0;
const loadUser = oncePerKey(id => ({ id, call: ++calls }));
console.assert(loadUser("u1").call === 1);
console.assert(loadUser("u1", "ignored").call === 1);
console.assert(loadUser("u2").call === 2);
console.assert(calls === 2);
