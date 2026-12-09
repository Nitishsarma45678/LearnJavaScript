// BFS shortest path in an unweighted adjacency-list graph.
function shortestPath(graph,start,goal){if(start===goal)return [start];const q=[start],parent=new Map([[start,null]]);
for(let head=0;head<q.length;head++){const node=q[head];for(const next of graph[node]||[]){if(parent.has(next))continue;parent.set(next,node);if(next===goal){const path=[goal];let cur=node;while(cur!==null){path.push(cur);cur=parent.get(cur);}return path.reverse();}q.push(next);}}return null;}
const g={A:["B","C"],B:["D"],C:["D","E"],D:["F"],E:[],F:[]};console.assert(shortestPath(g,"A","F").join("")==="ABDF");console.assert(shortestPath(g,"F","A")===null);
