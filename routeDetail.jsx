import React from 'react';
import { MapPin, Bus, Train, Clock, IndianRupee, Navigation } from 'lucide-react';

export default function RouteDetail({ route, onBack }) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="text-orange-600 hover:underline font-medium"
      >
        ← Back to Routes
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-orange-50 px-5 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-lg ${route.type === 'metro' ? 'bg-purple-600' : 'bg-orange-500'} text-white`}>
              {route.type === 'metro' ? <Train className="w-6 h-6" /> : <Bus className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="font-bold text-lg">{route.name}</h3>
              <p className="text-sm text-gray-600">majestic to attebele</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${route.type === 'metro' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'}`}>
            {route.type.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-4 text-center py-4 bg-gray-50">
          <div>
            <Clock className="w-5 h-5 mx-auto mb-1 text-gray-600" />
            <p className="text-sm font-medium">{route.duration}</p>
          </div>
          <div>
            <IndianRupee className="w-5 h-5 mx-auto mb-1 text-gray-600" />
            <p className="text-sm font-medium">₹{route.fare}</p>
          </div>
          <div>
            <div className="text-red-500 text-xl mx-auto mb-1">📍</div>
            <p className="text-sm font-medium">{route.arrival}</p>
          </div>
          <div>
            <span className="text-gray-600 text-xl mx-auto mb-1">🛑</span>
            <p className="text-sm font-medium">{route.stops} stops</p>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <h4 className="font-semibold text-gray-800">Journey Details</h4>

          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Nearest Stop/Station</p>
                <p className="text-orange-600">
                  {route.nearestStop || 'Nearest Metro Station'}
                </p>
                {route.distance && (
                  <p className="text-sm text-gray-600">{route.distance}</p>
                )}
              </div>
            </div>

            {route.busNumber && (
              <div className="flex items-center gap-4">
                <Bus className="w-6 h-6 text-gray-600 flex-shrink-0" />
                <div>
                  <p className="font-medium">Bus Number</p>
                  <p className="text-orange-600 font-bold text-lg">{route.busNumber}</p>
                </div>
              </div>
            )}

            {route.platform && (
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 text-gray-600 flex-shrink-0 text-center font-mono font-bold">P</div>
                <div>
                  <p className="font-medium">Platform</p>
                  <p className="text-orange-600 font-bold text-lg">Platform {route.platform}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium">Next Arrival & Frequency</p>
                <p className="text-red-600 font-semibold">
                  Arrives in {route.arrival}
                </p>
                <p className="text-sm text-gray-600">{route.frequency}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-5 sm:p-6 bg-gray-50 rounded-b-2xl">
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition flex items-center justify-center gap-3">
            <Navigation className="w-6 h-6" />
            Start Navigation
          </button>
        </div>
      </div>
    </div>
  );
}