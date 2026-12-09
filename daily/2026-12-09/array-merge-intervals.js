// Merge overlapping/touching intervals without mutating input.
function mergeIntervals(input){
 const sorted=input.map(([a,b])=>{if(a>b)throw RangeError("interval");return [a,b];}).sort((x,y)=>x[0]-y[0]);
 const out=[];for(const cur of sorted){const last=out[out.length-1];if(!last||cur[0]>last[1])out.push(cur);else last[1]=Math.max(last[1],cur[1]);}return out;
}
console.assert(JSON.stringify(mergeIntervals([[1,3],[2,6],[8,10],[10,12]]))==="[[1,6],[8,12]]");
console.assert(mergeIntervals([]).length===0);
