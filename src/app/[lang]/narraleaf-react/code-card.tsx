import type { ReactNode } from 'react';

type ReactCodeCardProps = {
  content: ReactNode;
  label: string;
};

export function ReactCodeCard({ content, label }: ReactCodeCardProps) {
  return (
    <section className="react-code-panel" aria-label={label}>
      {content}
    </section>
  );
}
