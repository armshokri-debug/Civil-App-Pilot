// Read-only, anonymous hosted checks. No signup, mutation, credentials in logs,
// or assertions of authenticated isolation. A failed or missing check is HOLD.
import {pathToFileURL} from 'node:url';
const ORIGIN='https://sbkcwaseynxrqgzgcayx.supabase.co';
const tables=['civil_profiles','civil_expert_skills','civil_cases','civil_case_members','civil_case_events','civil_case_messages','civil_direct_messages'];
export async function inspect({key,request=fetch}={}){
 if(typeof key!=='string'||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)||key==='sb_publishable_civil_build_fixture')throw Error('CIVIL publishable key required');
 const checks=[];
 async function check(name,path,predicate,extra={}){
  let pass=false,status=null;
  try{
   const r=await request(ORIGIN+path,{method:'GET',headers:{apikey:key,accept:'application/json',...extra},redirect:'error',signal:AbortSignal.timeout(15000)});
   status=r.status;
   const data=await r.json();
   pass=predicate(status,data)===true;
  }catch{}
  checks.push({name,pass,status});
 }
 await check('email-provider-enabled','/auth/v1/settings',(s,d)=>s===200&&d.external?.email===true);
 await check('public-signup-disabled','/auth/v1/settings',(s,d)=>s===200&&d.disable_signup===true);
 const denied=(s,d)=>[401,403].includes(s)&&d?.code==='42501';
 for(const table of tables)await check('anonymous-denied:'+table,'/rest/v1/'+table+'?select=*&limit=0',denied);
 await check('anonymous-denied:civil_access','/rest/v1/rpc/civil_access',denied);
 await check('private-schema-not-exposed','/rest/v1/civil_invitations?select=*&limit=0',(s,d)=>s===406&&d?.code==='PGRST106',{'Accept-Profile':'civil_private'});
 return {schemaVersion:1,mode:'read-only-anonymous',checks,passed:checks.every(c=>c.pass),hostedAcceptance:false,releaseAuthorized:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const result=await inspect({key:process.env.CIVIL_PUBLISHABLE_KEY});
  console.log(JSON.stringify(result,null,2));
  if(!result.passed)process.exitCode=1;
 }catch{console.error('HOLD: valid modern CIVIL publishable key required');process.exitCode=1;}
}
