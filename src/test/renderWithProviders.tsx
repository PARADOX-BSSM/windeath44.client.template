import { type ReactNode } from 'react';
import { render, act } from '@testing-library/react';
import { KernelProvider } from '@windeath44/core/react';
import { ThemeProvider } from '@windeath44/core/theme';
import { WindowManagerProvider } from '@windeath44/core/window';
import { NotificationProvider } from '@windeath44/core/notifications';
import { ContextMenuProvider } from '@windeath44/core/context-menu';
import { shellFeature } from '@windeath44/core/shell';

function AllProviders({ children }: { children: ReactNode }) {
  return (
    <KernelProvider config={{ features: [shellFeature] }}>
      <ThemeProvider defaultTheme="dark">
        <WindowManagerProvider>
          <NotificationProvider>
            <ContextMenuProvider>
              {children}
            </ContextMenuProvider>
          </NotificationProvider>
        </WindowManagerProvider>
      </ThemeProvider>
    </KernelProvider>
  );
}

function WindowProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark">
      <WindowManagerProvider>
        {children}
      </WindowManagerProvider>
    </ThemeProvider>
  );
}

// KernelProvider의 비동기 boot를 act로 flush
export async function renderWithProviders(ui: ReactNode) {
  let result!: ReturnType<typeof render>;
  await act(async () => {
    result = render(ui, { wrapper: AllProviders });
  });
  return result;
}

// kernel이 필요 없는 컴포넌트용 (WindowManager만 필요)
export function renderWithWindowProviders(ui: ReactNode) {
  return render(ui, { wrapper: WindowProviders });
}
