/**
 * AURIX backend scaffold for Cloudflare Workers.
 * SAFE BY DEFAULT: no user data or provider actions are exposed yet.
 * Do not deploy as a production security boundary until authentication,
 * authorization, database migrations, rate limiting and tests are complete.
 */
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    if(request.method==='GET' && url.pathname==='/health') return json({service:'aurix-api',status:'scaffold-only',actionsEnabled:false});
    if(url.pathname.startsWith('/v1/')) return json({error:'NOT_IMPLEMENTED',message:'Authentication and server-side authorization must be configured before any AURIX action is enabled.'},501);
    return json({error:'NOT_FOUND'},404);
  }
};
