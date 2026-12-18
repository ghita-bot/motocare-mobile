const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
function client(fetcher) {
  const state={token:'real-token',user:{id:'1'},logout(){this.token=null;this.user=null;}};
  const cache={};
  const mocks={'@/store/authStore':{useAuthStore:{getState:()=>state}},'./config':{API_BASE_URL:'http://api.test/api/v1'}};
  function load(name){
    if(mocks[name])return mocks[name];
    const file=path.resolve(__dirname,'../src/services',name.replace(/^\.\//,'')+'.ts');
    if(cache[file])return cache[file].exports;
    const module={exports:{}};cache[file]=module;
    const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
    vm.runInNewContext(js,{module,exports:module.exports,require:load,fetch:fetcher,URLSearchParams,AbortController,setTimeout,clearTimeout,console,process},{filename:file});
    return module.exports;
  }
  return {load,state};
}
const json=(data,status=200)=>new Response(JSON.stringify({success:status<400,data}),{status,headers:{'content-type':'application/json'}});
const booking={id:7,booking_code:'MC-TEST',vehicle_id:2,branch_id:3,status:'in_progress',vehicle:{id:2,user_id:1,series:'Honda',model:'Vario',plate_number:'B123QA',year:2024,odometer:1234},branch:{id:3,name:'Jakarta',status:true,opening_time:'08:00:00',closing_time:'17:00:00'},booking_slot:{id:9,slot_date:'2026-12-19T00:00:00.000000Z',start_time:'09:00:00'},booking_services:[{service_id:4,service_name:'Ganti oli',qty:1,price:'75000.00'}],histories:[{status:'waiting',created_at:'2026-12-19T01:00:00Z',description:'Arrived'}],invoice:{id:8,status:'unpaid'},created_at:'2026-12-18T00:00:00Z'};

test('wire adapters preserve numeric IDs, money, branch price and booking state',()=>{
 const {load}=client();const a=load('adapters');
 assert.equal(a.mapVehicle(booking.vehicle).id,'2');assert.equal(a.mapVehicle(booking.vehicle).mileage,1234);
 const service=a.mapService({price:'90000.00',duration_min:45,service:{id:4,name:'Oli',base_price:'75000.00',estimated_duration:30,category:{name:'Perawatan'}}});
 assert.equal(service.price,90000);assert.equal(service.durationMinutes,45);assert.equal(service.category,'Perawatan');
 const b=a.mapBooking(booking);assert.equal(b.status,'WAITING_PAYMENT');assert.equal(b.bookingDate,'2026-12-19');assert.equal(b.bookingTime,'09:00');assert.equal(b.services[0].price,75000);assert.equal(b.statusHistory[0].status,'ARRIVED');
 assert.equal(a.mapBooking({...booking,status:'completed'}).status,'COMPLETED');
});
test('HTTP unwraps Laravel response and fetches all pages',async()=>{
 const calls=[];const {load}=client(async url=>{calls.push(url);return json({data:[{id:calls.length}],current_page:calls.length,last_page:2});});
 const result=await load('http').list('/vehicles');assert.equal(result.length,2);assert.match(calls[1],/page=2/);assert.match(calls[0],/per_page=100/);
});
test('HTTP preserves validation errors and expires rejected token',async()=>{
 const {load,state}=client(async()=>new Response(JSON.stringify({success:false,message:'Invalid',errors:{phone:['Phone already exists.']}}),{status:422}));
 await assert.rejects(load('http').http('/auth/me'),e=>e.message==='Phone already exists.'&&e.status===422);
 const other=client(async()=>json(null,401));await assert.rejects(other.load('http').http('/auth/me'));assert.equal(other.state.token,null);assert.equal(state.token,'real-token');
});
test('network failures report a real API error without dummy fallback',async()=>{
 const {load}=client(async()=>{throw new TypeError('offline');});await assert.rejects(load('vehicleService').vehicleService.list(),e=>e.status===0&&e.message.includes('api.test'));
});
test('registration sends password confirmation and maps customer profile',async()=>{
 let body;const {load}=client(async(url,opts)=>{body=JSON.parse(opts.body);return json({token:'issued',user:{id:1,name:'Test',email:'test@example.test',roles:['customer'],created_at:'2026-12-18'}});});
 const result=await load('authService').authService.register({name:'Test',email:'test@example.test',phone:'08123456789',password:'long-password'});assert.equal(body.password_confirmation,'long-password');assert.equal(result.user.role,'CUSTOMER');assert.equal(result.token,'issued');
});
test('admin credentials are rejected by mobile and newly issued token revoked',async()=>{
 const calls=[];const {load}=client(async(url,opts)=>{calls.push({url,opts});return url.endsWith('/logout')?json(null):json({token:'admin-issued',user:{roles:['branch-admin']}});});
 await assert.rejects(load('authService').authService.login('admin@example.test','password'),e=>e.status===403);assert.equal(calls[1].opts.headers.Authorization,'Bearer admin-issued');
});
test('booking resolves current backend slot and sends transactional API payload',async()=>{
 let sent;const {load}=client(async(url,opts)=>{
  if(url.includes('/availability'))return json([{id:9,start_time:'09:00:00',max_capacity:3,current_capacity:0,remaining_capacity:3}]);
  if(opts.method==='POST'){sent=JSON.parse(opts.body);return json({id:7},201);}return json(booking);
 });
 const result=await load('bookingService').bookingService.create({vehicleId:'2',branchId:'3',serviceIds:['4'],bookingDate:'2026-12-19',bookingTime:'09:00'});
 assert.equal(sent.booking_slot_id,'9');assert.equal(sent.vehicle_id,'2');assert.equal(sent.services[0].service_id,'4');assert.equal(result.bookingCode,'MC-TEST');
});
test('booking cannot submit a disappeared slot',async()=>{
 let posts=0;const {load}=client(async(url,opts)=>{if(opts.method==='POST')posts++;return json([]);});
 await assert.rejects(load('bookingService').bookingService.create({vehicleId:'2',branchId:'3',serviceIds:['4'],bookingDate:'2026-12-19',bookingTime:'09:00'}),e=>e.status===409);assert.equal(posts,0);
});
test('invoice and notifications use backend values; review uses booking endpoint',async()=>{
 const calls=[];const {load}=client(async(url,opts)=>{calls.push({url,opts});return json(null);});const a=load('adapters');
 const inv=a.mapInvoice({id:8,booking_id:7,booking:{...booking},subtotal:'75000.00',discount:'5000.00',grand_total:'70000.00',tax:'0.00',status:'paid',issued_at:'2026-12-19',items:[{description:'Ganti oli',qty:1,unit_price:'75000.00'}],payments:[{payment_method:'qris',paid_at:'2026-12-19T02:00:00Z'}]});
 assert.equal(inv.total,70000);assert.equal(inv.discount,5000);assert.equal(inv.paymentMethod,'QRIS');assert.equal(inv.branchName,'Jakarta');assert.equal(a.mapNotification({id:1,title:'Test',message:'Body',is_read:true}).read,true);
 await load('miscService').reviewService.create({bookingId:'7',rating:5,comment:'Bagus'});assert.match(calls[0].url,/bookings\/7\/review$/);assert.equal(JSON.parse(calls[0].opts.body).rating,5);
});
