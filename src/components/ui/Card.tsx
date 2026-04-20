import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  noPad?: boolean;
};

export function Card({ children, className, noPad }: Props) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-white dark:bg-[#1a1d2e] dark:border-[#2a2d3e] shadow-sm",
        !noPad && "p-5",
        className
      )}
    >
      {children}
    </div>
  );
}
