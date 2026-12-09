// Exercise: Write retry(fn, options) for an async operation.
// Retry rejected calls up to retries times. Delay grows exponentially.
// Inject sleep so tests do not wait for real time.

async function retry(fn, { retries = 3, delayMs = 10, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  let attempt = 0;
  while (true) {
    try { return await fn(attempt); }
    catch (error) {
      if (attempt >= retries) throw error;
      await sleep(delayMs * 2 ** attempt);
      attempt++;
    }
  }
}

(async () => {
  let calls = 0;
  const waits = [];
  const result = await retry(async () => {
    if (++calls < 3) throw Error("temporary");
    return "ready";
  }, { retries: 3, delayMs: 5, sleep: async ms => waits.push(ms) });
  console.assert(result === "ready" && calls === 3);
  console.assert(waits.join(",") === "5,10");
})();
