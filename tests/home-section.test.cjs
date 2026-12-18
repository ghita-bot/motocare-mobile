const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const ts=require('typescript');
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
const el=React.createElement;
const View=({children,accessibilityRole,accessibilityLabel})=>el('div',{role:accessibilityRole,'aria-label':accessibilityLabel},children);
const Button=({title})=>el('button',null,title);
const mocks={
 'react-native':{View,ScrollView:View,ActivityIndicator:()=>el('span',null,'Updating')},
 '@expo/vector-icons':{Ionicons:()=>null},
 '@/constants/theme':{colors:{}},
 '@/components/ui/AppText':{default:({children})=>el('p',null,children)},
 '@/components/ui/Button':{default:Button},
 '@/components/ui/Card':{default:View},
 '@/components/ui/Glass':{default:View},
 '@/components/ui/SectionHeader':{default:({title,action})=>el('header',null,el('h2',null,title),el(Button,{title:action}))},
};
const moduleState={exports:{}};
const js=ts.transpileModule(fs.readFileSync(path.join(__dirname,'../src/components/home/HomeSection.tsx'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
vm.runInNewContext(js,{module:moduleState,exports:moduleState.exports,require:name=>mocks[name]?{__esModule:true,...mocks[name]}:require(name)});
const HomeSection=moduleState.exports.default;
const render=extra=>renderToStaticMarkup(el(HomeSection,{title:'Kendaraan Saya',action:'Lihat semua',onAction(){},loading:false,refreshing:false,error:null,hasData:false,onRetry(){},icon:'bicycle-outline',emptyTitle:'Belum ada kendaraan',emptyDescription:'Tambahkan motormu',emptyAction:'Tambah kendaraan',onEmptyAction(){},...extra},el('article',null,'Real vehicle card')));

test('initial sections show loading cards rather than bare headings or a false empty state',()=>{
 const html=render({loading:true,horizontal:true,cardWidth:250});assert.match(html,/role="progressbar"/);assert.match(html,/Memuat kendaraan saya/);assert.doesNotMatch(html,/Belum ada kendaraan|Real vehicle card/);
});
test('a genuinely empty vehicle list shows an add-vehicle card',()=>{
 const html=render({});assert.match(html,/Belum ada kendaraan/);assert.match(html,/Tambah kendaraan/);assert.doesNotMatch(html,/Real vehicle card/);
});
test('loaded cards remain visible while refreshing and after a failed update',()=>{
 const refreshing=render({hasData:true,refreshing:true});assert.match(refreshing,/Real vehicle card/);assert.match(refreshing,/Memperbarui data/);
 const failed=render({hasData:true,error:'Offline'});assert.match(failed,/Real vehicle card/);assert.match(failed,/Data terakhir tetap ditampilkan/);assert.match(failed,/Coba lagi/);
});
test('a failed section has its own retry card without showing a false empty result',()=>{
 const html=render({error:'Offline'});assert.match(html,/Data belum dapat dimuat/);assert.match(html,/Coba lagi/);assert.doesNotMatch(html,/Belum ada kendaraan/);
});
