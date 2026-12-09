// Disjoint Set Union with path compression and union by rank.
class DisjointSet{constructor(n){this.parent=Array.from({length:n},(_,i)=>i);this.rank=Array(n).fill(0);this.components=n;}
find(x){if(this.parent[x]!==x)this.parent[x]=this.find(this.parent[x]);return this.parent[x];}
union(a,b){let x=this.find(a),y=this.find(b);if(x===y)return false;if(this.rank[x]<this.rank[y])[x,y]=[y,x];this.parent[y]=x;if(this.rank[x]===this.rank[y])this.rank[x]++;this.components--;return true;}
connected(a,b){return this.find(a)===this.find(b);}}
const d=new DisjointSet(5);d.union(0,1);d.union(1,2);console.assert(d.connected(0,2)&&!d.connected(0,4)&&d.components===3);
