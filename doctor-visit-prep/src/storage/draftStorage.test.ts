import { createEmptyDraft } from '../domain/draft';
import { clearDraft, loadDraft, saveDraft } from './draftStorage';

class FakeStorage implements Storage {
  constructor(private values = new Map<string,string>(), public failGet=false, public failSet=false, public failRemove=false) {}
  get length(){ return this.values.size; }
  clear(){ this.values.clear(); }
  getItem(key:string){ if(this.failGet) throw new Error('blocked'); return this.values.get(key) ?? null; }
  key(index:number){ return Array.from(this.values.keys())[index] ?? null; }
  removeItem(key:string){ if(this.failRemove) throw new Error('blocked'); this.values.delete(key); }
  setItem(key:string,value:string){ if(this.failSet) throw new Error('quota'); this.values.set(key,value); }
}

describe('draftStorage', () => {
  it('restores valid draft', () => { const storage = new FakeStorage(new Map([['doctor-visit-draft', JSON.stringify(createEmptyDraft())]])); expect(loadDraft(storage).status).toBe('restored'); });
  it('returns invalid for malformed or unsupported data', () => { const storage = new FakeStorage(new Map([['doctor-visit-draft','not-json']])); expect(loadDraft(storage).status).toBe('invalid'); });
  it('reports unavailable storage', () => { expect(loadDraft(null).status).toBe('unavailable'); expect(saveDraft(createEmptyDraft(), null)).toBe('unavailable'); });
  it('reports quota failure without claiming success', () => { const storage = new FakeStorage(undefined, false, true); expect(saveDraft(createEmptyDraft(), storage)).toBe('failed'); });
  it('clears stored draft', () => { const storage = new FakeStorage(new Map([['doctor-visit-draft','data']])); expect(clearDraft(storage)).toBe(true); expect(storage.getItem('doctor-visit-draft')).toBeNull(); });
});
