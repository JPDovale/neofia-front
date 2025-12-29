import { getControlPoint, getHandleCoordinates } from "./utils";
import { Segment } from "./Segment";
import { useMindMapState, type SegmentType } from "@/hooks/useMindMapState";

export function MindMapSegments() {
  const { scale, nodes, activeConnection, draftPointer } = useMindMapState();

  const segments: SegmentType[] = [];

  nodes.forEach((node) => {
    node.connections.forEach((connection) => {
      const nodeTo = nodes.find((n) => n.id === connection.id);

      if (nodeTo) {
        const fromPossRecalculated = getHandleCoordinates(
          node,
          connection.fromPoss
        );

        const toPossRecalculated = getHandleCoordinates(
          nodeTo,
          connection.toPoss
        );

        segments.push({
          id: `${node.id}:${connection.fromPoss}->${connection.id}:${connection.toPoss}`,
          from: fromPossRecalculated,
          to: toPossRecalculated,
          midPoint: connection.midPoint,
          handleFromPos: connection.fromPoss,
          handleToPos: connection.toPoss,
        });
      }
    });
  });

  const draftSegment =
    activeConnection && draftPointer
      ? (() => {
          const sourceNode = nodes.find(
            (node) => node.id === activeConnection.nodeId
          );

          if (!sourceNode) {
            return null;
          }

          return {
            id: `draft-${sourceNode.id}-${activeConnection.handle}`,
            from: getHandleCoordinates(sourceNode, activeConnection.handle),
            to: draftPointer,
          };
        })()
      : null;

  const draftControlPoint = draftSegment
    ? getControlPoint(draftSegment.from, draftSegment.to)
    : null;

  if (segments.length <= 0 && !draftSegment) return;

  return (
    <svg
      className="pointer-events-none absolute inset-0 overflow-visible"
      width="100%"
      height="100%"
    >
      {segments.map((segment) => (
        <Segment segment={segment} scale={scale} key={segment.id} />
      ))}

      {draftSegment && draftControlPoint && (
        <path
          key={draftSegment.id}
          d={`M ${draftSegment.from.x} ${draftSegment.from.y} ${draftSegment.to.x} ${draftSegment.to.y}`}
          stroke="rgba(125, 211, 252, 0.75)"
          strokeWidth={3 / (scale * 1.7)}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${6 / (scale * 1.7)} ${12 / (scale * 1.7)}`}
        />
      )}
    </svg>
  );
}
