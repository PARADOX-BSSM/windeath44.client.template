import { useRef } from 'react';
import { Desktop } from '@windeath44/core/shell';
import { useWindowManager, Window } from '@windeath44/core/window';
import { useNotifications } from '@windeath44/core/notifications';
import { useContextMenu } from '@windeath44/core/context-menu';
import { useKernel } from '@windeath44/core/react';
import { Taskbar } from './Taskbar';
import { NotepadApp } from './apps/NotepadApp';
import { DevToolsApp } from './apps/DevToolsApp';

function WindowRenderer() {
  const { windows } = useWindowManager();
  return (
    <>
      {windows.map((win) => (
        <Window key={win.id} window={win} />
      ))}
    </>
  );
}

let notepadCount = 0;

export default function App() {
  const { open: openWindow } = useWindowManager();
  const { show: showNotification } = useNotifications();
  const { show: showContextMenu } = useContextMenu();
  const kernel = useKernel();
  const pidRef = useRef<number | null>(null);

  function openNotepad() {
    notepadCount += 1;
    const title = notepadCount === 1 ? 'Notepad' : `Notepad (${notepadCount})`;

    const proc = kernel.spawn({
      name: 'notepad',
      kind: 'app',
      parentPid: kernel.initProcess.pid,
      metadata: { displayName: title, version: '1.0.0', packageId: 'app.notepad' },
    });
    pidRef.current = proc.pid;

    openWindow({
      pid: proc.pid,
      title,
      initialSize: { width: 480, height: 320 },
      initialPosition: { x: 80 + notepadCount * 30, y: 80 + notepadCount * 30 },
      children: <NotepadApp />,
    });

    showNotification({
      type: 'success',
      title: 'Notepad opened',
      body: `${title} is ready.`,
      duration: 3000,
    });
  }

  function openDevTools() {
    const proc = kernel.spawn({
      name: 'devtools',
      kind: 'app',
      parentPid: kernel.initProcess.pid,
      metadata: { displayName: 'DevTools', version: '1.0.0', packageId: 'app.devtools' },
    });
    openWindow({
      pid: proc.pid,
      title: 'DevTools',
      initialSize: { width: 680, height: 400 },
      initialPosition: { x: 120, y: 120 },
      children: <DevToolsApp />,
    });
  }

  function handleDesktopContextMenu(e: React.MouseEvent) {
    e.preventDefault();
    showContextMenu({
      x: e.clientX,
      y: e.clientY,
      items: [
        { id: 'open-notepad', type: 'action', label: 'Open Notepad', onClick: openNotepad },
        { id: 'open-devtools', type: 'action', label: 'Open DevTools', onClick: openDevTools },
        { id: 'sep1', type: 'separator' },
        {
          id: 'notify',
          type: 'action',
          label: 'Send notification',
          onClick: () =>
            showNotification({
              type: 'info',
              title: 'Hello!',
              body: 'This is a windeath44 notification.',
              duration: 4000,
            }),
        },
      ],
    });
  }

  return (
    <>
      <Desktop
        wallpaper="radial-gradient(ellipse at 60% 40%, #1e1b4b 0%, #09090b 70%)"
        style={{ paddingBottom: 40 }}
      >
        <WindowRenderer />
        <div
          style={{ position: 'absolute', inset: 0, zIndex: 0 }}
          onContextMenu={handleDesktopContextMenu}
        />
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            cursor: 'pointer',
            userSelect: 'none',
            zIndex: 1,
          }}
          onDoubleClick={openNotepad}
        >
          <div className="desktop-icon">📝</div>
          <span className="desktop-icon-label">Notepad</span>
        </div>

        <NotificationToasts />
      </Desktop>

      <Taskbar />
    </>
  );
}

function NotificationToasts() {
  const { notifications, dismiss } = useNotifications();
  if (notifications.length === 0) return null;

  return (
    <div className="toast-stack">
      {notifications.map((n) => (
        <div key={n.id} className="toast">
          <span className="toast-icon">
            {n.type === 'success' ? '✅' : n.type === 'error' ? '❌' : n.type === 'warning' ? '⚠️' : 'ℹ️'}
          </span>
          <div className="toast-body">
            <div className="toast-title">{n.title}</div>
            {n.body && <div className="toast-desc">{n.body}</div>}
          </div>
          <button onClick={() => dismiss(n.id)} className="toast-close">✕</button>
        </div>
      ))}
    </div>
  );
}
