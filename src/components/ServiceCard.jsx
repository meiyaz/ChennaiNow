import React from 'react';

function ServiceCard({ icon, title, description }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition duration-300">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-accent mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-text mb-3">{title}</h3>
      <p className="text-text">{description}</p>
    </div>
  )
}

export default ServiceCard;