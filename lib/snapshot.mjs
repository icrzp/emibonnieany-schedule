const base="https://prfgfyxlklrqnwrylymn.supabase.co", key="sb_publishable_u21UVJNJ2EFz8saAkWtPHA_YP5k0brG";
async function get(path) {const r=await fetch(base+'/rest/v1/'+path,{headers:{apikey:key,Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Supabase HTTP '+r.status);return r.json();}
async function settings(){const a=await get('schedule_site_settings?select=*&id=eq.1');if(a.length!==1)throw Error('Missing settings');return a[0];}
async function rows(){const all=[];for(let offset=0;;offset+=500){const a=await get('emibonnieany_scheds?select=*&order=%22NO.%22.asc&limit=500&offset='+offset);all.push(...a);if(a.length<500)return all;}}
export async function snapshot(){for(let i=0;i<3;i++){const first=await settings();const data=await rows();const last=await settings();if(String(first.revision)===String(last.revision))return {settings:last,rows:data};}throw Error('Schedule changed during read');}
