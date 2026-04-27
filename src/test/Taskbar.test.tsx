import { screen } from '@testing-library/react';
import { Taskbar } from '../Taskbar';
import { renderWithWindowProviders } from './renderWithProviders';

describe('Taskbar', () => {
  it('시계가 렌더링된다', () => {
    renderWithWindowProviders(<Taskbar />);
    expect(screen.getByText(/\d{1,2}:\d{2}/)).toBeInTheDocument();
  });

  it('열린 창이 없으면 버튼이 없다', () => {
    renderWithWindowProviders(<Taskbar />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
