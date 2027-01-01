// loads the engine files (no DOM) and returns whatever names you ask for
const fs=require('fs'),path=require('path');const S=path.join(__dirname,'..','src');
module.exports=(names,upto=99)=>{const fsn=fs.readdirSync(S).filter(f=>/^\d\d_.*\.js$/.test(f)&&+f.slice(0,2)<=upto).sort();const src=fsn.map(f=>fs.readFileSync(path.join(S,f),'utf8')).join('\n');
  return new Function(src+`;return{${names.join(',')}}`)()};
