import {
  EditorContent,
  Editor as EditorTipTap,
  type EditorContentProps,
} from "@tiptap/react";
import { BubbleMenuEditor } from "./BubbleMenuEditor";
import {
  FloatingMenuEditor,
  type EditorMenuOption,
} from "./FloatingMenuEditor";

interface EditorProps extends EditorContentProps {
  editor: EditorTipTap | null;
  selectable?: boolean;
  menuOptions?: EditorMenuOption[];
}

export function Editor({
  editor,
  menuOptions = [],
  selectable = true,
  ...props
}: EditorProps) {
  return (
    <>
      <EditorContent
        className={`prose z-100 p-4 prose-purple group prose-invert prose-sm min-h-full outline-none ${
          selectable ? "selectable" : ""
        }`}
        editor={editor}
        {...props}
      />
      <BubbleMenuEditor editor={editor} />
      <FloatingMenuEditor menuOptions={menuOptions} editor={editor} />
    </>
  );
}
