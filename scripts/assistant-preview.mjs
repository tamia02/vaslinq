import { createServer } from "node:http";
import { readFileSync, statSync, createReadStream } from "node:fs";
import { join, resolve, sep, extname } from "node:path";
import { parseEnv } from "node:util";
import { Readable } from "node:stream";
import { assistant } from "../server/assistant.mjs";

const root = resolve("out");
const port = Number(process.argv[2] ?? 3199);
const host = "127.0.0.1:" + port;
const types = {html:"text/html; charset=utf-8",css:"text/css",js:"text/javascript",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",webp:"image/webp",woff2:"font/woff2",mp4:"video/mp4",ico:"image/x-icon",xml:"application/xml"};
function config() {
  try { return {...parseEnv(readFileSync(".env.local","utf8")), ...process.env}; }
  catch { return process.env; }
}

createServer(async (req,res) => {
  res.setHeader("Cache-Control","no-store");
  res.setHeader("Permissions-Policy","camera=(), microphone=(self), geolocation=()");
  if(req.headers.host !== host) { res.writeHead(403); res.end(); return; }
  try {
    const url = new URL(req.url, "http://"+host);
    if (url.origin !== "http://"+host) throw Error();
    if (url.pathname === "/api/assistant") {
      const controller = new AbortController();
      res.once("close",()=>controller.abort());
      const request = new Request(url, {
        method:req.method, headers:req.headers, signal:controller.signal,
        ...(req.method==="POST" ? {body:Readable.toWeb(req), duplex:"half"} : {}),
      });
      const result = await assistant(request,config());
      res.writeHead(result.status,Object.fromEntries(result.headers));
      res.end(await result.text());
      return;
    }
    if(!["GET","HEAD"].includes(req.method)) throw Error();
    const name = resolve(root,"."+decodeURIComponent(url.pathname));
    if(name !== root && !name.startsWith(root+sep)) throw Error();
    const file = [name,name+".html",join(name,"index.html")].find(f=>statSync(f,{throwIfNoEntry:false})?.isFile());
    if(!file) throw Error();
    res.setHeader("Content-Type",types[extname(file).slice(1)] || "text/plain");
    if(req.method === "HEAD") return res.end();
    createReadStream(file).on("error",()=>res.destroy()).pipe(res);
  } catch {res.writeHead(404);res.end();}
}).listen(port,"127.0.0.1",()=>console.log("Vaslix preview http://"+host));
