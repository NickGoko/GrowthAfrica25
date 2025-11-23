import React from 'react';
import { Role, NonWorkType } from '../types';
import { TimeEntryCell } from './TimeEntryCell';
import { getDayDetails, parseMonth, getMonthName, formatDate, getWeeksInMonth } from '../utils/dateUtils';

interface TimeTrackingGridProps {
  role: Role;
  month: string;
  getTimeEntry: (roleId: string, month: string, taskId: string, date: string) => number;
  setTimeEntry: (roleId: string, month: string, taskId: string, date: string, hours: number) => void;
  getNonWorkEntry: (roleId: string, month: string, type: NonWorkType, date: string) => number;
  setNonWorkEntry: (roleId: string, month: string, type: NonWorkType, date: string, hours: number) => void;
  getDailyTotal: (roleId: string, month: string, date: string) => number;
  getTaskTotal: (roleId: string, month: string, taskId: string) => number;
}

const nonWorkTypes: { type: NonWorkType; label: string; color: string }[] = [
  { type: 'learning_development', label: 'Learning & development', color: 'bg-blue-50' },
  { type: 'planning_preparation', label: 'Planning/preparation', color: 'bg-blue-50' },
  { type: 'documentation_recording', label: 'Documentation/recording', color: 'bg-blue-50' },
  { type: 'team_days', label: 'Team days & internal meets', color: 'bg-blue-50' },
  { type: 'public_holiday', label: 'Public holiday/Annual leave', color: 'bg-orange-50' },
  { type: 'sick_leave', label: 'Sick/other leave (unpaid)', color: 'bg-orange-50' },
];

