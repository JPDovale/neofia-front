import { useMindMapState, type Node } from "@/hooks/useMindMapState";
import { useEffect, useState } from "react";

interface MainNodeProps {
  node: Node;
}

export function MainNode({ node }: MainNodeProps) {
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
    <input
      className={`outline-none selectable text-wrap font-bold leading-none self-center w-full text-center flex justify-center items-center ${
        selectedNode?.id === node.id ? "selectable" : ""
      }`}
      value={content}
      onChange={(e) => setContent(e.target.value)}
      onPointerEnter={(e) => e.currentTarget.focus()}
      disabled={selectedNode?.id !== node.id}
      style={{
        top: node.position.y,
        left: node.position.x,
        width: node.width === 0 ? "fit-content" : node.width,
        height: node.height === 0 ? "fit-content" : node.height,
      }}
    />
  );
}
