
import React, { useState, useCallback } from 'react';
import { ACTIVITIES } from '../constants';
import type { Activity } from '../types';
import { getActivitySuggestion } from '../services/geminiService';

const ActivityFinder: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [suggestion, setSuggestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleActivitySelect = useCallback(async (activity: Activity) => {
    setSelectedActivity(activity);
    setIsLoading(true);
    setError('');
    setSuggestion('');
    try {
      const result = await getActivitySuggestion(activity.id);
      setSuggestion(result);
    } catch (err) {
      setError("Désolé, une erreur s'est produite. Veuillez réessayer.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-2xl">
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
        {ACTIVITIES.map((activity) => (
          <button
            key={activity.id}
            onClick={() => handleActivitySelect(activity)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 w-32 h-32 transition-all duration-300 ${
              selectedActivity?.id === activity.id
                ? 'bg-emerald-700 text-white border-emerald-700 scale-105 shadow-lg'
                : 'bg-stone-50 hover:bg-emerald-100 hover:border-emerald-300 border-stone-200'
            }`}
          >
            <span className="mb-2">{activity.icon}</span>
            <span className="font-semibold">{activity.label}</span>
          </button>
        ))}
      </div>
      
      <div className="mt-6 min-h-[120px] bg-stone-100 rounded-lg p-6 flex items-center justify-center text-center">
        {isLoading && (
          <div className="flex items-center space-x-3 text-zinc-600">
            <svg className="animate-spin h-5 w-5 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Notre guide prépare une suggestion pour vous...</span>
          </div>
        )}
        {error && <p className="text-red-500">{error}</p>}
        {!isLoading && !error && suggestion && (
          <p className="text-lg text-zinc-700 italic">"{suggestion}"</p>
        )}
        {!isLoading && !error && !suggestion && (
          <p className="text-zinc-500">Veuillez sélectionner une activité pour recevoir une suggestion personnalisée.</p>
        )}
      </div>
    </div>
  );
};

export default ActivityFinder;
