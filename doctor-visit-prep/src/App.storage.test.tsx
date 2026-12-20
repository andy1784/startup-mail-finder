import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('local draft controls', () => {
  beforeEach(() => localStorage.clear());
  it('shows local storage status and requires confirmation to clear', async () => {
    const confirmSpy=vi.spyOn(window,'confirm').mockReturnValue(false); const user=userEvent.setup(); render(<App />);
    expect(screen.getByText(/на этом устройстве/i)).toBeInTheDocument(); await user.click(screen.getByRole('button',{name:'Удалить черновик'})); expect(confirmSpy).toHaveBeenCalled(); confirmSpy.mockRestore();
  });
  it('restores saved entries after remount', async () => {
    const user=userEvent.setup(); const first=render(<App />); await user.click(screen.getByRole('button',{name:'Начать подготовку'})); await user.click(screen.getByRole('button',{name:'Добавить жалобу'}));
    await user.type(screen.getByLabelText('Жалоба 1'),'Сохранившаяся жалоба'); first.unmount(); render(<App />); expect(screen.getByDisplayValue('Сохранившаяся жалоба')).toBeInTheDocument();
  });
});
