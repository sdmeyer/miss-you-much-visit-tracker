// ===== CONFIG: paste from Supabase > Project Settings > API =====
const SUPABASE_URL = "https://mevdcxltwbssatzspdlj.supabase.co";
const SUPABASE_KEY = "sb_publishable_lbCQ1Z9NYII6EcjL4yxPsg_hMKC9uJI";   // publishable key only, never a secret key or service_role
// =================================================================

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=id=>document.getElementById(id).value;
const PW_KEY="mymm_passcode";
const store=v=>{try{v?localStorage.setItem(PW_KEY,v):localStorage.removeItem(PW_KEY)}catch(e){}};
const stored=()=>{try{return localStorage.getItem(PW_KEY)||""}catch(e){return ""}};
const S={loading:true,tab:"dash",sub:"vol",psub:"vol",editing:null,editingVisit:null,types:[],counts:{},contacts:{},vcontacts:{},user:null,admin:false,unlocked:false,pass:stored(),pwSet:false,vols:[],people:[],vd:{},pd:{},visits:[],admins:[],fv:"",fp:"",ft:"",more:false,days:30,anns:[],annOpen:null};

const IC={
  hist:'<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
  mail:'<rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />',
  phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />',
  cake:'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" /><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" /><path d="M2 21h20" /><path d="M7 8v3" /><path d="M12 8v3" /><path d="M17 8v3" /><path d="M7 4h.01" /><path d="M12 4h.01" /><path d="M17 4h.01" />',
  note:'<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" /><path d="M15 3v4a2 2 0 0 0 2 2h4" />',
  hospital:'<path d="M12 6v4" /><path d="M14 14h-4" /><path d="M14 18h-4" /><path d="M14 8h-4" /><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" /><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" />',
  building:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" /><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" /><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" /><path d="M10 6h4" /><path d="M10 10h4" /><path d="M10 14h4" /><path d="M10 18h4" />',
  house:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  pray:'<path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" /><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" /><path d="m2 15 6 6" /><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />',
  meal:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />',
  basket:'<path d="m15 11-1 9" /><path d="m19 11-4-7" /><path d="M2 11h20" /><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" /><path d="M4.5 15.5h15" /><path d="m5 11 4-7" /><path d="m9 11 1 9" />',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><path d="M9 17h6" /><circle cx="17" cy="17" r="2" />',
  flower:'<path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" /><circle cx="12" cy="8" r="2" /><path d="M12 10v12" /><path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" /><path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" />',
  gift:'<rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13" /><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />',
  church:'<path d="M10 9h4" /><path d="M12 7v5" /><path d="M14 22v-4a2 2 0 0 0-4 0v4" /><path d="M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22" /><path d="m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7" />',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />',
  sun:'<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />',
  back:'<path d="m12 19-7-7 7-7" /><path d="M19 12H5" />',
  chev:'<path d="m9 18 6-6-6-6" />',
  down:'<path d="m6 9 6 6 6-6" />',
  up:'<path d="m18 15-6-6-6 6" />',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />'
};
const THEME_KEY="mymm_theme";
const isDark=()=>{const t=document.documentElement.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches};
const setTheme=t=>{document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem(THEME_KEY,t)}catch(e){}
  const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#0d0d0d":"#f6f6f6"};
const ic=(n,c="")=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const initials=n=>String(n).trim().split(/\s+/).slice(0,2).map(w=>w[0]||"").join("").toUpperCase()||"?";
const ymd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const todayLocal=()=>ymd(new Date());
// Icon for a visit type, chosen by keywords in its name. First match wins; anything else gets a heart.
const TYPE_ICONS=[[/birthday|bday|cake/i,"cake"],[/hospital|surgery|clinic|emergency/i,"hospital"],[/nursing|assisted|rehab|facility/i,"building"],[/\b(home|house)/i,"house"],[/phone|\bcall|\btext\b/i,"phone"],[/pray/i,"pray"],[/\bcard|letter|mail|\bnote/i,"mail"],[/meal|food|lunch|dinner|breakfast|cook|\bbak(e|ing)|casserole/i,"meal"],[/errand|shop|grocer|pick ?up|deliver/i,"basket"],[/\bride\b|\bdrive|transport/i,"car"],[/flower/i,"flower"],[/gift/i,"gift"],[/church|service|worship|communion/i,"church"]];
const typeIcon=n=>{const s=String(n||"");for(const [re,i] of TYPE_ICONS)if(re.test(s))return ic(i,"ti");return ic("heart","ti")};
const typeText=n=>n;
const fmtPhone=s=>{const raw=String(s||"").trim(),d=raw.replace(/\D/g,""),n=d.length===11&&d[0]==="1"?d.slice(1):d;return n.length===10?n.slice(0,3)+"-"+n.slice(3,6)+"-"+n.slice(6):raw};
const typePhone=s=>{if(/[a-z]/i.test(s))return s;let d=s.replace(/\D/g,"");if(d.length>10&&d[0]==="1")d=d.slice(1);d=d.slice(0,10);return d.length>6?d.slice(0,3)+"-"+d.slice(3,6)+"-"+d.slice(6):d.length>3?d.slice(0,3)+"-"+d.slice(3):d};
const dparts=s=>{const x=new Date(s+"T12:00:00");return isNaN(x)?{mon:"",day:s,month:""}:{mon:x.toLocaleString("en-US",{month:"short"}),day:x.getDate(),month:x.toLocaleString("en-US",{month:"long",year:"numeric"})}};

