import { render, screen } from '@testing-library/react';
import App from './App';

describe('rendersWelcomeAndStartAction', () => {
  it('показывает название, назначение и действие начала', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Рядом' })).toBeInTheDocument();
    expect(screen.getByText(/подготовиться к приёму/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Начать подготовку' })).toBeInTheDocument();
  });
});
