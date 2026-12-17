import {deny, requireRunning, publishTabs, isApproved, isRevoked, isHumanPaused, markHuman, cursorControlMode} from './ap-owner-control.mjs';
import {attachCursor,moveCursor,pulseCursor,refreshCursor} from './ap-cursor-session.mjs';
import {watchPage,monitorStatus} from './ap-interaction.mjs';
/* Staged, opt-in browser companion. No OS input or credential collection. */
export const enabled=Boolean(process.env.AP_COMPANION_CONTROL_DIR);
const owned = new WeakSet();
const permittedGlobal = new Set(['list_pages','new_page','select_page','close_page','evaluate_script']);
export function own(page) { owned.add(page.pptrPage); }
export function isCreated(page){return !!page && owned.has(page.pptrPage);}
export function requireOwned(page) {
  if(!enabled)return;
  requireRunning();
  if (isRevoked(page)) deny('owner has revoked control of this tab.');
  if (isHumanPaused(page)) deny('human takeover is active. Wait for the owner to finish manual work, including any verification, and select Return control to AI. Do not retry or refresh the page.');
  if (!isCreated(page) && !isApproved(page)) deny('tab is not managed. Open a new background agent tab or approve this exact tab locally.');
}
export function publishManaged(context){if(enabled)publishTabs(context,isCreated,monitorStatus);}
export async function preparePage(page){
 if(!enabled)return;
 await watchPage(page,p=>{
  if((isCreated(p)||isApproved(p))&&!isHumanPaused(p)&&!isRevoked(p)){
   markHuman(p);void refreshCursor(p);
  }
 });
 await attachCursor(page,()=>cursorControlMode(page,isCreated(page)));
}
export function guardGlobal(name, params, context) {
  if(!enabled)return;
  requireRunning();
  if (!permittedGlobal.has(name)) deny('global browser action unavailable in managed-tab mode.');
  if (name === 'list_pages') publishManaged(context);
  if (name === 'new_page' && params.background === false) deny('agent tabs must open in background.');
  if (name === 'select_page' || name === 'close_page') {
    requireOwned(context.getPageById(params.pageId));
    if (name==='close_page'&&!isCreated(context.getPageById(params.pageId))) deny('owner-approved existing tabs cannot be closed by an agent.');
    if (params.bringToFront) deny('foreground activation is disabled.');
  }
}
export {requireRunning,deny};
const pointerTools = new Set(['click','click_at','hover','fill','drag','upload_file']);
export async function showCursor(page, name, params) {
  if (!enabled || !pointerTools.has(name)) return;
  const work = async () => {
    let point;
    if (name === 'click_at') point = {x:params.x,y:params.y};
    else {
      const uid = params.uid ?? params.from_uid;
      if (!uid) return;
      const handle = await page.getElementByUid(uid);
      try {
        const b = await handle.boundingBox();
        if (b) point = {x:b.x+b.width/2,y:b.y+b.height/2};
      } finally { await handle.dispose(); }
    }
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return;
    const duration=await moveCursor(page,point);
    // Bounded wait aligns click with visible movement. Reduced motion is immediate.
    if(duration>0 && ['click','click_at','hover','fill'].includes(name))
      await new Promise(resolve=>setTimeout(resolve,Math.min(180,duration)));
  };
  // Cursor is cosmetic. Never let an unavailable overlay block real automation.
  let timer;
  try { await Promise.race([work(),new Promise(resolve=>{timer=setTimeout(resolve,350)})]); }
  catch {} finally { clearTimeout(timer); }
}

export async function finishCursor(page,name){
 if(!enabled||!['click','click_at'].includes(name))return;
 // Pure feedback; never hold the tool lock waiting for cosmetic effects.
 pulseCursor(page);
}
