import { useState } from "react";
import { useMindMapState } from "./useMindMapState";

export function useMindMapBoardEvents() {
  const [contextIsOpen, setContextIsOpen] = useState(false);

  const {
    selectedNode,
    offset,
    setOffset,
    setDraftPointer,
    setIsPanning,
    activeConnection,
    clientToWorld,
    resetConnectionDraft,
    scale,
    setScale,
    addNode,
    setSelectedNode,
    activeNode,
    setActiveNode,
  } = useMindMapState();

  function boardPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (selectedNode) {
      setSelectedNode(null);
    }

    if (event.button !== 0 || selectedNode) {
      return;
    }

    event.preventDefault();

    if (activeConnection) {
      const pointerPosition = { x: event.clientX, y: event.clientY };
      const worldPoint = {
        x: (pointerPosition.x - offset.x) / scale,
        y: (pointerPosition.y - offset.y) / scale,
      };

      addNode({
        connections: [
          {
            fromPoss:
              activeConnection.handle === "bottom"
                ? "top"
                : activeConnection.handle === "left"
                ? "right"
                : activeConnection.handle === "top"
                ? "bottom"
                : "left",
            id: activeConnection.nodeId,
            toPoss: activeConnection.handle,
          },
        ],
        content: "",
        height: 160,
        width: 250,
        style: {},
        id: Math.random().toString().split(".")[1],
        position: worldPoint,
        type: "default",
      });
      resetConnectionDraft();
      return;
    }

    setActiveNode({
      id: "board",
      pointerId: event.pointerId,
      initialPointer: { x: event.clientX, y: event.clientY },
      initialPosition: { x: 0, y: 0 },
    });
    setIsPanning(true);
  }

  function boardPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (activeConnection) {
      setDraftPointer(clientToWorld(event.clientX, event.clientY));
    }

    if (!activeNode) {
      return;
    }

    if (activeNode?.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - activeNode.initialPointer.x;
    const deltaY = event.clientY - activeNode.initialPointer.y;

    if (deltaX === 0 && deltaY === 0) {
      return;
    }

    setOffset({
      x: offset.x + deltaX,
      y: offset.y + deltaY,
    });
    setActiveNode({
      ...activeNode,
      initialPointer: { x: event.clientX, y: event.clientY },
    });
  }

  function boardPointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (activeNode?.pointerId !== event.pointerId) {
      return;
    }

    setActiveNode(null);
    setIsPanning(false);
  }

  function boardPointerWheel(event: React.WheelEvent<HTMLDivElement>) {
    if (selectedNode) return;

    const normalizedDelta = Math.max(-120, Math.min(120, event.deltaY));
    const scaleDelta = Math.exp(-normalizedDelta * 0.001);
    const nextScale = Math.min(3, Math.max(0.2, scale * scaleDelta));

    if (nextScale === scale) {
      return;
    }

    setScale(nextScale);
  }

  function createNode(
    event: React.PointerEvent<HTMLButtonElement>,
    type: "default" | "text" | "main" = "default"
  ) {
    const pointerPosition = { x: event.clientX, y: event.clientY };
    const worldPoint = {
      x: (pointerPosition.x - offset.x) / scale,
      y: (pointerPosition.y - offset.y) / scale,
    };

    addNode({
      connections: [],
      content: "",
      height: 160,
      width: 250,
      style: {},
      id: Math.random().toString().split(".")[1],
      position: worldPoint,
      type,
    });
    setContextIsOpen(false);
  }

  return {
    contextIsOpen,
    setContextIsOpen,
    boardPointerDown,
    boardPointerMove,
    boardPointerUp,
    boardPointerWheel,
    createNode,
  };
}
