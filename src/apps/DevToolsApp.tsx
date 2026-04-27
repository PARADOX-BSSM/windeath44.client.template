import { useState } from 'react';
import { useProcessList } from '@windeath44/core/react';
import { useWindowManager } from '@windeath44/core/window';

type Tab = 'processes' | 'windows';

const STATUS_COLOR: Record<string, string> = {
  running: 'var(--wd-color-success, #a6e3a1)',
  suspended: 'var(--wd-color-warning, #f9e2af)',
  killed: 'var(--wd-color-danger, #f38ba8)',
};

const KIND_COLOR: Record<string, string> = {
  system: 'var(--wd-color-primary, #89b4fa)',
  service: 'var(--wd-color-text-muted, #a6adc8)',
  app: 'var(--wd-color-success, #a6e3a1)',
};

const WIN_STATUS_COLOR: Record<string, string> = {
  normal: 'var(--wd-color-success, #a6e3a1)',
  minimized: 'var(--wd-color-text-muted, #a6adc8)',
  maximized: 'var(--wd-color-primary, #89b4fa)',
};

export function DevToolsApp() {
  const [tab, setTab] = useState<Tab>('processes');
  const processes = useProcessList();
  const { windows } = useWindowManager();

  return (
    <div className="devtools">
      <div className="devtools-tabs">
        <button
          className={`devtools-tab ${tab === 'processes' ? 'active' : ''}`}
          onClick={() => setTab('processes')}
        >
          Processes ({processes.length})
        </button>
        <button
          className={`devtools-tab ${tab === 'windows' ? 'active' : ''}`}
          onClick={() => setTab('windows')}
        >
          Windows ({windows.length})
        </button>
      </div>

      <div className="devtools-body">
        {tab === 'processes' && (
          <table className="devtools-table">
            <thead>
              <tr>
                <th>PID</th>
                <th>NAME</th>
                <th>KIND</th>
                <th>STATUS</th>
                <th>PARENT</th>
                <th>PACKAGE</th>
              </tr>
            </thead>
            <tbody>
              {processes.map((p) => (
                <tr key={p.pid}>
                  <td className="devtools-mono">{p.pid}</td>
                  <td>{p.metadata.displayName}</td>
                  <td>
                    <span className="devtools-badge" style={{ color: KIND_COLOR[p.kind] }}>
                      {p.kind}
                    </span>
                  </td>
                  <td>
                    <span className="devtools-badge" style={{ color: STATUS_COLOR[p.status] }}>
                      {p.status}
                    </span>
                  </td>
                  <td className="devtools-mono">{p.parentPid ?? '—'}</td>
                  <td className="devtools-muted">{p.metadata.packageId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === 'windows' && (
          <table className="devtools-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>TITLE</th>
                <th>STATUS</th>
                <th>PID</th>
                <th>SIZE</th>
                <th>POSITION</th>
                <th>Z</th>
              </tr>
            </thead>
            <tbody>
              {windows.length === 0 && (
                <tr>
                  <td colSpan={7} className="devtools-muted" style={{ textAlign: 'center', padding: 16 }}>
                    No open windows
                  </td>
                </tr>
              )}
              {windows.map((w) => (
                <tr key={w.id}>
                  <td className="devtools-mono devtools-muted">{w.id.slice(0, 8)}</td>
                  <td>{w.title}</td>
                  <td>
                    <span className="devtools-badge" style={{ color: WIN_STATUS_COLOR[w.status] }}>
                      {w.status}
                    </span>
                  </td>
                  <td className="devtools-mono">{w.pid}</td>
                  <td className="devtools-mono">{w.size.width}×{w.size.height}</td>
                  <td className="devtools-mono">{w.position.x},{w.position.y}</td>
                  <td className="devtools-mono">{w.zIndex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
