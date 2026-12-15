import {put} from '@vercel/blob';
import {verify} from './_auth.js';
export const config={api:{bodyParser:false}};
export default async function h(req,res){
  if(req.method!=='POST')return res.status(405).end();
  if(!verify(req))return res.status(401).json({error:'unauthorized'});
  if(!process.env.BLOB_READ_WRITE_TOKEN)return res.status(501).json({error:'Vercel Blob is not enabled'});
  try{
    const ch=[];for await(const c of req)ch.push(c);
    const name=String(req.query.name||'img.webp').replace(/[^\w.-]/g,'_');
    const b=await put('fgo-kalsel/img/'+name,Buffer.concat(ch),{access:'public',contentType:req.headers['content-type']||'image/webp',addRandomSuffix:true});
    res.json({url:b.url});
  }catch(e){res.status(500).json({error:e.message})}
}
