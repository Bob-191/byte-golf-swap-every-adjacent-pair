const fs=require("fs"),n=fs.readdirSync("/input")[0];
let t=fs.readFileSync("/input/"+n,"utf8"),l=t.split("\n");
if(t.endsWith("\n"))l.pop();
fs.writeFileSync("/output/"+n.slice(0,-3)+".out",l.map(s=>s.replace(/(.)(.)/gsu,"$2$1")).join("\n")+"\n");
