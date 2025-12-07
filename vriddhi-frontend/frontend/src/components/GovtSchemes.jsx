import React from 'react';
import { govtSchemes } from '../data/govt_schemes';
import { ExternalLink } from 'lucide-react';

const GovtSchemes = () => {
  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Government Schemes for Farmers
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Explore various schemes from the Government of India to support your farming activities.
          </p>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {govtSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-white overflow-hidden shadow rounded-lg transform hover:scale-105 transition-transform duration-300">
              <img className="h-48 w-full object-cover" src={scheme.image} alt={scheme.title} />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">{scheme.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{scheme.description}</p>
                <div className="mt-4">
                  <a
                    href={scheme.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-900 font-medium flex items-center"
                  >
                    Learn More <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GovtSchemes;
