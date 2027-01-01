'use strict';
/* Promote a beta to the live app: node i18n/promote.js "Korf Lab"   (or "Korf Log", or both)
   The live file becomes a copy of the beta file with the install details of the live app. See docs/release-process.md. */
const fs=require('fs'),path=require('path'),{APPS,inst}=require('./inst.js');
const root=path.join(__dirname,'..'),names=process.argv.slice(2);
if(!names.length||names.some(n=>!APPS[n])){console.error('Use: node i18n/promote.js "Korf Lab" and/or "Korf Log"');process.exit(1);}
for(const app of names){
  fs.writeFileSync(path.join(root,app+'.html'),inst(fs.readFileSync(path.join(root,app+' beta.html'),'utf8'),app,false));
  console.log(app+': beta promoted to live');
}
