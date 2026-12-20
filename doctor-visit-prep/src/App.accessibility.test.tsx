import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('accessibility and final flow', () => {
  beforeEach(() => localStorage.clear());
  it('labels inputs and exposes saved status', () => {
    render(<App />);
    expect(screen.getByRole('button',{name:'Начать подготовку'})).toHaveAttribute('type','button');
    expect(screen.getByText(/Сохранено на этом устройстве|Хранилище недоступно/)).toBeInTheDocument();
  });
  it('supports adding and editing through keyboard-accessible controls', async () => {
    const user=userEvent.setup(); render(<App />);
    await user.click(screen.getByRole('button',{name:'Начать подготовку'}));
    await user.click(screen.getByRole('button',{name:'Добавить жалобу'}));
    const field=screen.getByLabelText('Жалоба 1');
    await user.type(field,'Запись из клавиатуры');
    expect(field).toHaveValue('Запись из клавиатуры');
  });
});
