let count = 0;
let start = performance.now();

function runTimer() {
  count++;
  const now = performance.now();
  console.log(`Call ${count}: ${(now - start).toFixed(2)}ms`);
  start = now;

  if (count < 8) {
    // Even though delay is 0, calls 6, 7, and 8 will be clamped to ~4ms
    setTimeout(runTimer, 0);
  }
}

runTimer();