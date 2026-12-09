// Smallest substring containing all target characters, including duplicates.
function minWindow(s,t){
 if(!t)return "";const need=new Map();for(const c of t)need.set(c,(need.get(c)||0)+1);
 let missing=t.length,left=0,best="";
 for(let right=0;right<s.length;right++){let c=s[right];if(need.has(c)){if(need.get(c)>0)missing--;need.set(c,need.get(c)-1);}
 while(!missing){let candidate=s.slice(left,right+1);if(!best||candidate.length<best.length)best=candidate;
 let out=s[left++];if(need.has(out)){need.set(out,need.get(out)+1);if(need.get(out)>0)missing++;}}
 }return best;
}
console.assert(minWindow("ADOBECODEBANC","ABC")==="BANC");console.assert(minWindow("a","aa")==="");
