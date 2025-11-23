import React from 'react';
import { Role } from '../types';
import { getMonthName, parseMonth } from '../utils/dateUtils';

interface HeaderProps {
  roles: Role[];
  activeRole: Role | null;
  activeMonth: string;
  onRoleChange: (roleId: string) => void;
  onMonthChange: (month: string) => void;
  onAddRole: () => void;
  onEditRole: () => void;
  onExport: () => void;
  onImport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  roles,
  activeRole,
  activeMonth,
  onRoleChange,
  onMonthChange,
  onAddRole,
  onEditRole,
  onExport,
  onImport,
}) => {
  const { year, month } = parseMonth(activeMonth);

  // Generate month options for the past year and next year
  const monthOptions: { value: string; label: string }[] = [];
  const currentYear = new Date().getFullYear();
  for (let y = currentYear - 1; y <= currentYear + 1; y++) {
    for (let m = 0; m < 12; m++) {
      const value = `${y}-${String(m + 1).padStart(2, '0')}`;
      monthOptions.push({
        value,
        label: `${getMonthName(m)} ${y}`,
      });
    }
  }

  return (
    <header className="bg-slate-800 text-white px-6 py-4 shadow-lg">
      <div className="max-w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="bg-green-500 rounded-lg p-2">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold">GrowthAfrica Time Tracker</h1>
              <p className="text-sm text-slate-300">Multi-Role Time Planning & Recording</p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Role Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="role-select" className="text-sm font-medium text-slate-300">
                Role:
              </label>
              <select
                id="role-select"
                value={activeRole?.id || ''}
                onChange={(e) => onRoleChange(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                style={{
                  borderLeftColor: activeRole?.color || 'transparent',
                  borderLeftWidth: '4px',
                }}
              >
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              <button
                onClick={onAddRole}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                title="Add new role"
              >
                + Role
              </button>
              {activeRole && (
                <button
                  onClick={onEditRole}
                  className="bg-slate-600 hover:bg-slate-500 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                  title="Edit role"
                >
                  Edit
                </button>
              )}
            </div>

            {/* Month Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="month-select" className="text-sm font-medium text-slate-300">
                Month:
              </label>
              <select
                id="month-select"
                value={activeMonth}
                onChange={(e) => onMonthChange(e.target.value)}
                className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {monthOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Data Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={onExport}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                title="Export data"
              >
                Export
              </button>
              <button
                onClick={onImport}
                className="bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                title="Import data"
              >
                Import
              </button>
            </div>
          </div>
        </div>

        {/* Active Role Info */}
        {activeRole && (
          <div
            className="mt-4 px-4 py-2 rounded-lg"
            style={{ backgroundColor: `${activeRole.color}20`, borderLeft: `4px solid ${activeRole.color}` }}
          >
            <p className="text-sm">
              <span className="font-semibold">{activeRole.name}</span>
              <span className="text-slate-300 ml-2">- {activeRole.description}</span>
            </p>
          </div>
        )}
      </div>
    </header>
  );
};
