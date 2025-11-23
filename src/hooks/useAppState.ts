import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import {
  Role,
  Task,
  TaskCategory,
  TimeEntry,
  NonWorkEntry,
  MonthlyData,
  AppState,
  LearningActivity,
  Resource,
  ExternalEvent,
  BusinessContact,
  Stakeholder,
  AlumniEngagement,
  PerformanceMetric,
  PerformanceNotes,
} from '../types';
import { defaultRoles, createEmptyRole, createEmptyTask } from '../data/defaultRoles';
import { getCurrentMonth } from '../utils/dateUtils';

const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

const initialState: AppState = {
  roles: defaultRoles,
  activeRoleId: defaultRoles[0]?.id || null,
  activeMonth: getCurrentMonth(),
  monthlyData: [],
};

export function useAppState() {
  const [state, setState] = useLocalStorage<AppState>('growthAfrica_timeTracker', initialState);

  // Role management
  const setActiveRole = useCallback((roleId: string) => {
    setState((prev) => ({ ...prev, activeRoleId: roleId }));
  }, [setState]);

  const setActiveMonth = useCallback((month: string) => {
    setState((prev) => ({ ...prev, activeMonth: month }));
  }, [setState]);

  const addRole = useCallback((role?: Role) => {
    const newRole = role || createEmptyRole();
    setState((prev) => ({
      ...prev,
      roles: [...prev.roles, newRole],
      activeRoleId: newRole.id,
    }));
    return newRole;
  }, [setState]);

  const updateRole = useCallback((roleId: string, updates: Partial<Role>) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) => (r.id === roleId ? { ...r, ...updates } : r)),
    }));
  }, [setState]);

  const deleteRole = useCallback((roleId: string) => {
    setState((prev) => {
      const newRoles = prev.roles.filter((r) => r.id !== roleId);
      const newActiveRoleId = prev.activeRoleId === roleId
        ? (newRoles[0]?.id || null)
        : prev.activeRoleId;
      return {
        ...prev,
        roles: newRoles,
        activeRoleId: newActiveRoleId,
        monthlyData: prev.monthlyData.filter((m) => m.roleId !== roleId),
      };
    });
  }, [setState]);

  // Task category management
  const addTaskCategory = useCallback((roleId: string, category: TaskCategory) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) =>
        r.id === roleId
          ? { ...r, taskCategories: [...r.taskCategories, category] }
          : r
      ),
    }));
  }, [setState]);

  const updateTaskCategory = useCallback(
    (roleId: string, categoryId: string, updates: Partial<TaskCategory>) => {
      setState((prev) => ({
        ...prev,
        roles: prev.roles.map((r) =>
          r.id === roleId
            ? {
                ...r,
                taskCategories: r.taskCategories.map((c) =>
                  c.id === categoryId ? { ...c, ...updates } : c
                ),
              }
            : r
        ),
      }));
    },
    [setState]
  );

  const deleteTaskCategory = useCallback((roleId: string, categoryId: string) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) =>
        r.id === roleId
          ? { ...r, taskCategories: r.taskCategories.filter((c) => c.id !== categoryId) }
          : r
      ),
    }));
  }, [setState]);

  // Task management
  const addTask = useCallback((roleId: string, categoryId: string, task?: Task) => {
    const newTask = task || createEmptyTask();
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) =>
        r.id === roleId
          ? {
              ...r,
              taskCategories: r.taskCategories.map((c) =>
                c.id === categoryId ? { ...c, tasks: [...c.tasks, newTask] } : c
              ),
            }
          : r
      ),
    }));
    return newTask;
  }, [setState]);

  const updateTask = useCallback(
    (roleId: string, categoryId: string, taskId: string, updates: Partial<Task>) => {
      setState((prev) => ({
        ...prev,
        roles: prev.roles.map((r) =>
          r.id === roleId
            ? {
                ...r,
                taskCategories: r.taskCategories.map((c) =>
                  c.id === categoryId
                    ? {
                        ...c,
                        tasks: c.tasks.map((t) =>
                          t.id === taskId ? { ...t, ...updates } : t
                        ),
                      }
                    : c
                ),
              }
            : r
        ),
      }));
    },
    [setState]
  );

  const deleteTask = useCallback((roleId: string, categoryId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      roles: prev.roles.map((r) =>
        r.id === roleId
          ? {
              ...r,
              taskCategories: r.taskCategories.map((c) =>
                c.id === categoryId
                  ? { ...c, tasks: c.tasks.filter((t) => t.id !== taskId) }
                  : c
              ),
            }
          : r
      ),
    }));
  }, [setState]);

  // Get or create monthly data
  const getMonthlyData = useCallback(
    (roleId: string, month: string): MonthlyData => {
      const existing = state.monthlyData.find(
        (m) => m.roleId === roleId && m.month === month
      );
      if (existing) return existing;

      return {
        month,
        roleId,
        timeEntries: [],
        nonWorkEntries: [],
        learningActivities: [],
        resources: [],
        externalEvents: [],
        businessContacts: [],
        stakeholders: [],
        alumniEngagements: [],
        performanceMetrics: [],
        performanceNotes: null,
      };
    },
    [state.monthlyData]
  );

  const updateMonthlyData = useCallback((monthlyData: MonthlyData) => {
    setState((prev) => {
      const existingIndex = prev.monthlyData.findIndex(
        (m) => m.roleId === monthlyData.roleId && m.month === monthlyData.month
      );
      if (existingIndex >= 0) {
        const newMonthlyData = [...prev.monthlyData];
        newMonthlyData[existingIndex] = monthlyData;
        return { ...prev, monthlyData: newMonthlyData };
      }
      return { ...prev, monthlyData: [...prev.monthlyData, monthlyData] };
    });
  }, [setState]);

  // Time entry management
  const setTimeEntry = useCallback(
    (roleId: string, month: string, taskId: string, date: string, hours: number) => {
      const monthlyData = getMonthlyData(roleId, month);
      const existingIndex = monthlyData.timeEntries.findIndex(
        (e) => e.taskId === taskId && e.date === date
      );

      if (hours === 0 && existingIndex >= 0) {
        // Remove entry if hours is 0
        monthlyData.timeEntries.splice(existingIndex, 1);
      } else if (hours > 0) {
        if (existingIndex >= 0) {
          monthlyData.timeEntries[existingIndex].hours = hours;
        } else {
          monthlyData.timeEntries.push({
            id: generateId(),
            roleId,
            taskId,
            date,
            hours,
          });
        }
      }

      updateMonthlyData(monthlyData);
    },
    [getMonthlyData, updateMonthlyData]
  );

  const getTimeEntry = useCallback(
    (roleId: string, month: string, taskId: string, date: string): number => {
      const monthlyData = getMonthlyData(roleId, month);
      const entry = monthlyData.timeEntries.find(
        (e) => e.taskId === taskId && e.date === date
      );
      return entry?.hours || 0;
    },
    [getMonthlyData]
  );

  // Non-work entry management
  const setNonWorkEntry = useCallback(
    (roleId: string, month: string, type: NonWorkEntry['type'], date: string, hours: number) => {
      const monthlyData = getMonthlyData(roleId, month);
      const existingIndex = monthlyData.nonWorkEntries.findIndex(
        (e) => e.type === type && e.date === date
      );

      if (hours === 0 && existingIndex >= 0) {
        monthlyData.nonWorkEntries.splice(existingIndex, 1);
      } else if (hours > 0) {
        if (existingIndex >= 0) {
          monthlyData.nonWorkEntries[existingIndex].hours = hours;
        } else {
          monthlyData.nonWorkEntries.push({
            id: generateId(),
            roleId,
            type,
            date,
            hours,
          });
        }
      }

      updateMonthlyData(monthlyData);
    },
    [getMonthlyData, updateMonthlyData]
  );

  const getNonWorkEntry = useCallback(
    (roleId: string, month: string, type: NonWorkEntry['type'], date: string): number => {
      const monthlyData = getMonthlyData(roleId, month);
      const entry = monthlyData.nonWorkEntries.find(
        (e) => e.type === type && e.date === date
      );
      return entry?.hours || 0;
    },
    [getMonthlyData]
  );

  // Secondary deliverables management
  const addLearningActivity = useCallback((activity: Omit<LearningActivity, 'id'>) => {
    const monthlyData = getMonthlyData(activity.roleId, activity.month);
    monthlyData.learningActivities.push({ ...activity, id: generateId() });
    updateMonthlyData(monthlyData);
  }, [getMonthlyData, updateMonthlyData]);

  const updateLearningActivity = useCallback((id: string, updates: Partial<LearningActivity>) => {
    setState((prev) => ({
      ...prev,
      monthlyData: prev.monthlyData.map((m) => ({
        ...m,
        learningActivities: m.learningActivities.map((a) =>
          a.id === id ? { ...a, ...updates } : a
        ),
      })),
    }));
  }, [setState]);

  const deleteLearningActivity = useCallback((roleId: string, month: string, id: string) => {
    const monthlyData = getMonthlyData(roleId, month);
    monthlyData.learningActivities = monthlyData.learningActivities.filter((a) => a.id !== id);
    updateMonthlyData(monthlyData);
  }, [getMonthlyData, updateMonthlyData]);

  // Performance notes
  const setPerformanceNotes = useCallback(
    (roleId: string, month: string, notes: string) => {
      const monthlyData = getMonthlyData(roleId, month);
      monthlyData.performanceNotes = { roleId, notes, month };
      updateMonthlyData(monthlyData);
    },
    [getMonthlyData, updateMonthlyData]
  );

  // Computed values
  const activeRole = useMemo(() => {
    return state.roles.find((r) => r.id === state.activeRoleId) || null;
  }, [state.roles, state.activeRoleId]);

  const activeMonthlyData = useMemo(() => {
    if (!state.activeRoleId) return null;
    return getMonthlyData(state.activeRoleId, state.activeMonth);
  }, [state.activeRoleId, state.activeMonth, getMonthlyData]);

  // Calculate totals
  const getDailyTotal = useCallback(
    (roleId: string, month: string, date: string): number => {
      const monthlyData = getMonthlyData(roleId, month);
      const workHours = monthlyData.timeEntries
        .filter((e) => e.date === date)
        .reduce((sum, e) => sum + e.hours, 0);
      const nonWorkHours = monthlyData.nonWorkEntries
        .filter((e) => e.date === date)
        .reduce((sum, e) => sum + e.hours, 0);
      return workHours + nonWorkHours;
    },
    [getMonthlyData]
  );

  const getTaskTotal = useCallback(
    (roleId: string, month: string, taskId: string): number => {
      const monthlyData = getMonthlyData(roleId, month);
      return monthlyData.timeEntries
        .filter((e) => e.taskId === taskId)
        .reduce((sum, e) => sum + e.hours, 0);
    },
    [getMonthlyData]
  );

  // Export data
  const exportData = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importData = useCallback((jsonData: string) => {
    try {
      const data = JSON.parse(jsonData) as AppState;
      setState(data);
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }, [setState]);

  const resetToDefaults = useCallback(() => {
    setState(initialState);
  }, [setState]);

  return {
    // State
    state,
    activeRole,
    activeMonthlyData,

    // Role management
    setActiveRole,
    setActiveMonth,
    addRole,
    updateRole,
    deleteRole,

    // Task category management
    addTaskCategory,
    updateTaskCategory,
    deleteTaskCategory,

    // Task management
    addTask,
    updateTask,
    deleteTask,

    // Time entries
    setTimeEntry,
    getTimeEntry,
    setNonWorkEntry,
    getNonWorkEntry,

    // Monthly data
    getMonthlyData,
    updateMonthlyData,

    // Secondary deliverables
    addLearningActivity,
    updateLearningActivity,
    deleteLearningActivity,

    // Performance
    setPerformanceNotes,

    // Totals
    getDailyTotal,
    getTaskTotal,

    // Data management
    exportData,
    importData,
    resetToDefaults,
  };
}
