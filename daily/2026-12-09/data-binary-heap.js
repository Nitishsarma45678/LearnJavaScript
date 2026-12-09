// Generic binary min-heap; comparator controls priority.
class BinaryHeap{constructor(compare=(a,b)=>a-b){this.a=[];this.compare=compare;}get size(){return this.a.length;}peek(){return this.a[0];}
push(v){let a=this.a;a.push(v);let i=a.length-1;while(i){let p=(i-1)>>1;if(this.compare(a[p],a[i])<=0)break;[a[p],a[i]]=[a[i],a[p]];i=p;}}
pop(){let a=this.a;if(!a.length)return;let root=a[0],last=a.pop();if(a.length){a[0]=last;let i=0;while(true){let l=i*2+1,r=l+1,m=i;if(l<a.length&&this.compare(a[l],a[m])<0)m=l;if(r<a.length&&this.compare(a[r],a[m])<0)m=r;if(m===i)break;[a[i],a[m]]=[a[m],a[i]];i=m;}}return root;}}
const h=new BinaryHeap();[7,2,9,1].forEach(x=>h.push(x));console.assert([h.pop(),h.pop(),h.pop(),h.pop()].join()==="1,2,7,9");
