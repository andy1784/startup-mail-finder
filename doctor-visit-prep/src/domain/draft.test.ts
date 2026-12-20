import { createEmptyDraft } from './draft';

describe('createEmptyDraft', () => {
  it('creates a neutral draft with no medical defaults', () => {
    const draft = createEmptyDraft();
    expect(draft).toMatchObject({ version: 1, concerns: [], questions: [], currentStep: 'welcome' });
  });
});
