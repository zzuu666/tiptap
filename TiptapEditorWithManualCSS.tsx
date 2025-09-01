import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// Import Tiptap styles manually
import '@tiptap/core/style.css';

function TiptapEditorWithManualCSS() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Hello World!</p>',
    injectCSS: false, // Disable automatic injection
  });

  return (
    <div>
      <h1>Tiptap Editor with Manual CSS</h1>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TiptapEditorWithManualCSS;