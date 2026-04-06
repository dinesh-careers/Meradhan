import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { BiCaretUp } from "react-icons/bi";
import {
    FaCheckSquare
} from "react-icons/fa";


export function KycSteListItem({
  icon,
  label,
  isActive,
  isDone,
}: {
  icon: ReactNode;
  label: string;
  isActive?: boolean;
  isDone?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex lg:flex-row flex-col items-center gap-3 px-1 py-3 border-border lg:border-b text-muted-foreground text-sm lg:text-left text-center cursor-default select-none",
        isActive && "text-primary font-normal",
        isDone && "font-normal text-foreground"
      )}
    >
      <span className="hidden lg:block">
        {isDone ? <FaCheckSquare className="text-green-600" size={16} /> : icon}
      </span>
      <span>{label}</span>

      {isActive && !isDone && (
        <span className="lg:hidden -bottom-[11px] absolute text-primary">
          <BiCaretUp size={30} />
        </span>
      )}

      {isDone && (
        <span className="lg:hidden -bottom-2.5 absolute text-primary">
          <FaCheckSquare className="z-20 bg-background text-green-600" size={18} />
        </span>
      )}
    </div>
  );
}