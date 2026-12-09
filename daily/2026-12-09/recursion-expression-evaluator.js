// Recursive-descent arithmetic parser: +, -, *, /, parentheses and unary minus.
function evaluate(s){
 const t=s.match(/\d+(?:\.\d+)?|[()+\-*/]/g)||[]; if(t.join("")!==s.replace(/\s/g,"")) throw Error("token");
 let i=0, peek=()=>t[i], eat=x=>{if(peek()!==x)throw Error("expected "+x);i++;};
 function atom(){if(peek()==="-"){i++;return -atom();}if(peek()==="("){i++;let v=expr();eat(")");return v;}let x=t[i++];if(!x||!/^\d/.test(x))throw Error("number");return +x;}
 function term(){let v=atom();while(peek()==="*"||peek()==="/"){let op=t[i++],r=atom();v=op==="*"?v*r:v/r;}return v;}
 function expr(){let v=term();while(peek()==="+"||peek()==="-"){let op=t[i++],r=term();v=op==="+"?v+r:v-r;}return v;}
 let v=expr();if(i!==t.length)throw Error("trailing");return v;
}
console.assert(evaluate("2+3*(4-1)")==11);console.assert(evaluate("-2*5+12/3")===-6);
