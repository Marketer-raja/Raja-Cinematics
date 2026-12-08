import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
const data={};
for(const f of fs.readdirSync('media').filter(f=>f.endsWith('.jpg')))data['/media/'+f]=['image/jpeg',fs.readFileSync('media/'+f).toString('base64')];
for(const [f,mime] of [['style.css','text/css'],['client.js','text/javascript']])data['/'+f]=[mime,fs.readFileSync('src/'+f).toString('base64')];
data['/favicon.svg']=['image/svg+xml',Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#ac2628"/><text x="8" y="51" fill="white" font-family="Georgia" font-size="55">R</text></svg>').toString('base64')];
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
fs.writeFileSync('dist/server/index.js','const ASSETS='+JSON.stringify(data)+';\nconst SEEDS='+read('stories.json')+';\nconst PAGES='+read('pages.json')+';\nconst CLAIM_HASH='+JSON.stringify(read('src/claim.sha256').trim())+';\n'+['render.js','admin.js','server.js'].map(f=>read('src/'+f)).join('\n'));
