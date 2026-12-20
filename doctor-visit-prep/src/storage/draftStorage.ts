import { createEmptyDraft, type Draft } from '../domain/draft';
export const STORAGE_KEY='doctor-visit-draft';
export type DraftLoadResult={draft:Draft;status:'new'|'restored'|'invalid'|'unavailable'};
export type DraftSaveResult='saved'|'unavailable'|'failed';
export function loadDraft(storage:Storage|null):DraftLoadResult {
  if(!storage) return {draft:createEmptyDraft(),status:'unavailable'};
  let raw:string|null;
  try { raw=storage.getItem(STORAGE_KEY); } catch { return {draft:createEmptyDraft(),status:'unavailable'}; }
  if(!raw) return {draft:createEmptyDraft(),status:'new'};
  let parsed:Partial<Draft>;
  try { parsed=JSON.parse(raw) as Partial<Draft>; } catch { return {draft:createEmptyDraft(),status:'invalid'}; }
  if(parsed.version!==1 || !Array.isArray(parsed.concerns) || !Array.isArray(parsed.questions)) return {draft:createEmptyDraft(),status:'invalid'};
  return {draft:parsed as Draft,status:'restored'};
}
export function saveDraft(draft:Draft,storage:Storage|null):DraftSaveResult { if(!storage) return 'unavailable'; try { storage.setItem(STORAGE_KEY,JSON.stringify(draft)); return 'saved'; } catch { return 'failed'; } }
export function clearDraft(storage:Storage|null):boolean { if(!storage) return false; try { storage.removeItem(STORAGE_KEY); return true; } catch { return false; } }
