import { useLocalStorage } from "./useLocalStorage";
import { useEditor as useEditorTipTap } from "@tiptap/react";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import Typography from "@tiptap/extension-typography";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import FontFamily from "@tiptap/extension-font-family";
import PlaceholderEditor from "@tiptap/extension-placeholder";
import { useEffect } from "react";
import { useEditorDebounce } from "./useEditorDebounce";

interface UseEditorProps {
  preValueKey: string;
  preValue?: string;
  onDiff: (v: string) => void;
  disableDebounce?: boolean;
}

export function useEditor({
  onDiff,
  preValueKey,
  disableDebounce = false,
  preValue: _preValue,
}: UseEditorProps) {
  const lcStorage = useLocalStorage();

  const preValue = lcStorage.get<string>(preValueKey) ?? _preValue ?? "";

  const _editor = useEditorTipTap({
    onUpdate: ({ editor }) => lcStorage.set(preValueKey, editor.getHTML()),
    extensions: [
      StarterKit,
      Color,
      TextStyle,
      Typography,
      FontFamily.configure({
        types: ["textStyle"],
      }),
      Link.configure({
        protocols: ["https"],
        HTMLAttributes: {
          target: "_blank",
        },
      }),
      Highlight.configure({
        multicolor: true,
      }),
      TextAlign.configure({
        alignments: ["left", "right", "center", "justify"],
        types: ["heading", "paragraph", "blockquote", "list"],
        defaultAlignment: "left",
      }),
      PlaceholderEditor.configure({
        placeholder: "Digite algo...",
      }),
    ],
    content: preValue,
    editorProps: {
      attributes: {
        class: "outline-none",
      },
    },
  });

  useEffect(() => {
    if (preValue === _editor?.getHTML()) return;
    _editor?.commands.setContent(preValue);
  }, [_editor, preValue]);

  function getValue() {
    return _editor?.getHTML();
  }

  useEditorDebounce({ disableDebounce, editorKey: preValueKey, fn: onDiff });

  const editor = {
    editor: _editor,
    getValue,
    state: getValue(),
  };

  return editor;
}
