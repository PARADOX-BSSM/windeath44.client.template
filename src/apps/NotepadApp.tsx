import { useState, useMemo, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { PduiRenderer, ComponentRegistry } from '@windeath44/core/pdui';
import type { PduiDocument } from '@windeath44/core/pdui';

// npm dist에서 builtins side effect가 tree-shaking으로 제거되는 코어 버그 우회:
// 필요한 컴포넌트를 직접 등록한 로컬 레지스트리 사용
const notepadRegistry = new ComponentRegistry();

function Textarea({ placeholder, value, onChange }: {
  placeholder?: string; value?: string; onChange?: (v: string) => void;
}) {
  return (
    <textarea
      className="notepad-editor"
      placeholder={placeholder}
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
    />
  );
}

function Container({ layout = 'vertical', gap = 0, padding = 0, style, children }: {
  layout?: 'vertical' | 'horizontal' | 'grid'; gap?: number; padding?: number;
  style?: CSSProperties; children?: ReactNode;
}) {
  return (
    <div data-pdui-widget="Container" style={{ display: 'flex', flexDirection: layout === 'horizontal' ? 'row' : 'column', gap, padding, ...style }}>
      {children}
    </div>
  );
}

function Label({ text, style }: { text?: string; style?: CSSProperties }) {
  return <span data-pdui-widget="Label" style={style}>{text}</span>;
}

notepadRegistry.register('Textarea', Textarea as ComponentType<Record<string, unknown>>);
notepadRegistry.register('Container', Container as ComponentType<Record<string, unknown>>);
notepadRegistry.register('Label', Label as ComponentType<Record<string, unknown>>);

// 현재 텍스트를 받아 PduiDocument를 생성
function makeDoc(text: string): PduiDocument {
  return {
    version: 1,
    meta: { title: 'Notepad' },
    root: {
      type: 'Container',
      props: { layout: 'vertical', gap: 8, padding: 8, style: { height: '100%' } },
      children: [
        {
          type: 'Textarea',
          props: { placeholder: 'Start typing...', value: text },
          events: { onChange: 'handlers.onChange' },
        },
        {
          type: 'Label',
          props: {
            text: `${text.length} chars · ${text.split('\n').length} lines`,
            variant: 'caption',
            style: { fontSize: 11, textAlign: 'right' },
          },
        },
      ],
    },
  };
}

export function NotepadApp() {
  const [text, setText] = useState('');
  const doc = useMemo(() => makeDoc(text), [text]);

  return (
    <PduiRenderer
      document={doc}
      registry={notepadRegistry}
      handlers={{ onChange: (v) => setText(v as string) }}
    />
  );
}
