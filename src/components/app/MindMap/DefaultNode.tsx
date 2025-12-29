import { useMindMapState, type Node } from "@/hooks/useMindMapState";
import { useEffect, useState } from "react";

interface DefaultNodeProps {
  node: Node;
}

export function DefaultNode({ node }: DefaultNodeProps) {
  const [content, setContent] = useState(node.content);
  const { updateNode, selectedNode } = useMindMapState();

  useEffect(() => {
    if (node.content !== content) {
      const nodeUpdated = node;
      nodeUpdated.content = content;
      updateNode(nodeUpdated);
    }
  }, [selectedNode]);

  return (
    <textarea
      id={node.id}
      key={node.id}
      className={`outline-none flex resize-none overflow-hidden p-0 m-0 border-b border-b-white min-w-full min-h-full text-lg ${
        selectedNode?.id === node.id ? "selectable" : ""
      }`}
      value={content}
      onPointerEnter={(e) => e.currentTarget.focus()}
      onChange={(e) => setContent(e.target.value)}
      disabled={selectedNode?.id !== node.id}
    />
  );
}