function toast(t,err){
  const el=document.createElement("div");el.className="toast"+(err?" err":"");el.textContent=t;
  document.getElementById("toasts").appendChild(el);setTimeout(()=>el.remove(),err?7000:4000);
}
function ask(title,msg,ok,danger){
  return new Promise(res=>{
    const d=document.getElementById("dlg"),b=document.getElementById("dok");
    document.getElementById("dtitle").textContent=title;document.getElementById("dmsg").textContent=msg;
    b.textContent=ok;b.className="btn "+(danger?"danger-fill":"pri");
    d.returnValue="";d.onclose=()=>res(d.returnValue==="ok");d.showModal();
  });
}

async function load(){
  let admin=false,admins=[],unlocked=false,vols=[],people=[],visits=[],types=[],anns=[],counts={},contacts={},vcontacts={},vd={},pd={},pwSet=false,note=null;
  if(S.user){
    const a=await sb.from("admins").select("email").order("email");
    admins=a.data||[];admin=admins.length>0;
  }
  if(admin){
    const [v,p,vdr,pdr,vis,pw,vt,vc,an]=await Promise.all([
      sb.from("volunteers").select("id,name").order("name"),
      sb.from("people").select("id,name").order("name"),
      sb.from("volunteer_details").select("*"),
      sb.from("person_details").select("*"),
      sb.from("visits").select("*").order("visit_date",{ascending:false}).limit(500),
      sb.rpc("passcode_is_set"),
      sb.from("visit_types").select("id,name"),
      sb.rpc("get_visit_counts",{p:""}),
      sb.from("announcements").select("*").order("ann_date",{ascending:false}).order("created_at",{ascending:false})]);
    vols=v.data||[];people=p.data||[];visits=vis.data||[];pwSet=pw.data===true;types=vt.data||[];counts=vc.data||{};anns=an.data||[];
    (vdr.data||[]).forEach(r=>vd[r.volunteer_id]=r);
    (pdr.data||[]).forEach(r=>pd[r.person_id]=r);
  }else if(S.pass){
    const [l,vis,vc,pc,vcon,an]=await Promise.all([sb.rpc("get_lists",{p:S.pass}),sb.rpc("get_visits",{p:S.pass}),sb.rpc("get_visit_counts",{p:S.pass}),sb.rpc("get_person_contacts",{p:S.pass}),sb.rpc("get_volunteer_contacts",{p:S.pass}),sb.rpc("get_announcements",{p:S.pass})]);
    if(l.error||vis.error){
      if(/Incorrect passcode/i.test((l.error||vis.error).message||"")){S.pass="";store("");note="The passcode has changed. Enter the new one to continue."}
    }else{
      unlocked=true;vols=(l.data&&l.data.volunteers)||[];people=(l.data&&l.data.people)||[];visits=vis.data||[];types=(l.data&&l.data.types)||[];counts=vc.data||{};contacts=pc.data||{};vcontacts=vcon.data||{};anns=an.data||[];
    }
  }
  if(admin){
    Object.keys(pd).forEach(id=>{contacts[id]={phone:pd[id].phone,address:pd[id].address,birthday:pd[id].birthday,comments:pd[id].comments}});
    Object.keys(vd).forEach(id=>{vcontacts[id]={phone:vd[id].phone,email:vd[id].email,address:vd[id].address,birthday:vd[id].birthday,comments:vd[id].comments}});
  }
  types=[...types].sort((a,b)=>a.name.localeCompare(b.name,undefined,{sensitivity:"base"}));
  Object.assign(S,{loading:false,admin,admins,unlocked,vols,people,visits,types,anns,counts,contacts,vcontacts,vd,pd,pwSet});
  render();
  if(note)toast(note,true);
}

function render(){
  const locked=!S.admin&&!S.unlocked;
  const tabs=[];
  if(!locked){tabs.push(["dash","Recent","hist"],["ann","News","megaphone"],["sched","Connect","cal"],["people","People","users"]);if(S.admin)tabs.push(["admin","Admin","shield"])}
  if(S.tab!=="login"&&!locked&&!tabs.some(t=>t[0]===S.tab))S.tab="dash";
  document.body.classList.toggle("hasnav",tabs.length>0);
  document.getElementById("nav").innerHTML=tabs.map(([k,l,i])=>`<button data-t="${k}" class="${S.tab===k?"on":""}" ${S.tab===k?'aria-current="page"':""}>${ic(i)}<span>${l}</span></button>`).join("");
  document.getElementById("status").innerHTML=S.user&&!S.admin&&!S.loading?`<div class="banner">You’re signed in as ${esc(S.user.email)}, but that email isn’t on the admin list. Ask an admin to add it.</div>`:"";
  const foot=[];
  foot.push(S.user?`<span>${esc(S.user.email)}</span><a href="#" id="signout">Sign out</a>`:`<a href="#" id="gologin">Admin sign in</a>`);
  const dark=isDark();
  foot.push(`<a href="#" id="theme" aria-label="Switch to ${dark?"light":"dark"} theme">${ic(dark?"sun":"moon")}${dark?"Light":"Dark"} theme</a>`);
  document.getElementById("foot").innerHTML=foot.join("");
  document.getElementById("main").innerHTML=S.tab==="login"?login():S.loading?skeleton():locked?unlock():S.tab==="sched"?sched():S.tab==="dash"?dash():S.tab==="ann"?announcements():S.tab==="people"?people():admin();
}

