export default function App() {
  return (
    <main className="welcome">
      <section className="welcome-card" aria-labelledby="welcome-title">
        <p className="eyebrow">Подготовка к разговору с врачом</p>
        <h1 id="welcome-title">Рядом</h1>
        <p>Соберите свои мысли и подготовиться к приёму спокойно: жалобы, даты появления и вопросы для врача.</p>
        <p className="privacy-note">Заметки остаются на этом устройстве и не отправляются на сервер.</p>
        <button type="button" className="primary-button">Начать подготовку</button>
      </section>
    </main>
  );
}