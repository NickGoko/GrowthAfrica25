import React, { useState, useRef } from 'react';
import { useAppState } from './hooks/useAppState';
import { Header } from './components/Header';
import { TimeTrackingGrid } from './components/TimeTrackingGrid';
import { SecondaryDeliverables } from './components/SecondaryDeliverables';
import { RoleEditor } from './components/RoleEditor';
import { createEmptyRole } from './data/defaultRoles';
import { Role } from './types';

function App() {
  const {
    state,
    activeRole,
    activeMonthlyData,
    setActiveRole,
    setActiveMonth,
    addRole,
    updateRole,
    deleteRole,
    setTimeEntry,
    getTimeEntry,
    setNonWorkEntry,
    getNonWorkEntry,
    getDailyTotal,
    getTaskTotal,
    getMonthlyData,
    updateMonthlyData,
    exportData,
    importData,
  } = useAppState();

  const [isRoleEditorOpen, setIsRoleEditorOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [isNewRole, setIsNewRole] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddRole = () => {
    const newRole = createEmptyRole();
    setEditingRole(newRole);
    setIsNewRole(true);
    setIsRoleEditorOpen(true);
  };

  const handleEditRole = () => {
    if (activeRole) {
      setEditingRole(activeRole);
      setIsNewRole(false);
      setIsRoleEditorOpen(true);
    }
  };

  const handleSaveRole = (role: Role) => {
    if (isNewRole) {
      addRole(role);
    } else {
      updateRole(role.id, role);
    }
  };

  const handleDeleteRole = () => {
    if (editingRole) {
      deleteRole(editingRole.id);
    }
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `growthAfrica-timetracker-${state.activeMonth}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        const success = importData(content);
        if (success) {
          alert('Data imported successfully!');
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Header
        roles={state.roles}
        activeRole={activeRole}
        activeMonth={state.activeMonth}
        onRoleChange={setActiveRole}
        onMonthChange={setActiveMonth}
        onAddRole={handleAddRole}
        onEditRole={handleEditRole}
        onExport={handleExport}
        onImport={handleImport}
      />

      <main className="p-4 max-w-full overflow-x-auto">
        {activeRole ? (
          <>
            <TimeTrackingGrid
              role={activeRole}
              month={state.activeMonth}
              getTimeEntry={getTimeEntry}
              setTimeEntry={setTimeEntry}
              getNonWorkEntry={getNonWorkEntry}
              setNonWorkEntry={setNonWorkEntry}
              getDailyTotal={getDailyTotal}
              getTaskTotal={getTaskTotal}
            />

            {activeMonthlyData && (
              <SecondaryDeliverables
                monthlyData={activeMonthlyData}
                onUpdate={updateMonthlyData}
              />
            )}

            {/* Monthly Summary */}
            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-slate-800 mb-4">Monthly Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-green-600">Total Hours Logged</h3>
                  <p className="text-3xl font-bold text-green-700">
                    {activeMonthlyData
                      ? (
                          activeMonthlyData.timeEntries.reduce((sum, e) => sum + e.hours, 0) +
                          activeMonthlyData.nonWorkEntries.reduce((sum, e) => sum + e.hours, 0)
                        ).toFixed(1)
                      : '0.0'}
                  </p>
                  <p className="text-xs text-green-600 mt-1">hours this month</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-blue-600">Task Categories</h3>
                  <p className="text-3xl font-bold text-blue-700">
                    {activeRole.taskCategories.length}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">active categories</p>
                </div>
                <div className="bg-amber-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-amber-600">Total Tasks</h3>
                  <p className="text-3xl font-bold text-amber-700">
                    {activeRole.taskCategories.reduce((sum, c) => sum + c.tasks.length, 0)}
                  </p>
                  <p className="text-xs text-amber-600 mt-1">tasks tracked</p>
                </div>
              </div>

              {/* Category Breakdown */}
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Hours by Category</h3>
                <div className="space-y-2">
                  {activeRole.taskCategories.map((category) => {
                    const categoryHours = category.tasks.reduce(
                      (sum, task) => sum + getTaskTotal(activeRole.id, state.activeMonth, task.id),
                      0
                    );
                    const totalHours = activeMonthlyData?.timeEntries.reduce((sum, e) => sum + e.hours, 0) || 1;
                    const percentage = (categoryHours / totalHours) * 100 || 0;

                    return (
                      <div key={category.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">{category.name}</span>
                          <span className="font-medium">{categoryHours.toFixed(1)}h</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-500 rounded-full"
                            style={{ width: `${Math.min(100, percentage)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">No Role Selected</h2>
            <p className="text-slate-600 mb-4">
              Select a role from the dropdown above or create a new one to start tracking time.
            </p>
            <button
              onClick={handleAddRole}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium"
            >
              Create Your First Role
            </button>
          </div>
        )}
      </main>

      {/* Role Editor Modal */}
      <RoleEditor
        role={editingRole}
        isOpen={isRoleEditorOpen}
        isNew={isNewRole}
        onClose={() => {
          setIsRoleEditorOpen(false);
          setEditingRole(null);
        }}
        onSave={handleSaveRole}
        onDelete={handleDeleteRole}
      />

      {/* Hidden file input for import */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Footer */}
      <footer className="bg-slate-800 text-slate-400 text-center py-4 mt-8">
        <p className="text-sm">
          GrowthAfrica Time Tracker - Multi-Role Time Planning & Recording
        </p>
        <p className="text-xs mt-1">
          All data is stored locally in your browser
        </p>
      </footer>
    </div>
  );
}

export default App;
