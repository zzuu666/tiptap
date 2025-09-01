import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

function TiptapEditorWithConfig() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Hello World!</p>',
    injectCSS: true,
    // Add these options to reduce lifecycle conflicts
    immediatelyRender: false, // Prevents immediate rendering in SSR
    shouldRerenderOnTransaction: false, // Reduces re-renders
  });

  return (
    <div>
      <h1>Tiptap Editor with Optimized Config</h1>
      <EditorContent editor={editor} />
    </div>
  );
}

export default TiptapEditorWithConfig;