"use client";

import { useId } from "react";

export type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  /** Optional labels for each side, e.g. ["Monthly", "Yearly"] */
  sideLabels?: [string, string];
  className?: string;
};

export function Switch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
  sideLabels,
  className = "",
}: SwitchProps) {
  const id = useId();

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-slate-700 cursor-pointer select-none"
        >
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        {sideLabels && (
          <span
            className={`text-sm font-medium select-none ${
              !checked ? "text-slate-900" : "text-slate-400"
            }`}
          >
            {sideLabels[0]}
          </span>
        )}
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          onClick={() => onCheckedChange(!checked)}
          className={`
           bg-black relative inline-flex h-6 w-[180px] shrink-0 cursor-pointer rounded-full
            border-2 border-transparent transition-colors duration-200 ease-in-out
            focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2
            disabled:cursor-not-allowed disabled:opacity-50
          `}
        >
          <span
            className={`
              pointer-events-none inline-block h-5 w-[90px] transform rounded-full
              bg-white shadow ring-0 transition duration-200 ease-in-out
              ${checked ? "translate-x-[96%]" : "translate-x-0"}
            `}
          />
        </button>
        {sideLabels && (
          <span
            className={`text-sm font-medium select-none ${
              checked ? "text-slate-900" : "text-slate-400"
            }`}
          >
            {sideLabels[1]}
          </span>
        )}
      </div>
    </div>
  );
}

export default Switch;
