import React, { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// Option 1: Import global CSS (recommended for production)
// import './tiptap-global.css';

function TiptapEditorComplete() {
  const observerRef = useRef<MutationObserver | null>(null);

  // Option 2: CSS persistence with MutationObserver (recommended for development)
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const selector = "style[data-tiptap-style]";
    
    const checkAndSetup = () => {
      const tiptapStyle = document.querySelector(selector)?.innerHTML;
      if (!tiptapStyle) {
        setTimeout(checkAndSetup, 100);
        return;
      }

      const ensureStylePresent = (): HTMLStyleElement | null => {
        let styleEl = document.querySelector<HTMLStyleElement>(selector);
        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.setAttribute("data-tiptap-style", "");
          styleEl.innerHTML = tiptapStyle;
          document.head.appendChild(styleEl);
        }
        return styleEl;
      };

      ensureStylePresent();

      const observer = new MutationObserver(() => {
        if (!document.querySelector(selector)) {
          ensureStylePresent();
        }
      });

      observer.observe(document.head, {
        childList: true,
      });

      observerRef.current = observer;
    };

    checkAndSetup();

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Hello World!</p>',
    injectCSS: true, // Keep this true for the MutationObserver to work
    // Option 3: Optimize editor lifecycle
    immediatelyRender: false,
    shouldRerenderOnTransaction: false,
  });

  return (
    <div>
      <h1>Tiptap Editor - Complete Solution</h1>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TiptapEditorComplete;