function people(){
  const isV=S.psub==="vol",list=isV?S.vols:S.people;
  const seg=`<div class="seg">${[["vol","Volunteers"],["per","People to visit"]].map(([k,l])=>`<button class="btn sm ${S.psub===k?"on":""}" data-psub="${k}">${l}</button>`).join("")}</div>`;
  const empty=isV?"No volunteers yet.":"No one to visit yet.";
  const hint=S.admin?" Add them from the Admin tab.":" An admin can add them.";
  return seg+`<div class="panel flush"><div class="panel-h"><h2>${isV?"Volunteers":"People to visit"} (${list.length})</h2></div>
  ${list.length?list.map(o=>{const n=isV?0:Number(S.counts[o.id])||0,c=(isV?S.vcontacts:S.contacts)[o.id]||{},addr=String(c.address||"").trim(),email=String(c.email||"").trim(),digits=String(c.phone||"").replace(/\D/g,""),bday=fmtBday(c.birthday),notes=String(c.comments||"").trim();
  return `<div class="item people"><span class="av">${esc(initials(o.name))}</span><div class="pname"><b>${esc(o.name)}</b>${n?`<div class="note love">God’s love has been shared ${n} ${n===1?"time":"times"}</div>`:""}`
  +(addr?`<div class="note"><span class="ci" aria-hidden="true">${ic("pin")}</span><a href="https://maps.google.com/?q=${encodeURIComponent(addr)}" target="_blank" rel="noopener">${esc(addr)}</a></div>`:"")
  +(email?`<div class="note"><span class="ci" aria-hidden="true">${ic("mail")}</span><a href="mailto:${esc(email)}">${esc(email)}</a></div>`:"")
  +(digits?`<div class="note"><span class="ci" aria-hidden="true">${ic("phone")}</span><a href="tel:${esc(digits)}">${esc(fmtPhone(c.phone))}</a></div>`:"")
  +(bday?`<div class="note"><span class="ci" aria-hidden="true">${ic("cake")}</span>${esc(bday)}</div>`:"")
  +(notes?`<div class="note"><span class="ci" aria-hidden="true">${ic("note")}</span>${esc(notes)}</div>`:"")
  +`</div></div>`}).join(""):`<div class="empty">${empty}${hint}</div>`}</div>`;
}

