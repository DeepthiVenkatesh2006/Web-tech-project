import React from 'react';
import { Bus, Train, Clock, IndianRupee } from 'lucide-react';

export default function RouteList({ routes, onRouteSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="bg-orange-50 px-5 sm:px-6 py-4 border-b">
        <h3 className="font-semibold text-gray-800">
          Your Journey <span className="text-orange-600">majestic → attebele</span>
        </h3>
      </div>

      <div className="p-4">
        <h4 className="text-sm font-medium text-gray-600 mb-4">Available Routes</h4>

        {routes.map((route, index) => (
          <div
            key={index}
            onClick={() => onRouteSelect(route)}
            className="bg-gray-50 rounded-xl p-4 mb-4 cursor-pointer hover:bg-gray-100 transition"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-lg ${
                    route.type === 'metro' ? 'bg-purple-600' : 'bg-orange-500'
                  } text-white`}
                >
                  {route.type === 'metro' ? <Train className="w-6 h-6" /> : <Bus className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className="font-semibold">{route.name}</h4>
                  <p className="text-xs text-gray-600">{route.line || route.route}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  route.type === 'metro' ? 'bg-purple-100 text-purple-700' : 'bg-orange-100 text-orange-700'
                }`}
              >
                {route.type.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-4 text-center text-sm">
              <div>
                <Clock className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                <p className="font-medium">{route.duration}</p>
              </div>
              <div>
                <IndianRupee className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                <p className="font-medium">₹{route.fare}</p>
              </div>
              <div>
                <div className="mx-auto mb-1 text-red-500 text-lg">📍</div>
                <p className="font-medium">{route.arrival}</p>
              </div>
              <div>
                <div className="mx-auto mb-1 text-gray-500 text-lg">🛑</div>
                <p className="font-medium">{route.stops} stops</p>
              </div>
            </div>

            <div className="mt-3 text-center">
              <span className="text-sm text-orange-600 font-medium hover:underline">
                View Details →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}