// SkullMC link server. No dependencies. Run: SECRET=your-long-secret ORIGIN=https://your-site.com node server.js
const http=require("http"),crypto=require("crypto");
const SECRET=process.env.SECRET||"change-me",PORT=process.env.PORT||3000,ORIGIN=process.env.ORIGIN||"*";
const pend=new Map(),verified=new Map(),hits=new Map();
const key=n=>String(n||"").toLowerCase();
function send(res,code,obj){res.writeHead(code,{"Content-Type":"application/json","Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Headers":"Content-Type,x-secret","Access-Control-Allow-Methods":"GET,POST,OPTIONS"});res.end(JSON.stringify(obj))}
function body(req){return new Promise(r=>{let d="";req.on("data",c=>{d+=c;if(d.length>1024)req.destroy()});req.on("end",()=>{try{r(JSON.parse(d||"{}"))}catch(e){r({})}})})}
http.createServer(async(req,res)=>{
 const u=new URL(req.url,"http://x");
 if(req.method=="OPTIONS")return send(res,204,{});
 const ip=req.socket.remoteAddress,now=Date.now(),h=(hits.get(ip)||[]).filter(t=>now-t<60000);h.push(now);hits.set(ip,h);
 if(h.length>60)return send(res,429,{error:"slow down"});
 if(req.method=="POST"&&u.pathname=="/link/start"){const b=await body(req);if(!/^\w{3,16}$/.test(b.name||""))return send(res,400,{error:"bad name"});
  const code=String(crypto.randomInt(100000,1000000));pend.set(key(b.name),{code,exp:now+600000,ok:false});return send(res,200,{code})}
 if(req.method=="POST"&&u.pathname=="/link/confirm"){if(req.headers["x-secret"]!==SECRET)return send(res,403,{error:"forbidden"});
  const b=await body(req),p=pend.get(key(b.name));if(!p||p.exp<now||p.code!==String(b.code))return send(res,404,{ok:false});
  p.ok=true;verified.set(key(b.name),now);return send(res,200,{ok:true})}
 if(req.method=="GET"&&u.pathname=="/link/status"){const p=pend.get(key(u.searchParams.get("name")));return send(res,200,{verified:!!(p&&p.ok&&p.exp>now&&p.code===u.searchParams.get("code"))})}
 if(req.method=="GET"&&u.pathname=="/link/is-verified"){if(req.headers["x-secret"]!==SECRET)return send(res,403,{error:"forbidden"});return send(res,200,{verified:verified.has(key(u.searchParams.get("name")))})}
 send(res,404,{error:"not found"})
}).listen(PORT,()=>console.log("link server on "+PORT));
