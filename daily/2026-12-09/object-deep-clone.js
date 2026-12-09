// Deep clone cyclic object graphs, preserving prototypes, descriptors, symbols, Map and Set.
function deepClone(value,seen=new WeakMap()){
 if(value===null||typeof value!=="object")return value;if(seen.has(value))return seen.get(value);
 if(value instanceof Date)return new Date(value);if(value instanceof RegExp)return new RegExp(value.source,value.flags);
 const out=Array.isArray(value)?[]:Object.create(Object.getPrototypeOf(value));seen.set(value,out);
 if(value instanceof Map){for(const [k,v] of value)out.set(deepClone(k,seen),deepClone(v,seen));return out;}
 if(value instanceof Set){for(const v of value)out.add(deepClone(v,seen));return out;}
 for(const key of Reflect.ownKeys(value)){const d=Object.getOwnPropertyDescriptor(value,key);if("value" in d)d.value=deepClone(d.value,seen);Object.defineProperty(out,key,d);}return out;
}
const a={child:{n:4}};a.self=a;const b=deepClone(a);
console.assert(b!==a&&b.child!==a.child&&b.self===b);
