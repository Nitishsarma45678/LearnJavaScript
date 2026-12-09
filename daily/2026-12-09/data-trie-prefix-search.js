// Trie supporting insertion, exact search and prefix search.
class Node{constructor(){this.children=new Map();this.end=false;}}
class Trie{constructor(){this.root=new Node();}insert(word){let n=this.root;for(const c of word){if(!n.children.has(c))n.children.set(c,new Node());n=n.children.get(c);}n.end=true;}
 walk(s){let n=this.root;for(const c of s){n=n.children.get(c);if(!n)return null;}return n;}
 search(s){return !!this.walk(s)?.end;}startsWith(s){return this.walk(s)!==null;}}
const trie=new Trie();trie.insert("script");trie.insert("scrape");console.assert(trie.search("script")&&!trie.search("scr"));console.assert(trie.startsWith("scr")&&!trie.startsWith("sky"));
