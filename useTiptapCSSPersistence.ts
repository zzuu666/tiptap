import { useEffect, useRef } from 'react';

// Custom hook to ensure Tiptap CSS persists
export function useTiptapCSSPersistence() {
  const observerRef = useRef<MutationObserver | null>(null);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    const selector = "style[data-tiptap-style]";
    
    // Wait a bit for the initial CSS to be injected
    const checkAndSetup = () => {
      const tiptapStyle = document.querySelector(selector)?.innerHTML;
      if (!tiptapStyle) {
        // If no style found, try again after a short delay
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
}

// Usage in your component:
// function MyEditor() {
//   useTiptapCSSPersistence();
//   const editor = useEditor({ injectCSS: true, ... });
//   return <EditorContent editor={editor} />;
// }