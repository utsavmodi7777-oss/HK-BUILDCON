import React from 'react';

export const SimpleMap: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-blue-50">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">🇮🇳 H&K BUILDCON - Interactive Map</h3>
            <p className="text-gray-600">Loading Google Maps with your API key...</p>
          </div>
        </div>
      </div>
      
      {/* Map Container */}
      <div className="h-[600px] flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-lg font-medium text-gray-700">Setting up Google Maps...</p>
          <p className="text-sm text-gray-500">API Key: AIzaSyBzV4Nob9j_1KfiOma4drQX9z_2KlEOIew</p>
        </div>
      </div>
      
      {/* Projects List */}
      <div className="p-6 bg-gray-50">
        <h4 className="font-semibold text-gray-900 mb-4">H&K BUILDCON Projects</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'Luxury Villa Complex', city: 'Ahmedabad', status: 'Completed' },
            { name: 'Commercial Plaza', city: 'Surat', status: 'Ongoing' },
            { name: 'Resort Development', city: 'Udaipur', status: 'Upcoming' },
            { name: 'Residential Township', city: 'Vadodara', status: 'Completed' },
            { name: 'Hotel Construction', city: 'Rajkot', status: 'Ongoing' },
            { name: 'Shopping Mall', city: 'Gandhinagar', status: 'Completed' }
          ].map((project, index) => (
            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
              <h5 className="font-medium text-gray-900 mb-1">{project.name}</h5>
              <p className="text-sm text-gray-600 mb-2">📍 {project.city}</p>
              <span className={`px-2 py-1 rounded-full text-xs text-white ${
                project.status === 'Completed' ? 'bg-green-500' :
                project.status === 'Ongoing' ? 'bg-orange-500' : 'bg-blue-500'
              }`}>
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
