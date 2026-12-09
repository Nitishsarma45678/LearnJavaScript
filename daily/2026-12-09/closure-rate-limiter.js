// Exercise: Implement a sliding-window rate limiter using closure state.
// Allow at most limit calls in each rolling windowMs interval.
// Inject now() so the behavior is deterministic in tests.

function createRateLimiter(limit, windowMs, now = Date.now) {
  if (!Number.isInteger(limit) || limit < 1 || windowMs <= 0) throw new RangeError("Invalid limits");
  const timestamps = [];
  return function allow() {
    const cutoff = now() - windowMs;
    while (timestamps.length && timestamps[0] <= cutoff) timestamps.shift();
    if (timestamps.length >= limit) return false;
    timestamps.push(now());
    return true;
  };
}

let clock = 100;
const allow = createRateLimiter(2, 50, () => clock);
console.assert(allow() === true);
console.assert(allow() === true);
console.assert(allow() === false);
clock = 151;
console.assert(allow() === true);
