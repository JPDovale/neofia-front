import type { ReactNode } from "react";

interface BubbleOptionProps {
  icon: ReactNode;
  isActive: boolean;
  handler: () => void;
}

export function BubbleOption({ icon, handler, isActive }: BubbleOptionProps) {
  return (
    <button
      type="button"
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handler();
      }}
      data-active={isActive}
      className="p-2 text-sm flex items-center justify-center gap-1.5 leading-none font-medium ease-in-out duration-300 z-200"
    >
      {icon}
    </button>
  );
}
