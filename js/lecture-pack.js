// Class notes are imported locally. Do not include them in the public bundle or in hsca_* backups.
(function(){
  'use strict';
  const storeKey='van-hsca-lecture-index-v1';
  const format='van-hsca-moc/1';
  const {lessons,plan}=window.HSCA_CLASSES;
  const {links}=window.HSCA_CLASS_LINKS;
  // Availability only. Related lessons are different recordings from the existing catalog.
  const removed={r26:'e43',r27:'e31',r28:'e32',r29:'t16',r30:'t18',r32:'e43',r34:'t24',r36:'e28',r37:'e35',r38:'p28'};
  const pending={p21:'p23',p26:'e34',p27:'p28'};
  const catalog=Object.keys(lessons).filter(id=>id!=='r33'&&!removed[id]&&!pending[id]);
  const selectors=[...Object.keys(plan),'Q12','Q13','Q14','Q18','logic'];
  const codes=Object.keys(lessons).filter(id=>links[id][0]==='sheet'&&!removed[id]);
  const blank=()=>({lessons:{},picks:{},checks:{}});
  const keysMatch=(value,list)=>value&&typeof value==='object'&&!Array.isArray(value)&&
    Object.keys(value).length===list.length&&list.every(k=>Object.prototype.hasOwnProperty.call(value,k));
  const isText=(value,max)=>typeof value==='string'&&value.trim().length>0&&value.length<=max&&!/[<>@]|https?:|[\u0000-\u001f]/i.test(value);
  function requireValid(ok){
    if(!ok)throw new Error('Tệp mốc không khớp với bộ bài học Văn H-SCA.');
  }
  function parse(raw){
    requireValid(typeof raw==='string'&&raw.length<=750000);
    const packet=JSON.parse(raw.replace(/^\uFEFF/,''));
    requireValid(keysMatch(packet,['format','lessons','picks','checks'])&&packet.format===format);
    requireValid(keysMatch(packet.lessons,catalog)&&keysMatch(packet.picks,selectors)&&keysMatch(packet.checks,codes));
    const refs=new Set();
    for(const [id,row] of Object.entries(packet.lessons)){
      requireValid(Array.isArray(row)&&row.length>=2&&row.length<=61&&isText(row[0],180));
      let prev=-1;
      for(let i=1;i<row.length;i++){
        requireValid(Array.isArray(row[i])&&row[i].length===3);
        const [tag,time,text]=row[i];
        requireValid(['k','m','b','l','v'].includes(tag)&&isText(text,800));
        requireValid(typeof time==='string'&&/^(?:\d{1,2}:)?[0-5]?\d:[0-5]\d$/.test(time));
        const seconds=time.split(':').reduce((sum,n)=>sum*60+Number(n),0);
        requireValid(seconds>prev);
        prev=seconds;
        refs.add(id+'.'+i);
      }
    }
    for(const pick of Object.values(packet.picks)){
      requireValid(typeof pick==='string'&&pick.length<1000);
      const list=pick.split(' ');
      requireValid(list.every(ref=>refs.has(ref))&&new Set(list).size===list.length);
    }
    requireValid(Object.values(packet.checks).every(n=>Number.isInteger(n)&&n>=0&&n<=65535));
    return packet;
  }
  let saved=false,first=blank();
  try {
    const raw=localStorage.getItem(storeKey);
    if(raw){first=parse(raw);saved=true;}
  }catch{/* Leave other study data intact if the local copy is unreadable. */}
  function install(raw,remember){
    const packet=parse(raw);
    if(remember){
      try{localStorage.setItem(storeKey,JSON.stringify(packet));saved=true;}
      catch{saved=false;}
    }else{
      if(saved)localStorage.removeItem(storeKey);
      saved=false;
    }
    Object.assign(window.HSCA_CLIPS,packet);
  }
  function clear(){
    if(saved)localStorage.removeItem(storeKey);
    saved=false;
    Object.assign(window.HSCA_CLIPS,blank());
  }
  window.HSCA_CLIPS={...first,removed,pending};
  window.HSCA_CLIP_STORE={parse,install,clear,saved:()=>saved};
})();
