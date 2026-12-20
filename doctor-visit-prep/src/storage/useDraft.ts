import { useEffect, useReducer, useState } from 'react';
import { draftReducer } from '../domain/draftReducer';
import { clearDraft, loadDraft, saveDraft, type DraftSaveResult } from './draftStorage';

export type StorageStatus='saved'|'restored'|'unavailable'|'failed';
export function useDraft(getStorage:()=>Storage|null=()=>{try{return window.localStorage}catch{return null}}) {
  const [storage] = useState(getStorage);
  const [initial] = useState(() => loadDraft(storage));
  const [draft, dispatch] = useReducer(draftReducer, initial.draft);
  const [storageStatus,setStorageStatus] = useState<StorageStatus>(initial.status === 'restored' ? 'restored' : initial.status === 'unavailable' ? 'unavailable' : 'saved');
  useEffect(() => { const result:DraftSaveResult=saveDraft(draft,storage); if(initial.status !== 'restored') setStorageStatus(result === 'saved' ? 'saved' : result); }, [draft, storage, initial.status]);
  const clear=()=>{clearDraft(storage); dispatch({type:'reset'}); setStorageStatus(storage ? 'saved' : 'unavailable');};
  return {draft,dispatch,storageStatus,clearDraft:clear};
}
