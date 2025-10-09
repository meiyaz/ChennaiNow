import React from 'react';

function JobCard({ job }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 mb-8 transform hover:scale-105 transition duration-300">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{job.title}</h3>
      <p className="text-gray-600 mb-4">{job.location}</p>
      <p className="text-gray-700 mb-4">{job.description}</p>
      <h4 className="text-xl font-bold text-gray-800 mb-2">Requirements</h4>
      <ul className="list-disc list-inside text-gray-600">
        {job.requirements.map((requirement, index) => (
          <li key={index} className="mb-1">{requirement}</li>
        ))}
      </ul>
      <div className="text-right mt-6">
        <a href="/contact-us" className="bg-purple-600 text-white font-bold py-2 px-6 rounded-full hover:bg-purple-700 transition duration-300">
          Apply Now
        </a>
      </div>
    </div>
  );
}

export default JobCard;
