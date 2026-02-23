import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helperText?: string;
  isRequired?: boolean;
}

export default function TextArea({
  label,
  error,
  helperText,
  isRequired = false,
  id,
  className = '',
  ...props
}: TextAreaProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="block text-sm font-medium text-[#374151] mb-1.5">
        {label}
        {isRequired && <span className="text-[#DC2626] ml-0.5">*</span>}
      </label>
      <textarea
        id={inputId}
        rows={3}
        className={`
          w-full rounded-md border px-3 py-2 text-sm text-[#111827]
          placeholder:text-[#9CA3AF] transition-colors duration-150 resize-none
          focus:outline-none focus:ring-2 focus:ring-[#2D3282] focus:border-[#2D3282]
          ${error ? 'border-[#DC2626] focus:ring-[#DC2626] focus:border-[#DC2626]' : 'border-[#D1D5DB]'}
          disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] disabled:cursor-not-allowed
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-[#DC2626]">{error}</p>}
      {helperText && !error && <p className="mt-1 text-xs text-[#6B7280]">{helperText}</p>}
    </div>
  );
}
