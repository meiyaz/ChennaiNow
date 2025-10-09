import React from 'react';

function DestinationCard({ destination }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300">
      <img src={destination.image} alt={destination.name} className="w-full h-56 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{destination.name}</h3>
        <p className="text-gray-600">{destination.description}</p>
      </div>
    </div>
  );
}

export default DestinationCard;
