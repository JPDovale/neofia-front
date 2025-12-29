import {
  useMindMapState,
  type HandlePosition,
  type Node,
} from "@/hooks/useMindMapState";
import { useMindMapNodeEvents } from "@/hooks/useMindMapNodeEvents";
import { TextNode } from "./TextNode";
import { MainNode } from "./MainNode";
import { DefaultNode } from "./DefaultNode";
import { useState, type CSSProperties } from "react";
import { RxPencil1 } from "react-icons/rx";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";

interface MindMapNodeProps {
  node: Node;
}
const handleDefinitions: ReadonlyArray<{
  id: HandlePosition;
  style: CSSProperties;
}> = [
  {
    id: "top",
    style: {
      top: "-4px",
      left: "50%",
      transform: "translate(-50%, 0)",
      zIndex: 100,
    },
  },
  {
    id: "right",
    style: {
      top: "50%",
      right: "-4px",
      transform: "translate(0, -50%)",
      zIndex: 100,
    },
  },
  {
    id: "bottom",
    style: {
      bottom: "-4px",
      left: "50%",
      transform: "translate(-50%, 0)",
      zIndex: 100,
    },
  },
  {
    id: "left",
    style: {
      top: "50%",
      left: "-4px",
      transform: "translate(0, -50%)",
      zIndex: 100,
    },
  },
];

export function MindMapNode({ node }: MindMapNodeProps) {
  const [contextIsOpen, setContextIsOpen] = useState(false);
  const {
    selectedNode,
    activeConnection,
    removeNode,
    updateNode,
    setActiveNode,
  } = useMindMapState();

  const {
    isDragging,
    selectNode,
    nodePointerDown,
    nodePointerMove,
    nodePointerEnter,
    nodePointerLeave,
    nodePointerUp,
    resizePointerDown,
    isHovered,
    connectorPointerDown,
  } = useMindMapNodeEvents({ node });

  return (
    <ContextMenu onOpenChange={setContextIsOpen}>
      <ContextMenuTrigger asChild>
        <div
          onDoubleClick={() => {
            selectNode(node.id);
            setActiveNode(null);
          }}
          onPointerDown={nodePointerDown}
          onPointerMove={nodePointerMove}
          onPointerUp={nodePointerUp}
          onPointerLeave={nodePointerLeave}
          onPointerEnter={nodePointerEnter}
          data-dragging={isDragging}
          data-background={node.style.background}
          data-selected={selectedNode?.id === node.id}
          className={
            node.type === "text"
              ? "absolute data-[background=transparent]:bg-transparent data-[background=transparent]:border-none data-[background=transparent]:shadow-none z-10 bg-zinc-800 scrollbar text-white rounded-md border border-zinc-600 shadow data-[dragging=true]:cursor-grab data-[selected=true]:border-2 data-[selected=true]:border-amber-500"
              : node.type === "main"
              ? "text-5xl z-10 text-white data-[background=transparent]:border-none rounded-full border-4 border-white flex items-center justify-center absolute"
              : "text-white absolute z-10 flex items-center justify-center"
          }
          style={{
            top: node.position.y,
            left: node.position.x,
            width: node.width === 0 ? "fit-content" : node.width,
            height: node.height === 0 ? "fit-content" : node.height,
          }}
        >
          {handleDefinitions.map((handle) => (
            <div
              data-hidden={!isHovered || selectedNode?.id === node.id}
              key={handle.id}
              className={`absolute data-[hidden=true]:hidden h-3 w-3 rounded-full border border-zinc-600 bg-zinc-400 shadow-sm transition-colors cursor-crosshair data-[active=true]:bg-sky-400 data-[active=true]:border-sky-300`}
              style={handle.style}
              role="button"
              data-active={
                activeConnection?.nodeId === node.id &&
                activeConnection.handle === handle.id
              }
              onPointerDown={(event) => connectorPointerDown(event, handle.id)}
            />
          ))}

          {selectedNode?.id === node.id && (
            <div
              onPointerDown={resizePointerDown}
              role="separator"
              aria-label="Redimensionar"
              className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full cursor-se-resize bg-blue-400"
            />
          )}

          <div className="overflow-hidden flex max-h-full min-h-full min-w-full">
            {node.type === "text" && <TextNode node={node} />}
            {node.type === "main" && <MainNode node={node} />}
            {node.type === "default" && <DefaultNode node={node} />}
          </div>
        </div>
      </ContextMenuTrigger>

      {contextIsOpen && (
        <ContextMenuContent className="w-48 flex flex-col gap-0.5 p-2 rounded-[4px]">
          <span className="text-xs font-semibold px-2">Editar nó</span>
          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onMouseDown={() =>
              updateNode({
                ...node,
                style: {
                  background: "transparent",
                },
              })
            }
          >
            Fundo transparente
          </button>

          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onMouseDown={() => removeNode(node)}
          >
            Excluir nó
          </button>

          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onMouseDown={() => updateNode({ ...node, connections: [] })}
          >
            Remover conexões
          </button>
        </ContextMenuContent>
      )}
    </ContextMenu>
  );
}
