import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
import {dirname} from "node:path";
const number=process.argv[2];
if(!["25","26"].includes(number)) throw Error("Choose 25 or 26");
const files=execFileSync("git",["ls-files","-z","preview-23"],{encoding:"utf8"}).split("\0").filter(Boolean);
for(const file of files){
  const name=file.slice(11);
  const home=name==="index.html";
  if(!/\.(html|css|js|json|xml|txt)$/.test(name)||name==="BUILD-INFO.txt"||name==="theme-23-boot.js"||(number==="26"&&name==="anim-23.js")) continue;
  let content=readFileSync(file,"utf8").replaceAll("preview-23/", "preview-"+number+"/").replaceAll("sahand12-theme","sahand"+number+"-theme");
  if(name.endsWith(".html")){
    if(name==="manager-report.html")content=content.replace(/href="(AI-HANDOFF|NEXT-SESSION-PROMPT)\.md"/g,'href="../preview-23/$1.md"');
    content=content.replaceAll("sahand11-theme","sahand"+number+"-theme");
    if(!home||number==="26")content=content.replace(/<script defer src="anim-23\.js[^"]*"><\/script>/g,"").replace('<html ', '<html class="still" ');
    content=content.replace("</head>",'<link rel="stylesheet" href="readable.css?v=1">'+(number==="26"?'<link rel="stylesheet" href="studio.css?v=1">':'')+'</head>');
    if(number==="26")content=content.replaceAll("||'dark'","||'light'").replaceAll('dataset.theme = "dark"','dataset.theme = "light"');
  }
  if(name==="app.js"){
    content=content.replaceAll("sahand11-theme","sahand"+number+"-theme");
    content=content.replace(/(<section class="section shell">)(\$\{articleCards\(\)\})/,'$1<h2>مقالات فنی لیزر</h2>$2');
    if(number==="26")content=content.replace(/  renderers.index=.*;/,()=> '  renderers.index=()=>home12().replace(/^[\\s\\S]*?<\\/section>/,()=>'+JSON.stringify(readFileSync("preview-26/cover.html.inc","utf8"))+');');
  }
  if(name==="site-extra.js"){
    content=content.replace("    animate(site);",'    if (!document.documentElement.classList.contains("still")) animate(site);')
      .replace(/  const rootPrefix = \(\) => \{[\s\S]*?\n  \};/,"")
      .replace(/const cat = currentCat\(\);\s+seo\(\);/,'const cat = currentProduct()?.cat || currentCat();\n    seo();')
      .replace(/    const idx = all.indexOf\(p\);[\s\S]*?    const rel = rootPrefix\(\);/,'    const picks = (COMPLEMENT[p.cat] || []).filter(key => all.some(item => item.cat === key));\n    if (!picks.length) return "";')
      .replace(/اجزای مکمل و مدل‌های جایگزین[^"]+/,"برای بررسی سازگاری، مدل و توان دستگاه را با کارشناس تطبیق دهید.")
      .replace(/\.map\(\(x\) => \{\s+const label = \(cats\[x\.cat\][\s\S]*?\n        \}\)/,'.map(key => \'<a class="gx-doc" href="products.html?cat=\'+key+\'"><b>\'+esc(cats[key].name)+\'</b><span>بررسی خانوادهٔ محصولات</span></a>\')');
  }
  const dest="preview-"+number+"/"+name;
  mkdirSync(dirname(dest),{recursive:true});
  writeFileSync(dest,content);
}
