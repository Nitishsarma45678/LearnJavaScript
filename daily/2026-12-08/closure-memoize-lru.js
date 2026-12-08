// Exercise: Build a memoizer with a bounded LRU cache.
// Requirements: cache by argument tuple, refresh recency on hits, evict least-recently-used.
// Complexity target: O(1) cache bookkeeping per call (excluding key serialization).
function memoizeLRU(fn, capacity) {
  if (typeof fn !== "function" || !Number.isInteger(capacity) || capacity < 1) throw new TypeError("Invalid arguments");
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      const value = cache.get(key);
      cache.delete(key);
      cache.set(key, value);
      return value;
    }
    const value = fn.apply(this, args);
    cache.set(key, value);
    if (cache.size > capacity) cache.delete(cache.keys().next().value);
    return value;
  };
}
let calls = 0;
const square = memoizeLRU(n => { calls++; return n * n; }, 2);
console.assert(square(2) === 4 && square(2) === 4 && calls === 1);
square(3); square(2); square(4); square(3);
console.assert(calls === 4, "2 should have been evicted after 4");
console.log("LRU memoizer passed");