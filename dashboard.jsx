import React from 'react';

export default function LiveDashboard() {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Live Dashboard</h2>
      <p className="text-gray-600 mb-4">Live vehicle tracking and service alerts will appear here.</p>
      <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
        <p className="text-gray-500">Live Map Placeholder</p>
      </div>
    </div>
  );
}