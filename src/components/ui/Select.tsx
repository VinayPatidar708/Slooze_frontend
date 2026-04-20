import { cn } from "@/lib/utils";

type Props = {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
};

export function Select({ label, options, value, onChange, error, className }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      <select
        title={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full px-3 py-2 rounded-lg border text-sm outline-none transition-all",
          "bg-white dark:bg-[#1a1d2e] text-gray-900 dark:text-gray-100",
          "border-gray-300 dark:border-gray-600",
          "focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20",
          error && "border-red-500",
          className
        )}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