const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
function bdayField(id,v){
  const m=/^(\d\d)-(\d\d)$/.exec(v||""),mo=m?+m[1]:0,da=m?+m[2]:0;
  return `<div class="field"><label for="${id}m">Birthday</label><div class="row"><select id="${id}m" aria-label="Birthday month"><option value="">Month</option>${MONTHS.map((n,i)=>`<option value="${i+1}" ${mo===i+1?"selected":""}>${n}</option>`).join("")}</select>
  <select id="${id}d" aria-label="Birthday day"><option value="">Day</option>${Array.from({length:31},(_,i)=>`<option value="${i+1}" ${da===i+1?"selected":""}>${i+1}</option>`).join("")}</select></div></div>`;
}
function bdayVal(id){const m=val(id+"m"),d=val(id+"d");return m&&d?String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0"):null}
function fmtBday(v){const m=/^(\d\d)-(\d\d)$/.exec(v||"");return m&&MONTHS[+m[1]-1]?MONTHS[+m[1]-1]+" "+(+m[2]):""}
function skeleton(){return `<div class="panel" aria-busy="true"><div class="sk" style="width:38%"></div><div class="sk"></div><div class="sk" style="width:72%"></div></div>`}

function login(){return `<div class="panel"><h2>Admin sign in</h2><p class="sum">Enter your admin email and we’ll send you a sign-in link.</p>
<div class="field" style="margin-top:16px"><label for="le">Email</label><input id="le" type="email" autocomplete="email" inputmode="email"></div>
<div class="actions"><button class="btn pri" id="sendlink">Send sign-in link</button><button class="btn quiet" id="cancellogin">Cancel</button></div></div>`}

function unlock(){return `<div class="panel"><div class="lockrow"><span class="av">${ic("lock")}</span><div><h2>Volunteer access</h2>
<p class="sum">Enter the passcode from your ministry leader to see recent visits and connect with someone.</p></div></div>
<div class="field" style="margin-top:18px"><label for="pw">Passcode</label><input id="pw" type="password" autocomplete="current-password"></div>
<div class="actions"><button class="btn pri" id="unlock">Unlock</button></div></div>`}

function sched(){
  const opt=a=>`<option value="">Choose…</option>`+a.map(o=>`<option value="${esc(o.id)}">${esc(o.name)}</option>`).join("");
  const none=!S.vols.length||!S.people.length;
  return `<div class="panel"><h2>Connect</h2>
  ${none?`<div class="banner" style="margin:14px 0 0">An admin needs to add at least one volunteer and one person to visit before you can connect.</div>`:""}
  <div class="field" style="margin-top:16px"><label for="sv">Volunteer</label><select id="sv">${opt(S.vols)}</select></div>
  <div class="field"><label for="sp">Person to visit</label><select id="sp">${opt(S.people)}</select></div>
  ${S.types.length?`<div class="field"><label for="st">Sharing God’s love with</label><select id="st"><option value="">Choose…</option>${S.types.map(o=>`<option value="${esc(o.id)}">${esc(typeText(o.name))}</option>`).join("")}</select></div>`:""}
  <div class="field"><label for="sd">Date</label><input type="date" id="sd" value="${todayLocal()}"></div>
  <div class="field"><label for="sc">Notes</label><textarea id="sc" maxlength="1000" placeholder="Anything worth remembering (optional)"></textarea></div>
  <div class="actions"><button class="btn pri" id="savevisit">Save</button></div></div>`;
}

// Admin editor for one visit. Keeps a removed volunteer, person or type selectable so saving never forces a change.
const withCurrent=(list,id,name)=>(!id||list.some(o=>o.id===id))?list:[...list,{id,name:name||"Removed"}];
function visitEditor(x){
  const vols=withCurrent(S.vols,x.volunteer_id,x.volunteer_name),ppl=withCurrent(S.people,x.person_id,x.person_name);
  const types=x.visit_type&&!S.types.some(t=>t.name===x.visit_type)?[...S.types,{id:x.visit_type,name:x.visit_type}]:S.types;
  const opts=(a,sel,key)=>a.map(o=>{const v=key?o.name:o.id;return `<option value="${esc(v)}" ${v===sel?"selected":""}>${esc(o.name)}</option>`}).join("");
  return `<div class="visit editing"><h3>Edit this visit</h3>
  <div class="field" style="margin-top:0"><label for="evv">Volunteer</label><select id="evv">${opts(vols,x.volunteer_id)}</select></div>
  <div class="field"><label for="evp">Person to visit</label><select id="evp">${opts(ppl,x.person_id)}</select></div>
  ${types.length?`<div class="field"><label for="evt">Sharing God’s love with</label><select id="evt"><option value="">None</option>${types.map(o=>`<option value="${esc(o.name)}" ${o.name===(x.visit_type||"")?"selected":""}>${esc(typeText(o.name))}</option>`).join("")}</select></div>`:""}
  <div class="field"><label for="evd">Date</label><input type="date" id="evd" value="${esc(x.visit_date)}"></div>
  <div class="field"><label for="evn">Notes</label><textarea id="evn" maxlength="1000">${esc(x.comment)}</textarea></div>
  <div class="actions"><button class="btn pri" data-savevisit="${esc(x.id)}">Save changes</button><button class="btn quiet" id="canceledit">Cancel</button></div></div>`;
}

function cutoff(){if(!S.days)return"";const c=new Date();c.setDate(c.getDate()-S.days);return ymd(c)}
function stats(){
  const cut=cutoff();
  const r=S.visits.filter(v=>v.visit_date>=cut);
  return{n:r.length,vols:new Set(r.map(v=>v.volunteer_id||v.volunteer_name)).size,ppl:new Set(r.map(v=>v.person_id||v.person_name)).size};
}
function dash(){
  let v=S.visits;
  const cut=cutoff(),when=S.days?`in the last ${S.days} days`:"so far";
  if(cut)v=v.filter(x=>x.visit_date>=cut);
  if(S.fv)v=v.filter(x=>x.volunteer_id===S.fv);
  if(S.fp)v=v.filter(x=>x.person_id===S.fp);
  if(S.ft)v=v.filter(x=>(x.visit_type||"")===S.ft);
  const s=stats(),plural=(n,a,b)=>n===1?a:b;
  const sum=s.n?`${s.n} ${plural(s.n,"visit","visits")} ${when}. ${s.vols} ${plural(s.vols,"volunteer","volunteers")} reached ${s.ppl} ${plural(s.ppl,"person","people")}.`:`No visits ${when}.`;
  const nf=(S.fv?1:0)+(S.fp?1:0)+(S.ft?1:0);
  const typeOpts=[...new Set([...S.types.map(t=>t.name),...S.visits.map(x=>x.visit_type).filter(Boolean)])].sort((a,b)=>a.localeCompare(b,undefined,{sensitivity:"base"}));
  const opt=(arr,sel)=>`<option value="">Everyone</option>`+arr.map(o=>`<option value="${esc(o.id)}" ${o.id===sel?"selected":""}>${esc(o.name)}</option>`).join("");
  let body="";
  if(!v.length){
    body=(S.fv||S.fp||S.ft)?`<div class="empty">No visits match these filters.<br><button class="btn" id="clearf">Clear filters</button></div>`
      :S.visits.length?`<div class="empty">No visits ${when}.<br><button class="btn" data-days="0">Show all</button></div>`
      :`<div class="empty">No visits yet.<br><button class="btn pri" data-t="sched">Connect</button></div>`;
  }else{
    let last="";
    body=v.map(x=>{
      const d=dparts(x.visit_date),head=d.month!==last?`<div class="month">${esc(d.month)}</div>`:"";last=d.month;
      if(S.admin&&S.editingVisit===x.id)return head+visitEditor(x);
      return head+`<div class="visit"><div class="dchip" aria-hidden="true"><div><i>${esc(d.mon)}</i><b>${esc(d.day)}</b></div></div>
      <div><div class="who"><b>${esc(x.volunteer_name)}</b> shared God’s love with <b>${esc(x.person_name)}</b></div>${x.visit_type||x.comment?`<div class="note">${x.visit_type?`<span class="vtype"><span aria-hidden="true">${typeIcon(x.visit_type)}</span> ${esc(x.visit_type)}</span> `:""}${x.comment?esc(x.comment):""}</div>`:""}</div>
      ${S.admin?`<div class="acts"><button class="btn quiet sm" data-editvisit="${esc(x.id)}" aria-label="Edit this visit" title="Edit">${ic("edit")}</button>
      <button class="btn quiet danger sm" data-delvisit="${esc(x.id)}" aria-label="Delete this visit" title="Delete">${ic("trash")}</button></div>`:"<span></span>"}</div>`;
    }).join("");
  }
  return `<div class="panel flush"><div class="panel-h"><h2>Recent visits</h2><p class="sum">${esc(sum)}</p></div>
  <div class="seg" role="group" aria-label="Time period" style="padding:16px 20px ${S.more?0:16}px;margin:0">${[[30,"30 days"],[60,"60 days"],[90,"90 days"],[0,"All"]].map(([d,l])=>`<button class="btn sm ${S.days===d?"on":""}" data-days="${d}" aria-pressed="${S.days===d}">${l}</button>`).join("")}<button class="btn quiet sm more" data-more aria-expanded="${S.more}" aria-controls="filt">${S.more?"Less":"More"}${!S.more&&nf?` · ${nf}`:""} ${ic(S.more?"up":"down")}</button></div>
  ${S.more?`<div class="filters" id="filt"><div><label for="fp">Person visited</label><select id="fp">${opt(S.people,S.fp)}</select></div>
  <div><label for="ft">Visit type</label><select id="ft"><option value="">Any type</option>${typeOpts.map(n=>`<option value="${esc(n)}" ${n===S.ft?"selected":""}>${esc(n)}</option>`).join("")}</select></div>
  <div><label for="fv">Volunteer</label><select id="fv">${opt(S.vols,S.fv)}</select></div>
  ${nf?`<button class="btn quiet clr" id="clearf">Clear filters</button>`:""}</div>`:""}
  ${body}</div>`;
}

const linkify=s=>esc(s).replace(/(https?:\/\/[^\s<]*[^\s<.,;:!?)\]])/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
const longDate=s=>{const x=new Date(s+"T12:00:00");return isNaN(x)?String(s):x.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})};
function announcements(){
  const open=S.annOpen&&S.anns.find(a=>a.id===S.annOpen);
  if(open)return `<div class="panel">
  <p class="adate" style="margin-top:0">${esc(longDate(open.ann_date))}</p><h2 class="atitle">${esc(open.subject)}</h2>
  ${open.body&&open.body.trim()?`<div class="annbody">${linkify(open.body)}</div>`:`<p class="sum">No further details.</p>`}
  <div class="actions"><button class="btn" data-annback>${ic("back")} All news</button></div></div>`;
  let last="";
  const rows=S.anns.map(a=>{
    const d=dparts(a.ann_date),head=d.month!==last?`<div class="month">${esc(d.month)}</div>`:"";last=d.month;
    return head+`<div class="item ann"><div class="dchip" aria-hidden="true"><div><i>${esc(d.mon)}</i><b>${esc(d.day)}</b></div></div>
    <div><button class="linkbtn" data-ann="${esc(a.id)}">${esc(a.subject)}</button>
    <button class="cta" data-ann="${esc(a.id)}" aria-label="Read news: ${esc(a.subject)}">Read more ${ic("chev")}</button></div></div>`}).join("");
  return `<div class="panel flush"><div class="panel-h"><h2>News</h2></div>${rows||`<div class="empty">No news yet.</div>`}</div>`;
}
function admin(){
  const sub=`<div class="seg">${[["vol","Volunteers"],["per","People to visit"],["ann","News"],["types","Visit types"],["adm","Admins"],["pw","Passcode"]].map(([k,l])=>`<button class="btn sm ${S.sub===k?"on":""}" data-sub="${k}">${l}</button>`).join("")}</div>`;
  if(S.sub==="ann")return sub+`<div class="panel"><h2>Post news</h2>
  <p class="sum">Volunteers see these on the News tab, newest first, grouped by month.</p>
  <div class="field" style="margin-top:16px"><label for="nad">Date</label><input id="nad" type="date" value="${todayLocal()}"></div>
  <div class="field"><label for="nas">Subject</label><input id="nas" maxlength="150" autocomplete="off"></div>
  <div class="field"><label for="nam">Message</label><textarea id="nam" maxlength="10000" style="min-height:160px"></textarea></div>
  <div class="actions"><button class="btn pri" id="addann">Post news</button></div></div>
  <div class="panel flush"><div class="panel-h"><h2>News (${S.anns.length})</h2></div>
  ${S.anns.length?S.anns.map(a=>S.editing===a.id?`<div class="item editing"><h3>Edit news</h3>
  <div class="field" style="margin-top:0"><label for="ead">Date</label><input id="ead" type="date" value="${esc(a.ann_date)}"></div>
  <div class="field"><label for="eas">Subject</label><input id="eas" maxlength="150" autocomplete="off" value="${esc(a.subject)}"></div>
  <div class="field"><label for="eam">Message</label><textarea id="eam" maxlength="10000" style="min-height:160px">${esc(a.body)}</textarea></div>
  <div class="actions"><button class="btn pri" data-saveann="${esc(a.id)}">Save changes</button><button class="btn quiet" id="canceledit">Cancel</button></div></div>`
  :`<div class="item typ"><div><b>${esc(a.subject)}</b><div class="note">${esc(longDate(a.ann_date))}</div></div>
  <div class="acts"><button class="btn quiet sm" data-edit="${esc(a.id)}" aria-label="Edit ${esc(a.subject)}" title="Edit">${ic("edit")}</button>
  <button class="btn quiet danger sm" data-delann="${esc(a.id)}" aria-label="Delete ${esc(a.subject)}" title="Delete">${ic("trash")}</button></div></div>`).join("")
  :`<div class="empty">No news yet.</div>`}</div>`;
  if(S.sub==="types")return sub+`<div class="panel"><h2>Add a visit type</h2>
  <p class="sum">Volunteers choose from these on the Connect form, for example Hospital visit or Phone call.</p>
  <div class="field" style="margin-top:16px"><label for="nt">Name</label><input id="nt" maxlength="80" autocomplete="off"></div>
  <div class="actions"><button class="btn pri" id="addtype">Add visit type</button></div></div>
  <div class="panel flush"><div class="panel-h"><h2>Visit types (${S.types.length})</h2></div>
  ${S.types.length?S.types.map(o=>S.editing===o.id?`<div class="item editing"><h3>Edit visit type</h3>
  <div class="field" style="margin-top:0"><label for="etn">Name</label><input id="etn" maxlength="80" autocomplete="off" value="${esc(o.name)}"></div>
  <div class="actions"><button class="btn pri" data-savetype="${esc(o.id)}">Save changes</button><button class="btn quiet" id="canceledit">Cancel</button></div></div>`
  :`<div class="item typ"><div><b><span aria-hidden="true">${typeIcon(o.name)}</span> ${esc(o.name)}</b></div>
  <div class="acts"><button class="btn quiet sm" data-edit="${esc(o.id)}" aria-label="Edit ${esc(o.name)}" title="Edit">${ic("edit")}</button>
  <button class="btn quiet danger sm" data-deltype="${esc(o.id)}" aria-label="Remove ${esc(o.name)}" title="Remove">${ic("trash")}</button></div></div>`).join("")
  :`<div class="empty">No visit types yet. Until you add one, the “Sharing God’s love with” menu stays hidden on the Connect form.</div>`}</div>`;
  if(S.sub==="pw")return sub+`<div class="panel"><h2>Volunteer passcode</h2>
  <p class="sum">${S.pwSet?"Volunteers enter this passcode to see visits and connect with someone. Changing it asks them to enter the new one.":"No passcode is set yet, so only admins can use the site. Set one to give volunteers access."}</p>
  <div class="field" style="margin-top:16px"><label for="npw">New passcode</label><input id="npw" type="text" autocomplete="off"><p class="hint">Use at least 4 characters. Avoid names and birthdays.</p></div>
  <div class="actions"><button class="btn pri" id="setpw">Save passcode</button></div></div>`;
  if(S.sub==="adm"){
    const me=(S.user.email||"").toLowerCase();
    return sub+`<div class="panel"><h2>Add an admin</h2><p class="sum">They’ll sign in with this email using a link we send them.</p>
    <div class="field" style="margin-top:16px"><label for="nae">Email</label><input id="nae" type="email" inputmode="email"></div>
    <div class="actions"><button class="btn pri" id="addadmin">Add admin</button></div></div>
    <div class="panel flush"><div class="panel-h"><h2>Admins (${S.admins.length})</h2></div>${S.admins.map(a=>`<div class="item"><span class="av">${esc(initials(a.email))}</span>
    <div><b>${esc(a.email)}</b>${a.email===me?`<div class="note">You</div>`:""}</div>
    ${a.email===me?"<span></span>":`<button class="btn quiet danger sm" data-deladmin="${esc(a.email)}" aria-label="Remove admin ${esc(a.email)}">${ic("trash")}</button>`}</div>`).join("")}</div>`;
  }
  const isV=S.sub==="vol",list=isV?S.vols:S.people,det=isV?S.vd:S.pd;
  return sub+`<div class="panel"><h2>${isV?"Add a volunteer":"Add a person to visit"}</h2>
  <div class="field" style="margin-top:16px"><label for="an">Name</label><input id="an" autocomplete="off"></div>
  <div class="row field"><div><label for="ae">Email</label><input id="ae" type="email" inputmode="email"></div><div><label for="ap">Phone</label><input id="ap" type="tel"></div></div>
  <div class="field"><label for="aa">Address</label><input id="aa" autocomplete="off"></div>
  ${bdayField("ab","")}
  <div class="field"><label for="ac">Comments</label><textarea id="ac"></textarea></div>
  <div class="actions"><button class="btn pri" id="addent">${isV?"Add volunteer":"Add person"}</button></div></div>
  <div class="panel flush"><div class="panel-h"><h2>${isV?"Volunteers":"People to visit"} (${list.length})</h2></div>
  ${list.length?list.map(o=>{const p=det[o.id]||{};
  if(S.editing===o.id)return `<div class="item editing"><h3>Edit ${esc(o.name)}</h3>
  <div class="field" style="margin-top:0"><label for="en">Name</label><input id="en" autocomplete="off" value="${esc(o.name)}"></div>
  <div class="row field"><div><label for="ee">Email</label><input id="ee" type="email" inputmode="email" value="${esc(p.email)}"></div><div><label for="ep">Phone</label><input id="ep" type="tel" value="${esc(fmtPhone(p.phone))}"></div></div>
  <div class="field"><label for="ea">Address</label><input id="ea" autocomplete="off" value="${esc(p.address)}"></div>
  ${bdayField("eb",p.birthday)}
  <div class="field"><label for="ec">Comments</label><textarea id="ec">${esc(p.comments)}</textarea></div>
  <div class="actions"><button class="btn pri" data-saveent="${esc(o.id)}">Save changes</button><button class="btn quiet" id="canceledit">Cancel</button></div></div>`;
  const contact=[p.email,fmtPhone(p.phone)].filter(Boolean).map(esc).join(", ");return `<div class="item"><span class="av">${esc(initials(o.name))}</span>
  <div><b>${esc(o.name)}</b>${contact?`<div class="note">${contact}</div>`:""}${p.address?`<div class="note">${esc(p.address)}</div>`:""}${p.birthday?`<div class="note">${ic("cake","ti")} ${esc(fmtBday(p.birthday))}</div>`:""}${p.comments?`<div class="note">${esc(p.comments)}</div>`:""}</div>
  <div class="acts"><button class="btn quiet sm" data-edit="${esc(o.id)}" aria-label="Edit ${esc(o.name)}" title="Edit">${ic("edit")}</button>
  <button class="btn quiet danger sm" data-delent="${esc(o.id)}" aria-label="Remove ${esc(o.name)}" title="Remove">${ic("trash")}</button></div></div>`}).join(""):`<div class="empty">${isV?"No volunteers yet. Add the first one above.":"No one to visit yet. Add the first person above."}</div>`}</div>`;
}

