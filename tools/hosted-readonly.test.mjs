import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspect} from './hosted-readonly.mjs';
const key='sb_publishable_test_fixture';
const mock=async (url,options)=>{
 assert.ok(url.startsWith('https://sbkcwaseynxrqgzgcayx.supabase.co/'));
 assert.equal(options.method,'GET');assert.equal(options.redirect,'error');
 assert.equal(options.headers.apikey,key);assert.equal(options.headers.Authorization,undefined);
 if(url.includes('/auth/v1/settings'))return {status:200,json:async()=>({external:{email:true},disable_signup:true})};
 if(options.headers['Accept-Profile']==='civil_private')return {status:406,json:async()=>({code:'PGRST106'})};
 return {status:401,json:async()=>({code:'42501'})};
};
test('read-only exact target checks; even success never authorizes release',async()=>{
 const r=await inspect({key,request:mock});assert.equal(r.checks.length,11);assert.equal(r.passed,true);assert.equal(r.hostedAcceptance,false);assert.equal(r.releaseAuthorized,false);assert.ok(!JSON.stringify(r).includes(key));
});
test('wrong key kinds and synthetic build key rejected before network',async()=>{
 for(const bad of ['sb_secret_no','legacy.jwt.key','sb_publishable_civil_build_fixture',undefined])await assert.rejects(inspect({key:bad,request:()=>{throw Error('unexpected request')}}),/publishable key required/);
});
test('unexpected success, missing signup flag, generic errors and schema exposure fail closed',async()=>{
 const r=await inspect({key,request:async(url,opts)=>{
 if(url.includes('/auth/v1/settings'))return {status:200,json:async()=>({external:{email:true}})};
 if(opts.headers['Accept-Profile']==='civil_private')return {status:403,json:async()=>({code:'42501'})};
 if(url.includes('civil_profiles'))return {status:200,json:async()=>[]};
 if(url.includes('civil_cases'))return {status:401,json:async()=>({message:'bad key'})};
 return mock(url,opts);
 }});
 assert.equal(r.passed,false);assert.deepEqual(r.checks.filter(c=>!c.pass).map(c=>c.name),['public-signup-disabled','anonymous-denied:civil_profiles','anonymous-denied:civil_cases','private-schema-not-exposed']);
});
test('network failures are HOLD, not denial evidence',async()=>{
 const r=await inspect({key,request:async()=>{throw Error('network')}});assert.equal(r.passed,false);assert.ok(r.checks.every(c=>!c.pass&&c.status===null));
});
