// EventEmitter with on/once/off/emit. Iterate a snapshot to tolerate listener changes.
function EventEmitter(){this.events=new Map();}
EventEmitter.prototype.on=function(name,fn){const list=this.events.get(name)||[];list.push({fn,once:false});this.events.set(name,list);return ()=>this.off(name,fn);};
EventEmitter.prototype.once=function(name,fn){const list=this.events.get(name)||[];list.push({fn,once:true});this.events.set(name,list);};
EventEmitter.prototype.off=function(name,fn){const next=(this.events.get(name)||[]).filter(x=>x.fn!==fn);if(next.length)this.events.set(name,next);else this.events.delete(name);};
EventEmitter.prototype.emit=function(name,...args){for(const item of [...(this.events.get(name)||[])]){if(item.once)this.off(name,item.fn);item.fn(...args);}};
const bus=new EventEmitter();let n=0,add=x=>n+=x;bus.on("x",add);bus.once("x",add);bus.emit("x",2);bus.emit("x",3);console.assert(n===7);
