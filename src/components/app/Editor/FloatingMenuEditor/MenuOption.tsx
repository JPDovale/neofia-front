import type { ReactNode } from "react";

interface MenuOptionProps {
  icon: ReactNode;
  title: string;
  description: string;
  handler: () => void;
}

export function MenuOption({
  icon,
  description,
  title,
  handler,
}: MenuOptionProps) {
  return (
    <button
      type="button"
      className="flex gap-2 items-center justify-between min-w-[280px] py-0.5 ease-in-out duration-300 rounded-md"
      onPointerDown={(e) => {
        e.preventDefault();
        e.stopPropagation();
        handler();
      }}
    >
      {icon}
      <div className="flex-1 pr-2">
        <span className="text-sm font-bold">{title}</span>
        <span className="text-xs">{description}</span>
      </div>
    </button>
  );
}
