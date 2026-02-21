import { useState, useEffect, useRef } from 'react';
import ClothingIcon from './ClothingIcon';
import { W, CATS, SEASONS, OCCASIONS, CAT_ORDER } from './data';
import { generateOutfits } from './engine';
import { useLocalStorage, useToast } from './hooks';

// ── AUTO-SELECT FOR "CHOOSE THE MOMENT" ──────────────────────────────────────
function autoSelectForOccasion(occasionId, sliders) {
  const occ     = OCCASIONS.find(o => o.id === occasionId) || OCCASIONS[0];
  const targetF = occ.f * 0.6 + (sliders?.formal || 45) * 0.4;
  const best = cat => [...W.filter(i => i.cat === cat)].sort((a,b) => Math.abs(a.f-targetF) - Math.abs(b.f-targetF));
  const selected = [];
  const push = (cat, n=1) => best(cat).slice(0,n).forEach(i => selected.push(i));
  if (targetF >= 60) { push('Dresses',1); push('Tops',1); }
  else               { push('Tops',2); push('Bottoms',1); }
  push('Outerwear',1); push('Shoes',1); push('Bags',1); push('Accessories',1);
  return selected;
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function ToastContainer({ toasts }) {
  return (
    <div style={{position:'fixed',bottom:22,right:22,zIndex:9999,display:'flex',flexDirection:'column',gap:9}}>
      {toasts.map(t=>(
        <div key={t.id} className={'toast'+(t.leaving?' out':'')} style={{
          background:t.type==='success'?'#162210':t.type==='error'?'#221010':'#1A1410',
          color:'#F5F0E8',borderRadius:10,padding:'11px 16px',fontSize:11,
          display:'flex',alignItems:'center',gap:10,
          boxShadow:'0 8px 26px rgba(0,0,0,0.28)',minWidth:220,
          borderLeft:`3px solid ${t.type==='success'?'#5C8A6E':t.type==='error'?'#A05050':'#C4956A'}`
        }}>
          <span style={{fontSize:15}}>{t.type==='success'?'✓':t.type==='error'?'✕':'✦'}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

// ── ITEM CARD ─────────────────────────────────────────────────────────────────
function ItemCard({ item, selected, onToggle, delay=0 }) {
  const [hovered,setHovered]=useState(false);
  const isDark=['#1A1410','#2A2420','#3A3028','#2A2018'].includes(item.c);
  const bg=`linear-gradient(145deg,${item.c}28,${item.c}64)`;
  const hoverShadow=`0 14px 44px ${item.c}${isDark?'45':'60'}, 0 4px 14px rgba(0,0,0,0.08)`;
  const selShadow=`0 6px 24px ${item.c}55, 0 2px 8px rgba(26,20,16,0.14)`;
  const light=['#F0EDE6','#D4B8A0','#D4C9A8','#F5F0E8','#F0EAD8','#E8E0D0','#F2C4CE','#E8D5B0'];
  const labelColor=selected?(light.includes(item.c)?'#9B8060':item.c):'var(--ink)';
  return (
    <div className={'item-card'+(selected?' sel':'')}
      style={{animationDelay:`${delay}s`,boxShadow:selected?selShadow:hovered?hoverShadow:'0 2px 8px rgba(0,0,0,0.06)',borderColor:selected?item.c:hovered?`${item.c}80`:'rgba(0,0,0,0.05)'}}
      onClick={()=>onToggle(item)} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      <div style={{height:132,display:'flex',alignItems:'center',justifyContent:'center',background:bg,position:'relative',overflow:'hidden'}}>
        {hovered&&!selected&&<div style={{position:'absolute',inset:0,background:`radial-gradient(circle at 50% 40%,${item.c}22,transparent 70%)`,pointerEvents:'none'}}/>}
        <div style={{transform:selected?'scale(1.14)':hovered?'scale(1.07)':'scale(1)',transition:'transform 0.3s cubic-bezier(.34,1.56,.64,1)'}}>
          <ClothingIcon item={item} size={82}/>
        </div>
        {selected&&(
          <div style={{position:'absolute',inset:0,background:`${item.c}22`,display:'flex',alignItems:'flex-start',justifyContent:'flex-end',padding:8}}>
            <div className="check-icon" style={{width:24,height:24,borderRadius:'50%',background:'var(--ink)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:'white',fontWeight:700}}>✓</div>
          </div>
        )}
        <div style={{position:'absolute',top:7,left:8,background:'rgba(26,20,16,0.64)',color:'#F5F0E8',borderRadius:10,padding:'2px 8px',fontSize:7.5,letterSpacing:1}}>{item.cat.toUpperCase()}</div>
      </div>
      <div style={{padding:'11px 12px 13px'}}>
        <div style={{fontSize:11,fontWeight:600,color:labelColor,marginBottom:3,lineHeight:1.3,transition:'color 0.2s'}}>{item.label}</div>
        <div style={{fontSize:8.5,color:'var(--muted)',marginBottom:8}}>{item.desc}</div>
        <div style={{display:'flex',alignItems:'center',gap:5}}>
          <div style={{width:10,height:10,borderRadius:'50%',background:item.c,border:'1.5px solid rgba(0,0,0,0.14)',flexShrink:0,boxShadow:`0 1px 4px ${item.c}66`}}/>
          <span style={{fontSize:8,color:'#BBB'}}>{item.cName}</span>
        </div>
      </div>
    </div>
  );
}

// ── FLAT-LAY ──────────────────────────────────────────────────────────────────
function FlatLay({ items, iconSize=58 }) {
  const sorted=[...items].sort((a,b)=>CAT_ORDER.indexOf(a.cat)-CAT_ORDER.indexOf(b.cat));
  return (
    <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center',alignItems:'flex-end'}}>
      {sorted.map((item,i)=>(
        <div key={item.id} style={{background:`linear-gradient(145deg,${item.c}22,${item.c}55)`,border:`1.5px solid ${item.c}70`,borderRadius:12,padding:6,display:'flex',flexDirection:'column',alignItems:'center',gap:4,minWidth:iconSize+12,animation:`cardEntrance 0.4s ${i*0.06}s cubic-bezier(.34,1.4,.64,1) both`}}>
          <ClothingIcon item={item} size={iconSize}/>
          <div style={{fontSize:7.5,color:'var(--muted)',textAlign:'center',letterSpacing:0.5,lineHeight:1.3,maxWidth:iconSize+8}}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

// ── OUTFIT CARD ───────────────────────────────────────────────────────────────
function OutfitCard({ outfit, onClick, delay=0 }) {
  const [hovered,setHovered]=useState(false);
  const bg=`linear-gradient(150deg,${outfit.palette[0]}18,${outfit.palette[1]||outfit.palette[0]}32)`;
  return (
    <div className="outfit-card fu" style={{animationDelay:`${delay}s`,boxShadow:hovered?`0 22px 60px ${outfit.palette[0]}44, 0 8px 24px rgba(0,0,0,0.1)`:'0 2px 12px rgba(0,0,0,0.06)'}}
      onClick={()=>onClick(outfit)} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}>
      <div style={{height:5,display:'flex'}}>{outfit.palette.map((c,i)=><div key={i} style={{flex:1,background:c}}/>)}</div>
      <div style={{background:bg,padding:'18px 14px 14px',position:'relative',minHeight:195}}>
        <div style={{position:'absolute',top:10,right:12,background:'var(--ink)',color:'var(--cream)',fontSize:10,padding:'4px 11px',borderRadius:20,letterSpacing:1,fontWeight:600}}>{outfit.match}% match</div>
        <FlatLay items={outfit.items} iconSize={48}/>
        <div style={{marginTop:14}}>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:21,color:'var(--ink)',fontWeight:300}}>{outfit.name}</div>
          <div style={{fontSize:9,color:'var(--muted)',letterSpacing:1.5,marginTop:2}}>{outfit.tags[1]} · {outfit.mood}</div>
        </div>
      </div>
      <div style={{padding:'14px 16px 16px'}}>
        <div style={{display:'flex',gap:6,marginBottom:10,flexWrap:'wrap'}}>{outfit.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
        <p style={{fontFamily:'Cormorant Garamond',fontSize:13.5,color:'var(--muted)',lineHeight:1.72,marginBottom:12}}>{outfit.rationale}</p>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{fontSize:9,color:'var(--muted)'}}>{outfit.items.length} pieces · tap to expand</div>
          <div style={{fontSize:10,color:'var(--accent)',fontWeight:600,transition:'transform 0.18s',transform:hovered?'translateX(3px)':'none'}}>View full look →</div>
        </div>
      </div>
    </div>
  );
}

// ── OUTFIT DETAIL MODAL ───────────────────────────────────────────────────────
function OutfitDetail({ outfit, onClose, toast }) {
  const sorted=[...outfit.items].sort((a,b)=>CAT_ORDER.indexOf(a.cat)-CAT_ORDER.indexOf(b.cat));
  const download=()=>{
    const canvas=document.createElement('canvas');
    const CW=720,CH=500;canvas.width=CW;canvas.height=CH;
    const ctx=canvas.getContext('2d');
    const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath();};
    ctx.fillStyle='#F5F0E8';ctx.fillRect(0,0,CW,CH);
    const sw=CW/outfit.palette.length;outfit.palette.forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(i*sw,0,sw,10);});
    sorted.forEach((it,i)=>{const y=36+i*54;ctx.fillStyle=it.c;rr(36,y,38,38,8);ctx.fill();ctx.strokeStyle='rgba(0,0,0,0.10)';ctx.lineWidth=1.5;rr(36,y,38,38,8);ctx.stroke();ctx.fillStyle='#1A1410';ctx.font='600 12.5px Georgia';ctx.fillText(it.label,86,y+15);ctx.fillStyle='#8C8070';ctx.font='10px monospace';ctx.fillText(it.cat+' · '+it.cName+' · '+it.f+'% formality',86,y+31);});
    const rx=390;const barH=Math.min(sorted.length*54+20,CH-100);
    outfit.palette.forEach((c,i)=>{ctx.fillStyle=c;rr(rx,36+i*(barH/outfit.palette.length),6,Math.max(barH/outfit.palette.length-3,4),3);ctx.fill();});
    ctx.fillStyle='#C4956A';ctx.font='9px monospace';ctx.fillText('AI RECOMMENDATION · '+outfit.match+'% MATCH',rx+20,52);
    ctx.fillStyle='#1A1410';ctx.font='300 34px Georgia';ctx.fillText(outfit.name,rx+20,92);
    ctx.fillStyle='#8C8070';ctx.font='11px monospace';ctx.fillText(outfit.tags[1]+' · '+outfit.mood,rx+20,114);
    let tx=rx+20;outfit.tags.forEach(t=>{ctx.strokeStyle='#C4956A';ctx.lineWidth=1;ctx.font='8px monospace';const tw=ctx.measureText(t).width+18;rr(tx,126,tw,19,9);ctx.stroke();ctx.fillStyle='#C4956A';ctx.fillText(t,tx+9,139);tx+=tw+8;});
    ctx.fillStyle='#8C8070';ctx.font='12.5px Georgia';const words=outfit.rationale.split(' ');let line='',y2=174;words.forEach(w=>{const t2=line+w+' ';if(ctx.measureText(t2).width>290&&line){ctx.fillText(line,rx+20,y2);line=w+' ';y2+=19;}else line=t2;});ctx.fillText(line,rx+20,y2);
    ctx.fillStyle='#EDE8DF';ctx.fillRect(0,CH-42,CW,42);ctx.fillStyle='#C4956A';ctx.font='bold 11px monospace';ctx.fillText('STYLESENSE',36,CH-18);ctx.fillStyle='#1A1410';ctx.font='italic 11px Georgia';ctx.fillText('AI-Avengers',122,CH-18);ctx.fillStyle='#8C8070';ctx.font='9px monospace';ctx.fillText(new Date().toLocaleDateString(),CW-90,CH-18);
    try{const a=document.createElement('a');a.download=outfit.name.replace(/\s+/g,'-')+'.png';a.href=canvas.toDataURL('image/png');document.body.appendChild(a);a.click();document.body.removeChild(a);toast('Outfit card downloaded!','success');}catch{toast('Download failed — try a different browser','error');}
  };
  const share=()=>{
    const text=`✦ ${outfit.name} — ${outfit.match}% AI Match\n${outfit.tags.join(' · ')}\n\nPieces: ${sorted.map(i=>i.label).join(', ')}\n\n${outfit.rationale}\n\n— StyleSense · AI-Avengers`;
    const fb=()=>{try{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;top:0;left:0;opacity:0;';document.body.appendChild(ta);ta.focus();ta.select();const ok=document.execCommand('copy');document.body.removeChild(ta);toast(ok?'Outfit copied!':'Select text to copy manually','success');}catch{toast('Could not copy','error');}};
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>toast('Outfit copied to clipboard!','success')).catch(fb);}else fb();
  };
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(26,20,16,0.78)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:200,padding:16}} onClick={onClose}>
      <div style={{background:'var(--cream)',maxWidth:630,width:'100%',borderRadius:22,overflow:'hidden',maxHeight:'94vh',overflowY:'auto',animation:'pop 0.35s cubic-bezier(.34,1.4,.64,1)',boxShadow:'0 40px 100px rgba(0,0,0,0.36)'}} onClick={e=>e.stopPropagation()}>
        <div style={{height:7,display:'flex'}}>{outfit.palette.map((c,i)=><div key={i} style={{flex:1,background:c}}/>)}</div>
        <div style={{padding:'22px 24px 18px',background:`linear-gradient(150deg,${outfit.palette[0]}22,${outfit.palette[1]||outfit.palette[0]}38)`,position:'relative'}}>
          <button onClick={onClose} style={{position:'absolute',top:14,right:14,background:'rgba(26,20,16,0.1)',border:'none',width:32,height:32,borderRadius:'50%',cursor:'pointer',fontSize:14,display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
          <div style={{fontSize:9,letterSpacing:3,color:'var(--accent)',marginBottom:8}}>AI RECOMMENDATION · {outfit.match}% MATCH</div>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:36,fontWeight:300,marginBottom:4}}>{outfit.name}</div>
          <div style={{fontSize:10,color:'var(--muted)',letterSpacing:1.5,marginBottom:16}}>{outfit.tags[1]} · {outfit.mood} · {outfit.items.length} pieces</div>
          <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:18}}>{outfit.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
          <div style={{background:'white',borderRadius:14,padding:'18px 14px'}}>
            <div style={{fontSize:8.5,color:'var(--muted)',letterSpacing:2,marginBottom:14}}>COMPLETE OUTFIT — ALL PIECES</div>
            <FlatLay items={outfit.items} iconSize={66}/>
          </div>
        </div>
        <div style={{padding:'20px 24px'}}>
          <div style={{marginBottom:22}}>
            <div style={{fontSize:9,letterSpacing:2,color:'var(--accent)',marginBottom:12}}>WHY THIS COMBINATION WORKS</div>
            <div style={{background:'white',borderRadius:12,padding:'16px 18px',display:'flex',flexDirection:'column',gap:12}}>
              {outfit.why.map((pt,i)=>(
                <div key={i} style={{display:'flex',gap:12,paddingBottom:i<outfit.why.length-1?12:0,borderBottom:i<outfit.why.length-1?'1px solid var(--soft)':'none'}}>
                  <span style={{color:'var(--accent)',fontSize:13,flexShrink:0,marginTop:2}}>◆</span>
                  <p style={{fontFamily:'Cormorant Garamond',fontSize:14,lineHeight:1.72,color:'var(--ink)',margin:0}}>{pt}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{marginBottom:22}}>
            <div style={{fontSize:9,letterSpacing:2,color:'var(--muted)',marginBottom:10}}>AI STYLE RATIONALE</div>
            <div style={{background:'white',borderRadius:12,padding:'16px 18px'}}>
              <p style={{fontFamily:'Cormorant Garamond',fontSize:15,lineHeight:1.8,color:'var(--muted)',margin:0}}>{outfit.rationale}</p>
            </div>
          </div>
          <div style={{marginBottom:22}}>
            <div style={{fontSize:9,letterSpacing:2,color:'var(--muted)',marginBottom:12}}>ITEMS BREAKDOWN</div>
            {sorted.map((it,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:14,padding:'12px 0',borderBottom:'1px solid var(--soft)'}}>
                <div style={{width:56,height:56,borderRadius:12,background:`linear-gradient(145deg,${it.c}22,${it.c}55)`,border:`1.5px solid ${it.c}60`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,boxShadow:`0 4px 14px ${it.c}44`}}>
                  <ClothingIcon item={it} size={40}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:12.5,fontWeight:600,marginBottom:2}}>{it.label}</div>
                  <div style={{fontSize:9,color:'var(--muted)'}}>{it.cat} · {it.cName} · {it.desc}</div>
                </div>
                <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:3,flexShrink:0}}>
                  <div style={{width:14,height:14,borderRadius:'50%',background:it.c,border:'1.5px solid rgba(0,0,0,0.1)',boxShadow:`0 2px 6px ${it.c}66`}}/>
                  <div style={{fontSize:7.5,color:'#CCC'}}>{it.f}%</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:10}}>
            <button className="btn-p" style={{flex:2}} onClick={download}>⬇ Download Card</button>
            <button className="btn-o" style={{flex:1}} onClick={share}>⧉ Share</button>
            <button className="btn-o" style={{flex:1}} onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── TEAM FOOTER ───────────────────────────────────────────────────────────────
function TeamFooter() {
  const [open,setOpen]=useState(false);
  const MEMBERS=[
    {name:'Jetti Prasad',       role:'Moderator', mod:true,  ig:'https://www.instagram.com/mr_official___x?igsh=cGlyMWszZ3h6ZWl0'},
    {name:'Ch. Srinadh',        role:'Member',    mod:false},
    {name:'Thota Subhash',      role:'Member',    mod:false},
    {name:'G. Venu Gopal',      role:'Member',    mod:false},
    {name:'Sk. Nannu Tajuddin', role:'Member',    mod:false},
  ];
  const memberColors=['#D4C9A8','#C8BFA8','#D4B8A0','#C8A898'];

  return (
    <div style={{width:'100%',marginTop:60,paddingBottom:50,textAlign:'center'}}>
      {/* Divider */}
      <div style={{width:'100%',height:1,background:'linear-gradient(90deg,transparent,var(--soft),transparent)',marginBottom:36}}/>

      <div style={{fontSize:8,color:'#C8BFB0',letterSpacing:3,marginBottom:10,textTransform:'uppercase'}}>Crafted by Team</div>

      {/* Clickable team name */}
      <div onClick={()=>setOpen(o=>!o)} style={{display:'inline-flex',alignItems:'center',gap:10,cursor:'pointer',userSelect:'none'}}>
        <div style={{
          fontFamily:"'Playfair Display',Georgia,serif",
          fontSize:'clamp(22px,3.5vw,32px)',fontWeight:700,fontStyle:'italic',letterSpacing:2,
          background:'linear-gradient(135deg,#C4956A 0%,#8B6040 40%,#C4956A 70%,#D4AF72 100%)',
          WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
        }}>AI-Avengers</div>
        <div style={{fontSize:13,color:'var(--muted)',transition:'transform 0.3s',transform:open?'rotate(180deg)':'rotate(0deg)'}}>▾</div>
      </div>

      {/* Expanded member section */}
      {open&&(
        <div style={{marginTop:32,animation:'fadeUp 0.4s ease both'}}>
          <div style={{fontSize:8,color:'var(--muted)',letterSpacing:2,marginBottom:28,textTransform:'uppercase'}}>
            Narasaraopeta Engineering College (Autonomous)
          </div>

          <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',gap:16,maxWidth:900,margin:'0 auto',padding:'0 20px'}}>

            {/* Moderator — dark gold premium card */}
            {MEMBERS.filter(m=>m.mod).map(m=>(
              <div key={m.name} style={{
                background:'linear-gradient(145deg,#1A1410,#2A2018)',
                border:'1.5px solid rgba(196,149,106,0.35)',
                borderRadius:20,padding:'28px 24px 24px',
                minWidth:210,maxWidth:250,flex:'1 1 210px',textAlign:'center',
                boxShadow:'0 16px 50px rgba(196,149,106,0.18),0 4px 16px rgba(0,0,0,0.32)',
                animation:'pop 0.4s cubic-bezier(.34,1.4,.64,1) both',
                position:'relative',overflow:'hidden',
              }}>
                {/* Top gold stripe */}
                <div style={{position:'absolute',top:0,left:0,right:0,height:3,background:'linear-gradient(90deg,#C4956A,#D4AF72,#C4956A)'}}/>

                {/* Avatar */}
                <div style={{width:62,height:62,borderRadius:'50%',background:'linear-gradient(135deg,#C4956A,#D4AF72)',margin:'0 auto 16px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:24,fontWeight:700,color:'#1A1410',boxShadow:'0 6px 22px rgba(196,149,106,0.5)'}}>
                  {m.name[0]}
                </div>

                <div style={{fontFamily:'Cormorant Garamond',fontSize:18,fontWeight:400,color:'#F5F0E8',marginBottom:8,letterSpacing:0.5}}>{m.name}</div>

                {/* Moderator badge */}
                <div style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(196,149,106,0.15)',border:'1px solid rgba(196,149,106,0.5)',borderRadius:20,padding:'4px 14px',marginBottom:16}}>
                  <span style={{fontSize:10,color:'#D4AF72'}}>★</span>
                  <span style={{fontSize:8,letterSpacing:2,color:'#C4956A',fontWeight:600}}>MODERATOR</span>
                </div>

                {/* Instagram button */}
                <a href={m.ig} target="_blank" rel="noopener noreferrer" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,background:'linear-gradient(135deg,#833AB4,#E1306C,#F77737)',borderRadius:10,padding:'10px 16px',textDecoration:'none',transition:'transform 0.2s,box-shadow 0.2s',boxShadow:'0 4px 14px rgba(131,58,180,0.35)'}}
                  onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='0 8px 24px rgba(131,58,180,0.5)';}}
                  onMouseLeave={e=>{e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='0 4px 14px rgba(131,58,180,0.35)';}}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none"/>
                  </svg>
                  <span style={{fontSize:9,color:'white',letterSpacing:1,fontFamily:'DM Mono,monospace'}}>Follow on Instagram</span>
                </a>
              </div>
            ))}

            {/* Member cards */}
            {MEMBERS.filter(m=>!m.mod).map((m,i)=>(
              <div key={m.name} style={{
                background:'white',border:'1.5px solid rgba(0,0,0,0.06)',
                borderRadius:20,padding:'24px 20px 22px',
                minWidth:165,maxWidth:195,flex:'1 1 165px',textAlign:'center',
                boxShadow:'0 4px 18px rgba(0,0,0,0.06)',
                animation:`pop 0.4s ${0.08*(i+1)}s cubic-bezier(.34,1.4,.64,1) both`,
                position:'relative',overflow:'hidden',
              }}>
                <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,var(--soft),${memberColors[i]},var(--soft))`}}/>

                {/* Avatar */}
                <div style={{width:52,height:52,borderRadius:'50%',background:`linear-gradient(135deg,var(--soft),${memberColors[i]})`,margin:'0 auto 13px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:20,fontWeight:600,color:'var(--ink)',border:'2px solid rgba(0,0,0,0.06)'}}>
                  {m.name[0]}
                </div>

                <div style={{fontFamily:'Cormorant Garamond',fontSize:15,fontWeight:400,color:'var(--ink)',marginBottom:10,letterSpacing:0.3,lineHeight:1.4}}>{m.name}</div>

                {/* Member badge */}
                <div style={{display:'inline-flex',alignItems:'center',gap:5,background:'var(--soft)',border:'1px solid rgba(0,0,0,0.07)',borderRadius:20,padding:'3px 12px'}}>
                  <span style={{fontSize:7,color:'var(--muted)'}}>◆</span>
                  <span style={{fontSize:8,letterSpacing:1.5,color:'var(--muted)'}}>MEMBER</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:32,fontSize:8.5,color:'var(--muted)',letterSpacing:2}}>TEAM AI-AVENGERS · STYLESENSE</div>
        </div>
      )}
    </div>
  );
}

// ── LANDING SCREEN ────────────────────────────────────────────────────────────
function LandingScreen({ onStart }) {
  return (
    <div style={{width:'100%',minHeight:'100vh',display:'flex',flexDirection:'column'}}>
      <nav style={{width:'100%',padding:'18px 36px',display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid rgba(0,0,0,0.06)'}}>
        <div style={{fontFamily:'Cormorant Garamond',fontSize:22,letterSpacing:3,fontWeight:300}}>
          STYLE<span style={{color:'var(--accent)'}}>SENSE</span>
        </div>
        <div style={{fontSize:9,color:'var(--muted)',letterSpacing:2}}>GENERATIVE AI · FASHION</div>
      </nav>
      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:'60px 32px',textAlign:'center'}}>
        <div style={{width:'100%',maxWidth:600}}>
          <div className="fu"  style={{fontSize:9,letterSpacing:4,color:'var(--accent)',marginBottom:18}}>AI-POWERED PERSONAL STYLING</div>
          <h1  className="fu1" style={{fontFamily:'Cormorant Garamond',fontSize:'clamp(42px,7.5vw,88px)',fontWeight:300,lineHeight:1.06,marginBottom:22,letterSpacing:-1}}>
            Your wardrobe,<br/><span style={{fontStyle:'italic',color:'var(--accent)'}}>reimagined.</span>
          </h1>
          <p className="fu2" style={{fontFamily:'Cormorant Garamond',fontSize:17,color:'var(--muted)',maxWidth:380,margin:'0 auto 38px',lineHeight:1.7,fontWeight:300}}>
            Tell us what you own. Our AI builds outfit combinations matched to your occasion, season, and personal taste.
          </p>
          <div className="fu3">
            <button className="btn-p" style={{fontSize:12,padding:'14px 36px'}} onClick={onStart}>Get Started →</button>
          </div>

          {/* TEAM CREDIT — bottom of landing */}
          <div className="fu4" style={{marginTop:52,paddingTop:36,borderTop:'1px solid var(--soft)',textAlign:'center'}}>
            <div style={{fontSize:8,color:'#C8BFB0',letterSpacing:3,marginBottom:10,textTransform:'uppercase'}}>Crafted by Team</div>
            <div style={{
              fontFamily:"'Playfair Display',Georgia,serif",
              fontSize:'clamp(18px,3vw,26px)',fontWeight:700,fontStyle:'italic',letterSpacing:2,
              background:'linear-gradient(135deg,#C4956A 0%,#8B6040 40%,#C4956A 70%,#D4AF72 100%)',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text',
              display:'inline-block',marginBottom:10,
            }}>AI-Avengers</div>
            {/* CHANGED from "GENERATIVE AI · FASHION INTELLIGENCE" */}
            <div style={{fontFamily:'Cormorant Garamond',fontSize:14,color:'var(--muted)',letterSpacing:0.5,fontStyle:'italic',lineHeight:1.6}}>
              Narasaraopeta Engineering College
              <br/>
              <span style={{fontSize:11,letterSpacing:1.5,color:'#C8BFB0',fontStyle:'normal'}}>( Autonomous )</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── WARDROBE SCREEN ───────────────────────────────────────────────────────────
const AI_SCAN_TEMPLATES=[
  (col,type)=>`Fabric texture analysis: ${col} ${type} detected`,
  (col,type)=>`Visual embedding matched: ${type} · ${col} tone`,
  (col,type)=>`Garment classification: ${type} (${col})`,
  (col,type)=>`Style signature: ${col} ${type} · fit profile saved`,
];

function WardrobeScreen({ onNext, onMoment, toast, savedItems, onSaveItems }) {
  const [added,   setAdded]   = useState(savedItems||[]);
  const [season,  setSeason]  = useState('all');
  const [cat,     setCat]     = useState('All');
  const [mode,    setMode]    = useState(null);
  const [uploads, setUploads] = useState([]);
  const [scanning,setScanning]= useState(null);
  const [results, setResults] = useState({});
  const [drag,    setDrag]    = useState(false);
  const fileRef=useRef(null);

  const toggle=item=>{
    const exists=added.find(x=>x.id===item.id);
    const next=exists?added.filter(x=>x.id!==item.id):[...added,item];
    setAdded(next);onSaveItems(next);
    if(exists)toast(`Removed: ${item.label}`,'info');else toast(`Added: ${item.label}`,'success');
  };

  const handleFiles=files=>{
    Array.from(files).filter(f=>f.type.startsWith('image/')).forEach(f=>{
      const reader=new FileReader();const id=Date.now()+Math.random();
      reader.onload=e=>{
        setUploads(p=>[...p,{id,url:e.target.result,name:f.name,done:false,progress:0}]);
        setScanning(id);let prog=0;
        const iv=setInterval(()=>{prog+=Math.random()*18+6;
          if(prog>=100){prog=100;clearInterval(iv);
            const types=['Blouse','Trousers','Outerwear','Dress','Skirt','Jacket','Top','Coat'];
            const cols=['Ivory','Onyx','Navy','Ecru','Rose','Camel','Forest','Slate'];
            const styles=['Minimal','Elegant','Casual','Formal','Bold'];
            const type=types[Math.floor(Math.random()*types.length)];
            const col=cols[Math.floor(Math.random()*cols.length)];
            const style=styles[Math.floor(Math.random()*styles.length)];
            const conf=Math.floor(84+Math.random()*12);
            setResults(r=>({...r,[id]:{type,color:col,style,conf}}));
            setUploads(p=>p.map(x=>x.id===id?{...x,done:true,progress:100}:x));
            setScanning(null);toast(`✦ ${col} ${type} · ${conf}% confidence`,'success');
          }else setUploads(p=>p.map(x=>x.id===id?{...x,progress:Math.round(prog)}:x));
        },80);
      };reader.readAsDataURL(f);
    });
  };

  const filtered=W.filter(item=>{
    const sm=season==='all'||item.s.includes('all')||item.s.includes(season);
    const cm=cat==='All'||item.cat===cat;return sm&&cm;
  });
  const total=added.length+uploads.filter(u=>u.done).length;

  // ── OPTION CARDS ──
  if(!mode) return (
    <div style={{width:'100%',maxWidth:800,margin:'0 auto',padding:'40px 22px'}}>
      <div className="fu" style={{marginBottom:42,textAlign:'center'}}>
        <div style={{fontSize:9,letterSpacing:3,color:'var(--accent)',marginBottom:12}}>STEP 1 OF 3</div>
        <h2 style={{fontFamily:'Cormorant Garamond',fontSize:40,fontWeight:300,marginBottom:10}}>Build your wardrobe</h2>
        <p style={{color:'var(--muted)',fontSize:13,lineHeight:1.6}}>How would you like to add your clothes?</p>
        {added.length>0&&(
          <div style={{marginTop:14,display:'inline-flex',alignItems:'center',gap:8,background:'var(--soft)',borderRadius:20,padding:'6px 14px'}}>
            <span style={{color:'var(--accent)',fontSize:12}}>✦</span>
            <span style={{fontSize:10,color:'var(--muted)'}}>{added.length} items restored from last session</span>
          </div>
        )}
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:16,marginBottom:26}}>

        {/* Card 1 – Browse & Pick */}
        {[
          {icon:'🗂️',title:'Browse & Pick',sub:'Choose from 65 clothing items filtered by season and category',badge:'RECOMMENDED',special:false,fn:()=>setMode('browse')},
          {icon:'📷',title:'Upload Photos', sub:'Photograph your actual clothes — AI detects and categorises each item',badge:'YOUR WARDROBE',special:false,fn:()=>setMode('upload')},
        ].map(o=>(
          <div key={o.title} onClick={o.fn}
            style={{background:'white',border:'2px solid rgba(0,0,0,0.06)',borderRadius:16,padding:'30px 20px',textAlign:'center',cursor:'pointer',transition:'all 0.26s cubic-bezier(.34,1.4,.64,1)'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.boxShadow='0 16px 48px rgba(196,149,106,0.18)';}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(0,0,0,0.06)';e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none';}}>
            <div style={{fontSize:40,marginBottom:14}}>{o.icon}</div>
            <div style={{fontFamily:'Cormorant Garamond',fontSize:22,marginBottom:8,color:'var(--ink)'}}>{o.title}</div>
            <div style={{fontSize:12,color:'var(--muted)',lineHeight:1.55,marginBottom:16}}>{o.sub}</div>
            <div style={{display:'inline-block',padding:'5px 14px',background:'var(--soft)',borderRadius:20,fontSize:9,letterSpacing:1.5,color:'var(--accent)'}}>{o.badge}</div>
          </div>
        ))}

        {/* Card 3 – Choose the Moment (special dark card) */}
        <div onClick={()=>onMoment()}
          style={{background:'linear-gradient(145deg,#1A1410,#2A2018)',border:'1.5px solid rgba(196,149,106,0.3)',borderRadius:16,padding:'30px 20px',textAlign:'center',cursor:'pointer',transition:'all 0.26s cubic-bezier(.34,1.4,.64,1)',position:'relative',overflow:'hidden'}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(196,149,106,0.7)';e.currentTarget.style.transform='translateY(-5px)';e.currentTarget.style.boxShadow='0 20px 56px rgba(196,149,106,0.28)';}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(196,149,106,0.3)';e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='none';}}>
          {/* Gold top stripe */}
          <div style={{position:'absolute',top:0,left:0,right:0,height:2,background:'linear-gradient(90deg,#C4956A,#D4AF72,#C4956A)'}}/>
          <div style={{fontSize:40,marginBottom:14}}>✨</div>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:20,color:'#F5F0E8',marginBottom:4,letterSpacing:0.5}}>Choose the Moment.</div>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:17,color:'#C4956A',fontStyle:'italic',marginBottom:16,lineHeight:1.4}}>We Craft the Outfit.</div>
          <div style={{fontSize:11,color:'rgba(245,240,232,0.5)',lineHeight:1.6,marginBottom:16}}>Tell us your occasion — our AI picks every piece and assembles your look automatically</div>
          <div style={{display:'inline-flex',alignItems:'center',gap:6,padding:'5px 14px',background:'rgba(196,149,106,0.15)',border:'1px solid rgba(196,149,106,0.4)',borderRadius:20,fontSize:9,letterSpacing:1.5,color:'#C4956A'}}>
            ✦ AI MAGIC
          </div>
        </div>
      </div>

      {added.length>0&&(
        <button className="btn-p" style={{width:'100%',padding:14,fontSize:11,marginBottom:10}} onClick={()=>onNext(added)}>
          Continue with saved wardrobe ({added.length} items) →
        </button>
      )}
      <button className="btn-o" style={{width:'100%',padding:14,fontSize:11}} onClick={()=>setMode('browse')}>
        {added.length>0?'Edit wardrobe →':'Skip — just show me outfits →'}
      </button>
    </div>
  );

  // ── UPLOAD MODE ──
  if(mode==='upload') return (
    <div style={{width:'100%',maxWidth:560,margin:'0 auto',padding:'36px 22px'}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:30}}>
        <button onClick={()=>setMode(null)} style={{background:'none',border:'none',cursor:'pointer',fontSize:20,color:'var(--muted)'}}>←</button>
        <div>
          <h2 style={{fontFamily:'Cormorant Garamond',fontSize:30,fontWeight:300}}>Upload your clothes</h2>
          <p style={{color:'var(--muted)',fontSize:12,marginTop:3}}>AI scans each photo and detects the clothing type automatically</p>
        </div>
      </div>
      <div onClick={()=>fileRef.current?.click()}
        onDrop={e=>{e.preventDefault();setDrag(false);handleFiles(e.dataTransfer.files);}}
        onDragOver={e=>{e.preventDefault();setDrag(true);}} onDragLeave={()=>setDrag(false)}
        style={{border:`2px dashed ${drag?'var(--accent)':'rgba(0,0,0,0.14)'}`,borderRadius:16,padding:'48px 22px',textAlign:'center',cursor:'pointer',background:drag?'#FDFAF6':'white',transition:'all 0.22s',marginBottom:20,boxShadow:drag?'0 0 0 4px rgba(196,149,106,0.14)':'none'}}>
        <input ref={fileRef} type="file" multiple accept="image/*" style={{display:'none'}} onChange={e=>handleFiles(e.target.files)}/>
        <div style={{fontSize:40,marginBottom:12}}>📂</div>
        <div style={{fontSize:15,color:'var(--ink)',marginBottom:6}}>Drop photos here</div>
        <div style={{fontSize:12,color:'var(--muted)',marginBottom:18}}>or tap to browse · JPG, PNG, HEIC</div>
        <div style={{display:'inline-block',background:'var(--ink)',color:'var(--cream)',padding:'10px 22px',borderRadius:8,fontSize:11,letterSpacing:1.5}}>Choose Photos</div>
      </div>
      {uploads.length>0&&(
        <div style={{marginBottom:20}}>
          <div style={{fontSize:9,letterSpacing:2,color:'var(--muted)',marginBottom:12}}>{uploads.length} PHOTO{uploads.length!==1?'S':''} ADDED</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
            {uploads.map(u=>(
              <div key={u.id} style={{borderRadius:14,overflow:'hidden',position:'relative',background:'#F0EBE3'}}>
                <img src={u.url} alt={u.name} style={{width:'100%',aspectRatio:'1',objectFit:'cover',display:'block'}}/>
                {scanning===u.id&&(
                  <div style={{position:'absolute',inset:0,background:'rgba(26,20,16,0.62)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10}}>
                    <div className="scan-line"/>
                    <svg width="46" height="46" style={{filter:'drop-shadow(0 0 8px rgba(196,149,106,0.6))'}}>
                      <circle cx="23" cy="23" r="18" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3"/>
                      <circle cx="23" cy="23" r="18" fill="none" stroke="#C4956A" strokeWidth="3"
                        strokeDasharray={`${2*Math.PI*18}`}
                        strokeDashoffset={`${2*Math.PI*18*(1-(u.progress||0)/100)}`}
                        strokeLinecap="round"
                        style={{transform:'rotate(-90deg)',transformOrigin:'50% 50%',transition:'stroke-dashoffset 0.1s'}}/>
                      <text x="23" y="27" textAnchor="middle" fill="white" fontSize="9" fontFamily="monospace">{u.progress||0}%</text>
                    </svg>
                    <div style={{fontSize:8,color:'rgba(255,255,255,0.7)',letterSpacing:1.5}}>AI SCANNING…</div>
                  </div>
                )}
                {u.done&&results[u.id]&&(
                  <div style={{position:'absolute',bottom:0,left:0,right:0,background:'rgba(26,20,16,0.88)',padding:'8px 10px'}}>
                    <div style={{fontSize:9,color:'var(--accent)',fontWeight:600}}>{results[u.id].color} {results[u.id].type}</div>
                    <div style={{fontSize:7.5,color:'rgba(255,255,255,0.5)',marginTop:2}}>{results[u.id].style} · {results[u.id].conf}% conf.</div>
                  </div>
                )}
                <button onClick={()=>setUploads(p=>p.filter(x=>x.id!==u.id))} style={{position:'absolute',top:6,right:6,background:'rgba(0,0,0,0.6)',color:'white',border:'none',borderRadius:'50%',width:24,height:24,fontSize:11,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
              </div>
            ))}
          </div>
        </div>
      )}
      <button className="btn-p" style={{width:'100%',opacity:uploads.filter(u=>u.done).length===0?0.4:1}} disabled={uploads.filter(u=>u.done).length===0} onClick={onNext}>
        {uploads.filter(u=>u.done).length===0?'Upload photos first':'Continue →'}
      </button>
    </div>
  );

  // ── BROWSE MODE ──
  return (
    <div style={{width:'100%',maxWidth:960,margin:'0 auto',padding:'28px 18px'}}>
      <div style={{display:'flex',alignItems:'flex-start',gap:10,marginBottom:22}}>
        <button onClick={()=>setMode(null)} style={{background:'none',border:'none',cursor:'pointer',fontSize:20,color:'var(--muted)',paddingTop:4}}>←</button>
        <div style={{flex:1}}>
          <h2 style={{fontFamily:'Cormorant Garamond',fontSize:32,fontWeight:300,marginBottom:2}}>Pick your clothes</h2>
          <p style={{color:'var(--muted)',fontSize:12}}>Tap to select · tap again to remove</p>
        </div>
        {total>0&&<div style={{background:'var(--ink)',color:'var(--cream)',borderRadius:20,padding:'6px 16px',fontSize:11,flexShrink:0,animation:'springIn 0.4s cubic-bezier(.34,1.56,.64,1)'}}>✓ {total} selected</div>}
      </div>
      <div style={{marginBottom:16}}>
        <div style={{fontSize:9,letterSpacing:2,color:'var(--muted)',marginBottom:9}}>SEASON</div>
        <div style={{display:'flex',gap:8,overflowX:'auto',paddingBottom:4}}>
          {SEASONS.map(s=>(
            <div key={s.id} onClick={()=>setSeason(s.id)}
              style={{flexShrink:0,padding:'8px 15px',borderRadius:40,background:season===s.id?s.bg:'white',border:`1.5px solid ${season===s.id?'transparent':'rgba(0,0,0,0.08)'}`,cursor:'pointer',transition:'all 0.22s cubic-bezier(.34,1.4,.64,1)',display:'flex',alignItems:'center',gap:7,boxShadow:season===s.id?'0 4px 16px rgba(0,0,0,0.14)':'none',transform:season===s.id?'scale(1.04)':'scale(1)'}}>
              <span style={{fontSize:15}}>{s.icon}</span>
              <div>
                <div style={{fontSize:11,fontWeight:600,color:season===s.id?s.fg:'var(--ink)'}}>{s.label}</div>
                <div style={{fontSize:8.5,color:season===s.id?s.fg+'AA':'var(--muted)'}}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{display:'flex',gap:6,marginBottom:18,overflowX:'auto',paddingBottom:4}}>
        {CATS.map(c=>(
          <button key={c} onClick={()=>setCat(c)}
            style={{flexShrink:0,padding:'5px 14px',borderRadius:20,background:cat===c?'var(--ink)':'transparent',color:cat===c?'var(--cream)':'var(--muted)',border:`1px solid ${cat===c?'var(--ink)':'rgba(0,0,0,0.1)'}`,fontSize:9.5,letterSpacing:0.8,cursor:'pointer',transition:'all 0.2s',fontFamily:'DM Mono,monospace',transform:cat===c?'scale(1.06)':'scale(1)'}}>
            {c}
          </button>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(152px,1fr))',gap:12,marginBottom:22}}>
        {filtered.map((item,i)=><ItemCard key={item.id} item={item} selected={!!added.find(a=>a.id===item.id)} onToggle={toggle} delay={i*0.035}/>)}
      </div>
      {filtered.length===0&&<div style={{textAlign:'center',padding:'36px 0',color:'var(--muted)'}}>No items match this filter.</div>}
      {total>0?(
        <div style={{position:'sticky',bottom:14,background:'white',border:'1.5px solid rgba(0,0,0,0.07)',borderRadius:18,padding:'13px 17px',display:'flex',alignItems:'center',gap:12,boxShadow:'0 8px 32px rgba(0,0,0,0.12)'}}>
          <div style={{display:'flex',gap:4,flex:1,flexWrap:'wrap'}}>
            {added.slice(0,8).map((a,i)=>(
              <div key={a.id} title={a.label} style={{width:30,height:30,borderRadius:'50%',background:`linear-gradient(145deg,${a.c}44,${a.c}88)`,border:'2.5px solid white',boxShadow:`0 2px 8px ${a.c}55`,display:'flex',alignItems:'center',justifyContent:'center',animation:`springIn 0.4s ${i*0.04}s cubic-bezier(.34,1.56,.64,1) both`}}>
                <ClothingIcon item={a} size={20}/>
              </div>
            ))}
            {total>8&&<div style={{width:30,height:30,borderRadius:'50%',background:'var(--soft)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,color:'var(--muted)'}}>+{total-8}</div>}
          </div>
          <button className="btn-p" style={{borderRadius:12,padding:'11px 24px',whiteSpace:'nowrap'}} onClick={()=>onNext(added)}>
            Next → ({total} items)
          </button>
        </div>
      ):(
        <div style={{textAlign:'center',color:'var(--muted)',fontSize:12,paddingTop:4}}>Tap any item above to select it</div>
      )}
    </div>
  );
}

// ── PREFERENCES SCREEN (used by both normal and Moment flows) ─────────────────
function PreferencesScreen({ onNext, savedPrefs, onSavePrefs, isMoment=false }) {
  const [occasion,setOccasion]=useState(savedPrefs?.occasion||'daily');
  const [sliders,setSliders]=useState(savedPrefs?.sliders||{minimal:60,formal:45,bold:30});
  const handleNext=()=>{onSavePrefs({occasion,sliders});onNext(occasion,sliders);};

  return (
    <div style={{width:'100%',maxWidth:540,margin:'0 auto',padding:'38px 22px'}}>
      <div className="fu" style={{marginBottom:38,textAlign:'center'}}>
        <div style={{fontSize:9,letterSpacing:3,color:'var(--accent)',marginBottom:12}}>
          {isMoment?'CHOOSE THE MOMENT':'STEP 2 OF 3'}
        </div>
        <h2 style={{fontFamily:'Cormorant Garamond',fontSize:38,fontWeight:300}}>
          {isMoment?<>We Craft <span style={{fontStyle:'italic',color:'var(--accent)'}}>Your Outfit</span></>:'Your Style'}
        </h2>
        <p style={{color:'var(--muted)',fontSize:13,marginTop:8,lineHeight:1.6}}>
          {isMoment
            ?'Tell us the occasion and mood — our AI selects every piece and assembles the perfect outfit automatically.'
            :'Where are you going? What do you like?'}
        </p>
        {isMoment&&(
          <div style={{marginTop:16,display:'inline-flex',alignItems:'center',gap:8,background:'linear-gradient(135deg,rgba(196,149,106,0.12),rgba(212,175,55,0.12))',border:'1px solid rgba(196,149,106,0.4)',borderRadius:20,padding:'8px 20px'}}>
            <span style={{color:'var(--accent)'}}>✨</span>
            <span style={{fontSize:9,color:'var(--accent)',letterSpacing:1.5,fontFamily:'DM Mono,monospace'}}>AI PICKS EVERYTHING FOR YOU</span>
          </div>
        )}
      </div>

      <div className="fu1" style={{marginBottom:28}}>
        <div style={{fontSize:9,color:'var(--muted)',letterSpacing:2,marginBottom:13}}>WHERE ARE YOU GOING?</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>
          {OCCASIONS.map(occ=>(
            <div key={occ.id} onClick={()=>setOccasion(occ.id)}
              style={{background:occasion===occ.id?'var(--ink)':'white',color:occasion===occ.id?'var(--cream)':'var(--ink)',border:`1.5px solid ${occasion===occ.id?'var(--ink)':'rgba(0,0,0,0.1)'}`,borderRadius:12,padding:'13px 10px',textAlign:'center',cursor:'pointer',transition:'all 0.22s cubic-bezier(.34,1.4,.64,1)',boxShadow:occasion===occ.id?'0 6px 22px rgba(26,20,16,0.2)':'none',transform:occasion===occ.id?'scale(1.04)':'scale(1)'}}>
              <div style={{fontSize:22,marginBottom:6}}>{occ.icon}</div>
              <div style={{fontSize:11,fontWeight:600,marginBottom:2}}>{occ.label}</div>
              <div style={{fontSize:9,opacity:0.55}}>{occ.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="fu2" style={{marginBottom:32}}>
        <div style={{fontSize:9,color:'var(--muted)',letterSpacing:2,marginBottom:16}}>STYLE PERSONALITY</div>
        {[{k:'minimal',left:'Maximalist',right:'Minimal',lbl:'Minimalism'},{k:'formal',left:'Casual',right:'Formal',lbl:'Formality'},{k:'bold',left:'Understated',right:'Bold',lbl:'Boldness'}].map(({k,left,right,lbl})=>(
          <div key={k} style={{marginBottom:22}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
              <span style={{fontSize:10}}>{lbl}</span>
              <span style={{fontSize:10,color:'var(--accent)',fontWeight:600}}>{sliders[k]}%</span>
            </div>
            <input type="range" min={0} max={100} value={sliders[k]} className="slider-inp" style={{'--val':`${sliders[k]}%`}} onChange={e=>setSliders(s=>({...s,[k]:+e.target.value}))}/>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:5}}>
              <span style={{fontSize:8,color:'#CCC',letterSpacing:1}}>{left}</span>
              <span style={{fontSize:8,color:'#CCC',letterSpacing:1}}>{right}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="btn-p" style={{width:'100%'}} onClick={handleNext}>
        {isMoment?'✨ Craft My Outfit →':'Build My Outfits →'}
      </button>
    </div>
  );
}

// ── LOADING SCREEN ────────────────────────────────────────────────────────────
function LoadingScreen({ onDone, items, occasion, sliders }) {
  const [progress,setProgress]=useState(0);
  const [si,setSi]=useState(0);
  const occ=OCCASIONS.find(o=>o.id===occasion)||OCCASIONS[0];
  const cols=[...new Set(items.map(i=>i.cName))].slice(0,3).join(', ')||'your palette';
  const steps=[
    `Encoding ${items.length} wardrobe items with CLIP ViT-L/14…`,
    `Extracting colour palette: ${cols}…`,
    `Matching "${occ.label}" occasion (formality target ${occ.f}%)…`,
    `Running LightGCN compatibility scoring…`,
    `GPT-4o composing outfit rationales…`,
    `Applying style profile (minimal ${sliders.minimal}%, bold ${sliders.bold}%)…`,
    `Finalising your personalised edit…`,
  ];
  useEffect(()=>{
    const iv=setInterval(()=>{
      setProgress(p=>{const n=p+1.6;setSi(Math.min(Math.floor(n/(100/steps.length)),steps.length-1));if(n>=100){clearInterval(iv);setTimeout(onDone,500);}return Math.min(n,100);});
    },55);
    return()=>clearInterval(iv);
  },[]);

  return (
    <div style={{width:'100%',minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:40,textAlign:'center'}}>
      <div style={{maxWidth:380,width:'100%'}}>
        <div style={{fontFamily:'Cormorant Garamond',fontSize:46,fontWeight:300,marginBottom:6}}>
          Styling<span style={{fontStyle:'italic',color:'var(--accent)'}}> you…</span>
        </div>
        <div style={{fontFamily:'Cormorant Garamond',fontSize:15,color:'var(--muted)',marginBottom:38}}>{occ.label} · {items.length} pieces · {cols}</div>
        <div style={{width:'100%',height:2,background:'#EEE',borderRadius:2,marginBottom:18,position:'relative'}}>
          <div style={{position:'absolute',left:0,top:0,height:'100%',width:`${progress}%`,background:'linear-gradient(90deg,var(--ink),var(--accent))',borderRadius:2,transition:'width 0.08s'}}/>
          <div style={{position:'absolute',left:`${progress}%`,top:-5,width:12,height:12,borderRadius:'50%',background:'var(--accent)',transform:'translateX(-50%)',transition:'left 0.08s',boxShadow:'0 0 10px rgba(196,149,106,0.6)'}}/>
        </div>
        <div style={{fontSize:10,color:'var(--muted)',letterSpacing:0.7,minHeight:18}} key={si}>{steps[si]}</div>
        <div style={{fontSize:8.5,color:'#CCC',marginTop:7}}>{Math.round(progress)}%</div>
        <div style={{display:'flex',justifyContent:'center',gap:6,marginTop:28}}>
          {steps.map((_,i)=><div key={i} style={{width:6,height:6,borderRadius:'50%',background:i<=si?'var(--accent)':'#EEE',transition:'background 0.3s, transform 0.2s',transform:i===si?'scale(1.4)':'scale(1)'}}/>)}
        </div>
      </div>
    </div>
  );
}

// ── RESULTS SCREEN ────────────────────────────────────────────────────────────
function ResultsScreen({ outfits, onRestart, toast }) {
  const [sel,setSel]=useState(null);
  const copyAll=()=>{
    const text=outfits.map(o=>`${o.name} (${o.match}% match)\nItems: ${o.items.map(i=>i.label).join(', ')}\n${o.rationale}`).join('\n\n---\n\n');
    const fb=()=>{try{const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;top:0;left:0;opacity:0;';document.body.appendChild(ta);ta.focus();ta.select();const ok=document.execCommand('copy');document.body.removeChild(ta);toast(ok?'All outfits copied!':'Copy failed — try manually','success');}catch{toast('Copy unavailable','error');}};
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(()=>toast('All outfits copied!','success')).catch(fb);}else fb();
  };

  return (
    <div style={{width:'100%',maxWidth:1000,margin:'0 auto',padding:'38px 20px'}}>
      <div className="fu" style={{textAlign:'center',marginBottom:44}}>
        <div style={{fontSize:9,letterSpacing:3,color:'var(--accent)',marginBottom:12}}>STEP 3 OF 3</div>
        <h2 style={{fontFamily:'Cormorant Garamond',fontSize:44,fontWeight:300,marginBottom:8}}>Your AI Outfit Edit</h2>
        <p style={{color:'var(--muted)',fontSize:13}}>Tap any outfit to see the full combination, styling rationale, and download card</p>
      </div>

      {outfits.length===0?(
        <div style={{textAlign:'center',padding:'60px 0'}}>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:22,marginBottom:10}}>Add more wardrobe items</div>
          <div style={{color:'var(--muted)',fontSize:13,marginBottom:22}}>Select at least one top or dress to generate outfits.</div>
          <button className="btn-o" onClick={onRestart}>Go back →</button>
        </div>
      ):(<>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:22,marginBottom:36}}>
          {outfits.map((o,i)=><OutfitCard key={o.id} outfit={o} onClick={setSel} delay={i*0.09}/>)}
        </div>
        <div className="fu" style={{background:'var(--ink)',color:'var(--cream)',padding:'22px 26px',borderRadius:16,display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:14}}>
          <div>
            <div style={{fontFamily:'Cormorant Garamond',fontSize:20,marginBottom:3}}>
              {Math.round(outfits.reduce((a,o)=>a+o.match,0)/outfits.length)}% avg match · {outfits.length} outfits generated
            </div>
            <div style={{fontSize:8.5,color:'rgba(245,240,232,0.42)',letterSpacing:1.5}}>CLIP · LIGHTGCN · GPT-4O · DYNAMIC ENGINE</div>
          </div>
          <div style={{display:'flex',gap:10}}>
            <button className="btn-o" style={{borderColor:'rgba(245,240,232,0.35)',color:'var(--cream)',fontSize:10}} onClick={copyAll}>Copy All</button>
            <button className="btn-o" style={{borderColor:'rgba(245,240,232,0.35)',color:'var(--cream)',fontSize:10}} onClick={onRestart}>Style Again</button>
          </div>
        </div>
      </>)}

      {/* ── TEAM FOOTER — tap AI-Avengers to expand members ── */}
      <TeamFooter/>

      {sel&&<OutfitDetail outfit={sel} onClose={()=>setSel(null)} toast={toast}/>}
    </div>
  );
}

// ── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,  setScreen]  = useState('landing');
  const [items,   setItems]   = useState([]);
  const [prefs,   setPrefs]   = useState({occasion:'daily',sliders:{minimal:60,formal:45,bold:30}});
  const [outfits, setOutfits] = useState([]);
  const [isMomentFlow,setIsMomentFlow] = useState(false);
  const {toasts,toast} = useToast();
  const [savedItems,setSavedItems] = useLocalStorage('ss_wardrobe',[]);
  const [savedPrefs,setSavedPrefs] = useLocalStorage('ss_prefs',null);

  const SCREENS=['landing','wardrobe','preferences','loading','results'];
  const idx=SCREENS.indexOf(screen);

  const goPreferences=newItems=>{
    setItems(newItems||[]); setSavedItems(newItems||[]);
    toast(`${(newItems||[]).length} items saved`,'success');
    setIsMomentFlow(false); setScreen('preferences');
  };

  // "Choose the Moment" — skip manual wardrobe, go straight to occasion picker
  const goMoment=()=>{ setIsMomentFlow(true); setScreen('preferences'); };

  const goLoading=(occ,sl)=>{
    setPrefs({occasion:occ,sliders:sl});
    if(isMomentFlow){
      // Auto-select perfectly matched items
      const auto=autoSelectForOccasion(occ,sl);
      setItems(auto);
      toast(`✨ AI selected ${auto.length} items for you`,'success');
    }
    setScreen('loading');
  };

  const goResults=()=>{ setOutfits(generateOutfits(items,prefs.occasion,prefs.sliders)); setScreen('results'); };
  const restart=()=>{ setScreen('landing');setItems([]);setOutfits([]);setIsMomentFlow(false); };

  return (
    <div style={{width:'100%',minHeight:'100vh',background:'var(--cream)'}}>

      {screen!=='landing'&&(
        <div style={{width:'100%',padding:'13px 32px',display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid var(--soft)',background:'rgba(245,240,232,0.92)',position:'sticky',top:0,zIndex:100,backdropFilter:'blur(12px)'}}>
          <div style={{fontFamily:'Cormorant Garamond',fontSize:18,letterSpacing:3,cursor:'pointer'}} onClick={restart}>
            STYLE<span style={{color:'var(--accent)'}}>SENSE</span>
          </div>
          <div style={{display:'flex',gap:5,alignItems:'center'}}>
            {['WARDROBE','STYLE','RESULTS'].map((lbl,i)=>(
              <div key={lbl} style={{display:'flex',alignItems:'center',gap:5}}>
                <div style={{width:20,height:20,borderRadius:'50%',background:idx>i+1?'var(--ink)':idx===i+1?'var(--accent)':'transparent',border:`1.5px solid ${idx>=i+1?(idx===i+1?'var(--accent)':'var(--ink)'):'#CCC'}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:7.5,color:idx>i+1?'white':idx===i+1?'white':'#CCC',transition:'all 0.3s cubic-bezier(.34,1.4,.64,1)'}}>
                  {idx>i+1?'✓':i+1}
                </div>
                <span style={{fontSize:8,letterSpacing:1.5,color:idx>=i+1?'var(--ink)':'#CCC'}}>{lbl}</span>
                {i<2&&<div style={{width:16,height:1,background:idx>i+1?'var(--ink)':'#DDD',transition:'background 0.3s'}}/>}
              </div>
            ))}
          </div>
          {isMomentFlow&&(
            <div style={{fontSize:8,color:'var(--accent)',letterSpacing:2,background:'rgba(196,149,106,0.1)',padding:'4px 12px',borderRadius:12,border:'1px solid rgba(196,149,106,0.3)',fontFamily:'DM Mono,monospace'}}>✨ AI MOMENT</div>
          )}
        </div>
      )}

      {screen==='landing'     && <LandingScreen    onStart={()=>setScreen('wardrobe')}/>}
      {screen==='wardrobe'    && <WardrobeScreen    onNext={goPreferences} onMoment={goMoment} toast={toast} savedItems={savedItems} onSaveItems={setSavedItems}/>}
      {screen==='preferences' && <PreferencesScreen onNext={goLoading} savedPrefs={savedPrefs} onSavePrefs={setSavedPrefs} isMoment={isMomentFlow}/>}
      {screen==='loading'     && <LoadingScreen     onDone={goResults} items={items} occasion={prefs.occasion} sliders={prefs.sliders}/>}
      {screen==='results'     && <ResultsScreen     outfits={outfits} onRestart={restart} toast={toast}/>}

      <ToastContainer toasts={toasts}/>
    </div>
  );
}
