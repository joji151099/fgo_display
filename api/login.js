import {pass,sign} from './_auth.js';
export default function h(req,res){
  if(req.method!=='POST')return res.status(405).end();
  if((req.body||{}).password===pass())return res.json({token:sign()});
  res.status(401).json({error:'Password salah'});
}
