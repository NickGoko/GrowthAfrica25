import React, { useState, useEffect } from 'react';
import { Role, Task, TaskCategory } from '../types';

interface RoleEditorProps {
  role: Role | null;
  isOpen: boolean;
  isNew: boolean;
  onClose: () => void;
  onSave: (role: Role) => void;
  onDelete?: () => void;
}

const colorOptions = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#EF4444', // Red
  '#84CC16', // Lime
  '#6366F1', // Indigo
  '#F97316', // Orange
];

export const RoleEditor: React.FC<RoleEditorProps> = ({
  role,
  isOpen,
  isNew,
  onClose,
  onSave,
  onDelete,
}) => {
  const [editedRole, setEditedRole] = useState<Role | null>(null);

  useEffect(() => {
    if (role && isOpen) {
      setEditedRole(JSON.parse(JSON.stringify(role)));
    }
  }, [role, isOpen]);

  if (!isOpen || !editedRole) return null;

  const handleSave = () => {
    if (editedRole) {
      onSave(editedRole);
      onClose();
    }
  };

  const addTask = (categoryId: string) => {
    const newTask: Task = {
      id: `task_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      name: 'New Task',
      description: 'Task description',
      weeklyPlanHours: [0, 0, 0, 0, 0],
    };

    setEditedRole({
      ...editedRole,
      taskCategories: editedRole.taskCategories.map((cat) =>
        cat.id === categoryId ? { ...cat, tasks: [...cat.tasks, newTask] } : cat
      ),
    });
  };

  const updateTask = (categoryId: string, taskId: string, field: keyof Task, value: any) => {
    setEditedRole({
      ...editedRole,
      taskCategories: editedRole.taskCategories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              tasks: cat.tasks.map((task) =>
                task.id === taskId ? { ...task, [field]: value } : task
              ),
            }
          : cat
      ),
    });
  };

  const deleteTask = (categoryId: string, taskId: string) => {
    setEditedRole({
      ...editedRole,
      taskCategories: editedRole.taskCategories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, tasks: cat.tasks.filter((t) => t.id !== taskId) }
          : cat
      ),
    });
  };

  const addCategory = () => {
    const newCategory: TaskCategory = {
      id: `cat_${Date.now()}`,
      name: 'New Category',
      type: 'department',
      tasks: [],
    };
    setEditedRole({
      ...editedRole,
      taskCategories: [...editedRole.taskCategories, newCategory],
    });
  };

  const updateCategory = (categoryId: string, field: keyof TaskCategory, value: any) => {
    setEditedRole({
      ...editedRole,
      taskCategories: editedRole.taskCategories.map((cat) =>
        cat.id === categoryId ? { ...cat, [field]: value } : cat
      ),
    });
  };

  const deleteCategory = (categoryId: string) => {
    setEditedRole({
      ...editedRole,
      taskCategories: editedRole.taskCategories.filter((c) => c.id !== categoryId),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            {isNew ? 'Create New Role' : 'Edit Role'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-700">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Role Name
                </label>
                <input
                  type="text"
                  value={editedRole.name}
                  onChange={(e) => setEditedRole({ ...editedRole, name: e.target.value })}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Color
                </label>
                <div className="flex gap-2 flex-wrap">
                  {colorOptions.map((color) => (
                    <button
                      key={color}
                      onClick={() => setEditedRole({ ...editedRole, color })}
                      className={`w-8 h-8 rounded-full border-2 ${
                        editedRole.color === color
                          ? 'border-slate-800 scale-110'
                          : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Description
              </label>
              <input
                type="text"
                value={editedRole.description}
                onChange={(e) => setEditedRole({ ...editedRole, description: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Task Categories */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-700">Task Categories</h3>
              <button
                onClick={addCategory}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm"
              >
                + Add Category
              </button>
            </div>

            {editedRole.taskCategories.map((category) => (
              <div
                key={category.id}
                className="border border-slate-200 rounded-lg p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={category.name}
                    onChange={(e) => updateCategory(category.id, 'name', e.target.value)}
                    className="flex-1 border border-slate-300 rounded px-2 py-1 text-sm"
                    placeholder="Category name"
                  />
                  <select
                    value={category.type}
                    onChange={(e) => updateCategory(category.id, 'type', e.target.value)}
                    className="border border-slate-300 rounded px-2 py-1 text-sm"
                  >
                    <option value="department">Department Tasks</option>
                    <option value="internal_project">Internal Projects</option>
                    <option value="support">Support</option>
                    <option value="other">Other</option>
                  </select>
                  <button
                    onClick={() => deleteCategory(category.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>

                {/* Tasks */}
                <div className="space-y-2 ml-4">
                  {category.tasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded">
                      <input
                        type="text"
                        value={task.name}
                        onChange={(e) => updateTask(category.id, task.id, 'name', e.target.value)}
                        className="flex-1 border border-slate-300 rounded px-2 py-1 text-sm"
                        placeholder="Task name"
                      />
                      <input
                        type="text"
                        value={task.description}
                        onChange={(e) =>
                          updateTask(category.id, task.id, 'description', e.target.value)
                        }
                        className="flex-1 border border-slate-300 rounded px-2 py-1 text-sm"
                        placeholder="Description"
                      />
                      <div className="flex gap-1 items-center text-xs text-slate-500">
                        {[0, 1, 2, 3, 4].map((weekIdx) => (
                          <input
                            key={weekIdx}
                            type="number"
                            min="0"
                            max="40"
                            step="0.5"
                            value={task.weeklyPlanHours[weekIdx] || ''}
                            onChange={(e) => {
                              const newHours = [...task.weeklyPlanHours];
                              newHours[weekIdx] = parseFloat(e.target.value) || 0;
                              updateTask(category.id, task.id, 'weeklyPlanHours', newHours);
                            }}
                            className="w-10 border border-slate-300 rounded px-1 py-1 text-center text-xs"
                            title={`Week ${weekIdx + 1} planned hours`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => deleteTask(category.id, task.id)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => addTask(category.id)}
                    className="text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    + Add Task
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 flex justify-between">
          <div>
            {!isNew && onDelete && (
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to delete this role?')) {
                    onDelete();
                    onClose();
                  }
                }}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Delete Role
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
            >
              {isNew ? 'Create Role' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
