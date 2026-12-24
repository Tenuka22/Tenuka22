import { cn } from "@/lib/utils";

/** Toggle button used by every filter; the marker colour shows it is on. */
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
      "min-h-11 rounded-md border px-3.5 text-left font-medium transition-colors",
      isOn
        ? "border-marker bg-marker text-on-marker"
        : "border-line hover:border-ink",
      className
    )}
  >
    {children}
  </button>
);
