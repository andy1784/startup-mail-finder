import { act, renderHook } from '@testing-library/react';
import { useDraft } from './useDraft';

class FakeStorage implements Storage {
  private values = new Map<string,string>();
  get length(){return this.values.size} clear(){this.values.clear()} key(i:number){return Array.from(this.values.keys())[i] ?? null} getItem(k:string){return this.values.get(k) ?? null} setItem(k:string,v:string){this.values.set(k,v)} removeItem(k:string){this.values.delete(k)}
}

describe('useDraft', () => {
  it('restores and clears a draft', () => {
    const storage = new FakeStorage();
    storage.setItem('doctor-visit-draft', JSON.stringify({ version:1, concerns:[{id:'c1',text:'Усталость',onsetDate:null}], questions:[], currentStep:'concerns', updatedAt:'2026-12-19T00:00:00.000Z' }));
    const hook = renderHook(() => useDraft(() => storage));
    expect(hook.result.current.draft.concerns[0].text).toBe('Усталость');
    act(() => hook.result.current.clearDraft());
    expect(hook.result.current.draft.concerns).toEqual([]);
  });

  it('reports unavailable storage', () => {
    const hook = renderHook(() => useDraft(() => null));
    expect(hook.result.current.storageStatus).toBe('unavailable');
  });
});
