import React from 'react';
import { MapPin, Search, Navigation } from 'lucide-react';

export default function SearchCard({ from, setFrom, to, setTo, handleSearch, popularRoutes }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Navigation className="w-5 h-5 text-orange-500" />
        Plan Your Journey
      </h2>
      <p className="text-sm text-gray-600 mb-5">Enter your starting point and destination</p>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-gray-500 ml-1 mb-1 block">Current Location / Starting Point</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="e.g. MG Road, Bangalore"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-500 ml-1 mb-1 block">Destination</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500" />
            <input
              type="text"
              placeholder="e.g. Whitefield, Bangalore"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
        </div>

        <button
          onClick={handleSearch}
          className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 rounded-xl font-semibold text-lg shadow-md hover:shadow-xl transition flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          Search Routes
        </button>
      </div>

      <div className="mt-8">
        <p className="text-sm text-gray-600 mb-3">Popular Routes:</p>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {popularRoutes.map((route) => (
            <span
              key={route}
              className="px-3 py-2 sm:px-4 sm:py-2 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm hover:bg-gray-200 cursor-pointer transition"
            >
              {route}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}