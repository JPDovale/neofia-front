import { MindMapNode } from "./Node";
import { MindMapBackground } from "./Background";
import { MindMapSegments } from "./Segments";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { useMindMapState } from "@/hooks/useMindMapState";
import { useMindMapBoardEvents } from "@/hooks/useMindMapBoardEvents";

export function MindMapRoot() {
  const { offset, scale, nodes, isPanning } = useMindMapState();
  const {
    boardPointerDown,
    boardPointerMove,
    boardPointerUp,
    boardPointerWheel,
    createNode,
    contextIsOpen,
    setContextIsOpen,
  } = useMindMapBoardEvents();

  return (
    <ContextMenu onOpenChange={setContextIsOpen}>
      <ContextMenuTrigger asChild>
        <div
          onMouseDown={boardPointerDown}
          onMouseMove={boardPointerMove}
          onMouseUp={boardPointerUp}
          onWheel={boardPointerWheel}
          data-panning={isPanning}
          className="relative overflow-hidden min-w-full min-h-full bg-zinc-900 data-[panning=true]:cursor-grabbing"
        >
          <MindMapBackground />

          <div
            className="absolute inset-0"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
              transformOrigin: "0 0",
            }}
          >
            <MindMapSegments />

            {nodes.map((node) => (
              <MindMapNode node={node} key={node.id} />
            ))}
          </div>
        </div>
      </ContextMenuTrigger>

      {contextIsOpen && (
        <ContextMenuContent className="w-48 flex flex-col gap-0.5 p-2 rounded-[4px]">
          <span className="text-xs font-semibold px-2">Ferramental</span>

          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onMouseDown={createNode}
          >
            Criar novo nó
          </button>

          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onPointerDown={(e) => createNode(e, "main")}
          >
            Criar novo cental
          </button>

          <button
            className="text-xs hover:bg-zinc-700 w-auto py-0.5 px-2 flex rounded-[4px]"
            onPointerDown={(e) => createNode(e, "text")}
          >
            Criar novo nó de texto
          </button>
        </ContextMenuContent>
      )}
    </ContextMenu>
  );
}
