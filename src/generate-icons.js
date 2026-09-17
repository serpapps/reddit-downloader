const sharp=require("sharp"),fs=require("fs"),path=require("path"),svgIcon=`
<svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="64" cy="64" r="60" fill="#000000"/>
<path d="M41 35L90 93" stroke="#1A8CD8" stroke-width="11" stroke-linecap="round"/>
<path d="M88 35L39 93" stroke="#1A8CD8" stroke-width="11" stroke-linecap="round"/>
</svg>
`,sizes=[16,32,48,128],outputDir=path.join(__dirname,"icons");fs.existsSync(outputDir)||fs.mkdirSync(outputDir),sizes.forEach(o=>{const r=path.join(outputDir,`icon${o}.png`);sharp(Buffer.from(svgIcon)).resize(o,o).toFile(r,(n,t)=>{n?console.error(`Error generating icon${o}.png:`,n):console.log(`Generated icon${o}.png`)})});
