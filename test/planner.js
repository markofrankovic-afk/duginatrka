// Planner bot + recorder for Dugina trka. Runs inside the page (window.__dt).
window.__plan=async function(wi,li){window.__freeze=true;const D=__dt;D.startLevel(wi,li);
  for(let k=0;k<60;k++){await new Promise(r=>setTimeout(r,50));if(D.L&&document.querySelector('#hud').style.display!=='none')break;}
  window.__hurts=[];window.__h0=3;window.__trace=[];const dt=1/60,GY=590;const tape=[];let f=0;const H=100;
  const groundAt=x=>D.support(x);const bossOn=()=>D.L.boss&&!D.L.boss.dead&&D.L.boss.st!=='wait';const flyOn=()=>{const z=D.zoneAt(D.PL.x);return z&&z.k==='fly';};
  const safety=()=>{const P=D.PL;if(!flyOn()&&!P.onG&&P.vy>150&&P.y>GY-120&&!groundAt(P.x+30)&&!groundAt(P.x+90)){D.press();D.release();return true;}return false;};
  const plans=[[],[['p',0],['r',5]],[['p',0],['r',22]],[['p',0],['r',45]],[['p',0],['r',22],['p',30],['r',50]],[['d',0]],[['p',0],['r',12]],[['p',0],['r',75]],[['p',0],['r',10],['d',26]],[['p',0],['r',22],['p',30],['r',50],['d',62]],[['r',0]]];
  function run(plan,n,rec){const P0=D.PL.hearts,B0=D.L.boss?D.L.boss.hp:0;let h=0;for(let i=0;i<n;i++){for(const[a,t]of plan)if(t===i){a==='p'?D.press():a==='r'?D.release():D.drop();if(rec)tape.push([f+i,a]);}
      if(!plan.length||i>(plan[plan.length-1][1]))if(safety()&&rec){tape.push([f+i,'p']);tape.push([f+i,'r']);}
      D.update(dt);if(rec)window.__trace.push([f+i,Math.round(D.PL.x*100),Math.round(D.PL.y*100),D.PL.hearts]);if(rec&&D.PL.hearts<window.__h0){(window.__hurts=window.__hurts||[]).push([Math.round(D.PL.x),Math.round(D.PL.y),D.PL.zk||'']);}window.__h0=D.PL.hearts;if(D.mode!=='play')return{dead:0,done:1};}
    return{dead:P0-D.PL.hearts,hit:B0-(D.L.boss?D.L.boss.hp:0),done:0};}
  let guard=0;
  while(D.mode==='play'&&guard++<2500){const s=D.snap();let best=0,bc=1e9;
    for(let pi=0;pi<plans.length;pi++){if(pi===5&&D.PL.onG)continue;D.restore(s);const r=run(plans[pi],H,false);const c=r.dead*1000-(r.hit||0)*400+pi;if(c<bc){bc=c;best=pi;}if(r.dead===0&&!bossOn())break;}
    D.restore(s);const n=Math.max(6,plans[best].length?plans[best][plans[best].length-1][1]+1:6);run(plans[best],n,true);f+=n;}
  const c=D.L.cnt,tr=window.__trace;const lim=D.L.boss?D.L.bx:D.L.end;let fr=null;for(const q of tr){const x=q[1]/100,y=q[2]/100;if(x>lim*.62&&x<lim*.97&&y<GY-165&&!D.zoneAt(x)&&!D.zoneAt(x+300)){fr=[Math.round(x+12),Math.round(y-72)];break;}}
  return{mode:D.mode,frames:f,hearts:D.PL.hearts,tape,fr,x:Math.round(D.PL.x),lim,goal:D.L.goal,cnt:c,rings:D.lvRings,hurts:window.__hurts,n:{mobs:D.L.mobs.length,crates:D.L.crates.length,rings:D.L.rings.length,thorns:D.L.thorns.length,zones:D.L.zones.map(z=>z.k).join()}};};
window.__replay=async function(wi,li,tape){window.__freeze=true;const D=__dt;D.startLevel(wi,li);for(let k=0;k<60;k++){await new Promise(r=>setTimeout(r,50));if(document.querySelector('#hud').style.display!=='none')break;}
  window.__div=null;const dt=1/60;let i=0,f=0;const hearts=[];while(D.mode==='play'&&f<20000){while(i<tape.length&&tape[i][0]===f){const a=tape[i][1];a==='p'?D.press():a==='r'?D.release():D.drop();i++;}D.update(dt);const q=window.__trace[f];if(q&&!window.__div&&(q[1]!==Math.round(D.PL.x*100)||q[2]!==Math.round(D.PL.y*100)))window.__div=[f,q,Math.round(D.PL.x*100),Math.round(D.PL.y*100),tape.filter(e=>Math.abs(e[0]-f)<8)];f++;}
  return{mode:D.mode,frames:f,hearts:D.PL.hearts,div:window.__div};};
