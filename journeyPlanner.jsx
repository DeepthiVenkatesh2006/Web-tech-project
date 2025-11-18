import React, { useState } from 'react';
import SearchCard from './SearchCard.jsx';
import RouteList from './RouteList.jsx';
import RouteDetail from './RouteDetail.jsx';

// Mock data remains here as it's only used for journey planning
const routes = [
  {
    type: 'metro',
    name: 'Namma Metro',
    line: 'Purple Line / Green Line',
    duration: '25 mins',
    fare: 35,
    arrival: '3 mins',
    stops: 8,
    platform: 2,
    frequency: 'Every 5-10 mins',
    color: 'purple',
    nearestStop: 'MG Road Metro Station',
    distance: '50m away',
  },
  {
    type: 'bus',
    name: 'BMTC Vayu Vajra',
    route: 'majestic to attebele',
    duration: '35 mins',
    fare: 25,
    arrival: '5 mins',
    stops: 12,
    busNumber: '335E',
    frequency: 'Every 15-20 mins',
    nearestStop: 'majestic Bus Stop',
    distance: '200m away',
    color: 'orange',
  },
  {
    type: 'bus',
    name: 'BMTC Ordinary',
    route: 'majestic to attebele',
    duration: '45 mins',
    fare: 15,
    arrival: '8 mins',
    stops: 18,
    busNumber: '500K',
    frequency: 'Every 10-15 mins',
    nearestStop: 'majestic Main Road Stop',
    distance: '150m away',
    color: 'orange',
  },
];

const popularRoutes = [
  'Majestic → MG Road',
  'Indiranagar → Whitefield',
  'Jayanagar → Silk Board',
];

export default function JourneyPlanner() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [selectedRoute, setSelectedRoute] = useState(null);

  const handleSearch = () => {
    console.log(`Searching for routes from ${from} to ${to}`);
    // In a real app, this would trigger a search or API call
    // For now, it just shows the hardcoded routes
  };

  if (selectedRoute) {
    return (
      <RouteDetail 
        route={selectedRoute} 
        onBack={() => setSelectedRoute(null)} 
      />
    );
  }

  return (
    <div className="space-y-6">
      <SearchCard
        from={from}
        setFrom={setFrom}
        to={to}
        setTo={setTo}
        handleSearch={handleSearch}
        popularRoutes={popularRoutes}
      />
      <RouteList 
        routes={routes} 
        onRouteSelect={(route) => setSelectedRoute(route)} 
      />
    </div>
  );
}