import { useEffect, useState } from 'react';
import { useWindowManager } from '@windeath44/core/window';

function Clock() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="taskbar-clock">
      {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </span>
  );
}

export function Taskbar() {
  const { windows, restore, focus } = useWindowManager();

  return (
    <div className="taskbar">
      <div className="taskbar-windows">
        {windows.map((win) => (
          <button
            key={win.id}
            className={`taskbar-btn ${win.status === 'minimized' ? 'minimized' : 'active'}`}
            onClick={() => {
              if (win.status === 'minimized') restore(win.id);
              else focus(win.id);
            }}
          >
            {win.title}
          </button>
        ))}
      </div>
      <Clock />
    </div>
  );
}
