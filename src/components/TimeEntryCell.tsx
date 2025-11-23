import React, { useState, useRef, useEffect } from 'react';

interface TimeEntryCellProps {
  value: number;
  onChange: (value: number) => void;
  isWeekend?: boolean;
  isEditable?: boolean;
  className?: string;
}

export const TimeEntryCell: React.FC<TimeEntryCellProps> = ({
  value,
  onChange,
  isWeekend = false,
  isEditable = true,
  className = '',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value.toString());
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setEditValue(value === 0 ? '' : value.toString());
  }, [value]);

  const handleClick = () => {
    if (isEditable) {
      setIsEditing(true);
      setEditValue(value === 0 ? '' : value.toString());
    }
  };

  const handleBlur = () => {
    setIsEditing(false);
    const numValue = parseFloat(editValue) || 0;
    // Round to nearest 0.5
    const roundedValue = Math.round(numValue * 2) / 2;
    const finalValue = Math.max(0, Math.min(24, roundedValue));
    if (finalValue !== value) {
      onChange(finalValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleBlur();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(value === 0 ? '' : value.toString());
    }
  };

  const bgColor = isWeekend
    ? value > 0
      ? 'bg-amber-100'
      : 'bg-amber-50'
    : value > 0
    ? 'bg-green-100'
    : 'bg-white';

  return (
    <td
      className={`border border-slate-300 text-center w-10 min-w-10 h-8 ${bgColor} ${
        isEditable ? 'cursor-pointer hover:bg-slate-100' : ''
      } ${className}`}
      onClick={handleClick}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full h-full text-center text-sm bg-white border-2 border-green-500 focus:outline-none"
        />
      ) : (
        <span className="text-sm font-medium">{value > 0 ? value : ''}</span>
      )}
    </td>
  );
};
