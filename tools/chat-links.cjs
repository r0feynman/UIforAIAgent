const { chromium } = require("playwright");
const { run, viewport } = require("./home-rail.cjs");
const fs = require("node:fs");
const queue=process.argv.slice(2).map(Number);
if (!queue.length) queue.push(226,227,228,229,230);
const dir="artifacts/"+(process.env.RUN||"chat-links");
fs.mkdirSync(dir,{recursive:true});
(async()=>{
  const browser=await chromium.launch();
  try {
    await Promise.all(Array.from({length:3},async()=>{
      while(queue.length) {
        const id=queue.shift();
        const [reference,local]=await Promise.all([true,false].map(pub=>run(browser,id,pub)));
        const record={id,viewport,date:new Date().toISOString(),browser:browser.version(),reference,local};
        fs.writeFileSync(dir+"/"+id+".json",JSON.stringify(record));
        console.log(id,reference.errors,local.errors);
        if(reference.errors.length||local.errors.length)process.exitCode=1;
      }
    }));
  }finally{await browser.close();}
})();
