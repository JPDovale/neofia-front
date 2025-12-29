import { useEditor } from "@/hooks/useEditor";
import { useMindMapState, type Node } from "@/hooks/useMindMapState";
import { Editor } from "../Editor";
import { useEffect } from "react";
import parse from "html-react-parser";

interface TextNodeProps {
  node: Node;
}

export function TextNode({ node }: TextNodeProps) {
  const { setActiveNode, setSelectedNode, selectedNode } = useMindMapState();

  const { editor } = useEditor({
    onDiff: (v) => {},
    preValueKey: `@neofia-node-backup:${node.id}`,
    preValue: node.content ?? "",
  });

  useEffect(() => {
    if (selectedNode?.id === node.id) {
      editor.chain().focus().run();
    }
  }, [selectedNode]);

  if (selectedNode?.id !== node.id) {
    return (
      <div
        onDoubleClick={() => {
          setSelectedNode(node);
          setActiveNode(null);
        }}
        className="prose p-4 prose-purple group prose-invert prose-sm min-h-full outline-none "
      >
        {parse(node.content)}
      </div>
    );
  }

  return <Editor editor={editor} selectable={selectedNode?.id === node.id} />;
}
