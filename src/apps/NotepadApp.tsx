import { useState, useMemo, type ComponentType } from 'react';
import { PduiRenderer, defaultRegistry } from '@windeath44/core/pdui';
import type { PduiDocument } from '@windeath44/core/pdui';

// defaultRegistry를 확장해 Textarea 위젯 추가
const notepadRegistry = defaultRegistry.extend();

function Textarea({ placeholder, value, onChange }: {
  placeholder?: string;
  value?: string;
  onChange?: (v: string) => void;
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

notepadRegistry.register('Textarea', Textarea as ComponentType<Record<string, unknown>>);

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
