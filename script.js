'use strict';
// All coordinates refer to the untouched 892 × 892 equipped illustration.
// Left / right are from the character's point of view.
const ITEMS = [
 {id:'control',name:'컴플리트 언더컨트롤',part:'드랍 연출',group:'연출·훈장',x:205,y:821,w:35,h:33,note:'화면 왼쪽 아래, 색상 효과와 함께 놓인 드랍 아이템. 원본의 붉은 고리와 청록색 중심 장식을 참고합니다.'},
 {id:'book',name:'저주받은 황의 마도서',alias:'황 적의 마도서',part:'공중 마도서',group:'연출·훈장',x:155,y:379,w:38,h:36,note:'캐릭터 왼쪽 화면에 떠 있는 황금색 책. 펼쳐진 페이지와 표지의 밝은 문양을 유지합니다.'},
 {id:'origin',name:'근원의 속삭임',part:'헤일로',group:'머리·얼굴',x:532,y:165,w:37,h:36,note:'머리 위의 원형 헤일로. 검은 돌출부, 보라색 테두리와 상단의 분홍색 핵을 참고합니다.'},
 {id:'pride',name:'오만의 원죄',part:'오른쪽 눈 (화면 왼쪽)',group:'머리·얼굴',x:419,y:501,w:28,h:29,note:'검은 불꽃 형태의 오른쪽 눈. 원본 PNG 전체가 아닌 검은색과 보라색의 눈 장식을 응용한 모습입니다.'},
 {id:'blood',name:'굶주리는 핏빛 원혼',part:'왼쪽 눈 (화면 오른쪽)',group:'머리·얼굴',x:631,y:501,w:23,h:30,note:'붉은 불꽃 형태의 왼쪽 눈. 원본 PNG의 붉은 핵과 불꽃 실루엣을 활용한 모습입니다.'},
 {id:'oath',name:'죽음의 맹세',part:'머리끈',group:'머리·얼굴',x:807,y:404,w:35,h:39,note:'화면 오른쪽 머리카락 위쪽에 부착한 머리끈 장식. 검은 외곽과 청록색 빛을 참고합니다.'},
 {id:'earring',name:'커맨더 포스 이어링',alias:'커스 포스 이어링',part:'귀고리',group:'머리·얼굴',x:799,y:530,w:35,h:34,note:'머리끈 아래에 매달린 작은 어두운 귀고리. 밝은 황금빛 외곽 장식이 있는 부분을 참고합니다.'},
 {id:'belt',name:'몽환의 벨트',part:'초커',group:'목·상의',x:530,y:620,w:36,h:35,note:'목에 두른 붉은색과 황금색 초커. 손목에 중복 적용된 몽환의 벨트는 작업 대상에서 제외합니다.'},
 {id:'pain',name:'고통의 근원',part:'목걸이',group:'목·상의',x:535,y:680,w:36,h:36,note:'목 아래에 걸린 연두색 해골 펜던트. 원본의 해골과 고리 형태를 참고합니다.'},
 {id:'fear',name:'거대한 공포',part:'오른손목 (화면 왼쪽)',group:'손목',x:445,y:739,w:36,h:36,note:'화면 왼쪽 손목의 어두운 장식. 중앙 보라색 보석이 핵심입니다.'},
 {id:'nightmare',name:'황홀한 악몽',alias:'황홀의 악몽',part:'왼손목 (화면 오른쪽)',group:'손목',x:579,y:775,w:38,h:38,note:'화면 오른쪽 손목 부근의 황금빛 장식. 중복 몽환의 벨트는 포함하지 않습니다.'},
 {id:'badge',name:'창세의 뱃지',alias:'창세의  뱃지',part:'가슴팍',group:'목·상의',x:601,y:706,w:35,h:29,note:'가슴에 붙은 작은 붉은색·보라색 뱃지. 교차된 형태와 중앙 장식을 참고합니다.'},
 {id:'mitra',name:'미트라의 분노 : 도적',alias:'미트라의 분노',part:'견장',group:'목·상의',x:692,y:717,w:32,h:33,note:'화면 오른쪽 어깨의 금색 테두리 장식. 사각형의 문양과 상단 보라색 장식을 참고합니다.'},
 {id:'legacy',name:'불멸의 유산',part:'하단 훈장',group:'연출·훈장',x:543,y:847,w:37,h:38,note:'그림 하단의 황금색 훈장 표현. 제공된 장비 PNG의 황금색 문양을 참조합니다. 상단 칭호는 별도 작업 대상이 아닙니다.'},
 {id:'shirt',name:'에테르넬 시프셔츠',part:'상의',group:'목·상의',x:498,y:780,w:28,h:25,note:'몸통에 적용된 흰색·금색 상의. 원본 캐릭터의 코트 대신 표현된 의상 색상과 디테일을 참고합니다.'}
].map((item,i)=>({...item,number:String(i+1).padStart(2,'0'),src:`assets/items/${item.id}.png`}));
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
class Viewer {
 constructor(el,{asset=false,toolbar,changed}={}){
  this.el=el;this.layer=el.querySelector('.image-layer');this.img=this.layer.querySelector('img');this.asset=asset;this.toolbar=toolbar;this.changed=changed;this.w=0;this.h=0;this.zoom=asset?6:1;this.x=0;this.y=0;this.base=1;this.vw=0;this.vh=0;this.pointers=new Map();
  this.img.addEventListener('load',()=>this.setDimensions(this.img.naturalWidth,this.img.naturalHeight));
  if(this.img.complete&&this.img.naturalWidth)this.setDimensions(this.img.naturalWidth,this.img.naturalHeight);
  new ResizeObserver(()=>this.resize()).observe(el);
  el.addEventListener('wheel',e=>{e.preventDefault();const r=el.getBoundingClientRect();this.step(e.deltaY<0?1:-1,e.clientX-r.left,e.clientY-r.top);},{passive:false});
  el.addEventListener('pointerdown',e=>this.down(e));el.addEventListener('pointermove',e=>this.move(e));['pointerup','pointercancel','lostpointercapture'].forEach(type=>el.addEventListener(type,e=>this.up(e)));
  el.addEventListener('keydown',e=>{if(e.target!==el)return;const keys=['+','=','-','_','0','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'];if(!keys.includes(e.key))return;e.preventDefault();if(e.key==='0')this.reset();else if(['+','='].includes(e.key))this.step(1);else if(['-','_'].includes(e.key))this.step(-1);else{this.x+=e.key==='ArrowLeft'?30:e.key==='ArrowRight'?-30:0;this.y+=e.key==='ArrowUp'?30:e.key==='ArrowDown'?-30:0;this.render();}});
  toolbar?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;switch(b.dataset.action){case'in':this.step(1);break;case'out':this.step(-1);break;case'reset':this.reset();break;case'actual':this.setZoom(1);break;}});
 }
 get scale(){return this.base*this.zoom;}
 setDimensions(w,h){if(!w||!h)return;this.w=w;this.h=h;this.layer.style.width=`${w}px`;this.layer.style.height=`${h}px`;this.reset();}
 measure(){this.vw=this.el.clientWidth;this.vh=this.el.clientHeight;this.base=this.asset?1:Math.min(this.vw/this.w,this.vh/this.h);}
 resize(){if(!this.w||!this.el.clientWidth||!this.el.clientHeight)return;const oldScale=this.scale||1,px=(this.vw/2-this.x)/oldScale,py=(this.vh/2-this.y)/oldScale;this.measure();this.x=this.vw/2-px*this.scale;this.y=this.vh/2-py*this.scale;this.render();}
 reset(){if(!this.w||!this.el.clientWidth||!this.el.clientHeight)return;this.measure();this.zoom=this.asset?6:1;this.x=(this.vw-this.w*this.scale)/2;this.y=(this.vh-this.h*this.scale)/2;this.render();}
 render(){if(!this.w||!this.vw||!this.vh)return;const s=this.scale,sw=this.w*s,sh=this.h*s;
  // Keep small images centered; keep larger images within the visible pan limits.
  this.x=sw<=this.vw?(this.vw-sw)/2:clamp(this.x,this.vw-sw,0);this.y=sh<=this.vh?(this.vh-sh)/2:clamp(this.y,this.vh-sh,0);
  this.layer.style.transform=`translate(${this.asset?Math.round(this.x):this.x}px,${this.asset?Math.round(this.y):this.y}px) scale(${s})`;
  this.layer.style.setProperty('--inverse',String(1/s));
  const value=this.asset?`${this.zoom}×`:`${Math.round(this.zoom*100)}%`;
  if(this.toolbar){this.toolbar.querySelector('output').textContent=value;this.toolbar.querySelector('[data-action=out]').disabled=this.zoom<=1;this.toolbar.querySelector('[data-action=in]').disabled=this.zoom>=(this.asset?32:8);}
  this.changed?.(this.zoom);
 }
 setZoom(z,cx=this.vw/2,cy=this.vh/2){if(!this.w||!this.vw||!this.vh)return;const old=this.scale;const nx=(cx-this.x)/old,ny=(cy-this.y)/old;this.zoom=this.asset?clamp(Math.round(z),1,32):clamp(z,1,8);this.x=cx-nx*this.scale;this.y=cy-ny*this.scale;this.render();}
 step(dir,cx,cy){this.setZoom(this.asset?this.zoom+dir:this.zoom*(dir>0?1.25:0.8),cx,cy);}
 focus(px,py,z=2.2){if(!this.w)return;this.measure();if(!this.vw||!this.vh)return;this.zoom=z;this.x=this.vw/2-px*this.scale;this.y=this.vh/2-py*this.scale;this.render();}
 down(e){if(e.target.closest('button')||e.button!==0&&e.pointerType==='mouse')return;this.el.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});this.el.classList.add('dragging');if(this.pointers.size===2){const [a,b]=this.pointers.values();this.pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),zoom:this.zoom,midX:(a.x+b.x)/2,midY:(a.y+b.y)/2};}}
 move(e){if(!this.pointers.has(e.pointerId))return;const old=this.pointers.get(e.pointerId);this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(this.pointers.size===1){this.x+=e.clientX-old.x;this.y+=e.clientY-old.y;this.render();}else if(this.pointers.size===2&&this.pinch){const[a,b]=this.pointers.values(),d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,r=this.el.getBoundingClientRect();this.setZoom(this.pinch.zoom*d/Math.max(1,this.pinch.distance),this.pinch.midX-r.left,this.pinch.midY-r.top);this.x+=mx-this.pinch.midX;this.y+=my-this.pinch.midY;this.render();this.pinch.midX=mx;this.pinch.midY=my;}}
 up(e){this.pointers.delete(e.pointerId);if(this.pointers.size<2)this.pinch=null;if(!this.pointers.size)this.el.classList.remove('dragging');}
}
const toolbar=name=>document.querySelector(`[data-target="${name}"]`);
const originalViewer=new Viewer($('originalView'),{toolbar:toolbar('original')});
const equippedViewer=new Viewer($('equippedView'),{toolbar:toolbar('equipped')});
const assetViewer=new Viewer($('assetView'),{asset:true,toolbar:toolbar('asset'),changed:z=>{$('pixelScale').value=z;$('scaleValue').textContent=`${z}×`;}});
let selected=ITEMS[0],filter='전체',mode='compare';
const groups=['전체','머리·얼굴','목·상의','손목','연출·훈장'];
function setMode(next){mode=next;$('compareGrid').dataset.mode=next;document.querySelectorAll('[data-mode][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===next)));requestAnimationFrame(()=>{originalViewer.resize();equippedViewer.resize();});}
function choose(item,{scroll=false}={}){selected=item;$('selectedNumber').textContent=item.number;$('selectedPart').textContent=item.part;$('selectedName').textContent=item.name;$('selectedNote').textContent=item.note;$('assetSize').textContent=`${item.w} × ${item.h} px`;$('assetImage').alt=`${item.name} 원본 PNG`;$('aliasRow').hidden=!item.alias;$('selectedAlias').textContent=item.alias||'';$('downloadAsset').href=item.src;$('downloadAsset').download=`${item.alias||item.name}.png`;
 if($('assetImage').getAttribute('src')!==item.src){$('assetImage').src=item.src;assetViewer.setDimensions(item.w,item.h);}else assetViewer.reset();
 document.querySelectorAll('[data-item]').forEach(b=>{const active=b.dataset.item===item.id;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});$('announcement').textContent=`${item.name}, ${item.part} 선택됨`;
 if(scroll&&window.matchMedia('(max-width:900px)').matches)$('inspector').scrollIntoView({behavior:'smooth',block:'nearest'});
}
for(const item of ITEMS){const b=document.createElement('button');b.type='button';b.className='hotspot';b.dataset.item=item.id;b.style.left=`${item.x/892*100}%`;b.style.top=`${item.y/892*100}%`;b.textContent=item.number;b.title=`${item.number}. ${item.part} · ${item.name}`;b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>choose(item));$('hotspots').append(b);}
function renderFilters(){for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));}
for(const group of groups){const b=document.createElement('button');b.type='button';b.textContent=group;b.dataset.filter=group;b.addEventListener('click',()=>{filter=group;renderFilters();renderItems();});$('filters').append(b);}
function renderItems(){const normalize=s=>s.toLowerCase().replace(/\s+/g,'');const q=normalize($('search').value);const visible=ITEMS.filter(i=>(filter==='전체'||filter===i.group)&&normalize([i.name,i.alias||'',i.part,i.group,i.number].join(' ')).includes(q));$('itemGrid').replaceChildren();for(const item of visible){const b=document.createElement('button');b.type='button';b.className='item-card'+(item.id===selected.id?' active':'');b.dataset.item=item.id;b.setAttribute('aria-pressed',String(item.id===selected.id));const icon=document.createElement('span');icon.className='item-icon';const im=document.createElement('img');im.src=item.src;im.alt='';icon.append(im);const txt=document.createElement('span');txt.className='item-text';const small=document.createElement('small');const num=document.createElement('span');num.className='item-no';num.textContent=item.number;small.append(num,document.createTextNode(item.part));const name=document.createElement('strong');name.textContent=item.name;txt.append(small,name);b.append(icon,txt);b.addEventListener('click',()=>choose(item,{scroll:true}));$('itemGrid').append(b);}$('itemCount').textContent=visible.length;$('empty').hidden=visible.length>0;}
$('search').addEventListener('input',renderItems);document.querySelectorAll('[data-mode][aria-pressed]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));$('showMarkers').addEventListener('change',e=>{$('hotspots').hidden=!e.target.checked;});$('pixelScale').addEventListener('input',e=>assetViewer.setZoom(Number(e.target.value)));
function expand(open){document.body.classList.toggle('inspector-open',open);$('expandInspector').textContent=open?'×':'⛶';$('expandInspector').setAttribute('aria-label',open?'장비 뷰어 닫기':'장비 뷰어 크게 보기');$('expandInspector').title=open?'닫기 (Esc)':'장비 뷰어 크게 보기';$('expandInspector').setAttribute('aria-expanded',String(open));requestAnimationFrame(()=>assetViewer.resize());}
$('expandInspector').addEventListener('click',()=>expand(!document.body.classList.contains('inspector-open')));document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false);});
$('locateButton').addEventListener('click',()=>{expand(false);if(mode==='original')setMode('equipped');$('showMarkers').checked=true;$('hotspots').hidden=false;requestAnimationFrame(()=>{equippedViewer.focus(selected.x,selected.y,2.2);$('equippedView').scrollIntoView({behavior:'smooth',block:'nearest'});});});
renderFilters();renderItems();choose(selected);