document.addEventListener("click",async e=>{
  if(e.target.id==="sd"&&e.target.showPicker){try{e.target.showPicker()}catch(_){}}
  const a=e.target.closest("a");
  if(a&&a.id==="gologin"){e.preventDefault();S.tab="login";return render()}
  if(a&&a.id==="theme"){e.preventDefault();setTheme(isDark()?"light":"dark");return render()}
  if(a&&a.id==="signout"){e.preventDefault();await sb.auth.signOut();return}
  const t=e.target.closest("button");if(!t)return;
  if(t.id==="cancellogin"){S.tab="dash";return render()}
  if(t.id==="clearf"){S.fv="";S.fp="";S.ft="";return render()}
  if(t.dataset.more!==undefined){S.more=!S.more;return render()}
  if(t.dataset.days!==undefined){S.days=Number(t.dataset.days);return render()}
  if(t.dataset.t){S.tab=t.dataset.t;S.editing=null;S.editingVisit=null;S.annOpen=null;return render()}
  if(t.dataset.ann){S.annOpen=t.dataset.ann;render();return window.scrollTo(0,0)}
  if(t.dataset.annback!==undefined){S.annOpen=null;render();return window.scrollTo(0,0)}
  if(t.dataset.sub){S.sub=t.dataset.sub;S.editing=null;return render()}
  if(t.dataset.edit){S.editing=t.dataset.edit;render();const f=document.getElementById("en")||document.getElementById("etn")||document.getElementById("eas");if(f)f.focus();return}
  if(t.dataset.editvisit){S.editingVisit=t.dataset.editvisit;return render()}
  if(t.id==="canceledit"){S.editing=null;S.editingVisit=null;return render()}
  if(t.dataset.psub){S.psub=t.dataset.psub;return render()}
  try{
    let r;
    if(t.id==="sendlink"){
      const email=val("le").trim().toLowerCase();if(!email)return toast("Enter your email address.",true);
      r=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
      if(r.error)throw r.error;return toast("Check your email for the sign-in link.");
    }
    if(t.id==="unlock"){
      const pw=val("pw");if(!pw)return toast("Enter the passcode.",true);
      r=await sb.rpc("get_lists",{p:pw});
      if(r.error)return toast(/Incorrect passcode/i.test(r.error.message||"")?"That passcode isn’t right. Check it and try again.":"Couldn’t unlock: "+r.error.message,true);
      S.pass=pw;store(pw);return load();
    }
    if(t.id==="savevisit"){
      const v=S.vols.find(x=>x.id===val("sv")),p=S.people.find(x=>x.id===val("sp")),d=val("sd");
      if(!v||!p||!d)return toast("Choose a volunteer, a person and a date.",true);
      const stEl=document.getElementById("st");
      r=await sb.rpc("submit_visit",{p:S.pass||"",v_id:v.id,pe_id:p.id,d,c:val("sc").trim(),t_id:stEl&&stEl.value?stEl.value:null});
      if(r.error)throw r.error;
      S.tab="dash";await load();toast("Saved. Thank you for serving.");
    }else if(t.id==="setpw"){
      const pw=val("npw").trim();if(pw.length<4)return toast("The passcode needs at least 4 characters.",true);
      r=await sb.rpc("set_passcode",{p:pw});if(r.error)throw r.error;
      await load();toast("Passcode saved. Share it with your volunteers.");
    }else if(t.id==="addent"){
      const name=val("an").trim();if(!name)return toast("Enter a name.",true);
      const isV=S.sub==="vol";
      r=await sb.from(isV?"volunteers":"people").insert({name}).select("id").single();
      if(r.error)throw r.error;
      const d=isV?{volunteer_id:r.data.id,address:val("aa").trim()}:{person_id:r.data.id,address:val("aa").trim()};
      Object.assign(d,{email:val("ae").trim(),phone:val("ap").trim(),birthday:bdayVal("ab"),comments:val("ac").trim()});
      r=await sb.from(isV?"volunteer_details":"person_details").insert(d);
      if(r.error)throw r.error;
      await load();toast(name+" added.");
    }else if(t.id==="addann"){
      const d=val("nad"),subject=val("nas").trim();
      if(!d)return toast("Choose a date.",true);if(!subject)return toast("Enter a subject.",true);
      r=await sb.from("announcements").insert({ann_date:d,subject,body:val("nam").trim()});
      if(r.error)throw r.error;
      await load();toast("News posted.");
    }else if(t.dataset.saveann){
      const id=t.dataset.saveann,d=val("ead"),subject=val("eas").trim();
      if(!d)return toast("Choose a date.",true);if(!subject)return toast("Enter a subject.",true);
      r=await sb.from("announcements").update({ann_date:d,subject,body:val("eam").trim()}).eq("id",id);
      if(r.error)throw r.error;
      S.editing=null;await load();toast("Changes saved.");
    }else if(t.dataset.delann){
      const who=S.anns.find(a=>a.id===t.dataset.delann);
      if(!await ask("Delete this news item?",(who?"“"+who.subject+"” is":"It is")+" removed for everyone.","Delete news",true))return;
      r=await sb.from("announcements").delete().eq("id",t.dataset.delann);
      if(r.error)throw r.error;await load();toast("News deleted.");
    }else if(t.id==="addtype"){
      const name=val("nt").trim();if(!name)return toast("Enter a name for the visit type.",true);
      if(S.types.some(o=>o.name.toLowerCase()===name.toLowerCase()))return toast("“"+name+"” is already on the list.",true);
      r=await sb.from("visit_types").insert({name});
      if(r.error)throw r.error;
      await load();toast("“"+name+"” added.");
    }else if(t.dataset.savetype){
      const id=t.dataset.savetype,name=val("etn").trim(),old=S.types.find(o=>o.id===id);
      if(!name)return toast("Enter a name for the visit type.",true);
      if(S.types.some(o=>o.id!==id&&o.name.toLowerCase()===name.toLowerCase()))return toast("“"+name+"” is already on the list.",true);
      r=await sb.from("visit_types").update({name}).eq("id",id);
      if(r.error)throw r.error;
      if(old&&old.name!==name){r=await sb.from("visits").update({visit_type:name}).eq("visit_type",old.name);if(r.error)throw r.error}
      S.editing=null;await load();toast("Changes saved.");
    }else if(t.dataset.deltype){
      const who=S.types.find(o=>o.id===t.dataset.deltype);
      if(!await ask("Remove "+(who?who.name:"this visit type")+"?","Past visits keep this label. It just won’t be offered for new visits.","Remove",true))return;
      r=await sb.from("visit_types").delete().eq("id",t.dataset.deltype);
      if(r.error)throw r.error;await load();toast("Removed.");
    }else if(t.dataset.savevisit){
      const id=t.dataset.savevisit,x=S.visits.find(o=>o.id===id);if(!x)return;
      const vols=withCurrent(S.vols,x.volunteer_id,x.volunteer_name),ppl=withCurrent(S.people,x.person_id,x.person_name);
      const v=vols.find(o=>o.id===val("evv")),p=ppl.find(o=>o.id===val("evp")),d=val("evd"),tEl=document.getElementById("evt");
      if(!v||!p||!d)return toast("Choose a volunteer, a person and a date.",true);
      r=await sb.from("visits").update({volunteer_id:v.id,volunteer_name:v.name,person_id:p.id,person_name:p.name,visit_date:d,visit_type:tEl&&tEl.value?tEl.value:null,comment:val("evn").trim()||null}).eq("id",id);
      if(r.error)throw r.error;
      S.editingVisit=null;await load();toast("Changes saved.");
    }else if(t.dataset.saveent){
      const id=t.dataset.saveent,isV=S.sub==="vol",name=val("en").trim();
      if(!name)return toast("Enter a name.",true);
      const old=(isV?S.vols:S.people).find(x=>x.id===id);
      r=await sb.from(isV?"volunteers":"people").update({name}).eq("id",id);
      if(r.error)throw r.error;
      const d=isV?{volunteer_id:id,address:val("ea").trim()}:{person_id:id,address:val("ea").trim()};
      Object.assign(d,{email:val("ee").trim(),phone:fmtPhone(val("ep")),birthday:bdayVal("eb"),comments:val("ec").trim()});
      r=await sb.from(isV?"volunteer_details":"person_details").upsert(d,{onConflict:isV?"volunteer_id":"person_id"});
      if(r.error)throw r.error;
      if(old&&old.name!==name){
        r=await sb.from("visits").update(isV?{volunteer_name:name}:{person_name:name}).eq(isV?"volunteer_id":"person_id",id);
        if(r.error)throw r.error;
      }
      S.editing=null;await load();toast("Changes saved.");
    }else if(t.dataset.delent){
      const isV=S.sub==="vol",who=(isV?S.vols:S.people).find(x=>x.id===t.dataset.delent);
      if(!await ask("Remove "+(who?who.name:"this entry")+"?","Their past visits stay on the Recent tab.","Remove",true))return;
      r=await sb.from(isV?"volunteers":"people").delete().eq("id",t.dataset.delent);
      if(r.error)throw r.error;await load();toast("Removed.");
    }else if(t.dataset.delvisit){
      if(!await ask("Delete this visit?","The record is removed for everyone.","Delete visit",true))return;
      r=await sb.from("visits").delete().eq("id",t.dataset.delvisit);
      if(r.error)throw r.error;await load();toast("Visit deleted.");
    }else if(t.id==="addadmin"){
      const email=val("nae").trim().toLowerCase();if(!email)return toast("Enter an email address.",true);
      r=await sb.from("admins").insert({email});if(r.error)throw r.error;
      await load();toast(email+" is now an admin.");
    }else if(t.dataset.deladmin){
      if(!await ask("Remove admin access?",t.dataset.deladmin+" will no longer be able to manage the ministry.","Remove admin",true))return;
      r=await sb.from("admins").delete().eq("email",t.dataset.deladmin);
      if(r.error)throw r.error;await load();toast("Admin removed.");
    }
  }catch(err){toast("That didn’t work: "+(err.message||"unknown error")+". Check your connection and try again.",true)}
});
document.addEventListener("change",e=>{
  if(e.target.id==="fv"){S.fv=e.target.value;render()}
  if(e.target.id==="fp"){S.fp=e.target.value;render()}
  if(e.target.id==="ft"){S.ft=e.target.value;render()}
});
document.addEventListener("input",e=>{
  if(e.target.id==="ap"||e.target.id==="ep"){const v=typePhone(e.target.value);if(v!==e.target.value)e.target.value=v}
});
document.addEventListener("keydown",e=>{
  if(e.key!=="Enter")return;
  if(e.target.id==="en"){e.preventDefault();const b=document.querySelector("[data-saveent]");if(b)b.click()}
  if(e.target.id==="etn"){e.preventDefault();const b=document.querySelector("[data-savetype]");if(b)b.click()}
  if(e.target.id==="nt"){e.preventDefault();document.getElementById("addtype").click()}
  if(e.target.id==="pw"){e.preventDefault();document.getElementById("unlock").click()}
  if(e.target.id==="le"){e.preventDefault();document.getElementById("sendlink").click()}
});

sb.auth.onAuthStateChange((_ev,session)=>{
  S.user=session?session.user:null;
  if(S.user&&S.tab==="login")S.tab="dash";
  setTimeout(load,0);
});
render();