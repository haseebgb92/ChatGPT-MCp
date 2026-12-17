// Standalone browser-evaluated function: one pointer-transparent, compositor-friendly overlay.
export function renderCursor(p) {
 if(!document.documentElement||document.visibilityState!=='visible')return 0;
 const id='advertpreneur-agent-cursor-v1';
 let host=document.getElementById(id);
 if(!host){
  host=document.createElement('div');host.id=id;host.setAttribute('aria-hidden','true');
  host.style.cssText='all:initial!important;position:fixed!important;left:0!important;top:0!important;width:0!important;height:0!important;z-index:2147483647!important;pointer-events:none!important;overflow:visible!important';
  const root=host.attachShadow({mode:'open'});
  const cursor=document.createElement('div');
  cursor.style.cssText='position:absolute;left:0;top:0;width:32px;height:32px;pointer-events:none;opacity:0;';
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 32 32');svg.setAttribute('width','32');svg.setAttribute('height','32');
  const shape=document.createElementNS(svg.namespaceURI,'path');
  shape.setAttribute('d','M4 3 L4 25 L10 19 L16 29 L20 26 L14 16 L25 16 Z');shape.setAttribute('fill','#6758ee');shape.setAttribute('stroke','white');shape.setAttribute('stroke-width','1.6');svg.append(shape);cursor.append(svg);
  const ripple=document.createElement('div');ripple.style.cssText='position:absolute;left:-9px;top:-10px;width:26px;height:26px;border:2px solid #6758ee;border-radius:50%;pointer-events:none;opacity:0;box-sizing:border-box;';
  cursor.append(ripple);root.append(cursor);document.documentElement.append(host);
 }
 const c=host.shadowRoot?.firstElementChild;if(!c)return 0;
 const ripple=c.lastElementChild;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(p.hide){c.getAnimations().forEach(a=>a.cancel());ripple?.getAnimations().forEach(a=>a.cancel());c.style.opacity='0';return 0;}
 if(p.ripple){if(!reduced&&ripple?.animate)ripple.animate([{transform:'scale(.45)',opacity:.85},{transform:'scale(1.4)',opacity:0}],{duration:240,easing:'ease-out'});return 0;}
 const x=Math.max(0,Math.min(innerWidth-4,p.x))-4;
 const y=Math.max(0,Math.min(innerHeight-4,p.y))-3;
 const next='translate3d('+x+'px,'+y+'px,0)';
 const style=getComputedStyle(c),prev=style.transform;
 let from=prev==='none'?'translate3d('+Math.max(0,x-32)+'px,'+Math.max(0,y-18)+'px,0)':prev;
 let distance=40;
 if(prev!=='none')try{const m=new DOMMatrixReadOnly(prev);distance=Math.hypot(x-m.m41,y-m.m42);}catch{}
 const duration=reduced?0:Math.round(Math.min(180,Math.max(70,55+distance*.15)));
 c.getAnimations().forEach(a=>a.cancel());c.style.transform=next;c.style.opacity='0';
 if(duration)c.animate([{transform:from},{transform:next}],{duration,easing:'cubic-bezier(.18,.72,.22,1)'});
 c.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],{duration:1500,fill:'forwards'});
 return duration;
}
