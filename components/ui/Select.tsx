import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  isRequired?: boolean;
}

export default function Select({
  label,
  options,
  error,
  isRequired = false,
  id,
  className = '',
  ...props
}: SelectProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="block text-sm font-medium text-[#374151] mb-1.5">
        {label}
        {isRequired && <span className="text-[#DC2626] ml-0.5">*</span>}
      </label>
      <select
        id={inputId}
        className={`
          w-full rounded-md border px-3 py-2 text-sm text-[#111827]
          transition-colors duration-150 bg-white appearance-none
          bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%236B7280%22%20d%3D%22M2.22%204.22a.75.75%200%20011.06%200L6%206.94l2.72-2.72a.75.75%200%20111.06%201.06l-3.25%203.25a.75.75%200%2001-1.06%200L2.22%205.28a.75.75%200%20010-1.06z%22%2F%3E%3C%2Fsvg%3E')]
          bg-[length:12px] bg-[right_12px_center] bg-no-repeat pr-9
          focus:outline-none focus:ring-2 focus:ring-[#2D3282] focus:border-[#2D3282]
          ${error ? 'border-[#DC2626]' : 'border-[#D1D5DB]'}
          disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] disabled:cursor-not-allowed
          ${className}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-[#DC2626]">{error}</p>}
    </div>
  );
}
