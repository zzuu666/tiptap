import React, { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

function TiptapEditorWithCSSFix() {
  const observerRef = useRef<MutationObserver | null>(null);

  // CSS persistence effect
  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const selector = "style[data-tiptap-style]";
    const tiptapStyle = document.querySelector(selector)?.innerHTML;
    if (!tiptapStyle) {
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

    return () => {
      observer.disconnect();
    };
  }, []);

  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Hello World!</p>',
    injectCSS: true,
  });

  return (
    <div>
      <h1>Tiptap Editor with CSS Fix</h1>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TiptapEditorWithCSSFix;