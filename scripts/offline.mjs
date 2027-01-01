// Produce a portable review copy without changing the deployed URLs in dist.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const read = (name) => readFileSync("dist/" + name);
const routes = ["", ...readdirSync("dist/work").map((s) => "work/" + s + "/")];
const pages = Object.fromEntries(routes.map((r) => [r, read(r + "index.html").toString()]));
const files = [
  "favicon.svg",
  "stack.svg",
  "sivashankar.webp",
  "Sivashankar-S-Resume.pdf",
  ...readdirSync("dist/fonts")
    .filter((s) => s.endsWith(".woff2"))
    .map((s) => "fonts/" + s),
];
const assets = Object.fromEntries(files.map((name) => [name, read(name).toString("base64")]));
const notices = [
  "devportfolio-LICENSE.txt",
  "lucide-LICENSE.txt",
  ...readdirSync("dist/fonts")
    .filter((s) => s.endsWith(".txt"))
    .map((s) => "fonts/" + s),
]
  .map((name) => read(name).toString())
  .join("\n");
const encode = (text) => JSON.stringify(text).replaceAll("<", "\\u003c");
const viewer = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Sivashankar S | Portfolio preview</title>
<style>html,body,iframe{width:100%;height:100%;border:0;margin:0;display:block}</style></head>
<body><iframe title="Sivashankar S portfolio" allow="clipboard-write"></iframe>
<script>
const notices=${encode(notices)};
const pages=${encode(pages)},assets=${encode(assets)};
const frame=document.querySelector('iframe');
const mime={woff2:'font/woff2',pdf:'application/pdf',svg:'image/svg+xml'};
for(const [file,data] of Object.entries(assets)){
 const bytes=Uint8Array.from(atob(data), c=>c.charCodeAt(0));
 const url=URL.createObjectURL(new Blob([bytes],{type:mime[file.split('.').pop()]}));
 for (const name of Object.keys(pages)) pages[name]=pages[name].replaceAll('/portfolio/'+file,url);
}
function openPage(){
 const [route,target] = location.hash.slice(1).split('@');
 const key=Object.hasOwn(pages,route)?route:'';
 frame.onload=()=>{
   const doc=frame.contentDocument;
   doc.querySelector('[download]').download='Sivashankar-S-Resume.pdf';
   doc.addEventListener('click',e=>{
     const a=e.target.closest('a'); if(!a) return;
     const href=a.getAttribute('href');
     if(!href.startsWith('/portfolio/') && !href.startsWith('#')) return;
     e.preventDefault();
     const [dest,section]=(href.startsWith('#')?key+href:href.slice('/portfolio/'.length)).split('#');
     const next='#'+dest+(section?'@'+section:'');
     if(dest===key){
       history.replaceState(null,'',next);
       if(section)doc.getElementById(section)?.scrollIntoView();else frame.contentWindow.scrollTo(0,0);
     }else location.hash=next;
   });
   if(target)doc.getElementById(target)?.scrollIntoView({behavior:'instant'});
 };
 frame.srcdoc=pages[key];
}
window.addEventListener('hashchange',openPage);
openPage();
</script></body></html>`;
writeFileSync(process.argv[2] || "Portfolio-Preview.html", viewer);
