// Compose async-capable stages left-to-right; rejection propagates unchanged.
const pipeAsync=(...fns)=>input=>fns.reduce((p,fn)=>p.then(fn),Promise.resolve(input));
(async()=>{const pipeline=pipeAsync(async x=>x.trim(),x=>x.split(" "),async xs=>xs.map(s=>s.toUpperCase()),xs=>xs.join("-"));console.assert(await pipeline("  learn javascript deeply ")==="LEARN-JAVASCRIPT-DEEPLY");})();
