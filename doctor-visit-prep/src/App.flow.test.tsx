import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('guided flow', () => {
  it('allows empty concerns and questions and preserves navigation', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Начать подготовку' }));
    expect(screen.getByRole('heading', { name: 'Что вас беспокоит?' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Продолжить' }));
    expect(screen.getByRole('heading', { name: 'Когда это появилось?' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Назад' }));
    expect(screen.getByRole('heading', { name: 'Что вас беспокоит?' })).toBeInTheDocument();
  });

  it('adds a concern and question, preserving Unicode text', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Начать подготовку' }));
    await user.click(screen.getByRole('button', { name: 'Добавить жалобу' }));
    await user.type(screen.getByLabelText('Жалоба 1'), 'Боль в спине — держится с понедельника');
    await user.click(screen.getByRole('button', { name: 'Продолжить' }));
    expect(screen.getByText('Боль в спине — держится с понедельника')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Продолжить' }));
    await user.click(screen.getByRole('button', { name: 'Добавить вопрос' }));
    await user.type(screen.getByLabelText('Вопрос 1'), 'Какие изменения стоит отметить до следующего визита?');
    expect(screen.getByDisplayValue('Какие изменения стоит отметить до следующего визита?')).toBeInTheDocument();
  });
});