export const TimeTrackingGrid: React.FC<TimeTrackingGridProps> = ({
  role,
  month,
  getTimeEntry,
  setTimeEntry,
  getNonWorkEntry,
  setNonWorkEntry,
  getDailyTotal,
  getTaskTotal,
}) => {
  const { year, month: monthNum } = parseMonth(month);
  const days = getDayDetails(year, monthNum);
  const weeks = getWeeksInMonth(year, monthNum);

  // Calculate weekly totals for planning
  const getWeeklyPlanTotal = (weekIndex: number, taskId: string): number => {
    for (const category of role.taskCategories) {
      const task = category.tasks.find((t) => t.id === taskId);
      if (task) {
        return task.weeklyPlanHours[weekIndex] || 0;
      }
    }
    return 0;
  };

  // Calculate weekly actual totals
  const getWeeklyActualTotal = (weekIndex: number, taskId: string): number => {
    const week = weeks[weekIndex];
    if (!week) return 0;
    let total = 0;
    for (let day = week.start; day <= week.end; day++) {
      const date = formatDate(new Date(year, monthNum, day));
      total += getTimeEntry(role.id, month, taskId, date);
    }
    return total;
  };

  // Calculate task total for the month
  const calculateTaskTotal = (taskId: string): number => {
    return getTaskTotal(role.id, month, taskId);
  };

  // Calculate total hours for all tasks in the month
  const getTotalTaskHours = (): number => {
    let total = 0;
    for (const category of role.taskCategories) {
      for (const task of category.tasks) {
        total += getTaskTotal(role.id, month, task.id);
      }
    }
    return total;
  };

  // Calculate contribution percentage for a task
  const getContributionPercentage = (taskId: string): number => {
    const totalHours = getTotalTaskHours();
    if (totalHours === 0) return 0;
    const taskHours = getTaskTotal(role.id, month, taskId);
    return (taskHours / totalHours) * 100;
  };

  // Calculate non-work type totals
  const getNonWorkTypeTotal = (type: NonWorkType): number => {
    let total = 0;
    for (const day of days) {
      const date = formatDate(day.date);
      total += getNonWorkEntry(role.id, month, type, date);
    }
    return total;
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-lg font-bold text-slate-800">
          DASHBOARD - {role.name.toUpperCase()} - MONTHLY RECORD
        </h2>
        <p className="text-sm text-slate-500">
          TIME PLANNING & RECORDING + PERFORMANCE ASSESSMENT
        </p>
        <p className="text-xs text-slate-400 mt-1">
          (All numbers are given as hours - 1 day = 8.0h - no smaller intervals than ½ hour = 0.5h)
        </p>
      </div>

      <table className="w-full border-collapse text-sm">
        <thead>
          {/* Month Header */}
          <tr className="bg-green-600 text-white">
            <th className="border border-slate-400 px-2 py-2 text-left w-48 min-w-48">
              Area/Responsibility/Project
            </th>
            <th className="border border-slate-400 px-2 py-2 text-left w-64 min-w-64">
              Task/action details
            </th>
            <th className="border border-slate-400 px-2 py-2 text-center w-16">
              Contribution
            </th>
            {/* Week columns for planning */}
            {weeks.map((_, weekIdx) => (
              <th key={`week-${weekIdx}`} className="border border-slate-400 px-2 py-1 text-center w-10 bg-blue-600">
                W{weekIdx + 1}
              </th>
            ))}
            {/* Day columns */}
            {days.map((day) => (
              <th
                key={day.day}
                className={`border border-slate-400 px-1 py-1 text-center w-10 min-w-10 ${
                  day.isWeekend ? 'bg-amber-500' : 'bg-green-600'
                }`}
              >
                <div className="text-xs">{String(day.day).padStart(2, '0')}</div>
                <div className="text-xs opacity-75">{day.dayName}</div>
              </th>
            ))}
            <th className="border border-slate-400 px-2 py-2 text-center w-16 bg-green-700">
              Total
            </th>
          </tr>
        </thead>

        <tbody>
          {/* Task Categories */}
          {role.taskCategories.map((category, catIdx) => (
            <React.Fragment key={category.id}>
              {/* Category Header Row */}
              <tr className="bg-slate-100">
                <td
                  colSpan={4 + weeks.length + days.length}
                  className="border border-slate-300 px-2 py-2 font-semibold text-slate-700"
                >
                  {category.type === 'department' && '📋 '}
                  {category.type === 'internal_project' && '🚀 '}
                  {category.type === 'support' && '🛠️ '}
                  {category.name}
                </td>
              </tr>

              {/* Tasks */}
              {category.tasks.map((task, taskIdx) => (
                <tr
                  key={task.id}
                  className={taskIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}
                >
                  <td className="border border-slate-300 px-2 py-1 font-medium text-slate-800">
                    {task.name}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-slate-600 text-xs">
                    {task.description}
                  </td>
                  <td className="border border-slate-300 px-2 py-1 text-center text-slate-500 text-xs">
                    {getContributionPercentage(task.id) > 0
                      ? `${getContributionPercentage(task.id).toFixed(1)}%`
                      : ''}
                  </td>
                  {/* Weekly Plan Hours */}
                  {weeks.map((_, weekIdx) => (
                    <td
                      key={`plan-${weekIdx}`}
                      className="border border-slate-300 px-1 py-1 text-center bg-blue-50 text-xs"
                    >
                      {task.weeklyPlanHours[weekIdx] || ''}
                    </td>
                  ))}
                  {/* Daily Time Entries */}
                  {days.map((day) => {
                    const dateStr = formatDate(day.date);
                    const hours = getTimeEntry(role.id, month, task.id, dateStr);
                    return (
                      <TimeEntryCell
                        key={dateStr}
                        value={hours}
                        onChange={(value) => setTimeEntry(role.id, month, task.id, dateStr, value)}
                        isWeekend={day.isWeekend}
                      />
                    );
                  })}
                  {/* Task Total */}
                  <td className="border border-slate-300 px-2 py-1 text-center font-semibold bg-green-100">
                    {calculateTaskTotal(task.id) || ''}
                  </td>
                </tr>
              ))}
            </React.Fragment>
          ))}

          {/* Spacer Row */}
          <tr className="h-4">
            <td colSpan={4 + weeks.length + days.length} className="border-0"></td>
          </tr>

          {/* Non-Work Entries */}
          <tr className="bg-slate-100">
            <td
              colSpan={3 + weeks.length}
              className="border border-slate-300 px-2 py-2 font-semibold text-slate-700"
            >
              📅 Other Time (Non-Task Related)
            </td>
            {days.map((day) => (
              <td key={day.day} className="border border-slate-300"></td>
            ))}
            <td className="border border-slate-300"></td>
          </tr>

          {nonWorkTypes.map((item, idx) => (
            <tr key={item.type} className={item.color}>
              <td
                colSpan={3 + weeks.length}
                className="border border-slate-300 px-2 py-1 text-slate-700 text-sm"
              >
                {item.label}
              </td>
              {days.map((day) => {
                const dateStr = formatDate(day.date);
                const hours = getNonWorkEntry(role.id, month, item.type, dateStr);
                return (
                  <TimeEntryCell
                    key={dateStr}
                    value={hours}
                    onChange={(value) => setNonWorkEntry(role.id, month, item.type, dateStr, value)}
                    isWeekend={day.isWeekend}
                  />
                );
              })}
              <td className="border border-slate-300 px-2 py-1 text-center font-semibold bg-blue-100">
                {getNonWorkTypeTotal(item.type) || ''}
              </td>
            </tr>
          ))}

          {/* Daily Totals Row */}
          <tr className="bg-green-200 font-bold">
            <td colSpan={3 + weeks.length} className="border border-slate-400 px-2 py-2 text-right">
              Daily Totals:
            </td>
            {days.map((day) => {
              const dateStr = formatDate(day.date);
              const total = getDailyTotal(role.id, month, dateStr);
              const isOvertime = total > 8;
              const isUnder = total > 0 && total < 8;
              return (
                <td
                  key={dateStr}
                  className={`border border-slate-400 text-center ${
                    isOvertime
                      ? 'bg-red-200 text-red-800'
                      : isUnder
                      ? 'bg-amber-200 text-amber-800'
                      : total === 8
                      ? 'bg-green-300 text-green-800'
                      : 'bg-green-200'
                  }`}
                >
                  {total > 0 ? total.toFixed(1) : ''}
                </td>
              );
            })}
            <td className="border border-slate-400 px-2 py-2 text-center bg-green-400">
              {days
                .reduce((sum, day) => sum + getDailyTotal(role.id, month, formatDate(day.date)), 0)
                .toFixed(1)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
