import { createEmptyDraft, type Concern, type Question } from './draft';
import { draftReducer } from './draftReducer';

describe('draftReducer', () => {
  it('keeps unknown onset dates unknown while editing only the selected concern', () => {
    const one: Concern = { id: 'c1', text: 'Головная боль', onsetDate: null };
    const two: Concern = { id: 'c2', text: 'Усталость', onsetDate: '2026-12-10' };
    let draft = { ...createEmptyDraft(), concerns: [one, two] };
    draft = draftReducer(draft, { type: 'update-concern', id: 'c1', patch: { text: 'Слабость' } });
    expect(draft.concerns[0]).toEqual({ id: 'c1', text: 'Слабость', onsetDate: null });
    expect(draft.concerns[1]).toEqual(two);
  });

  it('adds and removes questions without adding other content', () => {
    let draft = createEmptyDraft();
    const question: Question = { id: 'q1', text: 'Можно ли это лечить в домашних условиях?' };
    draft = draftReducer(draft, { type: 'add-question', question });
    draft = draftReducer(draft, { type: 'remove-question', id: 'q1' });
    expect(draft.questions).toEqual([]);
  });

  it('changes step while preserving entries', () => {
    const draft = draftReducer(createEmptyDraft(), { type: 'set-step', step: 'review' });
    expect(draft.currentStep).toBe('review');
  });
});
