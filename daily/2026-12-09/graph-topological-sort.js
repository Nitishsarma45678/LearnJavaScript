// Kahn topological sort; include sink-only vertices and detect cycles.
function topologicalSort(graph){const nodes=new Set(Object.keys(graph));for(const edges of Object.values(graph))for(const v of edges)nodes.add(v);
const degree=new Map([...nodes].map(n=>[n,0]));for(const edges of Object.values(graph))for(const v of edges)degree.set(v,degree.get(v)+1);
const q=[...degree].filter(([,d])=>d===0).map(([n])=>n),out=[];
for(let i=0;i<q.length;i++){const n=q[i];out.push(n);for(const v of graph[n]||[]){degree.set(v,degree.get(v)-1);if(degree.get(v)===0)q.push(v);}}
if(out.length!==nodes.size)throw Error("cycle");return out;}
const order=topologicalSort({compile:["test"],test:["deploy"],lint:["deploy"],deploy:[]});console.assert(order.indexOf("compile")<order.indexOf("deploy"));
try{topologicalSort({a:["b"],b:["a"]});console.assert(false);}catch(e){console.assert(e.message==="cycle");}
