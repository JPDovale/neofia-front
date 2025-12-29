import type {
  Coordinates,
  HandlePosition,
  Node,
} from "@/hooks/useMindMapState";

export function getControlPoint(
  from: Coordinates,
  to: Coordinates
): Coordinates {
  const deltaX = to.x - from.x;
  const deltaY = to.y - from.y;

  return {
    x: from.x + deltaX * 0.5 - deltaY * 0.12,
    y: from.y + deltaY * 0.5 + deltaX * 0.12,
  };
}

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function getHandleCoordinates(
  node: Node,
  handle: HandlePosition
): Coordinates {
  switch (handle) {
    case "left":
      return {
        x: node.position.x,
        y: node.position.y + node.height / 2,
      };
    case "right":
      return {
        x: node.position.x + node.width,
        y: node.position.y + node.height / 2,
      };
    case "top":
      return {
        x: node.position.x + node.width / 2,
        y: node.position.y,
      };
    case "bottom":
    default:
      return {
        x: node.position.x + node.width / 2,
        y: node.position.y + node.height,
      };
  }
}
