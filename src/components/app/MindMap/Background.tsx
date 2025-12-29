import { useMindMapState } from "@/hooks/useMindMapState";

export function MindMapBackground() {
  const { offset, scale } = useMindMapState();

  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, rgba(148, 163, 184, 0.18) 0, rgba(148, 163, 184, 0.18) 1px, transparent 1px)",
        backgroundSize: `${48 * scale}px ${48 * scale}px`,
        backgroundPosition: `${offset.x}px ${offset.y}px`,
      }}
    />
  );
}
