import { Editor } from "@tiptap/react";
import { FloatingMenu } from "@tiptap/react/menus";
import { RxText } from "react-icons/rx";
import { Heading1, Heading2, Heading3, Heading4, List } from "lucide-react";
import * as State from "@tiptap/pm/state";
import { MenuOption } from "./MenuOption";
import type { ReactNode } from "react";
import { Popover, PopoverContent } from "@/components/ui/popover";

export interface EditorMenuOption {
  icon: ReactNode;
  title: string;
  description: string;
  handler: () => void;
}

interface FloatingMenuEditorProps {
  editor: Editor | null;
  menuOptions: EditorMenuOption[];
}

interface ItShouldShowProps {
  state: State.EditorState;
}

export function FloatingMenuEditor({
  editor,
  menuOptions = [],
}: FloatingMenuEditorProps) {
  if (!editor) return null;

  function itShouldShow({ state }: ItShouldShowProps): boolean {
    const { $from } = state.selection;
    const currentLineText = $from.nodeBefore?.textContent;

    return (
      currentLineText === "/" && $from.nodeAfter?.textContent === undefined
    );
  }

  function removeBackSlash() {
    if (!editor) return;

    editor
      .chain()
      .focus()
      .command(({ tr, editor: edt }) => {
        const { doc } = edt.state;
        const newDoc = doc.toJSON();

        function removeBackSlashesFromText(node: any) {
          if (node.content) {
            node.content = node.content.filter(
              (n: any) => !(n.type === "text" && n.text === "/")
            );

            node.content.forEach(removeBackSlashesFromText);
            if (node.content.length === 0) {
              const { content: _, ...rest } = node;
              node = { ...rest };
            }
          }
        }

        removeBackSlashesFromText(newDoc);

        const newState = editor.schema.nodeFromJSON(newDoc);
        tr.replaceWith(0, doc.nodeSize - 2, newState);
        return true;
      })
      .run();
  }

  if (!editor) return null;

  return (
    <Popover open>
      <PopoverContent>
        <FloatingMenu
          options={{
            placement: "bottom-end",
          }}
          className="shadow-lg z-100 border shadow-black rounded-md overflow-hidden border-y-zinc-600 flex flex-col p-2 gap-1 bg-zinc-800"
          editor={editor}
          shouldShow={itShouldShow}
        >
          {menuOptions.length > 0 && (
            <>
              {menuOptions.map((option) => (
                <MenuOption
                  key={option.title}
                  {...option}
                  handler={() => {
                    option.handler();
                    removeBackSlash();
                  }}
                />
              ))}
              <div className="w-full h-px bg-gray400"></div>
            </>
          )}

          <MenuOption
            title="Texto"
            description="Comece com um texto simples"
            icon={<RxText className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().setParagraph().run();
              removeBackSlash();
            }}
          />

          <MenuOption
            title="Titulo 1"
            description="Insira um bloco de titulo primário"
            icon={<Heading1 className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().toggleHeading({ level: 1 }).run();
              removeBackSlash();
            }}
          />

          <MenuOption
            title="Titulo 2"
            description="Insira um bloco de titulo secundário"
            icon={<Heading2 className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().toggleHeading({ level: 2 }).run();
              removeBackSlash();
            }}
          />

          <MenuOption
            title="Titulo 3"
            description="Insira um bloco de titulo terciário"
            icon={<Heading3 className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().toggleHeading({ level: 3 }).run();
              removeBackSlash();
            }}
          />

          <MenuOption
            title="Titulo 4"
            description="Insira um bloco de titulo pequeno"
            icon={<Heading4 className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().toggleHeading({ level: 4 }).run();
              removeBackSlash();
            }}
          />

          <MenuOption
            title="Lista"
            description="Insira uma lista numerada"
            icon={<List className="w-10 h-10 p-2" />}
            handler={() => {
              editor.chain().focus().toggleOrderedList().run();
              removeBackSlash();
            }}
          />
        </FloatingMenu>
      </PopoverContent>
    </Popover>
  );
}
