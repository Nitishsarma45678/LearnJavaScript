// Race a promise against a timeout and always clear the timer.
function withTimeout(promise,ms,message="Timed out"){let timer;const timeout=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms);});return Promise.race([promise,timeout]).finally(()=>clearTimeout(timer));}
(async()=>{console.assert(await withTimeout(Promise.resolve(42),100)===42);try{await withTimeout(new Promise(r=>setTimeout(r,20)),1);console.assert(false);}catch(e){console.assert(e.message==="Timed out");}})();
