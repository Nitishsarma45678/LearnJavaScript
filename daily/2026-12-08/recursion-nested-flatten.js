// Recursively flatten nested arrays; omit sparse holes.
function flattenDeep(a){const r=[];function walk(x){if(Array.isArray(x)){for(let i=0;i<x.length;i++)if(i in x)walk(x[i])}else r.push(x)}walk(a);return r}
console.assert(JSON.stringify(flattenDeep([1,[2,[3]],,4]))==="[1,2,3,4]");console.log("flatten passed");