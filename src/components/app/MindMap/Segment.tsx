import type { Coordinates, SegmentType } from "@/hooks/useMindMapState";
import { useState } from "react";

interface SegmentPros {
  segment: SegmentType;
  scale: number;
}

export function Segment({
  scale,
  segment: { from, id, to, midPoint, handleFromPos, handleToPos },
}: SegmentPros) {
  const [isHidden, setIsHidden] = useState(true);

  function quadPointAt(
    t: number,
    p0: Coordinates,
    p1: Coordinates,
    p2: Coordinates
  ): Coordinates {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
    };
  }

  function lerpPoint(t: number, p0: Coordinates, p1: Coordinates): Coordinates {
    return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
  }

  const tOnPath = midPoint?.posPoint ?? 0.5;
  const midLine = midPoint ? `Q ${midPoint.x} ${midPoint.y}` : "";

  const circlePos = midPoint
    ? quadPointAt(tOnPath, from, midPoint, to)
    : lerpPoint(tOnPath, from, to);

  const fromPossYOffset =
    handleFromPos === "bottom" ? +15 : handleFromPos === "top" ? -15 : 0;

  const fromPossXOffset =
    handleFromPos === "right" ? +15 : handleFromPos === "left" ? -15 : 0;

  const fromX = from.x + fromPossXOffset;
  const fromY = from.y + fromPossYOffset;

  const toPossYOffset =
    handleToPos === "bottom" ? +15 : handleToPos === "top" ? -15 : 0;

  const toPossXOffset =
    handleToPos === "right" ? +15 : handleToPos === "left" ? -15 : 0;

  const toX = to.x + toPossXOffset;
  const toY = to.y + toPossYOffset;

  return (
    <g key={id}>
      <path
        d={`M ${fromX} ${fromY} ${midLine} ${toX} ${toY}`}
        stroke="rgba(250, 250, 250, 0.5)"
        strokeWidth={8 / (scale * 2.7)}
        fill="none"
        strokeLinecap="round"
        style={{ pointerEvents: "stroke" }}
        onMouseEnter={() => setIsHidden(false)}
        onMouseLeave={() => setIsHidden(true)}
      />

      <circle
        cx={circlePos.x}
        cy={circlePos.y}
        r={24 / (scale * 2.7)}
        fill="lightblue"
        stroke="black"
        className={isHidden ? "hidden" : "hidden"}
      />
    </g>
  );
}
