import { clamp, getHandleCoordinates } from "@/components/app/MindMap/utils";
import {
  useMindMapState,
  type HandlePosition,
  type Node,
} from "./useMindMapState";
import { useState } from "react";

interface UseMindMapNodeEvents {
  node: Node;
}

export function useMindMapNodeEvents({ node }: UseMindMapNodeEvents) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const {
    findNode,
    setSelectedNode,
    selectedNode,
    activeConnection,
    setActiveConnection,
    setDraftPointer,
    resetConnectionDraft,
    updateNode,
    offset,
    scale,
    setActiveNode,
    activeNode,
    setScale,
    setOffset,
  } = useMindMapState();

  function selectNode(nodeId?: string) {
    if (!nodeId) {
      setSelectedNode(null);
      return;
    }

    if (selectedNode?.id === nodeId) {
      setSelectedNode(null);
      return;
    }

    const node = findNode(nodeId);

    if (node) {
      setScale(1);
      setOffset({
        x: -node.position.x + window.innerWidth / 2 - node.width / 2,
        y: -node.position.y + window.innerHeight / 2 - node.height / 2,
      });
      setSelectedNode(node);
    }
  }

  function nodePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (selectedNode?.id === node.id) return;
    if (event.button !== 0) {
      return;
    }

    event.stopPropagation();
    event.preventDefault();

    const pointerPosition = { x: event.clientX, y: event.clientY };
    const worldPoint = {
      x: (pointerPosition.x - offset.x) / scale,
      y: (pointerPosition.y - offset.y) / scale,
    };

    setActiveNode({
      id: node.id,
      pointerId: event.pointerId,
      initialPointer: worldPoint,
      initialPosition: node.position,
    });

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function nodePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (selectedNode?.id === node.id) return;
    const active = activeNode;
    if (
      !active ||
      active.id !== node.id ||
      active.pointerId !== event.pointerId
    ) {
      return;
    }

    event.stopPropagation();

    const pointerPosition = { x: event.clientX, y: event.clientY };
    const worldPoint = {
      x: (pointerPosition.x - offset.x) / scale,
      y: (pointerPosition.y - offset.y) / scale,
    };

    const delta = {
      x: worldPoint.x - active.initialPointer.x,
      y: worldPoint.y - active.initialPointer.y,
    };

    const nextPosition = {
      x: active.initialPosition.x + delta.x,
      y: active.initialPosition.y + delta.y,
    };

    updateNode({
      ...node,
      position: nextPosition,
    });
    setIsHovered(false);
  }

  function nodePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    const active = activeNode;
    if (
      !active ||
      active.id !== node.id ||
      active.pointerId !== event.pointerId
    ) {
      return;
    }

    event.stopPropagation();

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    setActiveNode(null);
    setIsDragging(false);
    setIsHovered(true);
  }

  function nodePointerEnter(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsHovered(true);
  }

  function nodePointerLeave(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    nodePointerUp(event);
    setIsHovered(false);
  }

  function connectorPointerDown(
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    handle: HandlePosition
  ) {
    event.stopPropagation();
    event.preventDefault();

    const nodeId = node.id;

    if (!activeConnection) {
      setActiveConnection({ nodeId, handle });
      setDraftPointer(getHandleCoordinates(node, handle));
      return;
    }

    if (activeConnection.nodeId === nodeId) {
      if (activeConnection.handle === handle) {
        resetConnectionDraft();
        return;
      }

      setActiveConnection({ nodeId, handle });
      setDraftPointer(getHandleCoordinates(node, handle));
      return;
    }

    const source = activeConnection;

    const sourceNode = findNode(source.nodeId);
    const targetNode = findNode(nodeId);

    if (!targetNode || !targetNode) {
      return;
    }

    if (!sourceNode || !targetNode || sourceNode.id === targetNode.id) {
      resetConnectionDraft();
      return;
    }

    const sourceConnectionExists = sourceNode.connections.some(
      (connection) =>
        connection.id === targetNode.id &&
        connection.fromPoss === source.handle &&
        connection.toPoss === handle
    );

    if (sourceConnectionExists) {
      const sourceNodeUpdated = sourceNode;

      sourceNodeUpdated.connections = sourceNode.connections.filter(
        (connection) =>
          !(
            connection.id === targetNode.id &&
            connection.fromPoss === source.handle &&
            connection.toPoss === handle
          )
      );

      updateNode(sourceNodeUpdated);
      resetConnectionDraft();
      return;
    }

    const targetConnectionExists = targetNode.connections.some(
      (connection) =>
        connection.id === sourceNode.id &&
        connection.fromPoss === handle &&
        connection.toPoss === source.handle
    );

    if (targetConnectionExists) {
      const targetNodeUpdated = targetNode;

      targetNode.connections = targetNode.connections.filter(
        (connection) =>
          !(
            connection.id === sourceNode.id &&
            connection.fromPoss === handle &&
            connection.toPoss === source.handle
          )
      );

      updateNode(targetNodeUpdated);
      resetConnectionDraft();
      return;
    }

    const sourceNodeUpdated = sourceNode;

    sourceNodeUpdated.connections.push({
      id: targetNode.id,
      fromPoss: source.handle,
      toPoss: handle,
    });

    updateNode(sourceNodeUpdated);
    resetConnectionDraft();
  }

  function resizePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveNode({
      id: "draft",
      initialPointer: { x: e.clientX, y: e.clientY },
      initialPosition: { x: 0, y: 0 },
      pointerId: e.pointerId,
    });

    const startX = e.clientX;
    const startY = e.clientY;
    const startW = node.width;
    const startH = node.height;

    function onMove(ev: PointerEvent) {
      const nextW = clamp(startW + (ev.clientX - startX), 40, 1200);
      const nextH = clamp(startH + (ev.clientY - startY), 40, 6000);
      setActiveNode({
        id: "draft",
        initialPointer: { x: e.clientX, y: e.clientY },
        initialPosition: { x: 0, y: 0 },
        pointerId: e.pointerId,
      });

      const newNode = node;

      newNode.width = nextW;
      newNode.height = nextH;

      updateNode(newNode);
    }

    function onUp() {
      setActiveNode(null);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  return {
    isDragging,
    isHovered,
    selectNode,
    nodePointerDown,
    nodePointerMove,
    nodePointerUp,
    nodePointerEnter,
    nodePointerLeave,
    connectorPointerDown,
    resizePointerDown,
  };
}
