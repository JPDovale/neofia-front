import { Popover, PopoverContent } from "@/components/ui/popover";
import { TextAligners } from "./TextAligners";
import { TextHighlighters } from "./TextHighlighters";
import { TextTransformers } from "./TextTransformers";
import { Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import { useMindMapState } from "@/hooks/useMindMapState";

interface BubbleMenuEditorProps {
  editor: Editor | null;
}

export function BubbleMenuEditor({ editor }: BubbleMenuEditorProps) {
  const { selectedNode } = useMindMapState();
  if (!editor) return null;

  return (
    <Popover open={!!selectedNode}>
      <PopoverContent className="z-100">
        <BubbleMenu
          options={{
            placement: "top-start",
          }}
          className="shadow-lg z-100 shadow-black rounded-md overflow-hidden flex bg-zinc-700 border border-zinc-600"
          editor={editor}
        >
          <TextTransformers editor={editor} />
          <TextAligners editor={editor} />
          <TextHighlighters editor={editor} />
        </BubbleMenu>
      </PopoverContent>
    </Popover>
  );
}
