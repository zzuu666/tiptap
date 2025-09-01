import React, { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

function TiptapEditor() {
  const observerRef = useRef<MutationObserver | null>(null);
  
  useEffect(() => {
    // Monitor DOM changes to see when styles are added/removed
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === 'STYLE') {
              console.log('Style element added:', node);
              if ((node as Element).hasAttribute('data-tiptap-style')) {
                console.log('Tiptap style element added with content:', (node as Element).innerHTML);
              }
            }
          });
          
          mutation.removedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === 'STYLE') {
              console.log('Style element removed:', node);
              if ((node as Element).hasAttribute('data-tiptap-style')) {
                console.log('Tiptap style element removed with content:', (node as Element).innerHTML);
              }
            }
          });
        }
      });
    });
    
    observer.observe(document.head, {
      childList: true,
      subtree: true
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

  useEffect(() => {
    if (editor) {
      console.log('Editor created');
      
      // Check for style elements after a delay
      setTimeout(() => {
        const tiptapStyles = document.querySelectorAll('style[data-tiptap-style]');
        console.log('Tiptap style elements found after 1s:', tiptapStyles.length);
        tiptapStyles.forEach((style, index) => {
          console.log(`Style ${index}:`, style.innerHTML);
        });
      }, 1000);
      
      // Check again after 5 seconds
      setTimeout(() => {
        const tiptapStyles = document.querySelectorAll('style[data-tiptap-style]');
        console.log('Tiptap style elements found after 5s:', tiptapStyles.length);
        tiptapStyles.forEach((style, index) => {
          console.log(`Style ${index}:`, style.innerHTML);
        });
      }, 5000);
    }
  }, [editor]);

  return (
    <div>
      <h1>Tiptap injectCSS Test</h1>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TiptapEditor;