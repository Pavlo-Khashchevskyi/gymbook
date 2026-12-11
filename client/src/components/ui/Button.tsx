import type { ButtonHTMLAttributes } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const baseClass =
    'rounded-md px-4 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50';
  const variantClass =
    variant === 'primary'
      ? 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900'
      : 'border border-gray-300 text-gray-700 hover:bg-gray-100 focus:ring-gray-900';

  return (
    <button
      {...props}
      className={`${baseClass} ${variantClass} ${className}`.trim()}
    />
  );
}
