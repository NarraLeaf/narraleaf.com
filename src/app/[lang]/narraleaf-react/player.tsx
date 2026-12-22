'use client';

import { useEffect, useRef, useState } from 'react';

type ReactDemoPlayerProps = {
  src: string;
  title: string;
};

/**
 * The hero demo iframe, held back until its own document has loaded.
 *
 * Chromium paints an iframe's initial canvas white, which covered the
 * player's dark backdrop and loading bar for the whole load. The wrapper
 * carries `data-ready` so the stylesheet can fade the frame in once the demo
 * document is in place.
 */
export function ReactDemoPlayer(props: ReactDemoPlayerProps) {
  const { src, title } = props;
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    // The frame starts loading while the server HTML streams in, so it can
    // finish before hydration attaches `onLoad`, and that event is never
    // replayed. Same-origin frames expose their document, so catch an
    // already-loaded frame by checking that the demo replaced about:blank.
    const doc = frame.contentDocument;
    if (doc && doc.readyState === 'complete' && doc.URL !== 'about:blank') {
      setReady(true);
      return;
    }

    // A frame that finishes between hydration and this effect would also
    // miss React's handler, so watch the element directly as well.
    const handleLoad = () => setReady(true);
    frame.addEventListener('load', handleLoad);
    return () => frame.removeEventListener('load', handleLoad);
  }, []);

  return (
    <div className="react-player" data-ready={ready ? 'true' : 'false'}>
      <iframe ref={frameRef} title={title} src={src} onLoad={() => setReady(true)} />
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            '<style>.leaf-home .react-page .react-player iframe{opacity:1;pointer-events:auto}</style>',
        }}
      />
    </div>
  );
}
