import React, { useState } from 'react';
import { MonthlyData, LearningActivity, Resource, ExternalEvent, BusinessContact, Stakeholder, AlumniEngagement } from '../types';

interface SecondaryDeliverablesProps {
  monthlyData: MonthlyData;
  onUpdate: (data: MonthlyData) => void;
}

type TabType = 'learning' | 'resources' | 'events' | 'business' | 'stakeholders' | 'alumni' | 'performance';

const generateId = () => `id_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

export const SecondaryDeliverables: React.FC<SecondaryDeliverablesProps> = ({
  monthlyData,
  onUpdate,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('learning');

  const tabs: { id: TabType; label: string }[] = [
    { id: 'learning', label: 'Learning & Development' },
    { id: 'resources', label: 'Resources Built' },
    { id: 'events', label: 'External Events' },
    { id: 'business', label: 'Business Portfolio' },
    { id: 'stakeholders', label: 'Stakeholders' },
    { id: 'alumni', label: 'Alumni Engagement' },
    { id: 'performance', label: 'Performance Notes' },
  ];

  // Learning Activities
  const addLearningActivity = () => {
    const newActivity: LearningActivity = {
      id: generateId(),
      roleId: monthlyData.roleId,
      sessionName: '',
      description: '',
      time: 0,
      valueToRole: '',
      integration: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      learningActivities: [...monthlyData.learningActivities, newActivity],
    });
  };

  const updateLearningActivity = (id: string, field: keyof LearningActivity, value: any) => {
    onUpdate({
      ...monthlyData,
      learningActivities: monthlyData.learningActivities.map((a) =>
        a.id === id ? { ...a, [field]: value } : a
      ),
    });
  };

  const deleteLearningActivity = (id: string) => {
    onUpdate({
      ...monthlyData,
      learningActivities: monthlyData.learningActivities.filter((a) => a.id !== id),
    });
  };

  // Resources
  const addResource = () => {
    const newResource: Resource = {
      id: generateId(),
      roleId: monthlyData.roleId,
      name: '',
      description: '',
      time: 0,
      valueToProjects: '',
      sharing: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      resources: [...monthlyData.resources, newResource],
    });
  };

  const updateResource = (id: string, field: keyof Resource, value: any) => {
    onUpdate({
      ...monthlyData,
      resources: monthlyData.resources.map((r) =>
        r.id === id ? { ...r, [field]: value } : r
      ),
    });
  };

  const deleteResource = (id: string) => {
    onUpdate({
      ...monthlyData,
      resources: monthlyData.resources.filter((r) => r.id !== id),
    });
  };

  // External Events
  const addEvent = () => {
    const newEvent: ExternalEvent = {
      id: generateId(),
      roleId: monthlyData.roleId,
      eventName: '',
      organizer: '',
      venue: '',
      dateTime: '',
      timeSpent: 0,
      role: '',
      valueToOrg: '',
      followUp: '',
      outcome: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      externalEvents: [...monthlyData.externalEvents, newEvent],
    });
  };

  const updateEvent = (id: string, field: keyof ExternalEvent, value: any) => {
    onUpdate({
      ...monthlyData,
      externalEvents: monthlyData.externalEvents.map((e) =>
        e.id === id ? { ...e, [field]: value } : e
      ),
    });
  };

  const deleteEvent = (id: string) => {
    onUpdate({
      ...monthlyData,
      externalEvents: monthlyData.externalEvents.filter((e) => e.id !== id),
    });
  };

  // Business Contacts
  const addBusiness = () => {
    const newBusiness: BusinessContact = {
      id: generateId(),
      roleId: monthlyData.roleId,
      businessName: '',
      location: '',
      contactPerson: '',
      contactRole: '',
      contactNo: '',
      businessLevel: '',
      industry: '',
      notes: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      businessContacts: [...monthlyData.businessContacts, newBusiness],
    });
  };

  const updateBusiness = (id: string, field: keyof BusinessContact, value: any) => {
    onUpdate({
      ...monthlyData,
      businessContacts: monthlyData.businessContacts.map((b) =>
        b.id === id ? { ...b, [field]: value } : b
      ),
    });
  };

  const deleteBusiness = (id: string) => {
    onUpdate({
      ...monthlyData,
      businessContacts: monthlyData.businessContacts.filter((b) => b.id !== id),
    });
  };

  // Stakeholders
  const addStakeholder = () => {
    const newStakeholder: Stakeholder = {
      id: generateId(),
      roleId: monthlyData.roleId,
      fullName: '',
      organization: '',
      engagementRole: '',
      contactNo: '',
      expertise: '',
      commitment: '',
      notes: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      stakeholders: [...monthlyData.stakeholders, newStakeholder],
    });
  };

  const updateStakeholder = (id: string, field: keyof Stakeholder, value: any) => {
    onUpdate({
      ...monthlyData,
      stakeholders: monthlyData.stakeholders.map((s) =>
        s.id === id ? { ...s, [field]: value } : s
      ),
    });
  };

  const deleteStakeholder = (id: string) => {
    onUpdate({
      ...monthlyData,
      stakeholders: monthlyData.stakeholders.filter((s) => s.id !== id),
    });
  };

  // Alumni
  const addAlumni = () => {
    const newAlumni: AlumniEngagement = {
      id: generateId(),
      roleId: monthlyData.roleId,
      businessName: '',
      contactPerson: '',
      priorInvolvement: '',
      dataCollected: false,
      storyCollected: false,
      assistanceProvided: '',
      ecosystemInfo: '',
      month: monthlyData.month,
    };
    onUpdate({
      ...monthlyData,
      alumniEngagements: [...monthlyData.alumniEngagements, newAlumni],
    });
  };

  const updateAlumni = (id: string, field: keyof AlumniEngagement, value: any) => {
    onUpdate({
      ...monthlyData,
      alumniEngagements: monthlyData.alumniEngagements.map((a) =>
        a.id === id ? { ...a, [field]: value } : a
      ),
    });
  };

  const deleteAlumni = (id: string) => {
    onUpdate({
      ...monthlyData,
      alumniEngagements: monthlyData.alumniEngagements.filter((a) => a.id !== id),
    });
  };

  // Performance Notes
  const updatePerformanceNotes = (notes: string) => {
    onUpdate({
      ...monthlyData,
      performanceNotes: {
        roleId: monthlyData.roleId,
        month: monthlyData.month,
        notes,
      },
    });
  };

  return (
    <div className="bg-white rounded-lg shadow mt-6">
      <div className="border-b border-slate-200">
        <h2 className="px-6 py-4 text-lg font-bold text-slate-800">
          SECONDARY DELIVERABLES
        </h2>
        {/* Tabs */}
        <div className="flex overflow-x-auto px-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-slate-600 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {/* Learning & Development */}
        {activeTab === 'learning' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">
                Learning & Development Activities / Skills Development
              </h3>
              <button
                onClick={addLearningActivity}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Activity
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Session/Intervention</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Description</th>
                    <th className="border border-slate-300 px-2 py-2 text-center w-16">Time</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Value to Role</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Integration</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.learningActivities.map((activity) => (
                    <tr key={activity.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={activity.sessionName}
                          onChange={(e) => updateLearningActivity(activity.id, 'sessionName', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={activity.description}
                          onChange={(e) => updateLearningActivity(activity.id, 'description', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={activity.time || ''}
                          onChange={(e) => updateLearningActivity(activity.id, 'time', parseFloat(e.target.value) || 0)}
                          className="w-full text-center bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={activity.valueToRole}
                          onChange={(e) => updateLearningActivity(activity.id, 'valueToRole', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={activity.integration}
                          onChange={(e) => updateLearningActivity(activity.id, 'integration', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteLearningActivity(activity.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.learningActivities.length === 0 && (
                    <tr>
                      <td colSpan={6} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No learning activities recorded. Click "+ Add Activity" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Resources */}
        {activeTab === 'resources' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">Resources / Assets Built Forward</h3>
              <button
                onClick={addResource}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Resource
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Resource/Asset Name</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Description</th>
                    <th className="border border-slate-300 px-2 py-2 text-center w-16">Time</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Value to Projects</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Sharing Plan</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.resources.map((resource) => (
                    <tr key={resource.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={resource.name}
                          onChange={(e) => updateResource(resource.id, 'name', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={resource.description}
                          onChange={(e) => updateResource(resource.id, 'description', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={resource.time || ''}
                          onChange={(e) => updateResource(resource.id, 'time', parseFloat(e.target.value) || 0)}
                          className="w-full text-center bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={resource.valueToProjects}
                          onChange={(e) => updateResource(resource.id, 'valueToProjects', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={resource.sharing}
                          onChange={(e) => updateResource(resource.id, 'sharing', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteResource(resource.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.resources.length === 0 && (
                    <tr>
                      <td colSpan={6} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No resources recorded. Click "+ Add Resource" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* External Events */}
        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">External Events</h3>
              <button
                onClick={addEvent}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Event
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Event</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Organizer</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Venue</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Date/Time</th>
                    <th className="border border-slate-300 px-2 py-2 text-center w-14">Time</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Role</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Value</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Follow-up</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.externalEvents.map((event) => (
                    <tr key={event.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.eventName}
                          onChange={(e) => updateEvent(event.id, 'eventName', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.organizer}
                          onChange={(e) => updateEvent(event.id, 'organizer', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.venue}
                          onChange={(e) => updateEvent(event.id, 'venue', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="text"
                          value={event.dateTime}
                          onChange={(e) => updateEvent(event.id, 'dateTime', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={event.timeSpent || ''}
                          onChange={(e) => updateEvent(event.id, 'timeSpent', parseFloat(e.target.value) || 0)}
                          className="w-full text-center bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.role}
                          onChange={(e) => updateEvent(event.id, 'role', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.valueToOrg}
                          onChange={(e) => updateEvent(event.id, 'valueToOrg', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={event.followUp}
                          onChange={(e) => updateEvent(event.id, 'followUp', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteEvent(event.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.externalEvents.length === 0 && (
                    <tr>
                      <td colSpan={9} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No events recorded. Click "+ Add Event" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Business Portfolio */}
        {activeTab === 'business' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">New Business Portfolio</h3>
              <button
                onClick={addBusiness}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Business
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Business Name</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Location</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Contact Person</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Role</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Contact No.</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Level</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Industry</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Notes</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.businessContacts.map((business) => (
                    <tr key={business.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.businessName}
                          onChange={(e) => updateBusiness(business.id, 'businessName', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.location}
                          onChange={(e) => updateBusiness(business.id, 'location', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.contactPerson}
                          onChange={(e) => updateBusiness(business.id, 'contactPerson', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.contactRole}
                          onChange={(e) => updateBusiness(business.id, 'contactRole', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="text"
                          value={business.contactNo}
                          onChange={(e) => updateBusiness(business.id, 'contactNo', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="text"
                          value={business.businessLevel}
                          onChange={(e) => updateBusiness(business.id, 'businessLevel', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.industry}
                          onChange={(e) => updateBusiness(business.id, 'industry', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={business.notes}
                          onChange={(e) => updateBusiness(business.id, 'notes', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteBusiness(business.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.businessContacts.length === 0 && (
                    <tr>
                      <td colSpan={9} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No businesses recorded. Click "+ Add Business" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Stakeholders */}
        {activeTab === 'stakeholders' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">New Potential Stakeholders</h3>
              <button
                onClick={addStakeholder}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Stakeholder
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Full Name</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Organization</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Engagement Role</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Contact No.</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Expertise</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Commitment</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Notes</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.stakeholders.map((stakeholder) => (
                    <tr key={stakeholder.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.fullName}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'fullName', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.organization}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'organization', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.engagementRole}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'engagementRole', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 bg-amber-50">
                        <input
                          type="text"
                          value={stakeholder.contactNo}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'contactNo', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.expertise}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'expertise', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.commitment}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'commitment', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={stakeholder.notes}
                          onChange={(e) => updateStakeholder(stakeholder.id, 'notes', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteStakeholder(stakeholder.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.stakeholders.length === 0 && (
                    <tr>
                      <td colSpan={8} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No stakeholders recorded. Click "+ Add Stakeholder" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Alumni Engagement */}
        {activeTab === 'alumni' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-slate-700">Alumni Engagement</h3>
              <button
                onClick={addAlumni}
                className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm"
              >
                + Add Alumni
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-2 py-2 text-left">Business Name</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Contact Person</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Prior Involvement</th>
                    <th className="border border-slate-300 px-2 py-2 text-center">Data</th>
                    <th className="border border-slate-300 px-2 py-2 text-center">Story</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Assistance</th>
                    <th className="border border-slate-300 px-2 py-2 text-left">Ecosystem Info</th>
                    <th className="border border-slate-300 px-2 py-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.alumniEngagements.map((alumni) => (
                    <tr key={alumni.id} className="hover:bg-slate-50">
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={alumni.businessName}
                          onChange={(e) => updateAlumni(alumni.id, 'businessName', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={alumni.contactPerson}
                          onChange={(e) => updateAlumni(alumni.id, 'contactPerson', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={alumni.priorInvolvement}
                          onChange={(e) => updateAlumni(alumni.id, 'priorInvolvement', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <input
                          type="checkbox"
                          checked={alumni.dataCollected}
                          onChange={(e) => updateAlumni(alumni.id, 'dataCollected', e.target.checked)}
                          className="rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <input
                          type="checkbox"
                          checked={alumni.storyCollected}
                          onChange={(e) => updateAlumni(alumni.id, 'storyCollected', e.target.checked)}
                          className="rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={alumni.assistanceProvided}
                          onChange={(e) => updateAlumni(alumni.id, 'assistanceProvided', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1">
                        <input
                          type="text"
                          value={alumni.ecosystemInfo}
                          onChange={(e) => updateAlumni(alumni.id, 'ecosystemInfo', e.target.value)}
                          className="w-full bg-transparent border-0 focus:ring-1 focus:ring-green-500 rounded"
                        />
                      </td>
                      <td className="border border-slate-300 px-2 py-1 text-center">
                        <button
                          onClick={() => deleteAlumni(alumni.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                  {monthlyData.alumniEngagements.length === 0 && (
                    <tr>
                      <td colSpan={8} className="border border-slate-300 px-4 py-8 text-center text-slate-400">
                        No alumni engagements recorded. Click "+ Add Alumni" to add one.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Performance Notes */}
        {activeTab === 'performance' && (
          <div>
            <h3 className="font-semibold text-slate-700 mb-4">
              OTHER PERFORMANCE RELATED CONSIDERATIONS
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-2">
                  Notes on this month's performance self-appraisal
                </label>
                <textarea
                  value={monthlyData.performanceNotes?.notes || ''}
                  onChange={(e) => updatePerformanceNotes(e.target.value)}
                  rows={6}
                  className="w-full border border-slate-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Enter your performance notes and self-appraisal for this month..."
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
