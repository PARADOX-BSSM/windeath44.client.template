import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NotepadApp } from '../apps/NotepadApp';

// NotepadApp은 PduiRenderer만 사용 — kernel/window 컨텍스트 불필요
describe('NotepadApp', () => {
  it('textarea가 렌더링된다', () => {
    render(<NotepadApp />);
    expect(screen.getByPlaceholderText('Start typing...')).toBeInTheDocument();
  });

  it('텍스트 입력 시 글자 수가 업데이트된다', async () => {
    const user = userEvent.setup();
    render(<NotepadApp />);

    const textarea = screen.getByPlaceholderText('Start typing...');
    await user.type(textarea, 'hello');

    expect(screen.getByText(/5 chars/)).toBeInTheDocument();
  });

  it('줄바꿈 시 줄 수가 업데이트된다', async () => {
    const user = userEvent.setup();
    render(<NotepadApp />);

    const textarea = screen.getByPlaceholderText('Start typing...');
    await user.type(textarea, 'line1{Enter}line2');

    expect(screen.getByText(/2 lines/)).toBeInTheDocument();
  });
});
