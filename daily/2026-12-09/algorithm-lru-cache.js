// O(1) LRU cache using Map insertion order to track least-to-most recent.
class LRUCache{constructor(capacity){if(!Number.isInteger(capacity)||capacity<1)throw RangeError("capacity");this.capacity=capacity;this.map=new Map();}
get(key){if(!this.map.has(key))return -1;const value=this.map.get(key);this.map.delete(key);this.map.set(key,value);return value;}
put(key,value){this.map.delete(key);this.map.set(key,value);if(this.map.size>this.capacity)this.map.delete(this.map.keys().next().value);}}
const c=new LRUCache(2);c.put("a",1);c.put("b",2);c.get("a");c.put("c",3);console.assert(c.get("b")===-1&&c.get("a")===1&&c.get("c")===3);
