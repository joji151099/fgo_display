import crypto from 'node:crypto';
const secret=()=>process.env.AUTH_SECRET||process.env.ADMIN_PASSWORD||'admin123';
export const pass=()=>process.env.ADMIN_PASSWORD||'admin123';
const mac=x=>crypto.createHmac('sha256',secret()).update(x).digest('hex');
export function sign(){const exp=String(Date.now()+7*864e5);return exp+'.'+mac(exp)}
export function verify(req){
  const [exp,sig]=(req.headers.authorization||'').replace('Bearer ','').split('.');
  if(!exp||!sig||+exp<Date.now())return false;
  const ok=mac(exp);
  return sig.length===ok.length&&crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(ok));
}
