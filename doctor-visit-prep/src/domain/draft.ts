export type Step = 'welcome' | 'concerns' | 'dates' | 'questions' | 'review';
export type Concern = { id: string; text: string; onsetDate: string | null };
export type Question = { id: string; text: string };
export type Draft = { version: 1; concerns: Concern[]; questions: Question[]; currentStep: Step; updatedAt: string };
export function createEmptyDraft(): Draft { return { version: 1, concerns: [], questions: [], currentStep: 'welcome', updatedAt: new Date(0).toISOString() }; }
