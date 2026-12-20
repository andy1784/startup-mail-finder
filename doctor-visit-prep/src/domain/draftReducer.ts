import type { Draft, Step, Concern, Question } from './draft';
import { createEmptyDraft } from './draft';
export type DraftAction =
  | { type:'reset' }
  | { type:'set-step'; step:Step }
  | { type:'add-concern'; concern:Concern }
  | { type:'update-concern'; id:string; patch:Partial<Pick<Concern,'text'|'onsetDate'>> }
  | { type:'remove-concern'; id:string }
  | { type:'add-question'; question:Question }
  | { type:'update-question'; id:string; text:string }
  | { type:'remove-question'; id:string };
export function draftReducer(state: Draft, action: DraftAction): Draft {
  if(action.type === 'reset') return createEmptyDraft();
  const base = { ...state, updatedAt: new Date().toISOString() };
  switch(action.type) {
    case 'set-step': return { ...base, currentStep: action.step };
    case 'add-concern': return { ...base, concerns:[...state.concerns, action.concern] };
    case 'update-concern': return { ...base, concerns:state.concerns.map(c => c.id === action.id ? {...c,...action.patch} : c) };
    case 'remove-concern': return { ...base, concerns:state.concerns.filter(c => c.id !== action.id) };
    case 'add-question': return { ...base, questions:[...state.questions, action.question] };
    case 'update-question': return { ...base, questions:state.questions.map(q => q.id === action.id ? {...q,text:action.text} : q) };
    case 'remove-question': return { ...base, questions:state.questions.filter(q => q.id !== action.id) };
  }
}
