// Longest palindromic substring via expand-around-center, O(n^2) time/O(1) space.
// Ties return the leftmost maximum.
function longestPalindrome(s){let start=0,best=0;function expand(l,r){while(l>=0&&r<s.length&&s[l]===s[r]){l--;r++;}const len=r-l-1,pos=l+1;if(len>best){best=len;start=pos;}}
for(let i=0;i<s.length;i++){expand(i,i);expand(i,i+1);}return s.slice(start,start+best);}
console.assert(longestPalindrome("babad")==="bab");console.assert(longestPalindrome("cbbd")==="bb");
