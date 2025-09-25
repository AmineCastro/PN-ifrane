
import React from 'react';
import type { Feature } from '../types';

const FeatureCard: React.FC<Feature> = ({ icon, title, description, imageUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out group">
      <div className="relative">
        <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300"></div>
      </div>
      <div className="p-6 text-left">
        <div className="flex items-center mb-4">
            <div className="p-2 bg-emerald-100 rounded-full mr-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold font-serif">{title}</h3>
        </div>
        <p className="text-zinc-600">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
