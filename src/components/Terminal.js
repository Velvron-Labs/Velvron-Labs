'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { run, complete, suggestions } from '@/lib/terminal';
import { send } from '@/lib/stage';

const welcome = { id: 0, reply: { text: 'Hi. Ask about our work or the people here. If you type "break", the logo will not like it.' } };

function Reply({ reply }) {
  return (
    <div className="term-reply">
      <p>{reply.text}</p>
      {reply.list && <ul>{reply.list.map((item) => <li key={item}>{item}</li>)}</ul>}
      {reply.links && (
        <p className="term-links">
          {reply.links.map(({ label, href }) =>
            href.startsWith('/') ? (
              <Link key={href} href={href} className="text-link">{label}</Link>
            ) : (
              <a key={href} href={href} className="text-link" {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>{label}</a>
            )
          )}
        </p>
      )}
    </div>
  );
}

export default function Terminal() {
  const [entries, setEntries] = useState([welcome]);
  const [value, setValue] = useState('');
  const log = useRef(null);
  const past = useRef({ list: [], at: 0 });
  const nextId = useRef(1);
  const hint = complete(value);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [entries]);

  const submit = (text) => {
    const reply = run(text);
    if (!reply) return;
    past.current.list.push(text);
    past.current.at = past.current.list.length;
    setValue('');
    if (reply.clear) {
      setEntries([]);
      return;
    }
    const id = nextId.current++;
    setEntries((all) => [...all.slice(-30), { id, asked: text, reply }]);
    if (reply.effect) send(reply.effect);
    if (reply.intro) window.dispatchEvent(new Event('velvron-intro'));
  };

  const onKeyDown = (e) => {
    const { list } = past.current;
    if (e.key === 'Tab' && hint && !e.shiftKey) {
      e.preventDefault();
      setValue(hint);
    } else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && list.length) {
      e.preventDefault();
      const step = e.key === 'ArrowUp' ? -1 : 1;
      past.current.at = Math.min(list.length, Math.max(0, past.current.at + step));
      setValue(list[past.current.at] || '');
    }
  };

  return (
    <div className="term">
      <div
        className="term-log"
        ref={log}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
      >
        {entries.map((entry) => (
          <div key={entry.id}>
            {entry.asked && <p className="term-asked">{entry.asked}</p>}
            <Reply reply={entry.reply} />
          </div>
        ))}
      </div>
      <form
        className="term-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
        }}
      >
        <span className="term-field">
          <span className="term-ghost" aria-hidden="true">{hint && <><b>{value}</b>{hint.slice(value.length)}</>}</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type here"
            aria-label="Ask a question or type a command"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            maxLength={120}
            enterKeyHint="send"
          />
        </span>
        <button type="submit">Ask</button>
      </form>
      <ul className="term-chips" aria-label="Suggestions">
        {suggestions.map((word) => (
          <li key={word}><button type="button" onClick={() => submit(word)}>{word}</button></li>
        ))}
      </ul>
    </div>
  );
}
