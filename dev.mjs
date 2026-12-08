import fs from 'node:fs';
import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import app from './dist/server/index.js';
const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync('drizzle/0000_newsroom.sql','utf8'));
function prepare(sql,args=[]){const stmt=db.prepare(sql);return {bind:(...a)=>prepare(sql,a),run:async()=>({meta:stmt.run(...args)}),all:async()=>({results:stmt.all(...args)}),first:async()=>stmt.get(...args)}}
const env={DB:{prepare,batch:async list=>{db.exec('BEGIN');try{const r=[];for(const s of list)r.push(await s.run());db.exec('COMMIT');return r}catch(e){db.exec('ROLLBACK');throw e}}}};
const portArg=process.argv.indexOf('--port');const port=portArg>0?Number(process.argv[portArg+1]):Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{let body=[];for await(const chunk of req)body.push(chunk);const request=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(body.length?{body:Buffer.concat(body)}:{})});const r=await app.fetch(request,env,{waitUntil:p=>p.catch(console.error)});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}).listen(port,'0.0.0.0');
