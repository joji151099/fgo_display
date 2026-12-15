import {put,list} from '@vercel/blob';
import {verify} from './_auth.js';
const KEY='fgo-kalsel/data.json',has=()=>!!process.env.BLOB_READ_WRITE_TOKEN;
export default async function h(req,res){
  try{
    if(req.method==='GET'){
      if(!has())return res.json({data:null,persist:false});
      const {blobs}=await list({prefix:KEY});
      if(!blobs.length)return res.json({data:null,persist:true});
      const r=await fetch(blobs[0].url+'?t='+Date.now());
      return res.json({data:await r.json(),persist:true});
    }
    if(req.method==='PUT'){
      if(!verify(req))return res.status(401).json({error:'unauthorized'});
      if(!has())return res.status(501).json({error:'Vercel Blob is not enabled'});
      await put(KEY,JSON.stringify(req.body),{access:'public',contentType:'application/json',addRandomSuffix:false,allowOverwrite:true,cacheControlMaxAge:60});
      return res.json({ok:true});
    }
    res.status(405).end();
  }catch(e){res.status(500).json({error:e.message})}
}
