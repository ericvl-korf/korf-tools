/* Finds text that a user can see but that never goes through i18n.t / i18n.th (so it stays English in every language).
   Used by build.js. Looks at:
   - markup: text and title / aria-label / placeholder / alt / data-tip attributes without data-i18n
   - script: string literals that end up on the page: HTML that is put together with +, textContent, title, alert() and the
     message functions in SINK_CALLS, and literals handed to i18n.t as a value
   Text that is meant to stay as it is (names, units, file formats) goes in untranslated-ok.txt, one per line. */
const SINK_CALLS=new Set(['flashMsg','hlReelMsg','alert','confirm','prompt','ptMsg']);
const SINK_PROPS=new Set(['textContent','innerText','innerHTML','title','placeholder','alt','ariaLabel']);
const TEXT_ATTR=/\s(title|aria-label|placeholder|alt|data-tip|label)="([^"]*)/g;
const WORD=/[A-Za-zÀ-ÿ]{3}/;
const ENTITY=/&[a-z#0-9]+;/gi;
const CODE=/^\/|^\.[a-z]+$|\w\(|^ *(hidden|checked|selected|disabled|open)$/;   /* paths, file extensions, CSS functions, bare attributes */
const OK=new Set(require('fs').readFileSync(require('path').join(__dirname,'untranslated-ok.txt'),'utf8').split('\n').map(x=>x.trim()).filter(x=>x&&x[0]!=='#'));
/* The visible parts of a piece of HTML; the piece can start or stop in the middle of a tag. */
function visible(s){
  const out=[];let m;TEXT_ATTR.lastIndex=0;
  while((m=TEXT_ATTR.exec(s)))out.push(m[2]);
  if(/<|>/.test(s)){
    let t=s.replace(/<(style|script)[\s\S]*?<\/\1>/g,' ');
    if(!/^[^<]*>/.test(t)||/^[^<>"=]*</.test(t)){/* starts in text */}else t=t.replace(/^[^<]*?>/,'\u0001');
    t=t.replace(/<[^<>]*>/g,'\u0001').replace(/<[^>]*$/,'\u0001');
    out.push(...t.split('\u0001'));
  }
  return out.map(x=>x.replace(ENTITY,' ').trim()).filter(x=>WORD.test(x));
}
function scriptFindings(ast){
  const found=[];const seen=new Set();
  const isI18n=c=>c.type==='MemberExpression'&&c.object.type==='Identifier'&&c.object.name==='i18n';
  const isHtml=s=>/<\/?[a-z][a-z0-9]*[\s>]|<\/?[a-z][a-z0-9]*$/i.test(s);
  /* Literals whose value can become part of the result of this expression */
  function values(n,out){
    if(!n)return out;
    switch(n.type){
      case 'Literal':if(typeof n.value==='string')out.push(n);break;
      case 'TemplateLiteral':n.quasis.forEach(q=>out.push({value:q.value.cooked,loc:q.loc}));n.expressions.forEach(e=>values(e,out));break;
      case 'BinaryExpression':if(n.operator==='+'){values(n.left,out);values(n.right,out);}break;
      case 'ConditionalExpression':values(n.consequent,out);values(n.alternate,out);break;
      case 'LogicalExpression':values(n.left,out);values(n.right,out);break;
      case 'SequenceExpression':values(n.expressions[n.expressions.length-1],out);break;
      case 'AssignmentExpression':values(n.right,out);break;
      case 'CallExpression':if(!isI18n(n.callee)&&n.callee.type==='Identifier'&&(n.callee.name==='esc'||n.callee.name==='String'))n.arguments.forEach(a=>values(a,out));break;
    }
    return out;
  }
  function report(lit,html){
    const key=lit.loc.start.line+':'+lit.loc.start.column;if(seen.has(key))return;
    const texts=isHtml(lit.value)||/["'=]/.test(lit.value)&&/>|<|="/.test(lit.value)?visible(lit.value):(html?(/^[^<>=]*$/.test(lit.value)&&WORD.test(lit.value)?[lit.value.trim()]:visible(lit.value)):(WORD.test(lit.value)?[lit.value.trim()]:[]));
    const real=texts.filter(t=>!CODE.test(t));
    if(real.length){seen.add(key);real.forEach(t=>found.push({text:t,line:lit.loc.start.line}));}
  }
  /* A bare word between two pieces of HTML is text only when the HTML before it ends outside a tag */
  function chain(n){
    const parts=[];(function flat(x){if(x.type==='BinaryExpression'&&x.operator==='+'){flat(x.left);flat(x.right);}else parts.push(x);})(n);
    if(!parts.some(x=>values(x,[]).some(l=>isHtml(l.value))))return;
    let inTag=false;
    parts.forEach(x=>{
      const vs=values(x,[]);
      vs.forEach(l=>{if(/[<>]/.test(l.value))report(l,true);else if(!inTag)report(l,true);else seen.add(l.loc.start.line+':'+l.loc.start.column);});
      if(x.type==='Literal'&&typeof x.value==='string'){const lt=x.value.lastIndexOf('<'),gt=x.value.lastIndexOf('>');if(lt>gt)inTag=true;else if(gt>lt)inTag=false;}
    });
  }
  (function walk(n,parent){
    if(!n||typeof n!=='object')return;
    if(Array.isArray(n))return n.forEach(x=>walk(x,parent));
    if(n.type==='CallExpression'){
      const c=n.callee;
      if(isI18n(c)&&(c.property.name==='asEnglish'))return;   /* exports stay English on purpose */
      if(isI18n(c)&&(c.property.name==='t'||c.property.name==='th')&&n.arguments[1]&&n.arguments[1].type==='ObjectExpression')
        n.arguments[1].properties.forEach(p=>p.value&&values(p.value,[]).forEach(l=>report(l,false)));
      if(c.type==='Identifier'&&SINK_CALLS.has(c.name)&&n.arguments[0])values(n.arguments[0],[]).forEach(l=>report(l,false));
      if(c.type==='Identifier'&&c.name==='addEvent'&&n.arguments[1])values(n.arguments[1],[]).forEach(l=>report(l,false));
      if(c.type==='MemberExpression'&&c.property.name==='setAttribute'&&n.arguments[0]&&/^(title|aria-label|placeholder|alt|aria-valuetext)$/.test(n.arguments[0].value))values(n.arguments[1],[]).forEach(l=>report(l,false));
    }
    if(n.type==='AssignmentExpression'&&n.left.type==='MemberExpression'&&!n.left.computed&&SINK_PROPS.has(n.left.property.name)&&!(n.left.property.name==='innerHTML'&&n.right.type==='BinaryExpression'))values(n.right,[]).forEach(l=>report(l,n.left.property.name==='innerHTML'));
    if(n.type==='BinaryExpression'&&n.operator==='+'&&!(parent&&parent.type==='BinaryExpression'&&parent.operator==='+'))chain(n);
    else if(n.type==='Literal'&&typeof n.value==='string'&&isHtml(n.value)&&!(parent&&parent.type==='BinaryExpression')&&!(parent&&parent.type==='CallExpression'&&isI18n(parent.callee)))report(n,true);
    for(const k in n){if(k==='loc')continue;const v=n[k];if(v&&typeof v==='object')walk(v,n);}
  })(ast,null);
  indirect(ast,l=>{if(/^[^<>=#./_-]*$/.test(l.value)&&/[A-Za-z]{4}/.test(l.value))report(l,false);},isI18n,values);
  return found;
}
/* Text that takes a detour: var word=x?'quarters':'halves'; ... i18n.t('... {word}',{word:word}), or a function that is called
   with a word and shows it. Looks inside one function at a time. */
function indirect(ast,report,isI18n,values){
  const isFn=n=>/^(Function|ArrowFunction)/.test(n.type);
  const shows={};
  function each(n,cb,stop){if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(x=>each(x,cb,stop));if(n.type){if(cb(n)===false)return;}for(const k in n){if(k!=='loc'&&n[k]&&typeof n[k]==='object')each(n[k],cb,stop);}}
  const inner=n=>n&&n.type==='CallExpression'&&n.arguments[0]&&((isI18n(n.callee)&&n.callee.property.name==='html')||n.callee.name==='esc')?inner(n.arguments[0]):n;
  function scope(fn){
    const text=new Set();
    each(fn.body,n=>{if(n!==fn.body&&isFn(n))return n.id?false:undefined;
      if(n.type==='CallExpression'&&isI18n(n.callee)&&/^th?$/.test(n.callee.property.name)&&n.arguments[1]&&n.arguments[1].type==='ObjectExpression')
        n.arguments[1].properties.forEach(p=>{const v=inner(p.value);if(v&&v.type==='Identifier')text.add(v.name);});});
    if(!text.size)return;
    each(fn.body,n=>{if(n!==fn.body&&isFn(n))return n.id?false:undefined;
      if(n.type==='VariableDeclarator'&&n.id.type==='Identifier'&&text.has(n.id.name))values(n.init,[]).forEach(report);
      if(n.type==='AssignmentExpression'&&n.left.type==='Identifier'&&text.has(n.left.name))values(n.right,[]).forEach(report);});
    if(fn.id)fn.params.forEach((p,i)=>{if(p.type==='Identifier'&&text.has(p.name))(shows[fn.id.name]=shows[fn.id.name]||[]).push(i);});
  }
  each(ast,n=>{if(isFn(n))scope(n);});
  /* var done=function(t){msg.textContent=t;}; ... done('Copied.') */
  each(ast,n=>{
    const fn=n.type==='VariableDeclarator'&&n.init&&isFn(n.init)?n.init:n.type==='FunctionDeclaration'?n:null;if(!fn||!n.id)return;
    const ps=fn.params.map(p=>p.name);
    each(fn.body,m=>{if(m.type==='AssignmentExpression'&&m.left.type==='MemberExpression'&&/^(textContent|innerText|title)$/.test(m.left.property.name)&&m.right.type==='Identifier'&&ps.includes(m.right.name))(shows[n.id.name]=shows[n.id.name]||[]).push(ps.indexOf(m.right.name));});
  });
  each(ast,n=>{if(n.type==='CallExpression'&&n.callee.type==='Identifier'&&shows[n.callee.name])shows[n.callee.name].forEach(i=>n.arguments[i]&&values(n.arguments[i],[]).forEach(report));});
}
function markupFindings(html){
  const found=[];const VOID=/^(meta|link|img|input|br|hr|source|area|base|col|embed|track|wbr)$/i;
  const body=html.replace(/<!doctype[^>]*>|<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/g,s=>s.replace(/[^\n]/g,' '));
  const st=[];const re=/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b((?:"[^"]*"|'[^']*'|[^>"'])*)>|[^<]+/g;let m;
  while((m=re.exec(body))){
    const line=body.slice(0,m.index).split('\n').length;
    if(m[2]){
      if(m[1]){for(let i=st.length-1;i>=0;i--)if(st[i].tag===m[2]){st.length=i;break;}continue;}
      const at=m[3],names=((/data-i18n-attrs="([^"]*)"/.exec(at)||[])[1]||'').split(/\s+/);let a;TEXT_ATTR.lastIndex=0;
      while((a=TEXT_ATTR.exec(at)))if(names.indexOf(a[1])<0&&WORD.test(a[2]))found.push({text:a[2],line});
      if(!VOID.test(m[2]))st.push({tag:m[2],ok:/\sdata-i18n(?:-html)?(?=[\s=]|$)/.test(at)});
    }else{
      const t=m[0].replace(ENTITY,' ').replace(/\s+/g,' ').trim();
      if(WORD.test(t)&&!st.some(x=>x.ok))found.push({text:t,line});
    }
  }
  return found;
}
const skip=f=>f.filter(x=>!OK.has(x.text));
module.exports={scriptFindings:a=>skip(scriptFindings(a)),markupFindings:h=>skip(markupFindings(h))};
