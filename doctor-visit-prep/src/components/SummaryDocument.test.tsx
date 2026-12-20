import { render, screen, within } from '@testing-library/react';
import { SummaryDocument } from './SummaryDocument';
import { createEmptyDraft } from '../domain/draft';

describe('SummaryDocument', () => {
  it('renders only user-entered content under the three expected sections', () => {
    const draft={...createEmptyDraft(),concerns:[{id:'c1',text:'Усталость к вечеру',onsetDate:'2026-12-10'}],questions:[{id:'q1',text:'На что обратить внимание?'}]};
    render(<SummaryDocument draft={draft}/>);
    expect(screen.getByRole('heading',{name:'Что меня беспокоит'})).toBeInTheDocument();
    expect(screen.getByRole('heading',{name:'Когда появилось'})).toBeInTheDocument();
    expect(screen.getByRole('heading',{name:'Что хочу спросить'})).toBeInTheDocument();
    const concern=screen.getByRole('heading',{name:'Что меня беспокоит'}).parentElement!;
    expect(within(concern).getByText('Усталость к вечеру')).toBeInTheDocument();
    expect(screen.getByText('На что обратить внимание?')).toBeInTheDocument();
  });
  it('handles empty sections and multiline Unicode text', () => {
    const draft={...createEmptyDraft(),concerns:[{id:'c1',text:'Боль\nв области спины',onsetDate:null}]};
    render(<SummaryDocument draft={draft}/>);
    const concern=screen.getByRole('heading',{name:'Что меня беспокоит'}).parentElement!;
    expect(within(concern).getByText(/Боль/)).toBeInTheDocument();
    expect(screen.getByText(/Дата неизвестна/)).toBeInTheDocument();
  });
});
