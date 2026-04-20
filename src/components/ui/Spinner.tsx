import React from "react";

export function Spinner({ size = 24 }: { size?: number }) {
  const style = { width: size, height: size } as React.CSSProperties;
  return (
    <div
      style={style}
      className="border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"
    />
  );
}

export function PageSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center dark:bg-[#0f1117]">
      <Spinner size={36} />
    </div>
  );
}
