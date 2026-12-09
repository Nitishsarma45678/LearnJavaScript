// Exercise: Return all unique permutations, including when input has duplicates.
// Do not mutate the caller's array. Preserve deterministic sorted output.

function uniquePermutations(values) {
  const items = [...values].sort();
  const used = Array(items.length).fill(false);
  const result = [], path = [];
  function visit() {
    if (path.length === items.length) { result.push([...path]); return; }
    for (let i = 0; i < items.length; i++) {
      if (used[i] || (i > 0 && items[i] === items[i - 1] && !used[i - 1])) continue;
      used[i] = true; path.push(items[i]);
      visit();
      path.pop(); used[i] = false;
    }
  }
  visit();
  return result;
}

const perms = uniquePermutations([1, 1, 2]);
console.assert(perms.length === 3);
console.assert(JSON.stringify(perms) === JSON.stringify([[1,1,2],[1,2,1],[2,1,1]]));
