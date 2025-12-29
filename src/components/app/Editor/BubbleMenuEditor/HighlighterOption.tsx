import type { ReactNode } from "react";

interface HighlighterOptionProps {
  icon: ReactNode;
  label: ReactNode;
  isActive: boolean;
  handler: () => void;
}

export function HighlighterOption({
  icon,
  handler,
  isActive,
  label,
}: HighlighterOptionProps) {
  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handler();
      }}
      data-active={isActive}
      className="p-2 min-w-[220px] text-xs flex items-center gap-2 leading-none font-medium ease-in-out duration-300"
    >
      {icon}
      {label}
    </button>
  );
}
