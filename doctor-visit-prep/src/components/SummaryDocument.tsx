import type { Draft } from '../domain/draft';
export function SummaryDocument({draft}:{draft:Draft}) {
  return <article className="summary-document">
    <h1>Подготовка к приёму</h1>
    <section><h2>Что меня беспокоит</h2>{draft.concerns.length ? draft.concerns.map(c => c.text.trim() ? <p key={c.id} style={{whiteSpace:'pre-wrap'}}>{c.text}</p> : null) : <p>Ничего не добавлено</p>}</section>
    <section><h2>Когда появилось</h2>{draft.concerns.length ? draft.concerns.map(c => c.text.trim() ? <p key={c.id}><span>{c.text}</span> — {c.onsetDate || 'Дата неизвестна'}</p> : null) : <p>Даты не указаны</p>}</section>
    <section><h2>Что хочу спросить</h2>{draft.questions.length ? draft.questions.map(q => q.text.trim() ? <p key={q.id} style={{whiteSpace:'pre-wrap'}}>{q.text}</p> : null) : <p>Вопросов не добавлено</p>}</section>
  </article>;
}
