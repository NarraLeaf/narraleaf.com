'use client';

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

export type CodeTab = {
  id: string;
  label: string;
  hint: string;
  content: ReactNode;
};

export function ReactCodeTabs({ tabs }: { tabs: CodeTab[] }) {
  const baseId = useId();
  const [active, setActive] = useState(tabs[0]?.id ?? '');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const focused = event.target;
    if (!(focused instanceof HTMLButtonElement)) return;
    const current = tabRefs.current.indexOf(focused);
    if (current < 0) return;

    let next = current;
    if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;

    event.preventDefault();
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="react-code-panel">
      <div className="react-code-tabs" role="tablist" onKeyDown={handleKeyDown}>
        {tabs.map((tab, index) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`${baseId}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-${tab.id}-panel`}
              tabIndex={selected ? 0 : -1}
              className="react-code-tab"
              onClick={() => setActive(tab.id)}
            >
              <span>{tab.label}</span>
              <small>{tab.hint}</small>
            </button>
          );
        })}
      </div>
      <div className="react-code-panels">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`${baseId}-${tab.id}-panel`}
            className="react-code-panel-body"
            role="tabpanel"
            aria-labelledby={`${baseId}-${tab.id}`}
            hidden={tab.id !== active}
            tabIndex={0}
          >
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  );
}
