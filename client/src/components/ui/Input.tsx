import type { InputHTMLAttributes } from 'react';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

const labelClass = 'flex flex-col gap-1 text-sm font-medium text-gray-700';
const inputClass =
  'rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900';

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <label className={labelClass}>
      {label}
      <input {...props} className={`${inputClass} ${className}`.trim()} />
    </label>
  );
}
