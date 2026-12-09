// Concurrent async map: cap active mapper calls and preserve result order.
async function asyncMapLimit(values,limit,mapper){if(!Number.isInteger(limit)||limit<1)throw RangeError("limit");const out=Array(values.length);let cursor=0;
async function worker(){while(true){const i=cursor++;if(i>=values.length)return;out[i]=await mapper(values[i],i);}}
await Promise.all(Array.from({length:Math.min(limit,values.length)},worker));return out;}
(async()=>{const out=await asyncMapLimit([3,1,2],2,async n=>n*n);console.assert(out.join()==="9,1,4");})();
