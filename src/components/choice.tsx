import { cn } from "@/lib/utils";

/** Toggle button used by every filter; filled means it is on. */
export const Choice = ({
  isOn,
  onClick,
  className,
  children,
}: {
  isOn: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={isOn}
    onClick={onClick}
    className={cn(
      "min-h-9 rounded-full border px-3.5 text-left text-xs font-medium transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.97]",
      isOn
        ? "border-primary bg-primary text-primary-foreground"
        : "border-border bg-background/85 text-foreground hover:bg-accent",
      className
    )}
  >
    {children}
  </button>
);
