const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const ts=require('typescript');
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return {promise,resolve,reject};};

// Small hook host to exercise focus, effect cleanup and async response ordering without a native runtime.
function host(initialFn,initialDeps=[]){
 const slots=[];let cursor=0,effects=[],dirty=false,focused=true,focusSlot;
 let fn=initialFn,deps=initialDeps,result,beforeEffects;
 const auth={token:'account-a'};
 const equal=(a,b)=>a&&b&&a.length===b.length&&a.every((x,i)=>Object.is(x,b[i]));
 const react={
  useState(initial){const i=cursor++;if(!slots[i])slots[i]={value:initial};return [slots[i].value,value=>{slots[i].value=typeof value==='function'?value(slots[i].value):value;dirty=true;}];},
  useRef(initial){const i=cursor++;return slots[i]??(slots[i]={current:initial});},
  useCallback(callback,deps){const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps))slots[i]={value:callback,deps};return slots[i].value;},
  useEffect(callback,deps){const i=cursor++;if(!slots[i]||!equal(slots[i].deps,deps)){const old=slots[i];slots[i]={deps};effects.push(()=>{old?.cleanup?.();slots[i].cleanup=callback();});}},
 };
 const router={useFocusEffect(callback){const i=cursor++;focusSlot=i;if(slots[i]?.callback===callback)return;const old=slots[i];slots[i]={callback};effects.push(()=>{old?.cleanup?.();if(focused)slots[i].cleanup=callback();});}};
 const store=selector=>selector(auth);store.getState=()=>auth;
 const module={exports:{}};
 const source=fs.readFileSync(path.join(__dirname,'../src/hooks/useFetch.ts'),'utf8');
 const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 vm.runInNewContext(js,{module,exports:module.exports,Error,require:name=>({'react':react,'expo-router':router,'@/store/authStore':{useAuthStore:store}}[name])});
 function render(){cursor=0;effects=[];dirty=false;result=module.exports.useFetch(fn,deps);beforeEffects=result;const pending=effects;effects=[];pending.forEach(effect=>effect());}
 function flush(){let renders=0;while(dirty){assert.ok(renders++<20,'hook should settle');render();}}
 render();flush();
 return {get result(){return result;},get beforeEffects(){return beforeEffects;},flush,
  async settle(){await new Promise(setImmediate);flush();},
  blur(){focused=false;slots[focusSlot].cleanup?.();slots[focusSlot].cleanup=undefined;},
  focus(){focused=true;slots[focusSlot].cleanup=slots[focusSlot].callback();flush();},
  update(next={}){if(next.fn)fn=next.fn;if(next.deps)deps=next.deps;if('token'in next)auth.token=next.token;render();const first=beforeEffects;flush();return first;},
 };
}

test('returning to a focused screen retains its cards while refreshing',async()=>{
 const first=deferred(),next=deferred();let calls=0;const h=host(()=>++calls===1?first.promise:next.promise);
 assert.equal(h.result.loading,true);assert.equal(h.result.data,null);first.resolve(['vehicle']);await h.settle();
 h.blur();h.focus();assert.deepEqual(h.result.data,['vehicle']);assert.equal(h.result.loading,false);
 next.resolve(['updated vehicle']);await h.settle();assert.deepEqual(h.result.data,['updated vehicle']);
});
test('a new search or route never displays rows from the previous query',async()=>{
 const h=host(async()=>['Depok'],['Depok']);await h.settle();const next=deferred();
 const first=h.update({deps:['Bogor'],fn:()=>next.promise});assert.equal(first.data,null);assert.equal(first.loading,true);
 next.resolve(['Bogor']);await h.settle();assert.deepEqual(h.result.data,['Bogor']);
});
test('switching accounts hides old cards before effects and ignores late old responses',async()=>{
 const first=deferred(),second=deferred();const h=host(()=>first.promise);
 const immediate=h.update({token:'account-b',fn:()=>second.promise});assert.equal(immediate.data,null);
 second.resolve(['account B vehicle']);await h.settle();first.resolve(['account A vehicle']);await h.settle();assert.deepEqual(h.result.data,['account B vehicle']);
});
test('pull refresh keeps current data and failures expose a retry without deleting it',async()=>{
 let fail=false;const h=host(async()=>{if(fail)throw Error('Offline');return ['service'];});await h.settle();fail=true;
 const refresh=h.result.refetch();h.flush();assert.equal(h.result.refreshing,true);assert.deepEqual(h.result.data,['service']);
 await refresh;await h.settle();assert.equal(h.result.error,'Offline');assert.equal(h.result.refreshing,false);assert.deepEqual(h.result.data,['service']);
});
test('out-of-order refreshes cannot overwrite newer data or their busy state',async()=>{
 const older=deferred(),newer=deferred();let call=0;const h=host(()=>++call===1?Promise.resolve([1]):call===2?older.promise:newer.promise);await h.settle();
 const old=h.result.refetch(),current=h.result.refetch();h.flush();newer.resolve([3]);await current;await h.settle();older.resolve([2]);await old;await h.settle();assert.deepEqual(h.result.data,[3]);assert.equal(h.result.refreshing,false);
});
test('local mutation results are not overwritten by a pending old read',async()=>{
 const next=deferred();let call=0;const h=host(()=>++call===1?Promise.resolve(['pending']):next.promise);await h.settle();
 const request=h.result.refetch();h.result.setData(['cancelled']);h.flush();next.resolve(['pending']);await request;await h.settle();assert.deepEqual(h.result.data,['cancelled']);
});
test('logout clears cards and does not fetch without a token',async()=>{
 let calls=0;const h=host(async()=>{calls++;return ['private vehicle'];});await h.settle();
 const first=h.update({token:null});assert.equal(first.data,null);await h.settle();assert.equal(h.result.data,null);assert.equal(h.result.loading,false);assert.equal(calls,1);
});
